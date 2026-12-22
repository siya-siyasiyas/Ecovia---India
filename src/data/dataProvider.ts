import districtsRaw from './districts.json';
import infrastructureRaw from './infrastructure.json';
import { getPreparednessGuide, ROLE_OPTIONS } from './preparedness.js';
import {
  enrichDistrictWithCyclone,
  enrichFacilityWithCyclone,
  IMD_RSMC_URL,
} from './cycloneData';
import type {
  DatasetSourceEntry,
  DistrictComputedMetrics,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LatLngTuple,
  LiveWeatherData,
  PreparednessGuide,
  UserRole,
} from '../types/climate';

/**
 * Clean data-provider interface so real IMD, Bhuvan, CWC, APWRIMS, or
 * municipal GIS endpoints can replace the local illustrative JSON adapter
 * without changing UI components.
 */
export const ALL_INDIA_ID = 'all-india';

export interface ClimateDataProvider {
  getDistricts(): DistrictRecord[];
  getDistrictById(id: string): DistrictRecord | undefined;
  getAllFacilities(): FacilityRecord[];
  getFacilitiesByDistrict(districtId: string): FacilityRecord[];
  getPreparedness(role: UserRole, hazard: HazardType): PreparednessGuide;
  getDatasetRegistry(): DatasetSourceEntry[];
  fetchLiveWeather(lat: number, lng: number, signal?: AbortSignal): Promise<LiveWeatherData>;
}

export function isValidLatLng(coord: LatLngTuple | [number, number] | null | undefined): boolean {
  if (!coord) return false;
  const lat = Array.isArray(coord) ? coord[0] : coord.lat;
  const lng = Array.isArray(coord) ? coord[1] : coord.lng;
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

export function validatePolyline(coords: [number, number][] | undefined): [number, number][] {
  if (!Array.isArray(coords)) return [];
  return coords.filter((pt) => isValidLatLng(pt));
}

export function computeDistrictMetrics(
  facilities: FacilityRecord[],
  hazard: HazardType
): DistrictComputedMetrics {
  const facilitiesMonitored = facilities.length;
  const directExposureCount = facilities.filter(
    (f) => f.exposure[hazard].directExposure !== 'outside'
  ).length;
  const routeBottleneckCount = facilities.filter(
    (f) => f.exposure[hazard].routeExposure !== 'outside'
  ).length;
  const routeOnlyExposureCount = facilities.filter(
    (f) =>
      f.exposure[hazard].directExposure === 'outside' &&
      f.exposure[hazard].routeExposure !== 'outside'
  ).length;
  const gisVerifiedCount = facilities.filter(
    (f) => f.verificationStatus === 'HIGH CONFIDENCE'
  ).length;
  const requiresVerificationCount = facilities.filter(
    (f) => f.verificationStatus !== 'HIGH CONFIDENCE'
  ).length;

  const coverageLabel =
    facilitiesMonitored === 0
      ? 'No facilities loaded'
      : `${gisVerifiedCount}/${facilitiesMonitored} landmark refs`;

  return {
    facilitiesMonitored,
    directExposureCount,
    routeBottleneckCount,
    routeOnlyExposureCount,
    gisVerifiedCount,
    requiresVerificationCount,
    coverageLabel,
  };
}

export const DATASET_REGISTRY: DatasetSourceEntry[] = [
  {
    id: 'src-imd-normal',
    name: 'District Climatological Normals (Reference Schema)',
    organization: 'India Meteorological Department (IMD)',
    hazardScope: 'Heat, Rainfall Seasonality',
    dataType: 'Illustrative Sample',
    spatialResolution: 'City / Station Point',
    referencePeriod: '1991–2020 structure · 2019–2024 demo',
    lastUpdated: '2026-10-14',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://mausam.imd.gov.in/',
    limitation: 'Demonstration values structured on typical coastal/inland seasonality; live IMD API is not connected.',
  },
  {
    id: 'src-drainage-zones',
    name: 'Urban Low-Lying Reference Basins',
    organization: 'ECOVIA Prototype Reference Layer',
    hazardScope: 'Flood',
    dataType: 'Illustrative Sample',
    spatialResolution: 'Illustrative Polygon',
    referencePeriod: '2026 Planning Prototype',
    lastUpdated: '2026-10-14',
    confidence: 'REQUIRES GIS VERIFICATION',
    url: 'https://cwc.gov.in/',
    limitation: 'Not statutory floodlines or calibrated hydrodynamic inundation extents. Replace with official municipal LiDAR/SWD GIS.',
  },
  {
    id: 'src-osm-basemap',
    name: 'Cartographic Street & Coastal Basemap',
    organization: 'OpenStreetMap Contributors',
    hazardScope: 'All Hazards',
    dataType: 'Reference Indicator',
    spatialResolution: 'Vector / Web Mercator Tiles',
    referencePeriod: 'Rolling Community Updates',
    lastUpdated: '2026-10-01',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://www.openstreetmap.org/',
    limitation: 'Basemap road alignments do not include flood-depth, culvert height, or real-time traffic closure data.',
  },
  {
    id: 'src-facility-coords',
    name: 'Critical Public Facilities & Feeder Corridors',
    organization: 'ECOVIA Mixed Landmark & Sample Set',
    hazardScope: 'All Hazards',
    dataType: 'Illustrative Sample',
    spatialResolution: 'Point & Polyline Features',
    referencePeriod: '2026 Prototype Registry',
    lastUpdated: '2026-10-14',
    confidence: 'ILLUSTRATIVE DATA',
    url: 'https://ndma.gov.in/',
    limitation: 'Major civic landmarks use approximate coordinates; secondary schools, PHCs, and water nodes are illustrative demonstration sites.',
  },
  {
    id: 'src-moisture-index',
    name: 'Seasonal Surface Moisture Balance Index',
    organization: 'ECOVIA Demonstration Provider',
    hazardScope: 'Drought',
    dataType: 'Illustrative Sample',
    spatialResolution: 'District Aggregate',
    referencePeriod: '2019–2024 demo series',
    lastUpdated: '2026-10-14',
    confidence: 'LOW CONFIDENCE',
    url: 'https://jalshakti-dowr.gov.in/',
    limitation: 'Does not integrate live dam storage, inter-basin pipeline releases, or piezometer groundwater readings.',
  },
  {
    id: 'src-prep-guidance',
    name: 'Role-Adaptive Action Checklists',
    organization: 'Structured on NDMA / CWC / Jal Shakti Guidance',
    hazardScope: 'Heat, Flood, Drought',
    dataType: 'Reference Indicator',
    spatialResolution: 'Institutional / Household',
    referencePeriod: '2024–2026 Reference',
    lastUpdated: '2026-10-14',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://ndma.gov.in/',
    limitation: 'Preparedness actions support planning and inspections; always follow live district collector / SDMA orders during active emergencies.',
  },
  {
    id: 'src-open-meteo-live',
    name: 'Open-Meteo Live Current Weather',
    organization: 'Open-Meteo Open Weather API',
    hazardScope: 'Live Temperature, Humidity, Precipitation, Wind',
    dataType: 'Live Observation',
    spatialResolution: '~1–11 km Gridded Model Blend',
    referencePeriod: 'Real-time current snapshot',
    lastUpdated: 'Live on request',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://open-meteo.com/',
    limitation: 'Current gridded estimate (not an official IMD warning or local micro-sensor). Visually separated from illustrative 1991–2020 / 2019–2024 planning baselines.',
  },
  {
    id: 'src-rainviewer-radar',
    name: 'RainViewer Live Rain Radar',
    organization: 'RainViewer Weather Maps',
    hazardScope: 'Flood / Active Precipitation Overlay',
    dataType: 'External Map Overlay',
    spatialResolution: 'Radar Mosaic Tiles (256 px)',
    referencePeriod: 'Latest past radar frame',
    lastUpdated: 'Live when toggled',
    confidence: 'LIMITED COVERAGE',
    url: 'https://www.rainviewer.com/',
    limitation: 'Radar coverage and latency vary across Indian sub-regions; indicative context overlay only and not a substitute for IMD Doppler alerts.',
  },
  {
    id: 'src-nasa-gibs',
    name: 'NASA GIBS MODIS Terra True Color',
    organization: 'NASA EOSDIS Global Imagery Browse Services',
    hazardScope: 'Satellite Earth Observation Context',
    dataType: 'External Map Overlay',
    spatialResolution: 'MODIS 250 m True Color Composite',
    referencePeriod: 'Near-real-time (UTC −2 days)',
    lastUpdated: 'Rolling daily mosaic',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs',
    limitation: 'Optical imagery can be obscured by monsoon cloud cover and trails real time by ~24–48 hours for mosaic completeness.',
  },
  {
    id: 'src-gdacs-live',
    name: 'GDACS Tropical Cyclone & Multi-Hazard Alerts',
    organization: 'Global Disaster Alert and Coordination System (EC / UN)',
    hazardScope: 'Active Cyclones (TC), Floods (FL), Earthquakes (EQ), Wildfires (WF)',
    dataType: 'Live Advisory Feed',
    spatialResolution: 'Event Point & Alert Level',
    referencePeriod: 'Real-time rolling feed (15m cache)',
    lastUpdated: 'Live on request',
    confidence: 'HIGH CONFIDENCE',
    url: 'https://www.gdacs.org/',
    limitation: 'Global rapid-alert GeoJSON; cross-check official landfall tracks, warnings, and evacuation orders directly with IMD RSMC New Delhi and SDMA.',
  },
  {
    id: 'src-imd-rsmc',
    name: 'RSMC Tropical Cyclone Bulletins (North Indian Ocean)',
    organization: 'IMD Regional Specialised Meteorological Centre, New Delhi',
    hazardScope: 'Bay of Bengal & Arabian Sea Cyclones',
    dataType: 'Reference Indicator',
    spatialResolution: 'Basin Advisories & Track Bulletins',
    referencePeriod: 'Official Operational Bulletins',
    lastUpdated: 'Official external link',
    confidence: 'HIGH CONFIDENCE',
    url: IMD_RSMC_URL,
    limitation: 'External authoritative portal for official cone-of-uncertainty tracks, storm-surge warnings, and coastal fishermen advisories.',
  },
];

export function buildNationalOverviewDistrict(
  districts: DistrictRecord[]
): DistrictRecord {
  const count = Math.max(1, districts.length);
  const months = districts[0]?.monthlySeries ?? [];

  const avgSeries = months.map((m, idx) => {
    const sum = districts.reduce(
      (acc, d) => {
        const pt = d.monthlySeries[idx];
        return {
          avgMaxTempC: acc.avgMaxTempC + (pt?.avgMaxTempC ?? 0),
          baselineMaxTempC: acc.baselineMaxTempC + (pt?.baselineMaxTempC ?? 0),
          rainfallMm: acc.rainfallMm + (pt?.rainfallMm ?? 0),
          baselineRainfallMm: acc.baselineRainfallMm + (pt?.baselineRainfallMm ?? 0),
          moistureIndex: acc.moistureIndex + (pt?.moistureIndex ?? 0),
          heatAlertDays: acc.heatAlertDays + (pt?.heatAlertDays ?? 0),
        };
      },
      {
        avgMaxTempC: 0,
        baselineMaxTempC: 0,
        rainfallMm: 0,
        baselineRainfallMm: 0,
        moistureIndex: 0,
        heatAlertDays: 0,
      }
    );

    return {
      month: m.month,
      season: m.season,
      avgMaxTempC: Number((sum.avgMaxTempC / count).toFixed(1)),
      baselineMaxTempC: Number((sum.baselineMaxTempC / count).toFixed(1)),
      rainfallMm: Math.round(sum.rainfallMm / count),
      baselineRainfallMm: Math.round(sum.baselineRainfallMm / count),
      moistureIndex: Number((sum.moistureIndex / count).toFixed(2)),
      heatAlertDays: Math.round(sum.heatAlertDays / count),
    };
  });

  const maxHeat = Math.max(
    ...districts.map((d) => d.hazards.heat.indicatorValue)
  );
  const maxRain = Math.max(
    ...districts.map((d) => d.hazards.flood.indicatorValue)
  );
  const minMoisture = Math.min(
    ...districts.map((d) => d.hazards.drought.indicatorValue)
  );

  return {
    id: ALL_INDIA_ID,
    name: 'All India',
    state: 'National Overview',
    regionLabel: 'India / All India (National Overview)',
    center: { lat: 22.5, lng: 79.0 },
    defaultZoom: 5,
    elevationRangeM: '0 – 960 m across monitored cities',
    populationNote: `${districts.length} representative cities across North, West, South, East, Central & Northeast India`,
    referencePeriod: '1991–2020 baseline · 2019–2024 sample composite',
    lastUpdated: '2026-10-14',
    overallCoverageStatus: `${districts.length} cities · illustrative atlas`,
    climateBrief: `National planning overview spanning ${districts.length} representative Indian cities across coastal deltas, arid plains, riverine valleys, and elevated plateaus. Select any city marker on the map or from the index panel to zoom into local reference zones, critical facilities, feeder-route exposure, and role-specific preparedness actions.`,
    datasetNotice:
      'National composite series reflects an illustrative mean across the 13 monitored cities. Select a city for local facility markers, illustrative hazard zones, and corridor-level inspection records.',
    hazards: {
      heat: {
        hazard: 'heat',
        label: 'Heat',
        headlineIndicator: 'Highest monitored city peak',
        indicatorUnit: '°C',
        indicatorValue: maxHeat,
        dataClass: 'Illustrative Data',
        confidence: 'HIGH CONFIDENCE',
        coverageStatus: `${districts.length} city station references; ward-level WBGT absent`,
        gisVerification: 'LIMITED COVERAGE',
        sourceName: 'IMD Regional Climatological Normal (structure) · 13-City Demo',
        sourceUrl: 'https://mausam.imd.gov.in/',
        referencePeriod: '1991–2020 reference · 2024 demo cycle',
        lastUpdated: '2026-10-14',
        uncertaintyNote:
          'Dry-bulb peaks vary sharply between coastal hubs (Mumbai, Kochi) and inland plains (Nagpur, Ahmedabad, Delhi NCR, Jaipur). Humidity-adjusted heat stress requires local sensor audits.',
        summary:
          'Pre-monsoon heat stress builds between March and June across central, northern, and western India, while humid coastal cities experience prolonged comfort strain.',
      },
      flood: {
        hazard: 'flood',
        label: 'Flood',
        headlineIndicator: 'Highest city peak monthly rain',
        indicatorUnit: 'mm',
        indicatorValue: maxRain,
        dataClass: 'Illustrative Data',
        confidence: 'LIMITED COVERAGE',
        coverageStatus: 'Illustrative urban basins only; municipal SWD GIS pending',
        gisVerification: 'REQUIRES GIS VERIFICATION',
        sourceName: 'Illustrative Drainage Reference · Municipal / CWC Schema',
        sourceUrl: 'https://cwc.gov.in/',
        referencePeriod: '2019–2024 demonstration window',
        lastUpdated: '2026-10-14',
        uncertaintyNote:
          'Peak rain season shifts dramatically by region—June–August along the west coast, Brahmaputra valley, and plains; October–December along the southeast coast (Chennai, Visakhapatnam).',
        summary:
          'Urban flood exposure combines monsoon cloudbursts, riverine backflow, and tidal locks. Even dry-site hospitals face risk if key feeder corridors traverse low-lying basins.',
      },
      drought: {
        hazard: 'drought',
        label: 'Drought',
        headlineIndicator: 'Lowest city dry-season balance',
        indicatorUnit: 'index',
        indicatorValue: minMoisture,
        dataClass: 'Illustrative Data',
        confidence: 'LOW CONFIDENCE',
        coverageStatus: 'Illustrative balance index; live reservoir telemetry not connected',
        gisVerification: 'ILLUSTRATIVE DATA',
        sourceName: 'Demonstration Moisture Index · Jal Shakti Reference',
        sourceUrl: 'https://jalshakti-dowr.gov.in/',
        referencePeriod: '2019–2024 demonstration window',
        lastUpdated: '2026-10-14',
        uncertaintyNote:
          'Urban water security across Indian metros depends heavily on distant inter-basin canals, reservoirs, and deep aquifers outside local rainfall pixels.',
        summary:
          'Dry-season stress peaks across arid-edge western and Deccan cities (Jaipur, Ahmedabad, Nagpur, Bengaluru, Hyderabad), highlighting storage and distribution resilience.',
      },
      cyclone: {
        hazard: 'cyclone',
        label: 'Cyclone',
        headlineIndicator: 'Highest coastal basin proximity index',
        indicatorUnit: 'idx',
        indicatorValue: Math.max(...districts.map((d) => d.hazards.cyclone.indicatorValue)),
        dataClass: 'Illustrative Data',
        confidence: 'LIMITED COVERAGE',
        coverageStatus: 'Live GDACS cyclone advisories separated from illustrative coastal baseline',
        gisVerification: 'REQUIRES GIS VERIFICATION',
        sourceName: 'IMD RSMC New Delhi (Reference) · GDACS Live Feed',
        sourceUrl: IMD_RSMC_URL,
        referencePeriod: 'Bimodal peak (Apr–May & Oct–Dec) · Live GDACS overlay',
        lastUpdated: '2026-10-14',
        uncertaintyNote:
          'East coast metros (Visakhapatnam, Chennai, Kolkata) experience higher historical Bay of Bengal cyclone proximity than inland hubs. Always rely on official IMD RSMC New Delhi warnings during active systems.',
        summary:
          'Cyclone planning combines coastal exposure awareness with live GDACS tracking for active storms and low-pressure disturbances across the Bay of Bengal and Arabian Sea.',
      },
    },
    referenceZones: [],
    monthlySeries: avgSeries,
    dataGaps: [
      {
        id: 'nat-gap-1',
        area: 'Unified municipal stormwater & road elevation GIS',
        hazard: 'flood',
        badge: 'REQUIRES GIS VERIFICATION',
        reason: 'Open ward-level culvert dimensions, tide-gate schedules, and road crown heights are unavailable consistently across Indian ULBs.',
        impact: 'Illustrative city zones cannot quantify street flood depth or confirm road closures.',
        nextStep: 'Ingest municipal SWD master plans and verified waterlogging points per city.',
      },
      {
        id: 'nat-gap-2',
        area: 'Sub-city wet-bulb & canopy sensor coverage',
        hazard: 'heat',
        badge: 'LIMITED COVERAGE',
        reason: 'Airport/regional observatories miss micro-scale thermal variation across industrial valleys, dense markets, and unshaded schools.',
        impact: 'City averages understate localised midday thermal exposure.',
        nextStep: 'Pair satellite LST layers with courtyard WBGT logging audits.',
      },
      {
        id: 'nat-gap-3',
        area: 'Live reservoir & aquifer telemetry',
        hazard: 'drought',
        badge: 'LOW CONFIDENCE',
        reason: 'State water-board storage tables and piezometer feeds are not yet connected to this prototype.',
        impact: 'Rainfall-based moisture indices cannot predict municipal supply cuts directly.',
        nextStep: 'Attach CWC / state WRIMS live endpoints to ClimateDataProvider.',
      },
    ],
  };
}

const ENRICHED_DISTRICTS: DistrictRecord[] = (districtsRaw as DistrictRecord[]).map(
  enrichDistrictWithCyclone
);
const ENRICHED_FACILITIES: FacilityRecord[] = (infrastructureRaw as FacilityRecord[]).map(
  enrichFacilityWithCyclone
);

export const localClimateDataProvider: ClimateDataProvider = {
  getDistricts: () => ENRICHED_DISTRICTS,
  getDistrictById: (id: string) => ENRICHED_DISTRICTS.find((d) => d.id === id),
  getAllFacilities: () => ENRICHED_FACILITIES,
  getFacilitiesByDistrict: (districtId: string) =>
    ENRICHED_FACILITIES.filter((f) => f.districtId === districtId),
  getPreparedness: (role: UserRole, hazard: HazardType) =>
    getPreparednessGuide(role, hazard) as PreparednessGuide,
  getDatasetRegistry: () => DATASET_REGISTRY,
  async fetchLiveWeather(lat: number, lng: number, signal?: AbortSignal): Promise<LiveWeatherData> {
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      throw new Error('Invalid coordinates supplied for live weather query.');
    }
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
      lat.toFixed(4)
    )}&longitude=${encodeURIComponent(
      lng.toFixed(4)
    )}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`;

    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`Open-Meteo HTTP ${response.status}`);
    }
    const data = await response.json();
    const cur = data?.current;
    if (
      !cur ||
      !Number.isFinite(cur.temperature_2m) ||
      !Number.isFinite(cur.relative_humidity_2m) ||
      !Number.isFinite(cur.precipitation) ||
      !Number.isFinite(cur.wind_speed_10m)
    ) {
      throw new Error('Open-Meteo returned incomplete current weather data.');
    }

    return {
      temperatureC: Number(cur.temperature_2m),
      humidityPct: Number(cur.relative_humidity_2m),
      precipitationMm: Number(cur.precipitation),
      windSpeedKmh: Number(cur.wind_speed_10m),
      weatherCode: Number.isFinite(cur.weather_code) ? Number(cur.weather_code) : 0,
      observedAt: typeof cur.time === 'string' ? cur.time : new Date().toISOString(),
      latitude: Number.isFinite(data.latitude) ? Number(data.latitude) : lat,
      longitude: Number.isFinite(data.longitude) ? Number(data.longitude) : lng,
      timezone: typeof data.timezone === 'string' ? data.timezone : 'UTC',
    };
  },
};

export const WEATHER_CACHE_KEY_PREFIX = 'ecovia_weather_cache_v1_';
export const DEFAULT_WEATHER_TTL_MS = 15 * 60 * 1000; // 15 minutes

export type WeatherCacheSource = 'live' | 'cache' | 'offline-cache';

export interface CachedWeatherResult {
  data: LiveWeatherData;
  source: WeatherCacheSource;
  fetchedAt: number;
  ageMinutes: number;
  isStale: boolean;
}

interface StoredWeatherEntry {
  data: LiveWeatherData;
  fetchedAt: number;
}

function makeWeatherCacheKey(lat: number, lng: number, scopeKey?: string): string {
  const safeScope = scopeKey
    ? scopeKey.toLowerCase().replace(/[^a-z0-9_-]/g, '_')
    : `${lat.toFixed(2)}_${lng.toFixed(2)}`;
  return `${WEATHER_CACHE_KEY_PREFIX}${safeScope}`;
}

function isValidWeatherPayload(obj: unknown): obj is LiveWeatherData {
  if (!obj || typeof obj !== 'object') return false;
  const w = obj as Partial<LiveWeatherData>;
  return (
    Number.isFinite(w.temperatureC) &&
    Number.isFinite(w.humidityPct) &&
    Number.isFinite(w.precipitationMm) &&
    Number.isFinite(w.windSpeedKmh) &&
    typeof w.observedAt === 'string' &&
    typeof w.timezone === 'string'
  );
}

export function readWeatherCache(
  lat: number,
  lng: number,
  scopeKey?: string
): StoredWeatherEntry | null {
  try {
    const raw = window.localStorage.getItem(makeWeatherCacheKey(lat, lng, scopeKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredWeatherEntry>;
    if (
      !parsed ||
      typeof parsed.fetchedAt !== 'number' ||
      !Number.isFinite(parsed.fetchedAt) ||
      !isValidWeatherPayload(parsed.data)
    ) {
      return null;
    }
    return { data: parsed.data, fetchedAt: parsed.fetchedAt };
  } catch {
    return null;
  }
}

export function writeWeatherCache(
  lat: number,
  lng: number,
  data: LiveWeatherData,
  scopeKey?: string
): void {
  try {
    const entry: StoredWeatherEntry = { data, fetchedAt: Date.now() };
    window.localStorage.setItem(
      makeWeatherCacheKey(lat, lng, scopeKey),
      JSON.stringify(entry)
    );
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export async function fetchLiveWeatherWithCache(
  lat: number,
  lng: number,
  options: {
    scopeKey?: string;
    forceRefresh?: boolean;
    ttlMs?: number;
    signal?: AbortSignal;
  } = {}
): Promise<CachedWeatherResult> {
  const {
    scopeKey,
    forceRefresh = false,
    ttlMs = DEFAULT_WEATHER_TTL_MS,
    signal,
  } = options;

  const cached = readWeatherCache(lat, lng, scopeKey);
  const now = Date.now();
  const cachedAgeMs = cached ? Math.max(0, now - cached.fetchedAt) : Infinity;

  if (!forceRefresh && cached && cachedAgeMs < ttlMs) {
    return {
      data: cached.data,
      source: 'cache',
      fetchedAt: cached.fetchedAt,
      ageMinutes: Math.floor(cachedAgeMs / 60000),
      isStale: false,
    };
  }

  try {
    const live = await localClimateDataProvider.fetchLiveWeather(lat, lng, signal);
    const fetchedAt = Date.now();
    writeWeatherCache(lat, lng, live, scopeKey);
    return {
      data: live,
      source: 'live',
      fetchedAt,
      ageMinutes: 0,
      isStale: false,
    };
  } catch (err) {
    if (signal?.aborted) throw err;
    if (cached) {
      return {
        data: cached.data,
        source: 'offline-cache',
        fetchedAt: cached.fetchedAt,
        ageMinutes: Math.floor(Math.max(0, Date.now() - cached.fetchedAt) / 60000),
        isStale: true,
      };
    }
    throw err;
  }
}

export { ROLE_OPTIONS };

export function getHazardColor(hazard: HazardType, isDark = false): string {
  if (hazard === 'heat') return isDark ? '#E48562' : '#C05633';
  if (hazard === 'flood') return isDark ? '#6BA7CC' : '#2B5B78';
  if (hazard === 'cyclone') return isDark ? '#62B4AF' : '#265C5E';
  return isDark ? '#E2B355' : '#A7741D';
}

export function getHazardLabel(hazard: HazardType): string {
  if (hazard === 'heat') return 'Heat';
  if (hazard === 'flood') return 'Flood';
  if (hazard === 'cyclone') return 'Cyclone';
  return 'Drought';
}

export function getFacilityTypeLabel(type: FacilityRecord['type']): string {
  switch (type) {
    case 'hospital':
      return 'Health Facility';
    case 'school':
      return 'School / Campus';
    case 'water':
      return 'Water Infrastructure';
    case 'shelter':
      return 'Relief / Community Hall';
    case 'transit':
      return 'Transit Hub';
    case 'civic':
      return 'Civic Office';
  }
}

export function formatCoord(value: number, axis: 'lat' | 'lng'): string {
  const dir = axis === 'lat' ? (value >= 0 ? 'N' : 'S') : value >= 0 ? 'E' : 'W';
  return `${Math.abs(value).toFixed(4)}° ${dir}`;
}
