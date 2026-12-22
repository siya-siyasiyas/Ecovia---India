import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GdacsAlertEvent, LatLngTuple } from '../types/climate';
import {
  DEFAULT_CYCLONE_THRESHOLD_KM,
  DEFAULT_OTHER_ALERT_THRESHOLD_KM,
} from '../data/cycloneData';
import {
  clearSnoozedAlerts,
  fetchCycloneFeed,
  getProximityAlerts,
  readCachedCycloneFeed,
  readSnoozedAlertIds,
  snoozeAlertId,
  type CycloneFeedEvent,
  type CycloneFeedSource,
  type ProximityAlert,
} from '../services/cycloneFeedAdapter';

interface UseCycloneFeedOptions {
  referenceCoord: LatLngTuple;
  cycloneThresholdKm?: number;
  otherThresholdKm?: number;
  autoFetch?: boolean;
}

export interface UseCycloneFeedResult {
  cyclones: CycloneFeedEvent[];
  alerts: GdacsAlertEvent[];
  allInRangeAlerts: ProximityAlert[];
  proximityAlerts: ProximityAlert[];
  snoozedInRangeCount: number;
  source: CycloneFeedSource | null;
  cacheAgeMinutes: number;
  fetchedAt: number | null;
  loading: boolean;
  errorMessage: string | null;
  snoozedIds: Record<string, number>;
  refresh: (force?: boolean) => void;
  snoozeAlert: (eventId: string, durationMs?: number) => void;
  unmuteAll: () => void;
}

export function useCycloneFeed({
  referenceCoord,
  cycloneThresholdKm = DEFAULT_CYCLONE_THRESHOLD_KM,
  otherThresholdKm = DEFAULT_OTHER_ALERT_THRESHOLD_KM,
  autoFetch = true,
}: UseCycloneFeedOptions): UseCycloneFeedResult {
  const [cyclones, setCyclones] = useState<CycloneFeedEvent[]>([]);
  const [alerts, setAlerts] = useState<GdacsAlertEvent[]>([]);
  const [source, setSource] = useState<CycloneFeedSource | null>(null);
  const [cacheAgeMinutes, setCacheAgeMinutes] = useState<number>(0);
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [snoozedIds, setSnoozedIds] = useState<Record<string, number>>(() =>
    readSnoozedAlertIds()
  );

  const abortRef = useRef<AbortController | null>(null);

  const refresh = useCallback((force = true) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    if (!force) {
      const cached = readCachedCycloneFeed();
      if (cached) {
        setCyclones(cached.cyclones);
        setAlerts(cached.alerts);
        setSource('cached');
        setCacheAgeMinutes(cached.cacheAgeMinutes);
        setFetchedAt(cached.fetchedAt);
        if (!cached.isStale) {
          setLoading(false);
          setErrorMessage(null);
          return;
        }
      }
    }

    setLoading(true);
    setErrorMessage(null);

    fetchCycloneFeed({ forceRefresh: force, signal: controller.signal })
      .then((res) => {
        if (controller.signal.aborted) return;
        setCyclones(res.cyclones);
        setAlerts(res.alerts);
        setSource(res.source);
        setCacheAgeMinutes(res.cacheAgeMinutes);
        setFetchedAt(res.fetchedAt);
        setErrorMessage(res.errorMessage ?? null);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setErrorMessage(err instanceof Error ? err.message : 'Unable to fetch cyclone feed');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!autoFetch) return;
    refresh(false);
    return () => {
      abortRef.current?.abort();
    };
  }, [autoFetch, refresh]);

  const snoozeAlert = useCallback((eventId: string, durationMs?: number) => {
    setSnoozedIds(snoozeAlertId(eventId, durationMs));
  }, []);

  const unmuteAll = useCallback(() => {
    setSnoozedIds(clearSnoozedAlerts());
  }, []);

  // All real live events within range (ignoring snooze) so we can show restore option
  const allInRangeAlerts = useMemo(
    () =>
      getProximityAlerts({
        cyclones,
        alerts,
        referenceCoord,
        cycloneThresholdKm,
        otherThresholdKm,
        snoozedIds: {},
      }),
    [cyclones, alerts, referenceCoord.lat, referenceCoord.lng, cycloneThresholdKm, otherThresholdKm]
  );

  // Non-snoozed proximity alerts automatically recomputed when GPS/city/feed changes
  const proximityAlerts = useMemo(
    () =>
      getProximityAlerts({
        cyclones,
        alerts,
        referenceCoord,
        cycloneThresholdKm,
        otherThresholdKm,
        snoozedIds,
      }),
    [
      cyclones,
      alerts,
      referenceCoord.lat,
      referenceCoord.lng,
      cycloneThresholdKm,
      otherThresholdKm,
      snoozedIds,
    ]
  );

  const snoozedInRangeCount = Math.max(0, allInRangeAlerts.length - proximityAlerts.length);

  return {
    cyclones,
    alerts,
    allInRangeAlerts,
    proximityAlerts,
    snoozedInRangeCount,
    source,
    cacheAgeMinutes,
    fetchedAt,
    loading,
    errorMessage,
    snoozedIds,
    refresh,
    snoozeAlert,
    unmuteAll,
  };
}
