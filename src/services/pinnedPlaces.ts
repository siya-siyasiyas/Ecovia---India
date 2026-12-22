import type {
  CycloneEvent,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LiveWeatherData,
  PinRiskTier,
  PinSource,
  PinType,
  PinnedPlace,
  UserRole,
} from '../types/climate';
import { haversineKm } from '../data/cycloneData';
import { isValidLatLng, type WeatherCacheSource } from '../data/dataProvider';
import {
  bearingToCardinal,
  computeBearingDeg,
} from '../components/Map/CompassWidget';

export const PINNED_PLACES_STORAGE_KEY = 'ecovia_pinned_places_v1';
export const ACTIVE_PIN_STORAGE_KEY = 'ecovia_active_pin_id_v1';
export const MAX_PINNED_PLACES = 6;

export const PIN_TYPE_TO_ROLE: Record<PinType, UserRole> = {
  home: 'household',
  school: 'school_admin',
  workplace: 'municipal_planner',
};

export function createPinId(): string {
  return `pin_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function isValidPinType(value: unknown): value is PinType {
  return value === 'home' || value === 'school' || value === 'workplace';
}

export function isValidPinSource(value: unknown): value is PinSource {
  return value === 'gps' || value === 'map' || value === 'city';
}

export function readPinnedPlaces(): PinnedPlace[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PINNED_PLACES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is PinnedPlace => {
        if (!item || typeof item !== 'object') return false;
        const p = item as Partial<PinnedPlace>;
        return (
          typeof p.id === 'string' &&
          p.id.length > 0 &&
          isValidPinType(p.type) &&
          typeof p.label === 'string' &&
          p.label.trim().length > 0 &&
          isValidLatLng(p.coordinates) &&
          isValidPinSource(p.source) &&
          typeof p.createdAt === 'number' &&
          Number.isFinite(p.createdAt)
        );
      })
      .slice(0, MAX_PINNED_PLACES);
  } catch {
    return [];
  }
}

export function writePinnedPlaces(pins: PinnedPlace[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      PINNED_PLACES_STORAGE_KEY,
      JSON.stringify(pins.slice(0, MAX_PINNED_PLACES))
    );
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

export function readActivePinId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_PIN_STORAGE_KEY);
    return raw && raw.length > 0 ? raw : null;
  } catch {
    return null;
  }
}

export function writeActivePinId(id: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (id) {
      window.localStorage.setItem(ACTIVE_PIN_STORAGE_KEY, id);
    } else {
      window.localStorage.removeItem(ACTIVE_PIN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function findNearestDistrict(
  coord: { lat: number; lng: number },
  districts: DistrictRecord[]
): DistrictRecord | null {
  if (districts.length === 0) return null;
  let best = districts[0];
  let bestDist = Infinity;
  for (const d of districts) {
    if (!isValidLatLng(d.center)) continue;
    const km = haversineKm(coord.lat, coord.lng, d.center.lat, d.center.lng);
    if (km < bestDist) {
      bestDist = km;
      best = d;
    }
  }
  return best;
}

export interface SpatialBearingTarget<T> {
  item: T;
  distanceKm: number;
  bearingDeg: number;
  cardinal: string;
}

export interface PinDailyRiskAssessment {
  riskTier: PinRiskTier;
  riskScore: number; // 0..100 illustrative composite
  telemetrySource: WeatherCacheSource | 'baseline';
  hasLiveCycloneInRange: boolean;
  nearestDistrict: DistrictRecord | null;
  nearestFacility: SpatialBearingTarget<FacilityRecord> | null;
  nearestCyclone: SpatialBearingTarget<CycloneEvent> | null;
  nearestBottleneck: SpatialBearingTarget<FacilityRecord> | null;
}

export function evaluatePinDailyRisk(params: {
  pin: PinnedPlace;
  activeHazard: HazardType;
  districts: DistrictRecord[];
  facilities: FacilityRecord[];
  cyclones: CycloneEvent[];
  cycloneThresholdKm: number;
  weather: LiveWeatherData | null;
  weatherSource: WeatherCacheSource | null;
}): PinDailyRiskAssessment {
  const {
    pin,
    activeHazard,
    districts,
    facilities,
    cyclones,
    cycloneThresholdKm,
    weather,
    weatherSource,
  } = params;

  const { lat, lng } = pin.coordinates;
  const nearestDistrict =
    (pin.districtId && districts.find((d) => d.id === pin.districtId)) ||
    findNearestDistrict(pin.coordinates, districts);

  // Nearest monitored facility
  let nearestFacility: SpatialBearingTarget<FacilityRecord> | null = null;
  for (const f of facilities) {
    if (!isValidLatLng(f.coordinates)) continue;
    const d = haversineKm(lat, lng, f.coordinates.lat, f.coordinates.lng);
    if (!nearestFacility || d < nearestFacility.distanceKm) {
      const bearingDeg = computeBearingDeg(lat, lng, f.coordinates.lat, f.coordinates.lng);
      nearestFacility = {
        item: f,
        distanceKm: d,
        bearingDeg,
        cardinal: bearingToCardinal(bearingDeg),
      };
    }
  }

  // Nearest route-only access bottleneck for active hazard
  let nearestBottleneck: SpatialBearingTarget<FacilityRecord> | null = null;
  for (const f of facilities) {
    if (!isValidLatLng(f.coordinates)) continue;
    const exp = f.exposure[activeHazard];
    const isRouteOnly =
      exp.directExposure === 'outside' && exp.routeExposure !== 'outside';
    if (!isRouteOnly) continue;
    const d = haversineKm(lat, lng, f.coordinates.lat, f.coordinates.lng);
    if (!nearestBottleneck || d < nearestBottleneck.distanceKm) {
      const bearingDeg = computeBearingDeg(lat, lng, f.coordinates.lat, f.coordinates.lng);
      nearestBottleneck = {
        item: f,
        distanceKm: d,
        bearingDeg,
        cardinal: bearingToCardinal(bearingDeg),
      };
    }
  }

  // Nearest cyclone / formation (prefer real live systems if any exist)
  const livePool = cyclones.filter((c) => !c.isIllustrative && isValidLatLng(c.coordinates));
  const pool =
    livePool.length > 0
      ? livePool
      : cyclones.filter((c) => isValidLatLng(c.coordinates));

  let nearestCyclone: SpatialBearingTarget<CycloneEvent> | null = null;
  for (const c of pool) {
    const d = haversineKm(lat, lng, c.coordinates.lat, c.coordinates.lng);
    if (!nearestCyclone || d < nearestCyclone.distanceKm) {
      const bearingDeg = computeBearingDeg(lat, lng, c.coordinates.lat, c.coordinates.lng);
      nearestCyclone = {
        item: c,
        distanceKm: d,
        bearingDeg,
        cardinal: bearingToCardinal(bearingDeg),
      };
    }
  }

  const hasLiveCycloneInRange = Boolean(
    livePool.some(
      (c) =>
        haversineKm(lat, lng, c.coordinates.lat, c.coordinates.lng) <=
        cycloneThresholdKm
    )
  );

  // Determine transparent composite risk tier backed by live/cached telemetry when available
  let score = 25;
  const distMeta = nearestDistrict?.hazards[activeHazard];

  if (activeHazard === 'heat') {
    if (weather) {
      if (weather.temperatureC >= 42) score = 88;
      else if (weather.temperatureC >= 38) score = 70;
      else if (weather.temperatureC >= 34) score = 48;
      else score = 24;
      if (weather.humidityPct >= 65 && weather.temperatureC >= 32) score += 10;
    } else if (distMeta) {
      score =
        distMeta.indicatorValue >= 41
          ? 78
          : distMeta.indicatorValue >= 37
          ? 56
          : 34;
    }
  } else if (activeHazard === 'flood') {
    if (weather) {
      if (weather.precipitationMm >= 20) score = 86;
      else if (weather.precipitationMm >= 6) score = 68;
      else if (weather.precipitationMm >= 1) score = 46;
      else score = 22;
      if (weather.windSpeedKmh >= 35) score += 8;
    } else if (distMeta) {
      score =
        distMeta.indicatorValue >= 220
          ? 72
          : distMeta.indicatorValue >= 120
          ? 52
          : 30;
    }
  } else if (activeHazard === 'drought') {
    if (distMeta) {
      // Lower moisture index = higher drought pressure
      score =
        distMeta.indicatorValue <= -0.8
          ? 78
          : distMeta.indicatorValue <= -0.3
          ? 58
          : distMeta.indicatorValue <= 0.1
          ? 38
          : 22;
    }
    if (weather && weather.precipitationMm === 0 && weather.humidityPct < 35) {
      score += 10;
    }
  } else if (activeHazard === 'cyclone') {
    if (hasLiveCycloneInRange && nearestCyclone && !nearestCyclone.item.isIllustrative) {
      score =
        nearestCyclone.distanceKm <= 250
          ? 92
          : nearestCyclone.distanceKm <= cycloneThresholdKm
          ? 76
          : 54;
    } else if (weather && weather.windSpeedKmh >= 45) {
      score = 68;
    } else if (weather && weather.windSpeedKmh >= 28) {
      score = 46;
    } else if (distMeta) {
      score = distMeta.indicatorValue >= 6.5 ? 55 : distMeta.indicatorValue >= 4 ? 38 : 22;
    }
  }

  // Slight proximity modifier if a route-only bottleneck sits very close (< 8 km)
  if (nearestBottleneck && nearestBottleneck.distanceKm <= 8) {
    score = Math.min(100, score + 8);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  const riskTier: PinRiskTier =
    score >= 76
      ? 'high'
      : score >= 55
      ? 'elevated'
      : score >= 35
      ? 'moderate'
      : 'low';

  const telemetrySource: WeatherCacheSource | 'baseline' =
    activeHazard === 'cyclone' && hasLiveCycloneInRange
      ? 'live'
      : weather && weatherSource
      ? weatherSource
      : 'baseline';

  return {
    riskTier,
    riskScore: score,
    telemetrySource,
    hasLiveCycloneInRange,
    nearestDistrict,
    nearestFacility,
    nearestCyclone,
    nearestBottleneck,
  };
}
