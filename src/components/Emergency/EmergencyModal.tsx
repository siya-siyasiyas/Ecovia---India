import { useEffect, useMemo, useState } from 'react';
import L from 'leaflet';
import {
  Circle,
  MapContainer,
  Marker,
  Pane,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  Crosshair,
  Droplets,
  ExternalLink,
  Flame,
  HelpCircle,
  Loader2,
  MapPin,
  Megaphone,
  Navigation,
  PhoneCall,
  Satellite,
  ShieldAlert,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import type {
  CycloneEvent,
  DistrictRecord,
  FacilityRecord,
  FacilityType,
  HazardType,
  LatLngTuple,
  UserRole,
} from '../../types/climate';
import {
  computeDistrictMetrics,
  formatCoord,
  isValidLatLng,
} from '../../data/dataProvider';
import { formatDistanceKm, IMD_RSMC_URL } from '../../data/cycloneData';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  localizeCity,
  localizeFacilityName,
  localizeSampleSystem,
  localizeState,
} from '../../i18n/placeTranslations';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { AnnouncementGenerator } from '../Common/AnnouncementGenerator';
import {
  bearingToCardinal,
  CompassWidget,
  computeBearingDeg,
} from '../Map/CompassWidget';

export type EmergencyType = 'heat' | 'flood' | 'drought' | 'cyclone' | 'other';

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
  districts: DistrictRecord[];
  allFacilities: FacilityRecord[];
  activeDistrict: DistrictRecord;
  activeHazard: HazardType;
  activeRole: UserRole;
  isDark: boolean;
  onViewFacilityOnMap: (facilityId: string, hazard?: HazardType) => void;
  liveCyclones?: CycloneEvent[];
  mapCyclones?: CycloneEvent[];
  cycloneThresholdKm?: number;
  onUserCoordChange?: (coord: LatLngTuple | null) => void;
  initialCoord?: LatLngTuple | null;
  initialStep?: 1 | 2 | 3;
  initialEmergencyType?: EmergencyType;
  initialLaunchToken?: number;
  onOpenAssistant?: () => void;
}

const PRIORITY_TYPES: Record<EmergencyType, FacilityType[]> = {
  heat: ['hospital', 'shelter', 'school'],
  flood: ['shelter', 'hospital', 'school'],
  drought: ['water', 'shelter', 'civic'],
  cyclone: ['shelter', 'hospital', 'civic'],
  other: ['hospital', 'shelter', 'civic'],
};

const FACILITY_RANK: Record<EmergencyType, Record<FacilityType, number>> = {
  heat: { hospital: 0, shelter: 1, school: 2, water: 3, civic: 4, transit: 5 },
  flood: { shelter: 0, hospital: 1, school: 2, civic: 3, transit: 4, water: 5 },
  drought: { water: 0, shelter: 1, civic: 2, hospital: 3, school: 4, transit: 5 },
  cyclone: { shelter: 0, hospital: 1, civic: 2, school: 3, water: 4, transit: 5 },
  other: { hospital: 0, shelter: 1, civic: 2, school: 3, water: 4, transit: 5 },
};

function getNasaGibsDate(): string {
  const dt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
  return dt.toISOString().slice(0, 10);
}

function haversineKm(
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

function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  if (km < 10) return `${km.toFixed(2)} km`;
  if (km < 100) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

function createUserPinIcon(): L.DivIcon {
  return L.divIcon({
    className: 'ecovia-emergency-user-pin',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    html: `<div style="width:20px;height:20px;border-radius:2px;background:#C05633;border:2.5px solid #FAF8F2;box-shadow:0 0 0 4px rgba(192,86,51,0.32),0 3px 10px rgba(0,0,0,0.4);transform:rotate(45deg);display:flex;align-items:center;justify-content:center;"><span style="width:6px;height:6px;background:#FAF8F2;display:block;"></span></div>`,
  });
}

function createRefFacilityDot(isDark: boolean): L.DivIcon {
  return L.divIcon({
    className: 'ecovia-emergency-ref-dot',
    iconSize: [10, 10],
    iconAnchor: [5, 5],
    html: `<div style="width:8px;height:8px;background:${
      isDark ? '#A8B6A0' : '#183D35'
    };border:1.5px solid ${
      isDark ? '#0E1614' : '#FAF8F2'
    };border-radius:1px;opacity:0.85;"></div>`,
  });
}

interface MiniMapEventsProps {
  center: { lat: number; lng: number };
  zoom: number;
  onPickLocation: (lat: number, lng: number) => void;
}

function MiniMapController({ center, zoom, onPickLocation }: MiniMapEventsProps) {
  const map = useMap();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    map.setView([center.lat, center.lng], zoom, { animate: true, duration: 0.35 });
  }, [center.lat, center.lng, zoom, map]);

  useMapEvents({
    click(e) {
      onPickLocation(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

export function EmergencyModal({
  open,
  onClose,
  districts,
  allFacilities,
  activeDistrict,
  activeHazard,
  activeRole,
  isDark,
  onViewFacilityOnMap,
  liveCyclones = [],
  mapCyclones = [],
  cycloneThresholdKm = 500,
  onUserCoordChange,
  initialCoord = null,
  initialStep,
  initialEmergencyType,
  initialLaunchToken = 0,
  onOpenAssistant,
}: EmergencyModalProps) {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [emergencyType, setEmergencyType] = useState<EmergencyType>('heat');
  const [userCoord, setUserCoord] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [mapView, setMapView] = useState<{ lat: number; lng: number; zoom: number }>({
    lat: activeDistrict.center.lat,
    lng: activeDistrict.center.lng,
    zoom: activeDistrict.id === 'all-india' ? 5 : 11,
  });
  const [gpsStatus, setGpsStatus] = useState<
    'idle' | 'loading' | 'ready' | 'denied' | 'unavailable'
  >('idle');
  const [useSatellite, setUseSatellite] = useState(false);
  const [sortMode, setSortMode] = useState<'priority' | 'nearest'>('priority');
  const [selectedCityId, setSelectedCityId] = useState('');
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [compassMode, setCompassMode] = useState<'auto' | 'facility' | 'cyclone'>('auto');
  const [pendingExternalRef, setPendingExternalRef] = useState<{
    name: string;
    url: string;
  } | null>(null);

  const gibsDate = useMemo(() => getNasaGibsDate(), []);
  const gibsTileUrl = `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${gibsDate}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;
  const userIcon = useMemo(() => createUserPinIcon(), []);
  const refDotIcon = useMemo(() => createRefFacilityDot(isDark), [isDark]);

  // Reset initial map view when modal opens
  useEffect(() => {
    if (!open) return;
    setMapView({
      lat: userCoord ? userCoord.lat : activeDistrict.center.lat,
      lng: userCoord ? userCoord.lng : activeDistrict.center.lng,
      zoom: userCoord ? 12 : activeDistrict.id === 'all-india' ? 5 : 11,
    });
  }, [open, activeDistrict.id, activeDistrict.center.lat, activeDistrict.center.lng]);

  // Apply direct launch from a pinned place's "Open Emergency Directions" button
  useEffect(() => {
    if (!open || !initialLaunchToken || !initialCoord) return;
    setUserCoord(initialCoord);
    setMapView({ lat: initialCoord.lat, lng: initialCoord.lng, zoom: 12 });
    setGpsStatus('ready');
    setSelectedTargetId(null);
    setCompassMode(initialEmergencyType === 'cyclone' ? 'auto' : 'facility');
    if (initialEmergencyType) setEmergencyType(initialEmergencyType);
    if (initialStep) setStep(initialStep);
  }, [open, initialLaunchToken, initialCoord, initialEmergencyType, initialStep]);

  // Escape key & scroll lock while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSelectEmergencyType = (type: EmergencyType) => {
    setEmergencyType(type);
    setStep(2);
  };

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('unavailable');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          setUserCoord({ lat, lng });
          onUserCoordChange?.({ lat, lng });
          setMapView({ lat, lng, zoom: 12 });
          setSelectedCityId('');
          setGpsStatus('ready');
        } else {
          setGpsStatus('unavailable');
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus('denied');
        } else {
          setGpsStatus('unavailable');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  };

  const handlePickCity = (cityId: string) => {
    setSelectedCityId(cityId);
    const city = districts.find((d) => d.id === cityId);
    if (!city || !isValidLatLng(city.center)) return;
    setUserCoord({ lat: city.center.lat, lng: city.center.lng });
    onUserCoordChange?.({ lat: city.center.lat, lng: city.center.lng });
    setMapView({ lat: city.center.lat, lng: city.center.lng, zoom: 12 });
    setGpsStatus('idle');
  };

  const handleMapClick = (lat: number, lng: number) => {
    setUserCoord({ lat, lng });
    onUserCoordChange?.({ lat, lng });
    setSelectedCityId('');
    setGpsStatus('idle');
  };

  const nearbyCentres = useMemo(() => {
    if (!userCoord) return [];
    const ranked = allFacilities
      .filter((f) => isValidLatLng(f.coordinates))
      .map((f) => {
        const distanceKm = haversineKm(
          userCoord.lat,
          userCoord.lng,
          f.coordinates.lat,
          f.coordinates.lng
        );
        const isPriority = PRIORITY_TYPES[emergencyType].includes(f.type);
        const rank = FACILITY_RANK[emergencyType][f.type] ?? 9;
        const districtName =
          districts.find((d) => d.id === f.districtId)?.name ?? f.districtId;
        return { facility: f, distanceKm, isPriority, rank, districtName };
      });

    if (sortMode === 'nearest') {
      ranked.sort((a, b) => a.distanceKm - b.distanceKm);
    } else {
      ranked.sort((a, b) => {
        // Group nearby centres (within 35 km) by emergency priority first,
        // otherwise keep closest city's centres ahead of distant cities.
        const aLocal = a.distanceKm <= 35;
        const bLocal = b.distanceKm <= 35;
        if (aLocal !== bLocal) return aLocal ? -1 : 1;
        if (aLocal && bLocal && a.isPriority !== b.isPriority) {
          return a.isPriority ? -1 : 1;
        }
        if (aLocal && bLocal && a.rank !== b.rank && Math.abs(a.distanceKm - b.distanceKm) < 12) {
          return a.rank - b.rank;
        }
        return a.distanceKm - b.distanceKm;
      });
    }

    return ranked.slice(0, 12);
  }, [allFacilities, districts, userCoord, emergencyType, sortMode]);

  if (!open) return null;

  const emergencyOptions: Array<{
    id: EmergencyType;
    icon: typeof Flame;
    accent: string;
  }> = [
    { id: 'heat', icon: Flame, accent: 'var(--hazard-heat)' },
    { id: 'flood', icon: Waves, accent: 'var(--hazard-flood)' },
    { id: 'cyclone', icon: Wind, accent: 'var(--hazard-cyclone)' },
    { id: 'drought', icon: Droplets, accent: 'var(--hazard-drought)' },
    { id: 'other', icon: HelpCircle, accent: 'var(--forest)' },
  ];

  const mappedHazard: HazardType | undefined =
    emergencyType === 'other' ? undefined : emergencyType;

  const announcementHazard: HazardType = mappedHazard ?? activeHazard;

  const { announcementLocation, announcementMetrics } = useMemo(() => {
    const selectedCity = selectedCityId
      ? districts.find((d) => d.id === selectedCityId)
      : undefined;
    if (selectedCity) {
      const cityFacs = allFacilities.filter((f) => f.districtId === selectedCity.id);
      return {
        announcementLocation: `${selectedCity.name}, ${selectedCity.state}`,
        announcementMetrics: computeDistrictMetrics(cityFacs, announcementHazard),
      };
    }
    if (userCoord && nearbyCentres[0] && nearbyCentres[0].distanceKm <= 60) {
      const nearestCityId = nearbyCentres[0].facility.districtId;
      const nearestCity = districts.find((d) => d.id === nearestCityId);
      const cityFacs = allFacilities.filter((f) => f.districtId === nearestCityId);
      if (nearestCity) {
        return {
          announcementLocation: `${nearestCity.name}, ${nearestCity.state}`,
          announcementMetrics: computeDistrictMetrics(cityFacs, announcementHazard),
        };
      }
    }
    return {
      announcementLocation: userCoord
        ? `${formatCoord(userCoord.lat, 'lat')}, ${formatCoord(userCoord.lng, 'lng')}`
        : t.topbar.allIndiaOption,
      announcementMetrics: computeDistrictMetrics(allFacilities, announcementHazard),
    };
  }, [selectedCityId, districts, allFacilities, announcementHazard, userCoord, nearbyCentres, t.topbar.allIndiaOption]);

  return (
    <div
      className="fixed inset-0 z-[1300] flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ecovia-emergency-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[2px] flex flex-col overflow-hidden shadow-2xl">
        {/* Header bar with terracotta accent rule */}
        <div className="border-t-[3px] border-[#C05633] px-4 sm:px-6 py-3.5 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <ShieldAlert
              className="w-5 h-5 text-[#C05633] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2
                id="ecovia-emergency-title"
                className="font-display text-lg font-bold text-[var(--ink)] leading-tight"
              >
                {t.emergency.modalTitle}
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                {t.emergency.modalSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenAssistant && (
              <button
                type="button"
                onClick={onOpenAssistant}
                className="h-8 px-2.5 inline-flex items-center gap-1.5 bg-[var(--forest)] hover:opacity-90 text-[#F3F0E7] border border-[var(--forest)] rounded-[2px] text-[11px] font-semibold cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t.assistant.headerBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.emergency.closeLabel}
              className="p-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Non-alarmist notice + Not Verified Dispatch + Official Indian Helplines */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--status-caution-bg)] border-b border-[var(--border-hairline)] space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[11.5px] font-semibold text-[var(--ink)] leading-snug max-w-md">
              {t.safety.not_verified_dispatch}
            </p>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)] mr-0.5 hidden md:inline">
              {t.emergency.helplineTitle}:
            </span>
            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border border-[#8D3B20] rounded-[2px] font-mono-tech text-[11px] font-semibold whitespace-nowrap transition-colors"
            >
              <PhoneCall className="w-3 h-3" aria-hidden="true" />
              {t.emergency.helplineNational}
            </a>
            <a
              href="tel:108"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] font-mono-tech text-[11px] font-semibold whitespace-nowrap transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-[#C05633]" aria-hidden="true" />
              {t.emergency.helplineAmbulance}
            </a>
          </div>
          </div>
          <p className="text-[10.5px] text-[var(--ink-secondary)] leading-snug border-t border-[color-mix(in_srgb,var(--border-strong)_55%,transparent)] pt-1.5">
            {t.safety.unverified_ref_disclaimer}
          </p>
        </div>

        {/* 3-Step Cartographic Progress Bar */}
        <div className="px-4 sm:px-6 py-2 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] flex items-center gap-2 sm:gap-4 overflow-x-auto">
          {(
            [
              { num: 1 as const, label: t.emergency.stepType },
              { num: 2 as const, label: t.emergency.stepLocate },
              { num: 3 as const, label: t.emergency.stepCentres },
            ]
          ).map((s, idx) => {
            const active = step === s.num;
            const reachable = s.num === 1 || s.num === 2 || (s.num === 3 && userCoord !== null);
            return (
              <div key={s.num} className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => reachable && setStep(s.num)}
                  className={`flex items-center gap-1.5 text-xs font-medium py-1 px-2 rounded-[2px] transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border border-[var(--border-strong)] font-semibold'
                      : reachable
                      ? 'text-[var(--ink-secondary)] hover:text-[var(--ink)] cursor-pointer border border-transparent'
                      : 'text-[var(--ink-muted)] opacity-55 cursor-not-allowed border border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[10px] px-1 py-0.5 rounded-[1px] ${
                      active
                        ? 'bg-[#C05633] text-[#FAF8F2]'
                        : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    0{s.num}
                  </span>
                  <span>{s.label}</span>
                </button>
                {idx < 2 && (
                  <span className="text-[var(--border-strong)] text-xs" aria-hidden="true">
                    /
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Scrollable Step Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          {/* STEP 1 — SELECT EMERGENCY TYPE */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  {t.emergency.selectTypeHeading}
                </h3>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  {t.emergency.selectTypeHint}
                </p>
              </div>

              {(() => {
                const refPt = userCoord ?? activeDistrict.center;
                const nearbyLive = liveCyclones
                  .filter((c) => !c.isIllustrative)
                  .map((c) => ({
                    cyclone: c,
                    distanceKm: haversineKm(refPt.lat, refPt.lng, c.coordinates.lat, c.coordinates.lng),
                  }))
                  .filter((x) => x.distanceKm <= cycloneThresholdKm)
                  .sort((a, b) => a.distanceKm - b.distanceKm);
                if (nearbyLive.length === 0) return null;
                const top = nearbyLive[0];
                return (
                  <div className="p-3 border border-[#C05633] bg-[var(--status-risk-bg)] rounded-[2px] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Wind className="w-4 h-4 text-[#C05633] shrink-0" aria-hidden="true" />
                      <span className="font-medium text-[var(--ink)]">
                        {t.cyclone.emergencyNearbyNotice} <strong>{top.cyclone.name}</strong> ({formatDistanceKm(top.distanceKm)})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectEmergencyType('cyclone')}
                      className="px-2.5 py-1 bg-[#C05633] text-[#FAF8F2] text-[11px] font-semibold rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      {t.cyclone.hazardLabel}
                    </button>
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {emergencyOptions.map((opt) => {
                  const Icon = opt.icon;
                  const copy = t.emergency.types[opt.id];
                  const selected = emergencyType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectEmergencyType(opt.id)}
                      className={`text-left p-4 border rounded-[2px] transition-colors cursor-pointer group flex flex-col gap-2 ${
                        selected
                          ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_8%,var(--bg-surface))]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="w-8 h-8 rounded-[2px] flex items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
                          style={{ color: opt.accent }}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold text-[var(--ink)]">
                          {copy.title}
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)] mt-1 leading-relaxed">
                          {copy.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2 — LOCATE VIA SATELLITE / GPS OR PIN */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {t.emergency.locateHeading}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                    {t.emergency.locateHint}
                  </p>
                </div>
                <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] rounded-[2px]">
                  {t.emergency.types[emergencyType].title}
                </span>
              </div>

              {/* Controls: GPS Button + City Fallback Dropdown */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                <button
                  type="button"
                  onClick={handleUseGps}
                  disabled={gpsStatus === 'loading'}
                  className="sm:col-span-7 h-10 px-3.5 bg-[#C05633] hover:bg-[#A64728] disabled:opacity-70 text-[#FAF8F2] border border-[#8D3B20] rounded-[2px] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                >
                  {gpsStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>{t.emergency.gpsLoading}</span>
                    </>
                  ) : (
                    <>
                      <Crosshair className="w-4 h-4" aria-hidden="true" />
                      <span>{t.emergency.useGpsBtn}</span>
                    </>
                  )}
                </button>

                <div className="sm:col-span-5">
                  <label htmlFor="emergency-city-pick" className="sr-only">
                    {t.emergency.pickCityLabel}
                  </label>
                  <select
                    id="emergency-city-pick"
                    value={selectedCityId}
                    onChange={(e) => handlePickCity(e.target.value)}
                    className="w-full h-10 px-2.5 text-xs font-medium bg-[var(--bg-surface)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] cursor-pointer"
                  >
                    <option value="">{t.emergency.pickCityPlaceholder}</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {localizeCity(d.id, d.name, t)}, {localizeState(d.state, t)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* GPS Status Feedback + stop_relying_fallback guardrail */}
              {(gpsStatus === 'denied' || gpsStatus === 'unavailable') && (
                <div className="px-3 py-2.5 border border-[#C05633] bg-[var(--status-risk-bg)] text-xs text-[var(--ink)] flex items-start gap-2 rounded-[2px]">
                  <AlertTriangle
                    className="w-4 h-4 text-[#C05633] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <div>
                      {gpsStatus === 'denied'
                        ? t.emergency.gpsDenied
                        : t.emergency.gpsUnavailable}
                    </div>
                    <div className="font-mono-tech text-[10.5px] text-[#A34129] dark:text-[#F2A38F]">
                      {t.safety.stop_relying_fallback}
                    </div>
                  </div>
                </div>
              )}

              {gpsStatus === 'ready' && userCoord && (
                <div className="px-3 py-2 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,var(--bg-surface))] text-xs text-[var(--ink)] font-mono-tech flex items-center justify-between gap-2 rounded-[2px]">
                  <span>{t.emergency.gpsReady}</span>
                  <span>
                    {formatCoord(userCoord.lat, 'lat')}, {formatCoord(userCoord.lng, 'lng')}
                  </span>
                </div>
              )}

              {/* Embedded Mini Satellite / Street Map */}
              <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden">
                <div className="px-3 py-2 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-[var(--ink-secondary)] font-mono-tech text-[10.5px]">
                    {t.emergency.mapTapHint}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setUseSatellite(false)}
                      className={`px-2 py-1 text-[10.5px] font-medium border rounded-[2px] cursor-pointer whitespace-nowrap ${
                        !useSatellite
                          ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)]'
                          : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {t.emergency.mapStreet}
                    </button>
                    <button
                      type="button"
                      onClick={() => setUseSatellite(true)}
                      className={`px-2 py-1 text-[10.5px] font-medium border rounded-[2px] cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                        useSatellite
                          ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                          : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Satellite className="w-3 h-3" aria-hidden="true" />
                      {t.emergency.mapSatellite}
                    </button>
                  </div>
                </div>

                <div className="relative h-[240px] sm:h-[260px] w-full ecovia-map-wrapper">
                  <MapContainer
                    center={[mapView.lat, mapView.lng]}
                    zoom={mapView.zoom}
                    scrollWheelZoom={true}
                    className="w-full h-full z-0"
                  >
                    <TileLayer
                      url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; OpenStreetMap'
                    />
                    <Pane name="emergency-sat-pane" style={{ zIndex: 250 }}>
                      {useSatellite && (
                        <TileLayer
                          url={gibsTileUrl}
                          opacity={0.95}
                          maxNativeZoom={9}
                          attribution={`NASA GIBS MODIS Terra (${gibsDate})`}
                        />
                      )}
                    </Pane>

                    <MiniMapController
                      center={{ lat: mapView.lat, lng: mapView.lng }}
                      zoom={mapView.zoom}
                      onPickLocation={handleMapClick}
                    />

                    {/* Subtle reference facility markers */}
                    {allFacilities.map((f) => {
                      if (!isValidLatLng(f.coordinates)) return null;
                      return (
                        <Marker
                          key={`ref-${f.id}`}
                          position={[f.coordinates.lat, f.coordinates.lng]}
                          icon={refDotIcon}
                          interactive={true}
                          eventHandlers={{
                            click: () => handleMapClick(f.coordinates.lat, f.coordinates.lng),
                          }}
                        >
                          <Tooltip direction="top" offset={[0, -4]} className="ecovia-tooltip">
                            <span className="text-[10.5px] font-medium text-[var(--ink)]">
                              {localizeFacilityName(f, lang, t)}
                            </span>
                          </Tooltip>
                        </Marker>
                      );
                    })}

                    {/* Cyclone wind halos for visual orientation */}
                    {mapCyclones.map((cyc) => {
                      if (!isValidLatLng(cyc.coordinates)) return null;
                      const isWatch = cyc.kind === 'potential_formation';
                      const col = isWatch ? '#C4841D' : '#C05633';
                      return (
                        <Circle
                          key={`emg-cyc-${cyc.id}`}
                          center={[cyc.coordinates.lat, cyc.coordinates.lng]}
                          radius={cyc.windRadiusKm * 1000}
                          pathOptions={{
                            color: col,
                            weight: 1.5,
                            dashArray: isWatch ? '5 5' : undefined,
                            fillColor: col,
                            fillOpacity: 0.14,
                          }}
                        >
                          <Tooltip sticky className="ecovia-tooltip">
                            <span className="font-mono-tech text-[10px]">
                              {localizeSampleSystem(cyc, t).name} · {cyc.windSpeedKmh} km/h
                            </span>
                          </Tooltip>
                        </Circle>
                      );
                    })}

                    {/* User's dropped / GPS pin */}
                    {userCoord && (
                      <Marker
                        position={[userCoord.lat, userCoord.lng]}
                        icon={userIcon}
                        zIndexOffset={600}
                      />
                    )}
                  </MapContainer>

                  {/* Compact Compass overlay in Step 2 mini map */}
                  <div className="absolute bottom-7 right-2.5 z-[400]">
                    <CompassWidget variant="overlay" compact />
                  </div>
                </div>

                <div className="px-3 py-1.5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono-tech text-[var(--ink-muted)]">
                  <span>
                    {userCoord
                      ? `${t.emergency.selectedCoords}: ${formatCoord(
                          userCoord.lat,
                          'lat'
                        )}, ${formatCoord(userCoord.lng, 'lng')}`
                      : t.emergency.noCoordsPrompt}
                  </span>
                  {useSatellite && <span>NASA GIBS MODIS · {gibsDate}</span>}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-3.5 py-2 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.emergency.backBtn}
                </button>
                <button
                  type="button"
                  disabled={!userCoord}
                  onClick={() => setStep(3)}
                  className="px-4 py-2 text-xs font-semibold bg-[var(--forest)] hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed text-[#F3F0E7] rounded-[2px] flex items-center gap-1.5 cursor-pointer transition-opacity"
                >
                  <span>{t.emergency.findCentresBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 — NEARBY RESOURCE CENTRES */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {t.emergency.centresHeading}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5 font-mono-tech">
                    {t.emergency.types[emergencyType].title} ·{' '}
                    {userCoord
                      ? `${formatCoord(userCoord.lat, 'lat')}, ${formatCoord(
                          userCoord.lng,
                          'lng'
                        )}`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0" role="group">
                  <button
                    type="button"
                    onClick={() => setShowAnnouncement((v) => !v)}
                    aria-expanded={showAnnouncement}
                    className={`px-2.5 py-1.5 text-[11px] font-semibold border rounded-[2px] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                      showAnnouncement
                        ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)]'
                        : 'bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border-[#8D3B20]'
                    }`}
                  >
                    <Megaphone className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>
                      {showAnnouncement
                        ? t.announcement.hideLabel
                        : t.announcement.triggerLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMode('priority')}
                    className={`px-2.5 py-1.5 text-[11px] font-medium border rounded-[2px] cursor-pointer whitespace-nowrap ${
                      sortMode === 'priority'
                        ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {t.emergency.sortPriority}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMode('nearest')}
                    className={`px-2.5 py-1.5 text-[11px] font-medium border rounded-[2px] cursor-pointer whitespace-nowrap ${
                      sortMode === 'nearest'
                        ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)]'
                    }`}
                  >
                    {t.emergency.sortNearest}
                  </button>
                </div>
              </div>

              {showAnnouncement && (
                <AnnouncementGenerator
                  locationName={announcementLocation}
                  activeHazard={announcementHazard}
                  activeRole={activeRole}
                  metrics={announcementMetrics}
                  fetchCoords={userCoord}
                  onClose={() => setShowAnnouncement(false)}
                  compact
                />
              )}

              {/* Nearest Cyclone Distance & Bearing Summary + Compass integration inside Step 3 */}
              {(() => {
                const pool = liveCyclones.length > 0 ? liveCyclones : mapCyclones;
                const nearestCyclone =
                  userCoord && (emergencyType === 'cyclone' || liveCyclones.length > 0) && pool.length > 0
                    ? pool
                        .map((c) => ({
                          cyclone: c,
                          distanceKm: haversineKm(
                            userCoord.lat,
                            userCoord.lng,
                            c.coordinates.lat,
                            c.coordinates.lng
                          ),
                          bearingDeg: computeBearingDeg(
                            userCoord.lat,
                            userCoord.lng,
                            c.coordinates.lat,
                            c.coordinates.lng
                          ),
                        }))
                        .sort((a, b) => a.distanceKm - b.distanceKm)[0]
                    : null;

                const activeTarget =
                  nearbyCentres.find((c) => c.facility.id === selectedTargetId) ||
                  nearbyCentres[0] ||
                  null;

                const aimAtCyclone =
                  Boolean(nearestCyclone) &&
                  (compassMode === 'cyclone' ||
                    (compassMode === 'auto' && emergencyType === 'cyclone'));

                const compassBearingDeg = aimAtCyclone && nearestCyclone
                  ? nearestCyclone.bearingDeg
                  : userCoord && activeTarget
                  ? computeBearingDeg(
                      userCoord.lat,
                      userCoord.lng,
                      activeTarget.facility.coordinates.lat,
                      activeTarget.facility.coordinates.lng
                    )
                  : null;

                const compassTargetName = aimAtCyclone && nearestCyclone
                  ? nearestCyclone.cyclone.name
                  : activeTarget?.facility.name;

                const compassTargetDistance = aimAtCyclone && nearestCyclone
                  ? formatDistanceKm(nearestCyclone.distanceKm)
                  : activeTarget
                  ? formatDistance(activeTarget.distanceKm)
                  : undefined;

                return (
                  <div className="space-y-3">
                    {nearestCyclone && (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setCompassMode('cyclone')}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setCompassMode('cyclone');
                          }
                        }}
                        className={`p-3 border rounded-[2px] flex flex-wrap items-center justify-between gap-2 text-xs cursor-pointer transition-colors ${
                          aimAtCyclone
                            ? 'border-[#C05633] bg-[color-mix(in_srgb,#C05633_10%,var(--hazard-cyclone-bg))]'
                            : 'border-[color-mix(in_srgb,var(--hazard-cyclone)_50%,var(--border-strong))] bg-[var(--hazard-cyclone-bg)] hover:border-[#C05633]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                            {t.cyclone.emergencyNearestCyclone} · {nearestCyclone.cyclone.isIllustrative ? 'SAMPLE WATCH' : 'LIVE GDACS'}
                            {aimAtCyclone ? ` · ${t.compass.bearingLabel.toUpperCase()}` : ''}
                          </div>
                          <div className="font-display font-bold text-[var(--ink)] mt-0.5">
                            {nearestCyclone.cyclone.name}{' '}
                            <span className="font-mono-tech font-medium text-[var(--ink-secondary)]">
                              · {nearestCyclone.cyclone.windSpeedKmh} km/h
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 font-mono-tech">
                          <span className="font-semibold text-[#C05633]">
                            {formatDistanceKm(nearestCyclone.distanceKm)} · {bearingToCardinal(nearestCyclone.bearingDeg)}{' '}
                            {Math.round(nearestCyclone.bearingDeg)}°
                          </span>
                          <a
                            href={nearestCyclone.cyclone.advisoryUrl || IMD_RSMC_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[10.5px] text-[var(--forest)] hover:underline inline-flex items-center gap-1"
                          >
                            RSMC
                            <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}

                    <CompassWidget
                      variant="card"
                      targetBearingDeg={compassBearingDeg}
                      targetName={compassTargetName}
                      targetDistanceLabel={compassTargetDistance}
                    />
                  </div>
                );
              })()}

              <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                {nearbyCentres.map(
                  ({ facility, distanceKm, isPriority, districtName }) => {
                    const hasCyclonePool =
                      Boolean(userCoord) &&
                      (emergencyType === 'cyclone' || liveCyclones.length > 0) &&
                      (liveCyclones.length > 0 ? liveCyclones : mapCyclones).length > 0;
                    const aimingAtCyclone =
                      hasCyclonePool &&
                      (compassMode === 'cyclone' ||
                        (compassMode === 'auto' && emergencyType === 'cyclone'));
                    const isBearingTarget =
                      !aimingAtCyclone &&
                      (selectedTargetId === facility.id ||
                        (!selectedTargetId && nearbyCentres[0]?.facility.id === facility.id));
                    const dirUrl = userCoord
                      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                          `${userCoord.lat.toFixed(6)},${userCoord.lng.toFixed(6)}`
                        )}&destination=${encodeURIComponent(
                          `${facility.coordinates.lat.toFixed(6)},${facility.coordinates.lng.toFixed(6)}`
                        )}`
                      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${facility.coordinates.lat.toFixed(6)},${facility.coordinates.lng.toFixed(6)}`
                        )}`;

                    return (
                      <article
                        key={facility.id}
                        onClick={() => {
                          setSelectedTargetId(facility.id);
                          setCompassMode('facility');
                        }}
                        className={`p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors ${
                          isBearingTarget
                            ? 'bg-[color-mix(in_srgb,#C05633_7%,var(--bg-elevated))]'
                            : 'hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-sm font-bold text-[var(--ink)]">
                              {facility.name}
                            </span>
                            {isPriority && (
                              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] px-1.5 py-0.5 border border-[#C05633] bg-[color-mix(in_srgb,#C05633_12%,transparent)] text-[#C05633] rounded-[2px] whitespace-nowrap">
                                {t.emergency.priorityBadge}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--ink-secondary)]">
                            <span className="font-medium">
                              {t.emergency.facilityTypes[facility.type]}
                            </span>
                            <span className="text-[var(--border-strong)]">·</span>
                            <span>
                              {facility.wardOrArea}, {districtName}
                            </span>
                            <ConfidenceTag
                              level={facility.verificationStatus}
                              compact
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                          <div className="text-left sm:text-right mr-1">
                            <div className="font-mono-tech text-sm font-semibold text-[var(--ink)] tabular-nums whitespace-nowrap">
                              {formatDistance(distanceKm)}
                            </div>
                            <div className="font-mono-tech text-[9.5px] text-[var(--ink-muted)] whitespace-nowrap">
                              {t.emergency.distanceApproxNote}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onViewFacilityOnMap(facility.id, mappedHazard);
                              onClose();
                            }}
                            className="h-8 px-2.5 text-[11px] font-medium bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)] text-[var(--ink)] border border-[var(--border-strong)] rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <MapPin className="w-3 h-3 text-[var(--forest)]" aria-hidden="true" />
                            {t.emergency.viewOnMap}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPendingExternalRef({
                                name: facility.name,
                                url: dirUrl,
                              });
                            }}
                            className="h-8 px-2.5 text-[11px] font-semibold bg-[var(--forest)] hover:opacity-90 text-[#F3F0E7] rounded-[2px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <Navigation className="w-3 h-3" aria-hidden="true" />
                            {t.emergency.getDirections}
                            <ExternalLink className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  }
                )}
              </div>

              {/* Inline confirmation gate before opening external map reference */}
              {pendingExternalRef && (
                <div
                  role="alertdialog"
                  aria-label={t.safety.confirm_open_btn}
                  className="p-3.5 border border-[#C05633] bg-[var(--status-caution-bg)] rounded-[2px] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 text-xs">
                    <div className="font-display font-bold text-[var(--ink)]">
                      {pendingExternalRef.name}
                    </div>
                    <p className="text-[11px] text-[var(--ink-secondary)] leading-snug">
                      {t.safety.confirm_external_ref}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPendingExternalRef(null)}
                      className="h-8 px-2.5 text-[11px] font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      {t.safety.cancel_btn}
                    </button>
                    <a
                      href={pendingExternalRef.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setPendingExternalRef(null)}
                      className="h-8 px-3 text-[11px] font-semibold bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border border-[#8D3B20] rounded-[2px] inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      {t.safety.confirm_open_btn}
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-3.5 py-2 text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink)] hover:bg-[var(--bg-subtle)] rounded-[2px] flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.emergency.changeLocation}
                </button>
                <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  {t.emergency.centresHint}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
