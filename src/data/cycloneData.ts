import type {
  CycloneBasin,
  CycloneEvent,
  DisasterFeedResult,
  DistrictRecord,
  ExposureStatus,
  FacilityRecord,
  GdacsAlertEvent,
  GdacsEventCode,
  HazardMetadata,
  MonthlyClimatePoint,
} from '../types/climate';

export const IMD_RSMC_URL = 'https://rsmcnewdelhi.imd.gov.in/';
export const GDACS_SEARCH_URL =
  'https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH?eventlist=TC;FL;EQ;WF&alertlevel=Green;Orange;Red';

export const DISASTER_CACHE_KEY = 'ecovia_gdacs_cache_v1';
export const MUTED_ALERTS_KEY = 'ecovia_muted_alerts_v1';
export const DEFAULT_DISASTER_TTL_MS = 15 * 60 * 1000; // 15 minutes

export const DEFAULT_CYCLONE_THRESHOLD_KM = 500;
export const DEFAULT_OTHER_ALERT_THRESHOLD_KM = 250;

/**
 * Shared spherical geometry helpers for proximity alerts & compass bearings.
 */
export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistanceKm(km: number): string {
  if (!Number.isFinite(km)) return '—';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

export function inferBasin(lat: number, lng: number): CycloneBasin {
  if (lng >= 77 && lat >= 0 && lat <= 28) return 'Bay of Bengal';
  if (lng < 77 && lat >= 0 && lat <= 28) return 'Arabian Sea';
  return 'North Indian Ocean';
}

export function isNearIndianOcean(lat: number, lng: number): boolean {
  return lat >= -12 && lat <= 38 && lng >= 42 && lng <= 108;
}

/**
 * Per-event mute / snooze storage (defaults to 2-hour snooze).
 */
export function readMutedAlerts(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(MUTED_ALERTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const now = Date.now();
    const cleaned: Record<string, number> = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'number' && Number.isFinite(val) && val > now) {
        cleaned[key] = val;
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

export function muteAlertEvent(eventId: string, durationMs = 2 * 60 * 60 * 1000): Record<string, number> {
  const current = readMutedAlerts();
  current[eventId] = Date.now() + durationMs;
  try {
    window.localStorage.setItem(MUTED_ALERTS_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota / privacy errors
  }
  return current;
}

export function unmuteAllAlerts(): Record<string, number> {
  try {
    window.localStorage.removeItem(MUTED_ALERTS_KEY);
  } catch {
    // Ignore
  }
  return {};
}

interface StoredDisasterPayload {
  cyclones: CycloneEvent[];
  alerts: GdacsAlertEvent[];
  fetchedAt: number;
}

export function readDisasterCache(): StoredDisasterPayload | null {
  try {
    const raw = window.localStorage.getItem(DISASTER_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredDisasterPayload>;
    if (
      !parsed ||
      typeof parsed.fetchedAt !== 'number' ||
      !Number.isFinite(parsed.fetchedAt) ||
      !Array.isArray(parsed.cyclones) ||
      !Array.isArray(parsed.alerts)
    ) {
      return null;
    }
    return {
      cyclones: parsed.cyclones,
      alerts: parsed.alerts,
      fetchedAt: parsed.fetchedAt,
    };
  } catch {
    return null;
  }
}

function writeDisasterCache(cyclones: CycloneEvent[], alerts: GdacsAlertEvent[], fetchedAt: number): void {
  try {
    const payload: StoredDisasterPayload = { cyclones, alerts, fetchedAt };
    window.localStorage.setItem(DISASTER_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors
  }
}

function parseWindKmh(rawSeverity: string, description: string): number {
  const text = `${rawSeverity} ${description}`;
  const kmhMatch = text.match(/(\d+(?:\.\d+)?)\s*km\/?h/i);
  if (kmhMatch) return Math.round(Number(kmhMatch[1]));
  const ktMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:kt|kts|knots?)/i);
  if (ktMatch) return Math.round(Number(ktMatch[1]) * 1.852);
  const mphMatch = text.match(/(\d+(?:\.\d+)?)\s*mph/i);
  if (mphMatch) return Math.round(Number(mphMatch[1]) * 1.609);
  return 65;
}

function classifyImdCategory(windKmh: number): string {
  if (windKmh >= 222) return 'Super Cyclonic Storm';
  if (windKmh >= 166) return 'Extremely Severe Cyclonic Storm';
  if (windKmh >= 118) return 'Very Severe Cyclonic Storm';
  if (windKmh >= 89) return 'Severe Cyclonic Storm';
  if (windKmh >= 62) return 'Cyclonic Storm';
  if (windKmh >= 50) return 'Deep Depression';
  if (windKmh >= 31) return 'Depression / Low Pressure';
  return 'Tropical Disturbance';
}

function parseGdacsGeoJson(json: unknown): {
  cyclones: CycloneEvent[];
  alerts: GdacsAlertEvent[];
} {
  const cyclones: CycloneEvent[] = [];
  const alerts: GdacsAlertEvent[] = [];
  const features = (json as { features?: unknown[] })?.features;
  if (!Array.isArray(features)) return { cyclones, alerts };

  for (const feat of features) {
    if (!feat || typeof feat !== 'object') continue;
    const f = feat as {
      geometry?: { type?: string; coordinates?: unknown };
      properties?: Record<string, unknown>;
    };
    const props = f.properties;
    const geom = f.geometry;
    if (!props || !geom || !Array.isArray(geom.coordinates)) continue;

    // GDACS returns GeoJSON [lng, lat]
    const lng = Number(geom.coordinates[0]);
    const lat = Number(geom.coordinates[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      continue;
    }

    const eventType = String(props.eventtype || '').toUpperCase() as GdacsEventCode;
    if (!['TC', 'FL', 'EQ', 'WF', 'DR', 'VO'].includes(eventType)) continue;

    const alertRaw = String(props.alertlevel || 'Green');
    const alertLevel: 'Red' | 'Orange' | 'Green' =
      alertRaw === 'Red' ? 'Red' : alertRaw === 'Orange' ? 'Orange' : 'Green';

    const eventId = `gdacs-${eventType}-${String(props.eventid ?? props.name ?? `${lat.toFixed(1)}_${lng.toFixed(1)}`)}`;
    const name = String(props.name || props.eventname || `${eventType} Advisory`);
    const description = String(props.description || props.htmldescription || '').replace(/<[^>]+>/g, '').trim();
    const country = String(props.country || 'Regional');
    const timestamp = String(props.todate || props.fromdate || props.datemodified || new Date().toISOString());
    const severityObj = props.severitydata as { severitytext?: string } | undefined;
    const severityText = String(severityObj?.severitytext || props.severity || '');
    const urlObj = props.url as { report?: string } | undefined;
    const url =
      typeof urlObj?.report === 'string' && urlObj.report.startsWith('http')
        ? urlObj.report
        : 'https://www.gdacs.org/';

    if (eventType === 'TC') {
      const windKmh = parseWindKmh(severityText, description);
      const isPotential = windKmh < 62 || /depression|disturbance|low pressure|invest/i.test(`${name} ${description} ${severityText}`);
      const radiusKm = alertLevel === 'Red' ? 240 : alertLevel === 'Orange' ? 190 : 140;

      cyclones.push({
        id: eventId,
        name,
        kind: isPotential ? 'potential_formation' : 'active_cyclone',
        source: 'gdacs',
        basin: inferBasin(lat, lng),
        alertLevel: isPotential && alertLevel === 'Green' ? 'Watch' : alertLevel,
        category: classifyImdCategory(windKmh),
        windSpeedKmh: windKmh,
        coordinates: { lat, lng },
        windRadiusKm: radiusKm,
        timestamp,
        advisoryUrl: url,
        summary: description || `${severityText || name} — live GDACS tropical cyclone advisory.`,
        isIllustrative: false,
        track: [
          {
            lat,
            lng,
            timestamp,
            windKmh,
            category: classifyImdCategory(windKmh),
            kind: 'current',
          },
        ],
      });
    } else if (isNearIndianOcean(lat, lng)) {
      alerts.push({
        id: eventId,
        eventType,
        name,
        description: description || `${eventType} advisory in ${country}`,
        alertLevel,
        country,
        coordinates: { lat, lng },
        timestamp,
        severityText: severityText || alertLevel,
        url,
        isIllustrative: false,
      });
    }
  }

  return { cyclones, alerts };
}

/**
 * Fetches live GDACS GeoJSON advisories with 15-minute localStorage caching
 * and graceful offline-cache fallback. Never injects fake live alerts.
 */
export async function fetchGdacsDisasterFeedWithCache(
  options: {
    forceRefresh?: boolean;
    ttlMs?: number;
    signal?: AbortSignal;
  } = {}
): Promise<DisasterFeedResult> {
  const {
    forceRefresh = false,
    ttlMs = DEFAULT_DISASTER_TTL_MS,
    signal,
  } = options;

  const cached = readDisasterCache();
  const now = Date.now();
  const cachedAgeMs = cached ? Math.max(0, now - cached.fetchedAt) : Infinity;

  if (!forceRefresh && cached && cachedAgeMs < ttlMs) {
    return {
      cyclones: cached.cyclones,
      alerts: cached.alerts,
      source: 'cache',
      fetchedAt: cached.fetchedAt,
      ageMinutes: Math.floor(cachedAgeMs / 60000),
      isStale: false,
    };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 9500);
  const onParentAbort = () => controller.abort();
  signal?.addEventListener('abort', onParentAbort);

  try {
    const response = await fetch(GDACS_SEARCH_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`GDACS HTTP ${response.status}`);
    }
    const json = await response.json();
    const { cyclones, alerts } = parseGdacsGeoJson(json);
    const fetchedAt = Date.now();
    writeDisasterCache(cyclones, alerts, fetchedAt);

    return {
      cyclones,
      alerts,
      source: 'live',
      fetchedAt,
      ageMinutes: 0,
      isStale: false,
    };
  } catch (err) {
    if (signal?.aborted) throw err;
    const msg = err instanceof Error ? err.message : 'Unable to reach GDACS feed';
    if (cached) {
      return {
        cyclones: cached.cyclones,
        alerts: cached.alerts,
        source: 'offline-cache',
        fetchedAt: cached.fetchedAt,
        ageMinutes: Math.floor(Math.max(0, Date.now() - cached.fetchedAt) / 60000),
        isStale: true,
        errorMessage: msg,
      };
    }
    // No cached data and network unavailable: return empty live lists (NO fake alerts)
    return {
      cyclones: [],
      alerts: [],
      source: 'offline-cache',
      fetchedAt: Date.now(),
      ageMinutes: 0,
      isStale: true,
      errorMessage: msg,
    };
  } finally {
    window.clearTimeout(timeout);
    signal?.removeEventListener('abort', onParentAbort);
  }
}

/**
 * Clearly-labeled ILLUSTRATIVE sample basin watch systems for cartographic
 * track & disturbance inspection. Strictly NEVER triggers live emergency banners.
 */
export const ILLUSTRATIVE_WATCH_SYSTEMS: CycloneEvent[] = [
  {
    id: 'sample-bob-track-01',
    name: 'Bay of Bengal Reference System (Sample)',
    kind: 'active_cyclone',
    source: 'sample',
    basin: 'Bay of Bengal',
    alertLevel: 'Orange',
    category: 'Cyclonic Storm (Sample)',
    windSpeedKmh: 95,
    centralPressureHpa: 992,
    coordinates: { lat: 14.8, lng: 86.2 },
    windRadiusKm: 185,
    movementLabel: 'WNW · 14 km/h',
    timestamp: 'Illustrative scenario',
    advisoryUrl: IMD_RSMC_URL,
    summary:
      'Illustrative planning track across the central Bay of Bengal demonstrating pulsing center markers, wind-radius halos, and directional forecast cones. Not an active storm warning.',
    isIllustrative: true,
    track: [
      { lat: 12.6, lng: 89.4, timestamp: 'T−36h', windKmh: 55, category: 'Deep Depression', kind: 'past' },
      { lat: 13.4, lng: 88.2, timestamp: 'T−24h', windKmh: 72, category: 'Cyclonic Storm', kind: 'past' },
      { lat: 14.1, lng: 87.2, timestamp: 'T−12h', windKmh: 86, category: 'Cyclonic Storm', kind: 'past' },
      { lat: 14.8, lng: 86.2, timestamp: 'Ref Pos', windKmh: 95, category: 'Cyclonic Storm', kind: 'current' },
      { lat: 15.6, lng: 84.9, timestamp: 'T+12h', windKmh: 105, category: 'Severe Cyclonic Storm', kind: 'forecast' },
      { lat: 16.5, lng: 83.6, timestamp: 'T+24h', windKmh: 112, category: 'Severe Cyclonic Storm', kind: 'forecast' },
      { lat: 17.4, lng: 82.5, timestamp: 'T+36h', windKmh: 88, category: 'Cyclonic Storm', kind: 'forecast' },
    ],
  },
  {
    id: 'sample-arb-watch-02',
    name: 'Arabian Sea Low-Pressure Area (Watch Sample)',
    kind: 'potential_formation',
    source: 'sample',
    basin: 'Arabian Sea',
    alertLevel: 'Watch',
    category: 'Potential Formation / Disturbance',
    windSpeedKmh: 45,
    centralPressureHpa: 1004,
    coordinates: { lat: 13.6, lng: 68.4 },
    windRadiusKm: 150,
    movementLabel: 'NW · 9 km/h',
    timestamp: 'Illustrative watch',
    advisoryUrl: IMD_RSMC_URL,
    summary:
      'Illustrative disturbance watch zone depicting a developing low-pressure area with dashed amber styling to clearly distinguish watch zones from confirmed cyclones.',
    isIllustrative: true,
    track: [
      { lat: 12.4, lng: 69.8, timestamp: 'T−24h', windKmh: 35, category: 'Low Pressure', kind: 'past' },
      { lat: 13.6, lng: 68.4, timestamp: 'Ref Watch', windKmh: 45, category: 'Depression Watch', kind: 'current' },
      { lat: 15.0, lng: 67.1, timestamp: 'T+24h', windKmh: 58, category: 'Deep Depression (Watch)', kind: 'forecast' },
    ],
  },
];

/**
 * Coast-aware cyclone planning metadata enrichment so every city in districts.json
 * and every facility in infrastructure.json cleanly supports HazardType = 'cyclone'.
 */
const COASTAL_EXPOSURE_PROFILE: Record<
  string,
  { tier: 'high' | 'moderate' | 'low'; peakFreq: number; basin: CycloneBasin }
> = {
  visakhapatnam: { tier: 'high', peakFreq: 4.2, basin: 'Bay of Bengal' },
  chennai: { tier: 'high', peakFreq: 3.8, basin: 'Bay of Bengal' },
  kolkata: { tier: 'high', peakFreq: 3.6, basin: 'Bay of Bengal' },
  mumbai: { tier: 'moderate', peakFreq: 2.1, basin: 'Arabian Sea' },
  kochi: { tier: 'moderate', peakFreq: 1.9, basin: 'Arabian Sea' },
  ahmedabad: { tier: 'moderate', peakFreq: 1.7, basin: 'Arabian Sea' },
  guwahati: { tier: 'low', peakFreq: 1.1, basin: 'Bay of Bengal' },
  hyderabad: { tier: 'low', peakFreq: 0.9, basin: 'Bay of Bengal' },
  lucknow: { tier: 'low', peakFreq: 0.5, basin: 'Bay of Bengal' },
  nagpur: { tier: 'low', peakFreq: 0.5, basin: 'Bay of Bengal' },
  bengaluru: { tier: 'low', peakFreq: 0.4, basin: 'Bay of Bengal' },
  delhi: { tier: 'low', peakFreq: 0.2, basin: 'Arabian Sea' },
  jaipur: { tier: 'low', peakFreq: 0.3, basin: 'Arabian Sea' },
};

// Typical North Indian Ocean bimodal cyclone climatology weights (pre- & post-monsoon peaks)
export const CYCLONE_MONTHLY_ACTIVITY: { month: string; bayOfBengal: number; arabianSea: number }[] = [
  { month: 'Jan', bayOfBengal: 0.1, arabianSea: 0.05 },
  { month: 'Feb', bayOfBengal: 0.05, arabianSea: 0.02 },
  { month: 'Mar', bayOfBengal: 0.1, arabianSea: 0.05 },
  { month: 'Apr', bayOfBengal: 0.4, arabianSea: 0.15 },
  { month: 'May', bayOfBengal: 0.9, arabianSea: 0.45 },
  { month: 'Jun', bayOfBengal: 0.5, arabianSea: 0.55 },
  { month: 'Jul', bayOfBengal: 0.2, arabianSea: 0.1 },
  { month: 'Aug', bayOfBengal: 0.2, arabianSea: 0.05 },
  { month: 'Sep', bayOfBengal: 0.45, arabianSea: 0.15 },
  { month: 'Oct', bayOfBengal: 1.15, arabianSea: 0.5 },
  { month: 'Nov', bayOfBengal: 1.45, arabianSea: 0.55 },
  { month: 'Dec', bayOfBengal: 0.65, arabianSea: 0.2 },
];

export function enrichDistrictWithCyclone(district: DistrictRecord): DistrictRecord {
  if (district.hazards.cyclone) return district;
  const profile = COASTAL_EXPOSURE_PROFILE[district.id] || {
    tier: 'low',
    peakFreq: 0.6,
    basin: 'North Indian Ocean' as CycloneBasin,
  };

  const cycloneMeta: HazardMetadata = {
    hazard: 'cyclone',
    label: 'Cyclone',
    headlineIndicator: 'Decadal basin proximity index',
    indicatorUnit: 'idx',
    indicatorValue: profile.peakFreq,
    dataClass: 'Illustrative Data',
    confidence: profile.tier === 'high' ? 'LIMITED COVERAGE' : 'LOW CONFIDENCE',
    coverageStatus: `${profile.basin} climatological reference; live advisories fetched from GDACS`,
    gisVerification: 'REQUIRES GIS VERIFICATION',
    sourceName: 'IMD RSMC New Delhi (Reference) · GDACS Live Feed',
    sourceUrl: IMD_RSMC_URL,
    referencePeriod: 'Bimodal peak (Apr–May & Oct–Dec) · Live GDACS overlay',
    lastUpdated: district.lastUpdated,
    uncertaintyNote:
      'Live cyclone tracks and nearby alerts are sourced separately from GDACS GeoJSON. Static district exposure scores represent illustrative coastal planning context only.',
    summary:
      profile.tier === 'high'
        ? `${district.name} faces periodic ${profile.basin} cyclonic storm, high-wind, and storm-surge risk during pre-monsoon (Apr–May) and post-monsoon (Oct–Dec) windows.`
        : profile.tier === 'moderate'
        ? `${district.name} experiences occasional ${profile.basin} cyclone and outer-band heavy-wind impacts, requiring coastal drainage and lifeline-corridor checks.`
        : `${district.name} is an inland district generally shielded from direct landfall winds, though remnant depressions can trigger intense rainfall and power/feeder disruptions.`,
  };

  return {
    ...district,
    hazards: {
      ...district.hazards,
      cyclone: cycloneMeta,
    },
  };
}

export function enrichFacilityWithCyclone(facility: FacilityRecord): FacilityRecord {
  if (facility.exposure.cyclone) return facility;
  const profile = COASTAL_EXPOSURE_PROFILE[facility.districtId] || {
    tier: 'low',
    peakFreq: 0.6,
    basin: 'North Indian Ocean' as CycloneBasin,
  };

  let directExposure: ExposureStatus = 'outside';
  let routeExposure: ExposureStatus = 'outside';

  if (profile.tier === 'high') {
    directExposure =
      facility.type === 'transit' || facility.type === 'shelter'
        ? 'potential'
        : facility.exposure.flood.directExposure;
    routeExposure =
      facility.exposure.flood.routeExposure !== 'outside' ? 'potential' : 'outside';
  } else if (profile.tier === 'moderate') {
    directExposure =
      facility.exposure.flood.directExposure === 'exposed' ? 'potential' : 'outside';
    routeExposure =
      facility.exposure.flood.routeExposure !== 'outside' ? 'potential' : 'outside';
  }

  return {
    ...facility,
    exposure: {
      ...facility.exposure,
      cyclone: {
        directExposure,
        directNote:
          profile.tier === 'high'
            ? `Coastal ${profile.basin} wind and heavy-rain planning exposure. Verify roof anchors, glass glazing, and backup power ahead of storm advisories.`
            : profile.tier === 'moderate'
            ? `Moderate outer-band wind and squall planning reference for ${profile.basin} systems.`
            : `Inland facility; low direct cyclonic wind exposure. Monitor remnant-depression rainfall and tree-fall alerts.`,
        routeExposure,
        routeNote:
          routeExposure !== 'outside'
            ? `Feeder corridor (${facility.feederCorridor.name}) may face windblown debris or squall waterlogging during severe advisories.`
            : `No coastal storm-surge corridor flag in illustrative baseline.`,
        recommendedAction:
          profile.tier === 'high'
            ? 'Inspect backup generators, potable reserves, communication links, and alternate debris-free approach corridors before cyclone season.'
            : 'Track IMD RSMC New Delhi bulletins and keep drainage/power contingencies active during deep depressions.',
        confidence: profile.tier === 'high' ? 'LIMITED COVERAGE' : 'ILLUSTRATIVE DATA',
      },
    },
  };
}

export function buildCycloneSeriesChart(months: MonthlyClimatePoint[]) {
  return CYCLONE_MONTHLY_ACTIVITY.map((row, idx) => ({
    month: months[idx]?.month || row.month,
    bayOfBengal: row.bayOfBengal,
    arabianSea: row.arabianSea,
  }));
}
