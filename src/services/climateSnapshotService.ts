import { localClimateDataProvider } from '../data/dataProvider';
import type { DistrictRecord } from '../types/climate';

export interface ClimateSnapshotDistrict {
  id: string;
  name: string;
  state: string;
  center: { lat: number; lng: number };
}

export interface ClimateSnapshot {
  is_authoritative: false;
  generated_at: string;
  districts: ClimateSnapshotDistrict[];
}

export type ClimateSnapshotResult =
  | { source: 'api'; snapshot: ClimateSnapshot; districts: DistrictRecord[] }
  | { source: 'static-fallback'; snapshot: null; districts: DistrictRecord[] };

const SNAPSHOT_TIMEOUT_MS = 6000;

function isClimateSnapshot(value: unknown): value is ClimateSnapshot {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<ClimateSnapshot>;
  return (
    v.is_authoritative === false &&
    typeof v.generated_at === 'string' &&
    Array.isArray(v.districts)
  );
}

/**
 * Fetches /api/climate-snapshot. Any network, HTTP, or shape failure falls
 * back to the bundled src/data records so the UI never loses its baseline.
 */
export async function loadClimateSnapshot(signal?: AbortSignal): Promise<ClimateSnapshotResult> {
  const districts = localClimateDataProvider.getDistricts();
  const timeout = AbortSignal.timeout(SNAPSHOT_TIMEOUT_MS);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  try {
    const res = await fetch('/api/climate-snapshot', {
      signal: combined,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json: unknown = await res.json();
    if (!isClimateSnapshot(json)) throw new Error('Unexpected snapshot shape');
    return { source: 'api', snapshot: json, districts };
  } catch {
    return { source: 'static-fallback', snapshot: null, districts };
  }
}
