import type {
  CycloneEvent,
  DisasterFeedSource,
  GdacsAlertEvent,
  LatLngTuple,
} from '../types/climate';
import {
  DEFAULT_CYCLONE_THRESHOLD_KM,
  DEFAULT_DISASTER_TTL_MS,
  DEFAULT_OTHER_ALERT_THRESHOLD_KM,
  fetchGdacsDisasterFeedWithCache,
  haversineKm,
  IMD_RSMC_URL,
  muteAlertEvent,
  readDisasterCache,
  readMutedAlerts,
  unmuteAllAlerts,
} from '../data/cycloneData';
import { bearingToCardinal, computeBearingDeg } from '../components/Map/CompassWidget';
import {
  isVerifiedOfficialAlert,
  resolveAlertWindowKey,
  type AlertWindowKey,
  type OfficialSourceCode,
} from '../config/alertWindows';

export type CycloneFeedSource = 'live' | 'cached' | 'offline';

export interface CycloneTrackPointItem {
  lat: number;
  lng: number;
  timestamp: string;
  windKmh?: number;
  category?: string;
  kind: 'past' | 'current' | 'forecast';
}

export interface CycloneFeedEvent extends CycloneEvent {
  isPotentialFormation: boolean;
  maxWindKmh: number;
  trackPoints: CycloneTrackPointItem[];
  gdacsUrl: string;
  imdRsmcUrl: string;
  verifiedSource?: OfficialSourceCode;
  verifiedAt?: string;
  alertWindowKey: AlertWindowKey;
}

export interface ProximityAlert {
  id: string;
  kind: 'cyclone' | 'other';
  eventType: string;
  name: string;
  basin?: string;
  severity: string;
  distanceKm: number;
  bearingDeg: number;
  bearingCardinal: string;
  coordinates: LatLngTuple;
  timestamp: string;
  gdacsUrl: string;
  imdRsmcUrl?: string;
  verifiedSource: OfficialSourceCode;
  verifiedAt: string;
  alertWindowKey: AlertWindowKey | null;
  cyclone?: CycloneFeedEvent;
  alert?: GdacsAlertEvent;
}

export interface CycloneFeedResponse {
  cyclones: CycloneFeedEvent[];
  alerts: GdacsAlertEvent[];
  source: CycloneFeedSource;
  fetchedAt: number;
  cacheAgeMinutes: number;
  isStale: boolean;
  errorMessage?: string;
}

function mapSource(src: DisasterFeedSource, hasCachedData: boolean): CycloneFeedSource {
  if (src === 'live') return 'live';
  if (src === 'cache') return 'cached';
  return hasCachedData ? 'offline' : 'offline';
}

export function adaptCycloneEvent(event: CycloneEvent): CycloneFeedEvent {
  const isOfficial = !event.isIllustrative && event.source === 'gdacs' && Boolean(event.timestamp);
  const windowKey =
    resolveAlertWindowKey('cyclone', {
      isPotentialFormation: event.kind === 'potential_formation',
      alertLevel: event.alertLevel,
    }) ?? 'cyclone_warning';

  return {
    ...event,
    isPotentialFormation: event.kind === 'potential_formation',
    maxWindKmh: event.windSpeedKmh,
    trackPoints: event.track,
    gdacsUrl: event.advisoryUrl || 'https://www.gdacs.org/',
    imdRsmcUrl: IMD_RSMC_URL,
    verifiedSource: isOfficial ? 'GDACS' : undefined,
    verifiedAt: isOfficial ? event.timestamp : undefined,
    alertWindowKey: windowKey,
  };
}

export function readCachedCycloneFeed(): CycloneFeedResponse | null {
  const cached = readDisasterCache();
  if (!cached) return null;
  const ageMs = Math.max(0, Date.now() - cached.fetchedAt);
  return {
    cyclones: cached.cyclones.map(adaptCycloneEvent),
    alerts: cached.alerts,
    source: 'cached',
    fetchedAt: cached.fetchedAt,
    cacheAgeMinutes: Math.floor(ageMs / 60000),
    isStale: ageMs >= DEFAULT_DISASTER_TTL_MS,
  };
}

/**
 * Adapter wrapping GDACS GeoJSON advisory fetch with 15-minute localStorage
 * caching and offline fallback. Strictly never injects fake active alerts.
 */
export async function fetchCycloneFeed(
  options: {
    forceRefresh?: boolean;
    ttlMs?: number;
    signal?: AbortSignal;
  } = {}
): Promise<CycloneFeedResponse> {
  const hadCache = readDisasterCache() !== null;
  const res = await fetchGdacsDisasterFeedWithCache(options);
  return {
    cyclones: res.cyclones.map(adaptCycloneEvent),
    alerts: res.alerts,
    source: mapSource(res.source, hadCache),
    fetchedAt: res.fetchedAt,
    cacheAgeMinutes: res.ageMinutes,
    isStale: res.isStale,
    errorMessage: res.errorMessage,
  };
}

/**
 * Compute sorted proximity alerts from real live (non-illustrative) events
 * against a reference coordinate (user GPS/pin or active city center).
 */
export function getProximityAlerts(params: {
  cyclones: CycloneFeedEvent[];
  alerts: GdacsAlertEvent[];
  referenceCoord: LatLngTuple;
  cycloneThresholdKm?: number;
  otherThresholdKm?: number;
  snoozedIds?: Record<string, number>;
}): ProximityAlert[] {
  const {
    cyclones,
    alerts,
    referenceCoord,
    cycloneThresholdKm = DEFAULT_CYCLONE_THRESHOLD_KM,
    otherThresholdKm = DEFAULT_OTHER_ALERT_THRESHOLD_KM,
    snoozedIds = {},
  } = params;

  const now = Date.now();
  const results: ProximityAlert[] = [];

  for (const c of cyclones) {
    // STRICT GATE: quarantine any event without explicit official source + verifiedAt
    if (
      !isVerifiedOfficialAlert({
        verifiedSource: c.verifiedSource,
        verifiedAt: c.verifiedAt,
        isIllustrative: c.isIllustrative,
      })
    ) {
      continue;
    }
    if ((snoozedIds[c.id] ?? 0) > now) continue;

    const distanceKm = haversineKm(
      referenceCoord.lat,
      referenceCoord.lng,
      c.coordinates.lat,
      c.coordinates.lng
    );
    if (distanceKm <= cycloneThresholdKm) {
      const bearingDeg = computeBearingDeg(
        referenceCoord.lat,
        referenceCoord.lng,
        c.coordinates.lat,
        c.coordinates.lng
      );
      results.push({
        id: c.id,
        kind: 'cyclone',
        eventType: c.isPotentialFormation ? 'WATCH' : 'TC',
        name: c.name,
        basin: c.basin,
        severity: c.category,
        distanceKm,
        bearingDeg,
        bearingCardinal: bearingToCardinal(bearingDeg),
        coordinates: c.coordinates,
        timestamp: c.timestamp,
        gdacsUrl: c.gdacsUrl,
        imdRsmcUrl: c.imdRsmcUrl,
        verifiedSource: c.verifiedSource!,
        verifiedAt: c.verifiedAt!,
        alertWindowKey: c.alertWindowKey,
        cyclone: c,
      });
    }
  }

  for (const a of alerts) {
    const candidateSource: OfficialSourceCode | undefined =
      !a.isIllustrative && Boolean(a.timestamp) ? 'GDACS' : undefined;
    if (
      !isVerifiedOfficialAlert({
        verifiedSource: candidateSource,
        verifiedAt: a.timestamp,
        isIllustrative: a.isIllustrative,
      })
    ) {
      continue;
    }
    if ((snoozedIds[a.id] ?? 0) > now) continue;

    const distanceKm = haversineKm(
      referenceCoord.lat,
      referenceCoord.lng,
      a.coordinates.lat,
      a.coordinates.lng
    );
    if (distanceKm <= otherThresholdKm) {
      const bearingDeg = computeBearingDeg(
        referenceCoord.lat,
        referenceCoord.lng,
        a.coordinates.lat,
        a.coordinates.lng
      );
      const alertWindowKey =
        a.eventType === 'FL'
          ? resolveAlertWindowKey('flood', { alertLevel: a.alertLevel })
          : a.eventType === 'TC'
          ? resolveAlertWindowKey('cyclone', { alertLevel: a.alertLevel })
          : null;
      results.push({
        id: a.id,
        kind: 'other',
        eventType: a.eventType,
        name: a.name,
        severity: a.severityText || a.alertLevel,
        distanceKm,
        bearingDeg,
        bearingCardinal: bearingToCardinal(bearingDeg),
        coordinates: a.coordinates,
        timestamp: a.timestamp,
        gdacsUrl: a.url,
        verifiedSource: candidateSource!,
        verifiedAt: a.timestamp,
        alertWindowKey,
        alert: a,
      });
    }
  }

  return results.sort((a, b) => a.distanceKm - b.distanceKm);
}

export function readSnoozedAlertIds(): Record<string, number> {
  return readMutedAlerts();
}

export function snoozeAlertId(
  eventId: string,
  durationMs = 2 * 60 * 60 * 1000
): Record<string, number> {
  return muteAlertEvent(eventId, durationMs);
}

export function clearSnoozedAlerts(): Record<string, number> {
  return unmuteAllAlerts();
}
