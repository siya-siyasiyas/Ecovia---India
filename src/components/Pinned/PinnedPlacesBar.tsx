import { useState } from 'react';
import {
  Briefcase,
  Building2,
  Crosshair,
  GraduationCap,
  Home,
  Loader2,
  Lock,
  MapPin,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type {
  DistrictRecord,
  LatLngTuple,
  PinSource,
  PinType,
  PinnedPlace,
} from '../../types/climate';
import { useLanguage } from '../../i18n/LanguageContext';
import { findNearestDistrict } from '../../services/pinnedPlaces';

interface PinnedPlacesBarProps {
  pins: PinnedPlace[];
  activePinId: string | null;
  maxPins: number;
  isFull: boolean;
  districts: DistrictRecord[];
  mapPickType: PinType | null;
  pendingMapLabel: string;
  onStartMapPick: (type: PinType, label: string) => void;
  onCancelMapPick: () => void;
  onAddPin: (input: {
    type: PinType;
    label: string;
    coordinates: LatLngTuple;
    districtId?: string;
    source: PinSource;
  }) => void;
  onSelectPin: (id: string) => void;
  onDeletePin: (id: string) => void;
  briefOpen: boolean;
  onToggleBrief: () => void;
}

export function getPinTypeIcon(type: PinType) {
  switch (type) {
    case 'home':
      return Home;
    case 'school':
      return GraduationCap;
    case 'workplace':
      return Briefcase;
  }
}

export function getPinTypeAccent(type: PinType): string {
  switch (type) {
    case 'home':
      return 'var(--forest)';
    case 'school':
      return '#B57B1B';
    case 'workplace':
      return '#C05633';
  }
}

export function PinnedPlacesBar({
  pins,
  activePinId,
  maxPins,
  isFull,
  districts,
  mapPickType,
  onStartMapPick,
  onCancelMapPick,
  onAddPin,
  onSelectPin,
  onDeletePin,
  briefOpen,
  onToggleBrief,
}: PinnedPlacesBarProps) {
  const { t } = useLanguage();
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [draftType, setDraftType] = useState<PinType>('home');
  const [draftLabel, setDraftLabel] = useState('');
  const [selectedCityId, setSelectedCityId] = useState('');
  const [gpsStatus, setGpsStatus] = useState<
    'idle' | 'loading' | 'denied' | 'unavailable'
  >('idle');

  const closeCreator = () => {
    setCreatorOpen(false);
    setDraftLabel('');
    setSelectedCityId('');
    setGpsStatus('idle');
    if (mapPickType) onCancelMapPick();
  };

  const resolvedLabel = (fallback?: string) => {
    const trimmed = draftLabel.trim();
    if (trimmed) return trimmed;
    if (fallback) return `${t.pinned.pinTypes[draftType]} · ${fallback}`;
    return t.pinned.pinTypes[draftType];
  };

  const handleGpsPin = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('unavailable');
      return;
    }
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          setGpsStatus('unavailable');
          return;
        }
        const nearest = findNearestDistrict({ lat, lng }, districts);
        onAddPin({
          type: draftType,
          label: resolvedLabel(nearest?.name ?? 'GPS'),
          coordinates: { lat, lng },
          districtId: nearest?.id,
          source: 'gps',
        });
        setGpsStatus('idle');
        closeCreator();
      },
      (err) => {
        setGpsStatus(err.code === err.PERMISSION_DENIED ? 'denied' : 'unavailable');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleCityPin = (cityId: string) => {
    setSelectedCityId(cityId);
    const city = districts.find((d) => d.id === cityId);
    if (!city) return;
    onAddPin({
      type: draftType,
      label: resolvedLabel(city.name),
      coordinates: { lat: city.center.lat, lng: city.center.lng },
      districtId: city.id,
      source: 'city',
    });
    closeCreator();
  };

  const handleMapPick = () => {
    onStartMapPick(draftType, draftLabel.trim());
    setCreatorOpen(false);
  };

  return (
    <section
      aria-label={t.pinned.barTitle}
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px] overflow-hidden"
    >
      <div className="px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: title + saved pin chips */}
        <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 pr-2 border-r border-[var(--border-hairline)] shrink-0">
            <MapPin className="w-3.5 h-3.5 text-[#C05633]" aria-hidden="true" />
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.05em] font-semibold text-[var(--ink)]">
              {t.pinned.barTitle}
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)] tabular-nums">
              {pins.length}/{maxPins}
            </span>
          </div>

          {pins.length === 0 ? (
            <span className="text-xs text-[var(--ink-secondary)]">
              {t.pinned.emptyPrompt}
            </span>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5" role="group">
              {pins.map((pin) => {
                const Icon = getPinTypeIcon(pin.type);
                const active = pin.id === activePinId;
                const accent = getPinTypeAccent(pin.type);
                return (
                  <div
                    key={pin.id}
                    className={`inline-flex items-center border rounded-[2px] transition-colors ${
                      active
                        ? 'bg-[var(--bg-elevated)] border-[var(--border-strong)] shadow-[inset_2px_0_0_0_#C05633]'
                        : 'bg-[var(--bg-canvas)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectPin(pin.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] cursor-pointer whitespace-nowrap"
                      aria-pressed={active}
                    >
                      <Icon
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: accent }}
                        aria-hidden="true"
                      />
                      <span className="max-w-[140px] truncate">{pin.label}</span>
                      <span
                        className="font-mono-tech text-[8.5px] uppercase px-1 py-0.5 border border-[var(--status-caution)] bg-[var(--status-caution-bg)] text-[var(--status-caution)] rounded-[2px] shrink-0"
                        title={t.safety.unverified_pin_badge}
                      >
                        !
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePin(pin.id)}
                      aria-label={`${t.pinned.deletePinLabel}: ${pin.label}`}
                      title={t.pinned.deletePinLabel}
                      className="pr-2 pl-1 py-1.5 text-[var(--ink-muted)] hover:text-[#C05633] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: privacy note + Brief toggle + Add Pin button */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1 font-mono-tech text-[9.5px] text-[var(--ink-muted)]">
            <Lock className="w-2.5 h-2.5" aria-hidden="true" />
            {t.pinned.privacyNote}
          </span>

          {pins.length > 0 && activePinId && (
            <button
              type="button"
              onClick={onToggleBrief}
              className="h-7 px-2.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,var(--bg-elevated))] text-[var(--forest)] hover:bg-[color-mix(in_srgb,var(--forest)_18%,var(--bg-elevated))] rounded-[2px] text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              {briefOpen ? t.pinned.briefCloseBtn : t.pinned.briefOpenBtn}
            </button>
          )}

          {mapPickType ? (
            <button
              type="button"
              onClick={onCancelMapPick}
              className="h-7 px-2.5 border border-[#C05633] bg-[color-mix(in_srgb,#C05633_12%,var(--bg-elevated))] text-[#C05633] rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <X className="w-3 h-3" aria-hidden="true" />
              {t.pinned.mapPickCancel}
            </button>
          ) : (
            <button
              type="button"
              disabled={isFull}
              onClick={() => setCreatorOpen((v) => !v)}
              className={`h-7 px-2.5 border rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                isFull
                  ? 'border-[var(--border-hairline)] text-[var(--ink-muted)] cursor-not-allowed opacity-65'
                  : creatorOpen
                  ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] cursor-pointer'
                  : 'border-[#8D3B20] bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] cursor-pointer'
              }`}
              title={isFull ? t.pinned.maxReached : t.pinned.addPinBtn}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isFull ? t.pinned.maxReached : t.pinned.addPinBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Pin Creator Panel */}
      {creatorOpen && !isFull && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 sm:px-4 py-3 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            {/* Pin type selector */}
            <div className="md:col-span-4 space-y-1">
              <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                {t.pinned.pinTypeLabel}
              </div>
              <div className="flex items-center gap-1" role="group">
                {(['home', 'school', 'workplace'] as PinType[]).map((type) => {
                  const Icon = getPinTypeIcon(type);
                  const active = draftType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDraftType(type)}
                      className={`flex-1 h-8 px-2 text-[11px] font-medium border rounded-[2px] inline-flex items-center justify-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.pinned.pinTypes[type]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom label */}
            <div className="md:col-span-3 space-y-1">
              <label
                htmlFor="ecovia-pin-label"
                className="block font-mono-tech text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]"
              >
                {t.pinned.pinLabelField}
              </label>
              <input
                id="ecovia-pin-label"
                type="text"
                maxLength={40}
                value={draftLabel}
                onChange={(e) => setDraftLabel(e.target.value)}
                placeholder={t.pinned.pinLabelPlaceholder}
                className="w-full h-8 px-2.5 text-xs border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink)] rounded-[2px] focus:outline-none focus:border-[var(--forest)]"
              />
            </div>

            {/* Methods: GPS / Click Map / City */}
            <div className="md:col-span-5 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleGpsPin}
                disabled={gpsStatus === 'loading'}
                className="h-8 px-2.5 border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_10%,var(--bg-surface))] hover:bg-[color-mix(in_srgb,var(--forest)_18%,var(--bg-surface))] text-[var(--forest)] rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {gpsStatus === 'loading' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{gpsStatus === 'loading' ? t.pinned.gpsLoading : t.pinned.methodGps}</span>
              </button>

              <button
                type="button"
                onClick={handleMapPick}
                className="h-8 px-2.5 border border-[#C05633] bg-[color-mix(in_srgb,#C05633_10%,var(--bg-surface))] hover:bg-[color-mix(in_srgb,#C05633_18%,var(--bg-surface))] text-[#C05633] rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.pinned.methodMap}</span>
              </button>

              <div className="relative flex-1 min-w-[145px]">
                <Building2
                  className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  aria-label={t.pinned.methodCity}
                  value={selectedCityId}
                  onChange={(e) => handleCityPin(e.target.value)}
                  className="w-full h-8 pl-7 pr-2 text-[11px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink)] rounded-[2px] cursor-pointer"
                >
                  <option value="">{t.pinned.pickCityPlaceholder}</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.state})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 text-[var(--ink-muted)] font-mono-tech text-[10px]">
              <Lock className="w-3 h-3" aria-hidden="true" />
              {t.pinned.privacyNote}
            </span>

            {(gpsStatus === 'denied' || gpsStatus === 'unavailable') && (
              <span className="text-[#C05633] font-medium">
                {gpsStatus === 'denied' ? t.pinned.gpsDenied : t.pinned.gpsUnavailable}
              </span>
            )}

            <button
              type="button"
              onClick={closeCreator}
              className="text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer font-medium"
            >
              {t.pinned.cancelBtn}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
