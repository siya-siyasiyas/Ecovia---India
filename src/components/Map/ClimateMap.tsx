import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Circle,
  CircleMarker,
  MapContainer,
  Marker,
  Pane,
  Polygon,
  Polyline,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import {
  ArrowLeft,
  Building2,
  CloudRain,
  Compass,
  ExternalLink,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  Route,
  Satellite,
  Wind,
  X,
} from 'lucide-react';
import type {
  CycloneEvent,
  DistrictRecord,
  FacilityRecord,
  HazardType,
  LatLngTuple,
  PinType,
  PinnedPlace,
} from '../../types/climate';
import {
  computeDistrictMetrics,
  formatCoord,
  getFacilityTypeLabel,
  getHazardColor,
  isValidLatLng,
  validatePolyline,
} from '../../data/dataProvider';
import {
  formatDistanceKm,
  haversineKm,
  IMD_RSMC_URL,
} from '../../data/cycloneData';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  localizeBasin,
  localizeCity,
  localizeCycloneCategory,
  localizeSampleSystem,
  localizeState,
} from '../../i18n/placeTranslations';
import {
  bearingToCardinal,
  CompassWidget,
  computeBearingDeg,
} from './CompassWidget';

function getNasaGibsDate(): string {
  // Use UTC minus 2 days so the global MODIS Terra mosaic is reliably complete
  const dt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
  return dt.toISOString().slice(0, 10);
}

interface ClimateMapProps {
  district: DistrictRecord;
  facilities: FacilityRecord[];
  activeHazard: HazardType;
  selectedFacilityId: string | null;
  onSelectFacility: (facilityId: string) => void;
  onHazardChange: (hazard: HazardType) => void;
  isDark: boolean;
  heightClass?: string;
  showHazardSelector?: boolean;
  focusSelected?: boolean;
  isNationalView?: boolean;
  allDistricts?: DistrictRecord[];
  allFacilities?: FacilityRecord[];
  onSelectCity?: (districtId: string) => void;
  onReturnNational?: () => void;
  cyclones?: CycloneEvent[];
  selectedCycloneId?: string | null;
  onSelectCyclone?: (cyclone: CycloneEvent | null) => void;
  referenceCoord?: LatLngTuple;
  focusCycloneToken?: number;
  pinnedPlaces?: PinnedPlace[];
  activePinId?: string | null;
  mapPickType?: PinType | null;
  onSelectPin?: (pinId: string) => void;
  onMapPinClick?: (coord: LatLngTuple) => void;
  onCancelMapPick?: () => void;
}

function createCityMarkerIcon(
  city: DistrictRecord,
  hazard: HazardType,
  hazardColor: string,
  isDark: boolean
): L.DivIcon {
  const val = city.hazards[hazard].indicatorValue;
  const formatted =
    hazard === 'drought' && val > 0
      ? `+${val.toFixed(1)}`
      : hazard === 'flood'
      ? `${Math.round(val)}`
      : val.toFixed(1);
  const unit =
    hazard === 'heat' ? '°' : hazard === 'flood' ? 'mm' : hazard === 'cyclone' ? 'idx' : '';

  const bg = isDark ? '#14201D' : '#FAF8F2';
  const ink = isDark ? '#E8ECE7' : '#172521';

  return L.divIcon({
    className: 'ecovia-city-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: `
      <div class="ecovia-marker-root" style="display:inline-flex;align-items:center;gap:5px;transform:translate(-50%,-50%);padding:3px 7px 3px 5px;background:${bg};border:1.5px solid ${hazardColor};border-radius:2px;box-shadow:0 2px 8px rgba(0,0,0,0.28);white-space:nowrap;cursor:pointer;">
        <span style="width:7px;height:7px;background:${hazardColor};display:inline-block;flex-shrink:0;"></span>
        <span style="font-family:'Manrope',sans-serif;font-size:10.5px;font-weight:700;color:${ink};line-height:1;">${city.name.replace(' NCR', '')}</span>
        <span style="font-family:'IBM Plex Mono',monospace;font-size:9.5px;font-weight:600;color:${hazardColor};line-height:1;">${formatted}${unit}</span>
      </div>
    `,
  });
}

function getFacilityGlyphSvg(type: FacilityRecord['type'], strokeColor: string): string {
  switch (type) {
    case 'hospital':
      return `<path d="M12 7v10M7 12h10" stroke="${strokeColor}" stroke-width="2.4" stroke-linecap="square"/>`;
    case 'school':
      return `<path d="M4 10l8-4 8 4-8 4-8-4zM7 12.5V16l5 2.5 5-2.5v-3.5" stroke="${strokeColor}" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`;
    case 'water':
      return `<path d="M12 5.5C12 5.5 7.5 11 7.5 14a4.5 4.5 0 009 0c0-3-4.5-8.5-4.5-8.5z" stroke="${strokeColor}" stroke-width="1.9" fill="none"/>`;
    case 'shelter':
      return `<path d="M4.5 12L12 6l7.5 6M6.5 10.5V18h11v-7.5" stroke="${strokeColor}" stroke-width="1.9" fill="none" stroke-linejoin="round"/>`;
    case 'transit':
      return `<rect x="7" y="5.5" width="10" height="10" rx="1.5" stroke="${strokeColor}" stroke-width="1.8" fill="none"/><path d="M9 18l-1.5 2M15 18l1.5 2M7 11h10" stroke="${strokeColor}" stroke-width="1.6"/>`;
    case 'civic':
      return `<path d="M5 18h14M6.5 18v-7M10.2 18v-7M13.8 18v-7M17.5 18v-7M4.5 11L12 6l7.5 5z" stroke="${strokeColor}" stroke-width="1.6" fill="none" stroke-linejoin="round"/>`;
  }
}

function createFacilityIcon(
  facility: FacilityRecord,
  hazard: HazardType,
  isSelected: boolean,
  isDark: boolean
): L.DivIcon {
  const exp = facility.exposure[hazard];
  const isDirect = exp.directExposure === 'exposed';
  const isDirectPotential = exp.directExposure === 'potential';
  const isRouteOnly = exp.directExposure === 'outside' && exp.routeExposure !== 'outside';

  const bg = isDirect
    ? isDark
      ? '#3D1E17'
      : '#A34129'
    : isDirectPotential
    ? isDark
      ? '#3A2E14'
      : '#8E6114'
    : isRouteOnly
    ? isDark
      ? '#23312B'
      : '#183D35'
    : isDark
    ? '#1B2D28'
    : '#FAF8F2';

  const border = isDirect
    ? '#F2A38F'
    : isRouteOnly || isDirectPotential
    ? '#D6A34D'
    : isDark
    ? '#6FA592'
    : '#183D35';

  const glyphColor =
    isDirect || isDirectPotential || isRouteOnly
      ? '#F7F4EC'
      : isDark
      ? '#E8ECE7'
      : '#183D35';

  const size = isSelected ? 36 : 30;
  const halo = isSelected
    ? `box-shadow: 0 0 0 4px rgba(214, 163, 77, 0.45), 0 4px 12px rgba(0,0,0,0.32);`
    : `box-shadow: 0 2px 8px rgba(0,0,0,0.22);`;

  const routeBadge =
    isRouteOnly
      ? `<div style="position:absolute;top:-4px;right:-4px;width:11px;height:11px;background:#D6A34D;border:1.5px solid ${
          isDark ? '#0E1614' : '#FAF8F2'
        };border-radius:1px;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;color:#172521;font-family:'IBM Plex Mono',monospace;">!</div>`
      : '';

  return L.divIcon({
    className: `ecovia-marker-container ${isSelected ? 'ecovia-marker-selected' : ''}`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `
      <div class="ecovia-marker-root" style="position:relative;width:${size}px;height:${size}px;border-radius:2px;background:${bg};border:${
      isSelected ? 2.5 : 1.75
    }px solid ${border};display:flex;align-items:center;justify-content:center;${halo}">
        <svg width="${isSelected ? 20 : 17}" height="${isSelected ? 20 : 17}" viewBox="0 0 24 24" fill="none">
          ${getFacilityGlyphSvg(facility.type, glyphColor)}
        </svg>
        ${routeBadge}
      </div>
    `,
  });
}

function createCycloneMarkerIcon(
  cyclone: CycloneEvent,
  isSelected: boolean,
  isDark: boolean
): L.DivIcon {
  const isWatch = cyclone.kind === 'potential_formation';
  const primaryColor = isWatch
    ? isDark
      ? '#E5B763'
      : '#C4841D'
    : cyclone.alertLevel === 'Red'
    ? '#B33A22'
    : cyclone.alertLevel === 'Orange'
    ? '#C05633'
    : isDark
    ? '#62B4AF'
    : '#265C5E';

  const labelBg = isDark ? '#14201D' : '#FAF8F2';
  const labelInk = isDark ? '#E8ECE7' : '#172521';
  const borderStyle = isWatch ? 'dashed' : 'solid';
  const ringClass = isWatch
    ? 'ecovia-watch-ring'
    : 'ecovia-cyclone-pulse-ring';

  const ringHtml = isWatch
    ? `<div class="${ringClass}" style="position:absolute;left:50%;top:50%;width:52px;height:52px;border-radius:50%;border:2px dashed ${primaryColor};background:${primaryColor}18;transform:translate(-50%,-50%);pointer-events:none;"></div>`
    : `<div class="ecovia-cyclone-pulse-ring" style="position:absolute;left:50%;top:50%;width:64px;height:64px;border-radius:50%;border:2px solid ${primaryColor};background:${primaryColor}22;transform:translate(-50%,-50%);pointer-events:none;"></div>
       <div class="ecovia-cyclone-pulse-ring-delayed" style="position:absolute;left:50%;top:50%;width:64px;height:64px;border-radius:50%;border:1.5px solid ${primaryColor};transform:translate(-50%,-50%);pointer-events:none;"></div>`;

  const coreSvg = isWatch
    ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
         <circle cx="12" cy="12" r="7.5" stroke="${primaryColor}" stroke-width="2" stroke-dasharray="3 2.5" fill="${labelBg}"/>
         <circle cx="12" cy="12" r="2.2" fill="${primaryColor}"/>
       </svg>`
    : `<svg class="ecovia-cyclone-spiral" width="28" height="28" viewBox="0 0 28 28" fill="none">
         <circle cx="14" cy="14" r="10.5" fill="${primaryColor}" stroke="#FAF8F2" stroke-width="1.5"/>
         <path d="M14 6.5c4.2 0 7.2 2.8 7.5 6.8-1.4-2.1-3.8-3.3-6.5-3.1-2.5.2-4.6 1.8-5.1 4.2M14 21.5c-4.2 0-7.2-2.8-7.5-6.8 1.4 2.1 3.8 3.3 6.5 3.1 2.5-.2 4.6-1.8 5.1-4.2" stroke="#FAF8F2" stroke-width="1.8" stroke-linecap="round"/>
         <circle cx="14" cy="14" r="2.3" fill="#FAF8F2"/>
       </svg>`;

  const selectedRing = isSelected
    ? `box-shadow:0 0 0 3px ${primaryColor}55,0 4px 12px rgba(0,0,0,0.34);`
    : `box-shadow:0 2px 8px rgba(0,0,0,0.28);`;

  return L.divIcon({
    className: 'ecovia-cyclone-marker',
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: `
      <div style="position:relative;cursor:pointer;">
        ${ringHtml}
        <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;">
          ${coreSvg}
        </div>
        <div style="position:absolute;left:50%;top:18px;transform:translateX(-50%);padding:2px 6px;background:${labelBg};border:1.5px ${borderStyle} ${primaryColor};border-radius:2px;${selectedRing}white-space:nowrap;font-family:'IBM Plex Mono',monospace;font-size:9.5px;font-weight:600;color:${labelInk};line-height:1.15;">
          ${isWatch ? 'WATCH · ' : ''}${cyclone.windSpeedKmh} km/h${cyclone.isIllustrative ? ' · SAMPLE' : ''}
        </div>
      </div>
    `,
  });
}

function createPinnedMarkerIcon(
  pin: PinnedPlace,
  isSelected: boolean,
  isDark: boolean
): L.DivIcon {
  const bg =
    pin.type === 'home'
      ? '#1F4B3D'
      : pin.type === 'school'
      ? '#B57B1B'
      : '#C05633';
  const glyph =
    pin.type === 'home'
      ? `<path d="M5 12.5L12 6l7 6.5M7.5 11.5V19h9v-7.5" stroke="#FAF8F2" stroke-width="2" fill="none" stroke-linejoin="round"/>`
      : pin.type === 'school'
      ? `<path d="M3.5 10l8.5-4 8.5 4-8.5 4-8.5-4zM7 12.5v4l5 2.5 5-2.5v-4" stroke="#FAF8F2" stroke-width="1.9" fill="none" stroke-linejoin="round"/>`
      : `<rect x="5" y="8" width="14" height="10" rx="1.5" stroke="#FAF8F2" stroke-width="1.9" fill="none"/><path d="M9 8V6a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 6v2" stroke="#FAF8F2" stroke-width="1.9" fill="none"/>`;

  const ring = isSelected
    ? `box-shadow:0 0 0 4px rgba(214,163,77,0.52),0 4px 14px rgba(0,0,0,0.38);`
    : `box-shadow:0 2px 10px rgba(0,0,0,0.32);`;
  const size = isSelected ? 34 : 28;
  const labelBg = isDark ? '#14201D' : '#FAF8F2';
  const labelInk = isDark ? '#E8ECE7' : '#172521';

  return L.divIcon({
    className: 'ecovia-pinned-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `
      <div style="position:relative;width:${size}px;height:${size}px;cursor:pointer;">
        <div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:${isSelected ? 2.5 : 2}px solid #FAF8F2;display:flex;align-items:center;justify-content:center;${ring}">
          <svg width="${isSelected ? 18 : 15}" height="${isSelected ? 18 : 15}" viewBox="0 0 24 24" fill="none">${glyph}</svg>
        </div>
        ${
          isSelected
            ? `<div style="position:absolute;left:50%;top:${size + 4}px;transform:translateX(-50%);padding:1px 6px;background:${labelBg};border:1.5px solid ${bg};border-radius:2px;white-space:nowrap;font-family:'IBM Plex Mono',monospace;font-size:9.5px;font-weight:700;color:${labelInk};box-shadow:0 2px 6px rgba(0,0,0,0.25);">${pin.label.slice(0, 18)}</div>`
            : ''
        }
      </div>
    `,
  });
}

interface MapControllerProps {
  district: DistrictRecord;
  selectedFacility: FacilityRecord | undefined;
  focusSelected: boolean;
  resetToken: number;
  mapPickType: PinType | null;
  onMapPinClick?: (coord: LatLngTuple) => void;
  onMouseCoord: (coord: { lat: number; lng: number } | null) => void;
  mapRef: React.MutableRefObject<L.Map | null>;
}

function MapController({
  district,
  selectedFacility,
  focusSelected,
  resetToken,
  mapPickType,
  onMapPinClick,
  onMouseCoord,
  mapRef,
}: MapControllerProps) {
  const map = useMap();

  useEffect(() => {
    mapRef.current = map;
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);
    return () => {
      window.clearTimeout(timer);
    };
  }, [map, mapRef]);

  useEffect(() => {
    if (isValidLatLng(district.center)) {
      map.setView([district.center.lat, district.center.lng], district.defaultZoom, {
        animate: true,
        duration: 0.45,
      });
    }
  }, [district.id, district.center.lat, district.center.lng, district.defaultZoom, map, resetToken]);

  useEffect(() => {
    if (focusSelected && selectedFacility && isValidLatLng(selectedFacility.coordinates)) {
      const corridorPts = validatePolyline(selectedFacility.feederCorridor.coordinates);
      const pts: [number, number][] = [
        [selectedFacility.coordinates.lat, selectedFacility.coordinates.lng],
        ...corridorPts,
      ];
      if (pts.length > 1) {
        map.fitBounds(L.latLngBounds(pts).pad(0.45), { maxZoom: 14, animate: true });
      } else {
        map.setView([selectedFacility.coordinates.lat, selectedFacility.coordinates.lng], 13, {
          animate: true,
        });
      }
    }
  }, [focusSelected, selectedFacility, map]);

  useMapEvents({
    mousemove(e) {
      onMouseCoord({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
    mouseout() {
      onMouseCoord(null);
    },
    click(e) {
      if (mapPickType && onMapPinClick) {
        onMapPinClick({ lat: e.latlng.lat, lng: e.latlng.lng });
      }
    },
  });

  useEffect(() => {
    const container = map.getContainer();
    container.style.cursor = mapPickType ? 'crosshair' : '';
    return () => {
      container.style.cursor = '';
    };
  }, [map, mapPickType]);

  return null;
}

export function ClimateMap({
  district,
  facilities,
  activeHazard,
  selectedFacilityId,
  onSelectFacility,
  onHazardChange,
  isDark,
  heightClass = 'h-[480px] lg:h-[540px]',
  showHazardSelector = true,
  focusSelected = false,
  isNationalView = false,
  allDistricts = [],
  allFacilities = [],
  onSelectCity,
  onReturnNational,
  cyclones = [],
  selectedCycloneId = null,
  onSelectCyclone,
  referenceCoord,
  focusCycloneToken = 0,
  pinnedPlaces = [],
  activePinId = null,
  mapPickType = null,
  onSelectPin,
  onMapPinClick,
  onCancelMapPick,
}: ClimateMapProps) {
  const { t } = useLanguage();
  const [showRoutes, setShowRoutes] = useState(true);
  const [showFacilities, setShowFacilities] = useState(true);
  const [showZones, setShowZones] = useState(true);
  const [showRadar, setShowRadar] = useState(false);
  const [showSatellite, setShowSatellite] = useState(false);
  const [showCycloneTrack, setShowCycloneTrack] = useState(true);
  const [internalCycloneId, setInternalCycloneId] = useState<string | null>(null);
  const [radarPath, setRadarPath] = useState<string | null>(null);
  const [radarLoading, setRadarLoading] = useState(false);
  const [radarError, setRadarError] = useState(false);
  const [resetToken, setResetToken] = useState(0);
  const [mouseCoord, setMouseCoord] = useState<{ lat: number; lng: number } | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  const effectiveCycloneId = selectedCycloneId ?? internalCycloneId;
  const activeCyclone = useMemo(
    () => cyclones.find((c) => c.id === effectiveCycloneId) || null,
    [cyclones, effectiveCycloneId]
  );

  const handleSelectCyclone = (cyclone: CycloneEvent | null) => {
    setInternalCycloneId(cyclone?.id ?? null);
    onSelectCyclone?.(cyclone);
  };

  useEffect(() => {
    if (activeHazard === 'cyclone') {
      setShowCycloneTrack(true);
    }
  }, [activeHazard]);

  useEffect(() => {
    if (focusCycloneToken > 0 && activeCyclone && mapRef.current) {
      mapRef.current.setView(
        [activeCyclone.coordinates.lat, activeCyclone.coordinates.lng],
        Math.max(5, mapRef.current.getZoom()),
        { animate: true, duration: 0.45 }
      );
      setShowCycloneTrack(true);
    }
  }, [focusCycloneToken, activeCyclone]);

  const refPoint: LatLngTuple = referenceCoord ?? district.center;

  const hazardColor = getHazardColor(activeHazard, isDark);
  const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const gibsDate = useMemo(() => getNasaGibsDate(), []);
  const gibsTileUrl = `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${gibsDate}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;

  useEffect(() => {
    if (!showRadar || radarPath) return;
    const controller = new AbortController();
    setRadarLoading(true);
    setRadarError(false);

    fetch('https://api.rainviewer.com/public/weather-maps.json', {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`RainViewer HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        const past = json?.radar?.past;
        const latest = Array.isArray(past) && past.length > 0 ? past[past.length - 1] : null;
        if (!latest || typeof latest.path !== 'string') {
          throw new Error('No radar frame available');
        }
        if (!controller.signal.aborted) {
          setRadarPath(latest.path);
          setRadarLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setRadarError(true);
          setRadarLoading(false);
        }
      });

    return () => controller.abort();
  }, [showRadar, radarPath]);

  const visibleZones = useMemo(
    () =>
      district.referenceZones.filter(
        (z) => z.hazard === activeHazard && validatePolyline(z.coordinates).length >= 3
      ),
    [district.referenceZones, activeHazard]
  );

  const validFacilities = useMemo(
    () => facilities.filter((f) => isValidLatLng(f.coordinates)),
    [facilities]
  );

  const selectedFacility = useMemo(
    () => validFacilities.find((f) => f.id === selectedFacilityId),
    [validFacilities, selectedFacilityId]
  );

  const invalidCount = facilities.length - validFacilities.length;

  return (
    <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] flex flex-col">
      {/* Top map toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {showHazardSelector ? (
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Hazard layer">
            {(['heat', 'flood', 'drought', 'cyclone'] as HazardType[]).map((h) => {
              const active = activeHazard === h;
              const col = getHazardColor(h, isDark);
              return (
                <button
                  key={h}
                  type="button"
                  onClick={() => onHazardChange(h)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink)] border-[var(--border-strong)] font-semibold'
                      : 'bg-transparent text-[var(--ink-muted)] border-transparent hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)]'
                  }`}
                  aria-pressed={active}
                >
                  <span
                    className="w-2 h-2 inline-block shrink-0"
                    style={{ backgroundColor: col }}
                    aria-hidden="true"
                  />
                  {t.hazards[h]}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="font-mono-tech text-[11px] text-[var(--ink-secondary)] flex items-center gap-2">
            <span
              className="w-2 h-2 inline-block"
              style={{ backgroundColor: hazardColor }}
              aria-hidden="true"
            />
            <span>
              {t.map.activeLayerPrefix}: {t.hazards[activeHazard]}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {isNationalView ? (
            <span className="hidden sm:inline font-mono-tech text-[10.5px] text-[var(--ink-muted)] px-1.5">
              {allDistricts.length} · {t.map.clickCityHint}
            </span>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowZones((v) => !v)}
                className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  showZones
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                }`}
                aria-pressed={showZones}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.map.zones}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowRoutes((v) => !v)}
                className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  showRoutes
                    ? 'border-[color-mix(in_srgb,var(--amber)_70%,var(--border-strong))] bg-[var(--status-caution-bg)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                }`}
                aria-pressed={showRoutes}
              >
                <Route className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.map.feederRoutes}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFacilities((v) => !v)}
                className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                  showFacilities
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                }`}
                aria-pressed={showFacilities}
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.map.facilities}</span>
              </button>
            </>
          )}

          {/* Live Radar & Satellite Context Overlays */}
          <span className="h-4 w-px bg-[var(--border-hairline)] mx-0.5 hidden sm:inline-block" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setShowRadar((v) => !v)}
            className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              showRadar
                ? 'border-[var(--hazard-flood)] bg-[color-mix(in_srgb,var(--hazard-flood)_14%,var(--bg-elevated))] text-[var(--ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
            }`}
            aria-pressed={showRadar}
            title={t.map.legendRadar}
          >
            <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.map.liveRadar}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSatellite((v) => !v)}
            className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              showSatellite
                ? 'border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_14%,var(--bg-elevated))] text-[var(--ink)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
            }`}
            aria-pressed={showSatellite}
            title={t.map.legendSatellite}
          >
            <Satellite className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.map.satellite}</span>
          </button>
          {cyclones.length > 0 && (
            <button
              type="button"
              onClick={() => setShowCycloneTrack((v) => !v)}
              className={`px-2 py-1.5 text-[11px] font-medium border rounded-[2px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                showCycloneTrack
                  ? 'border-[var(--hazard-cyclone)] bg-[var(--hazard-cyclone-bg)] text-[var(--ink)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              }`}
              aria-pressed={showCycloneTrack}
            >
              <Wind className="w-3.5 h-3.5 text-[var(--hazard-cyclone)]" aria-hidden="true" />
              <span>{t.cyclone.trackToggle}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main interactive map stage */}
      <div className={`relative ecovia-map-wrapper w-full ${heightClass}`}>
        <MapContainer
          center={[district.center.lat, district.center.lng]}
          zoom={district.defaultZoom}
          zoomControl={false}
          scrollWheelZoom={true}
          className="w-full h-full z-0"
        >
          <TileLayer
            url={tileUrl}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Separate pane outside .leaflet-tile-pane so dark mode filter never inverts satellite or radar colors */}
          <Pane name="ecovia-overlay-pane" style={{ zIndex: 250 }}>
            {showSatellite && (
              <TileLayer
                url={gibsTileUrl}
                opacity={0.82}
                maxNativeZoom={9}
                attribution={`Imagery: <a href="https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs" target="_blank" rel="noreferrer">NASA GIBS MODIS Terra</a> (${gibsDate})`}
              />
            )}
            {showRadar && radarPath && (
              <TileLayer
                url={`https://tilecache.rainviewer.com${radarPath}/256/{z}/{x}/{y}/2/1_1.png`}
                opacity={0.6}
                maxNativeZoom={7}
                attribution='Radar: <a href="https://www.rainviewer.com/" target="_blank" rel="noreferrer">RainViewer</a>'
              />
            )}
          </Pane>

          <MapController
            district={district}
            selectedFacility={selectedFacility}
            focusSelected={focusSelected}
            resetToken={resetToken}
            mapPickType={mapPickType}
            onMapPinClick={onMapPinClick}
            onMouseCoord={setMouseCoord}
            mapRef={mapRef}
          />

          {/* User Pinned Places (Home / School / Workplace) — stored locally */}
          {pinnedPlaces.map((pin) => {
            if (!isValidLatLng(pin.coordinates)) return null;
            const isSel = pin.id === activePinId;
            const icon = createPinnedMarkerIcon(pin, isSel, isDark);
            return (
              <Marker
                key={`pin-${pin.id}-${isSel ? 'sel' : 'base'}-${isDark ? 'd' : 'l'}`}
                position={[pin.coordinates.lat, pin.coordinates.lng]}
                icon={icon}
                zIndexOffset={isSel ? 900 : 800}
                eventHandlers={{
                  click: () => {
                    onSelectPin?.(pin.id);
                    mapRef.current?.setView(
                      [pin.coordinates.lat, pin.coordinates.lng],
                      Math.max(mapRef.current.getZoom(), 9),
                      { animate: true, duration: 0.4 }
                    );
                  },
                }}
              >
                <Tooltip direction="top" offset={[0, -16]} className="ecovia-tooltip">
                  <div className="min-w-[140px]">
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                      {t.pinned.pinTypes[pin.type]} · {t.pinned.pinRoles[pin.type]}
                    </div>
                    <div className="font-display font-bold text-xs text-[var(--ink)] mt-0.5">
                      {pin.label}
                    </div>
                    <div className="font-mono-tech text-[9.5px] text-[var(--ink-secondary)] mt-0.5">
                      {formatCoord(pin.coordinates.lat, 'lat')}, {formatCoord(pin.coordinates.lng, 'lng')}
                    </div>
                  </div>
                </Tooltip>
              </Marker>
            );
          })}

          {/* National Overview city markers */}
          {isNationalView &&
            allDistricts.map((city) => {
              if (!isValidLatLng(city.center)) return null;
              const cityFacs = allFacilities.filter(
                (f) => f.districtId === city.id
              );
              const cm = computeDistrictMetrics(cityFacs, activeHazard);
              const hMeta = city.hazards[activeHazard];
              const icon = createCityMarkerIcon(city, activeHazard, hazardColor, isDark);

              return (
                <Marker
                  key={`city-${city.id}-${activeHazard}-${isDark ? 'd' : 'l'}`}
                  position={[city.center.lat, city.center.lng]}
                  icon={icon}
                  eventHandlers={{
                    click: () => onSelectCity?.(city.id),
                  }}
                >
                  <Tooltip direction="top" offset={[0, -14]} className="ecovia-tooltip">
                    <div className="min-w-[175px]">
                      <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                        {localizeState(city.state, t)}
                      </div>
                      <div className="font-display font-bold text-xs text-[var(--ink)]">
                        {localizeCity(city.id, city.name, t)}
                      </div>
                      <div className="mt-1 font-mono-tech text-[10.5px] text-[var(--ink-secondary)]">
                        {hMeta.headlineIndicator}:{' '}
                        <strong style={{ color: hazardColor }}>
                          {hMeta.indicatorValue} {hMeta.indicatorUnit === 'index' ? 'idx' : hMeta.indicatorUnit}
                        </strong>
                      </div>
                      <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">
                        {cm.facilitiesMonitored} monitored sites · {cm.directExposureCount} direct · {cm.routeBottleneckCount} route flags
                      </div>
                      <div className="mt-1 font-mono-tech text-[9.5px] text-[var(--forest)]">
                        {t.map.cityTooltipZoom}
                      </div>
                    </div>
                  </Tooltip>
                </Marker>
              );
            })}

          {/* Illustrative reference hazard zones (city view only) */}
          {!isNationalView &&
            showZones &&
            visibleZones.map((zone) => {
              const positions = validatePolyline(zone.coordinates);
              return (
                <Polygon
                  key={zone.id}
                  positions={positions}
                  pathOptions={{
                    color: hazardColor,
                    weight: 1.75,
                    dashArray: '6 5',
                    fillColor: hazardColor,
                    fillOpacity: isDark ? 0.2 : 0.16,
                  }}
                >
                  <Tooltip sticky className="ecovia-tooltip">
                    <div className="max-w-[230px]">
                      <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                        {zone.classification}
                      </div>
                      <div className="font-semibold text-[var(--ink)] mt-0.5">{zone.name}</div>
                      <div className="text-[11px] text-[var(--ink-secondary)] mt-1 leading-snug">
                        {zone.sourceNote}
                      </div>
                    </div>
                  </Tooltip>
                </Polygon>
              );
            })}

          {/* Feeder corridors — dashed amber for potentially exposed access corridors (city view only) */}
          {!isNationalView &&
            showRoutes &&
            validFacilities.map((facility) => {
              const pts = validatePolyline(facility.feederCorridor.coordinates);
              if (pts.length < 2) return null;
              const exp = facility.exposure[activeHazard];
              const isExposed = exp.routeExposure !== 'outside';
              const isSelected = facility.id === selectedFacilityId;

              return (
                <Polyline
                  key={`${facility.feederCorridor.id}-${activeHazard}`}
                  positions={pts}
                  pathOptions={{
                    color: isExposed
                      ? isDark
                        ? '#E5B763'
                        : '#C4841D'
                      : isDark
                      ? '#789A8D'
                      : '#5B746B',
                    weight: isSelected ? 4.5 : isExposed ? 3.2 : 2.1,
                    dashArray: isExposed ? '8 6' : undefined,
                    opacity: isSelected ? 0.98 : isExposed ? 0.9 : 0.65,
                  }}
                  eventHandlers={{
                    click: () => onSelectFacility(facility.id),
                  }}
                >
                  <Tooltip sticky className="ecovia-tooltip">
                    <div className="max-w-[220px]">
                      <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                        {isExposed ? 'Potential Corridor Exposure' : 'Clear Feeder Corridor'}
                      </div>
                      <div className="font-semibold text-[var(--ink)] mt-0.5">
                        {facility.feederCorridor.name}
                      </div>
                      <div className="text-[10.5px] text-[var(--ink-secondary)] mt-0.5">
                        Linked to {facility.name}
                      </div>
                    </div>
                  </Tooltip>
                </Polyline>
              );
            })}

          {/* Facility Markers (city view only) */}
          {!isNationalView &&
            showFacilities &&
            validFacilities.map((facility) => {
              const isSelected = facility.id === selectedFacilityId;
              const exp = facility.exposure[activeHazard];
              const icon = createFacilityIcon(facility, activeHazard, isSelected, isDark);

              return (
                <Marker
                  key={`${facility.id}-${activeHazard}-${isSelected ? 'sel' : 'base'}-${
                    isDark ? 'd' : 'l'
                  }`}
                  position={[facility.coordinates.lat, facility.coordinates.lng]}
                  icon={icon}
                  zIndexOffset={isSelected ? 500 : 100}
                  eventHandlers={{
                    click: () => onSelectFacility(facility.id),
                  }}
                >
                  <Tooltip direction="top" offset={[0, -18]} className="ecovia-tooltip">
                    <div>
                      <div className="font-semibold text-[var(--ink)]">{facility.name}</div>
                      <div className="text-[10px] text-[var(--ink-muted)]">
                        {getFacilityTypeLabel(facility.type)} · {facility.wardOrArea}
                      </div>
                      <div className="mt-1 font-mono-tech text-[10px] text-[var(--ink-secondary)]">
                        Direct: {exp.directExposure} · Route: {exp.routeExposure}
                      </div>
                    </div>
                  </Tooltip>
                </Marker>
              );
            })}

          {/* Animated Cyclone & Potential Formation Tracks Overlay */}
          {showCycloneTrack &&
            cyclones.map((cyc) => {
              if (!isValidLatLng(cyc.coordinates)) return null;
              const isWatch = cyc.kind === 'potential_formation';
              const isSel = activeCyclone?.id === cyc.id;
              const primaryColor = isWatch
                ? isDark
                  ? '#E5B763'
                  : '#C4841D'
                : cyc.alertLevel === 'Red'
                ? '#B33A22'
                : cyc.alertLevel === 'Orange'
                ? '#C05633'
                : isDark
                ? '#62B4AF'
                : '#265C5E';

              const pastPts: [number, number][] = cyc.track
                .filter((p) => p.kind === 'past' || p.kind === 'current')
                .map((p) => [p.lat, p.lng]);
              const forecastPts: [number, number][] = cyc.track
                .filter((p) => p.kind === 'current' || p.kind === 'forecast')
                .map((p) => [p.lat, p.lng]);

              const cycIcon = createCycloneMarkerIcon(cyc, isSel, isDark);

              return (
                <div key={`cyc-group-${cyc.id}`}>
                  {/* Subtle wind-radius / watch halo */}
                  <Circle
                    center={[cyc.coordinates.lat, cyc.coordinates.lng]}
                    radius={cyc.windRadiusKm * 1000}
                    pathOptions={{
                      color: primaryColor,
                      weight: isWatch ? 1.5 : 1.25,
                      dashArray: isWatch ? '6 6' : undefined,
                      fillColor: primaryColor,
                      fillOpacity: isWatch ? 0.1 : 0.14,
                    }}
                  />

                  {/* Past track solid line */}
                  {pastPts.length >= 2 && (
                    <Polyline
                      positions={pastPts}
                      pathOptions={{
                        color: primaryColor,
                        weight: 2.6,
                        opacity: 0.9,
                      }}
                    />
                  )}

                  {/* Forecast / projected track dashed line */}
                  {forecastPts.length >= 2 && (
                    <Polyline
                      positions={forecastPts}
                      pathOptions={{
                        color: primaryColor,
                        weight: 2.2,
                        dashArray: '7 6',
                        opacity: 0.85,
                      }}
                    />
                  )}

                  {/* Track waypoint dots */}
                  {cyc.track
                    .filter((p) => p.kind !== 'current')
                    .map((pt, i) => (
                      <CircleMarker
                        key={`${cyc.id}-wp-${i}`}
                        center={[pt.lat, pt.lng]}
                        radius={pt.kind === 'forecast' ? 3.5 : 3}
                        pathOptions={{
                          color: primaryColor,
                          fillColor: pt.kind === 'forecast' ? (isDark ? '#14201D' : '#FAF8F2') : primaryColor,
                          fillOpacity: 1,
                          weight: 1.5,
                        }}
                      >
                        <Tooltip direction="top" offset={[0, -6]} className="ecovia-tooltip">
                          <div className="font-mono-tech text-[10px]">
                            <strong>{pt.timestamp}</strong>
                            {pt.windKmh ? ` · ${pt.windKmh} km/h` : ''}
                            {pt.category ? ` · ${localizeCycloneCategory(pt.category, t)}` : ''}
                          </div>
                        </Tooltip>
                      </CircleMarker>
                    ))}

                  {/* Animated pulsing cyclone / dashed watch marker */}
                  <Marker
                    position={[cyc.coordinates.lat, cyc.coordinates.lng]}
                    icon={cycIcon}
                    zIndexOffset={700}
                    eventHandlers={{
                      click: () => handleSelectCyclone(cyc),
                    }}
                  />
                </div>
              );
            })}
        </MapContainer>

        {/* Custom Zoom & Reset Controls */}
        <div className="absolute top-3 right-3 z-[400] flex flex-col border border-[var(--border-strong)] bg-[var(--bg-elevated)]">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label="Zoom in"
            className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label="Zoom out"
            className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setResetToken((n) => n + 1)}
            aria-label="Reset map view"
            title="Reset map position"
            className="w-8 h-8 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Interactive Compass overlay bottom-right (above attribution) */}
        <div className="absolute bottom-7 right-3 z-[400]">
          <CompassWidget variant="overlay" compact />
        </div>

        {/* Selected location stamp top-left */}
        <div className="absolute top-3 left-3 z-[400] max-w-[260px] border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_95%,transparent)] px-2.5 py-1.5">
          <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            {isNationalView
              ? `India · ${t.hazards[activeHazard]}`
              : `${district.state} · ${t.hazards[activeHazard]}`}
          </div>
          <div className="font-display text-xs font-semibold text-[var(--ink)] mt-0.5 leading-tight">
            {isNationalView ? t.map.allIndiaOverview : district.name}
          </div>
          {mouseCoord && (
            <div className="font-mono-tech text-[9.5px] text-[var(--ink-secondary)] mt-1">
              {formatCoord(mouseCoord.lat, 'lat')}, {formatCoord(mouseCoord.lng, 'lng')}
            </div>
          )}
          {!isNationalView && onReturnNational && (
            <button
              type="button"
              onClick={onReturnNational}
              className="mt-1.5 inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--forest)] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" aria-hidden="true" />
              {t.map.allIndiaBack}
            </button>
          )}
        </div>

        {/* Overlay loading / error notice */}
        {showRadar && (radarLoading || radarError) && (
          <div className="absolute bottom-8 left-3 z-[400] px-2.5 py-1 border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_95%,transparent)] text-[10px] font-mono-tech text-[var(--ink)]">
            {radarLoading ? t.map.radarLoading : t.map.radarUnavailable}
          </div>
        )}

        {mapPickType && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[460] px-3 py-1.5 border border-[#8D3B20] bg-[#C05633] text-[#FAF8F2] rounded-[2px] shadow-md flex items-center gap-2.5 text-xs font-semibold whitespace-nowrap">
            <span>
              {t.pinned.mapPickBanner} ({t.pinned.pinTypes[mapPickType]})
            </span>
            {onCancelMapPick && (
              <button
                type="button"
                onClick={onCancelMapPick}
                className="underline underline-offset-2 text-[11px] font-medium cursor-pointer"
              >
                {t.pinned.mapPickCancel}
              </button>
            )}
          </div>
        )}

        {invalidCount > 0 && (
          <div className="absolute bottom-14 left-3 z-[400] px-2.5 py-1 border border-[var(--status-risk)] bg-[var(--status-risk-bg)] text-[var(--status-risk)] text-[10px] font-mono-tech">
            {invalidCount} record(s) skipped due to invalid coordinates
          </div>
        )}

        {/* Clicked Cyclone / Formation Inspector Card */}
        {activeCyclone && (() => {
          const distKm = haversineKm(
            refPoint.lat,
            refPoint.lng,
            activeCyclone.coordinates.lat,
            activeCyclone.coordinates.lng
          );
          const brgDeg = computeBearingDeg(
            refPoint.lat,
            refPoint.lng,
            activeCyclone.coordinates.lat,
            activeCyclone.coordinates.lng
          );
          const isWatch = activeCyclone.kind === 'potential_formation';
          return (
            <div className="absolute bottom-8 left-3 z-[450] w-[290px] sm:w-[320px] max-w-[calc(100%-24px)] border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_97%,transparent)] shadow-lg rounded-[2px] overflow-hidden">
              <div
                className="px-3 py-2 border-b border-[var(--border-hairline)] flex items-start justify-between gap-2"
                style={{
                  borderTopWidth: '3px',
                  borderTopColor: isWatch ? '#C4841D' : '#C05633',
                }}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                    <span
                      className={`font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border font-semibold ${
                        isWatch
                          ? 'border-[#C4841D] bg-[var(--status-caution-bg)] text-[var(--status-caution)]'
                          : 'border-[#C05633] bg-[var(--status-risk-bg)] text-[#C05633]'
                      }`}
                    >
                      {isWatch ? t.cyclone.potentialFormation : t.cyclone.activeCyclone}
                    </span>
                    <span className="font-mono-tech text-[9px] uppercase px-1.5 py-0.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]">
                      {activeCyclone.isIllustrative ? 'SAMPLE WATCH' : 'LIVE GDACS'}
                    </span>
                  </div>
                  <div className="font-display text-xs font-bold text-[var(--ink)] leading-snug">
                    {localizeSampleSystem(activeCyclone, t).name}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectCyclone(null)}
                  aria-label={t.cyclone.inspectPopupClose}
                  className="p-0.5 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-3 space-y-2 text-[11px]">
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono-tech tabular-nums">
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.windSpeed}</div>
                    <div className="font-semibold text-[var(--ink)]">{activeCyclone.windSpeedKmh} km/h</div>
                  </div>
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.distanceAway}</div>
                    <div className="font-semibold text-[#C05633]">
                      {formatDistanceKm(distKm)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.basinLabel}</div>
                    <div className="font-medium text-[var(--ink)]">{localizeBasin(activeCyclone.basin, t)}</div>
                  </div>
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.category}</div>
                    <div className="font-medium text-[var(--ink)]">{localizeCycloneCategory(activeCyclone.category, t)}</div>
                  </div>
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.bearingFromLoc}</div>
                    <div className="text-[var(--ink)] inline-flex items-center gap-1">
                      <Compass className="w-3 h-3 text-[var(--hazard-cyclone)]" aria-hidden="true" />
                      {bearingToCardinal(brgDeg)} · {Math.round(brgDeg)}°
                    </div>
                  </div>
                  <div>
                    <div className="text-[9.5px] text-[var(--ink-muted)] uppercase">{t.cyclone.windRadius}</div>
                    <div className="text-[var(--ink)]">{activeCyclone.windRadiusKm} km</div>
                  </div>
                  <div className="col-span-2 text-[10px] text-[var(--ink-secondary)]">
                    {formatCoord(activeCyclone.coordinates.lat, 'lat')}, {formatCoord(activeCyclone.coordinates.lng, 'lng')} · {localizeSampleSystem(activeCyclone, t).timestamp}
                  </div>
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)] leading-snug border-t border-[var(--border-hairline)] pt-2">
                  {localizeSampleSystem(activeCyclone, t).summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex items-center gap-3">
                    <a
                      href={activeCyclone.advisoryUrl || 'https://www.gdacs.org/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:underline"
                    >
                      GDACS
                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                    </a>
                    <a
                      href={IMD_RSMC_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-medium text-[var(--forest)] hover:underline"
                    >
                      {t.cyclone.officialRsmcBtn}
                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                    </a>
                  </div>
                  {activeCyclone.movementLabel && (
                    <span className="font-mono-tech text-[9.5px] text-[var(--ink-muted)]">
                      {activeCyclone.movementLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Crisp horizontal cartographic legend strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-3 py-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--ink-secondary)]">
        {isNationalView ? (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-2.5 h-2.5 inline-block"
                  style={{ backgroundColor: hazardColor }}
                  aria-hidden="true"
                />
                {t.map.legendCityMarker} ({t.hazards[activeHazard]})
              </span>
              {showRadar && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--hazard-flood)] bg-[color-mix(in_srgb,var(--hazard-flood)_12%,transparent)] text-[var(--ink)] rounded-[2px]">
                  <CloudRain className="w-3 h-3 text-[var(--hazard-flood)]" aria-hidden="true" />
                  {t.map.legendRadar}
                </span>
              )}
              {showSatellite && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_12%,transparent)] text-[var(--ink)] rounded-[2px]">
                  <Satellite className="w-3 h-3 text-[var(--forest)]" aria-hidden="true" />
                  {t.map.legendSatellite} · {gibsDate}
                </span>
              )}
              {showCycloneTrack && cyclones.length > 0 && (
                <>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border"
                      style={{ backgroundColor: '#C05633', borderColor: '#FAF8F2' }}
                      aria-hidden="true"
                    />
                    {t.cyclone.legendActivePulse}
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border border-dashed"
                      style={{ borderColor: '#C4841D', backgroundColor: 'rgba(196,132,29,0.2)' }}
                      aria-hidden="true"
                    />
                    {t.cyclone.legendPotentialWatch}
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-4 border-t-2 border-dashed inline-block"
                      style={{ borderColor: '#C05633' }}
                      aria-hidden="true"
                    />
                    {t.cyclone.legendForecastTrack}
                  </span>
                </>
              )}
              {pinnedPlaces.length > 0 && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] rounded-[2px]">
                  <span className="w-2 h-2 rounded-full bg-[#1F4B3D] inline-block" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#B57B1B] inline-block" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#C05633] inline-block" aria-hidden="true" />
                  {t.pinned.barTitle} ({pinnedPlaces.length})
                </span>
              )}
            </div>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)] whitespace-nowrap">
              {allDistricts.length} · {t.map.legendNationalNote}
            </span>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-3.5 h-2.5 inline-block border border-dashed"
                  style={{
                    borderColor: hazardColor,
                    backgroundColor: `color-mix(in srgb, ${hazardColor} 20%, transparent)`,
                  }}
                  aria-hidden="true"
                />
                {t.map.legendZone}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-4 border-t-[2.5px] border-dashed inline-block"
                  style={{ borderColor: isDark ? '#E5B763' : '#C4841D' }}
                  aria-hidden="true"
                />
                {t.map.legendRoute}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-2.5 h-2.5 inline-block rounded-[1px]"
                  style={{ backgroundColor: isDark ? '#3D1E17' : '#A34129', border: '1px solid #F2A38F' }}
                  aria-hidden="true"
                />
                {t.map.legendDirect}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-2.5 h-2.5 inline-block rounded-[1px]"
                  style={{ backgroundColor: isDark ? '#23312B' : '#183D35', border: '1px solid #D6A34D' }}
                  aria-hidden="true"
                />
                {t.map.legendRouteOnly}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span
                  className="w-2.5 h-2.5 inline-block rounded-[1px]"
                  style={{
                    backgroundColor: isDark ? '#1B2D28' : '#FAF8F2',
                    border: `1px solid ${isDark ? '#6FA592' : '#183D35'}`,
                  }}
                  aria-hidden="true"
                />
                {t.map.legendOutside}
              </span>
              {showRadar && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--hazard-flood)] bg-[color-mix(in_srgb,var(--hazard-flood)_12%,transparent)] text-[var(--ink)] rounded-[2px]">
                  <CloudRain className="w-3 h-3 text-[var(--hazard-flood)]" aria-hidden="true" />
                  {t.map.legendRadar}
                </span>
              )}
              {showSatellite && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_12%,transparent)] text-[var(--ink)] rounded-[2px]">
                  <Satellite className="w-3 h-3 text-[var(--forest)]" aria-hidden="true" />
                  {t.map.legendSatellite} · {gibsDate}
                </span>
              )}
              {showCycloneTrack && cyclones.length > 0 && (
                <>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border"
                      style={{ backgroundColor: '#C05633', borderColor: '#FAF8F2' }}
                      aria-hidden="true"
                    />
                    {t.cyclone.legendActivePulse}
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block border border-dashed"
                      style={{ borderColor: '#C4841D', backgroundColor: 'rgba(196,132,29,0.2)' }}
                      aria-hidden="true"
                    />
                    {t.cyclone.legendPotentialWatch}
                  </span>
                </>
              )}
              {pinnedPlaces.length > 0 && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono-tech text-[10px] px-1.5 py-0.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] rounded-[2px]">
                  <span className="w-2 h-2 rounded-full bg-[#1F4B3D] inline-block" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#B57B1B] inline-block" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-[#C05633] inline-block" aria-hidden="true" />
                  {t.pinned.barTitle} ({pinnedPlaces.length})
                </span>
              )}
            </div>

            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)] whitespace-nowrap">
              {t.map.legendPolygonsNote}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
