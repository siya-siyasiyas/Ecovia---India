import { useState } from 'react';
import { ArrowRight, ExternalLink, Megaphone } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CycloneEvent,
  DisasterFeedSource,
  DistrictComputedMetrics,
  DistrictRecord,
  FacilityRecord,
  GdacsAlertEvent,
  HazardType,
  LatLngTuple,
  LiveWeatherData,
  NavSection,
  PinSource,
  PinType,
  PinnedPlace,
  PreparednessGuide,
  UserRole,
} from '../../types/climate';
import {
  getHazardColor,
  ROLE_OPTIONS,
} from '../../data/dataProvider';
import { buildCycloneSeriesChart } from '../../data/cycloneData';
import { ClimateMap } from '../Map/ClimateMap';
import { CycloneStatusPanel } from '../Map/CycloneStatusPanel';
import { FacilityInspector } from '../Map/FacilityInspector';
import { NationalCityPanel } from '../Map/NationalCityPanel';
import { ConfidenceTag } from '../Common/ConfidenceTag';
import { DataDisclaimer } from '../Common/DataDisclaimer';
import { LiveWeatherPanel } from '../Common/LiveWeatherPanel';
import { AnnouncementGenerator } from '../Common/AnnouncementGenerator';
import { PinnedPlacesBar } from '../Pinned/PinnedPlacesBar';
import { DailyRiskBriefDrawer } from '../Pinned/DailyRiskBriefDrawer';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  getHazardWindowKeys,
  OFFICIAL_BULLETIN_LINKS,
} from '../../config/alertWindows';
import {
  localizeCity,
  localizeCorridorName,
  localizeFacilityName,
  localizeRegionLabel,
  localizeState,
} from '../../i18n/placeTranslations';

interface OverviewViewProps {
  district: DistrictRecord;
  facilities: FacilityRecord[];
  metrics: DistrictComputedMetrics;
  activeHazard: HazardType;
  activeRole: UserRole;
  selectedFacilityId: string | null;
  preparedness: PreparednessGuide;
  isDark: boolean;
  isNationalView: boolean;
  allDistricts: DistrictRecord[];
  allFacilities: FacilityRecord[];
  onSelectFacility: (id: string) => void;
  onSelectCity: (districtId: string) => void;
  onReturnNational: () => void;
  onHazardChange: (h: HazardType) => void;
  onRoleChange: (r: UserRole) => void;
  onNavigate: (section: NavSection) => void;
  focusSelected?: boolean;
  liveCyclones: CycloneEvent[];
  liveAlerts: GdacsAlertEvent[];
  sampleWatchSystems: CycloneEvent[];
  mapCyclones: CycloneEvent[];
  feedSource: DisasterFeedSource | null;
  feedAgeMinutes: number;
  feedLoading: boolean;
  feedFetchedAt: number | null;
  showSampleWatch: boolean;
  cycloneThresholdKm: number;
  otherThresholdKm: number;
  referenceCoord: LatLngTuple;
  referenceLabel: string;
  selectedCycloneId: string | null;
  focusCycloneToken: number;
  onRefreshCycloneFeed: () => void;
  onToggleSampleWatch: () => void;
  onCycloneThresholdChange: (km: number) => void;
  onOtherThresholdChange: (km: number) => void;
  onSelectCyclone: (c: CycloneEvent | null) => void;
  onInspectCyclone: (c: CycloneEvent) => void;
  pinnedPlaces: PinnedPlace[];
  activePin: PinnedPlace | null;
  activePinId: string | null;
  maxPins: number;
  pinsFull: boolean;
  mapPickType: PinType | null;
  pendingMapLabel: string;
  briefOpen: boolean;
  onToggleBrief: () => void;
  onCloseBrief: () => void;
  onStartMapPick: (type: PinType, label: string) => void;
  onCancelMapPick: () => void;
  onMapPinClick: (coord: LatLngTuple) => void;
  onAddPin: (input: {
    type: PinType;
    label: string;
    coordinates: LatLngTuple;
    districtId?: string;
    source: PinSource;
  }) => void;
  onSelectPin: (id: string) => void;
  onDeletePin: (id: string) => void;
  onInspectFacilityFromPin: (facilityId: string, hazard?: HazardType) => void;
  onOpenEmergencyDirections: (pin: PinnedPlace, hazard: HazardType) => void;
}

export function OverviewView({
  district,
  facilities,
  metrics,
  activeHazard,
  activeRole,
  selectedFacilityId,
  preparedness,
  isDark,
  isNationalView,
  allDistricts,
  allFacilities,
  onSelectFacility,
  onSelectCity,
  onReturnNational,
  onHazardChange,
  onRoleChange,
  onNavigate,
  focusSelected = false,
  liveCyclones,
  liveAlerts,
  sampleWatchSystems,
  mapCyclones,
  feedSource,
  feedAgeMinutes,
  feedLoading,
  feedFetchedAt,
  showSampleWatch,
  cycloneThresholdKm,
  otherThresholdKm,
  referenceCoord,
  referenceLabel,
  selectedCycloneId,
  focusCycloneToken,
  onRefreshCycloneFeed,
  onToggleSampleWatch,
  onCycloneThresholdChange,
  onOtherThresholdChange,
  onSelectCyclone,
  onInspectCyclone,
  pinnedPlaces,
  activePin,
  activePinId,
  maxPins,
  pinsFull,
  mapPickType,
  pendingMapLabel,
  briefOpen,
  onToggleBrief,
  onCloseBrief,
  onStartMapPick,
  onCancelMapPick,
  onMapPinClick,
  onAddPin,
  onSelectPin,
  onDeletePin,
  onInspectFacilityFromPin,
  onOpenEmergencyDirections,
}: OverviewViewProps) {
  const { lang, t } = useLanguage();
  const [liveWeather, setLiveWeather] = useState<LiveWeatherData | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(false);
  const hazardMeta = district.hazards[activeHazard];
  const localizedCityName = localizeCity(district.id, district.name, t);
  const localizedStateName = localizeState(district.state, t);
  const localizedBriefing = t.briefing.guides[activeRole][activeHazard];
  const localizedRefPeriod = isNationalView
    ? t.ui.overviewExtra.nationalRefPeriod
    : activeHazard === 'cyclone'
    ? t.ui.overviewExtra.cycloneRefPeriod
    : t.ui.overviewExtra.referencePeriodTpl;
  const localizedClimateBrief = isNationalView
    ? t.ui.overviewExtra.nationalBrief
    : t.ui.overviewExtra.cityBriefTpl
        .replace('{city}', localizedCityName)
        .replace('{state}', localizedStateName);
  const localizedElevation = isNationalView
    ? t.ui.overviewExtra.nationalElevation
    : t.ui.overviewExtra.elevationTpl.replace(
        '{range}',
        district.elevationRangeM.replace(/\s*above MSL$/i, '')
      );
  const localizedNotice = isNationalView
    ? t.ui.disclaimer.nationalNotice
    : t.ui.disclaimer.cityNotice;
  const hazardColor = getHazardColor(activeHazard, isDark);
  const selectedFacility =
    facilities.find((f) => f.id === selectedFacilityId) || null;
  const routeOnlyFacilities = facilities.filter(
    (f) =>
      f.exposure[activeHazard].directExposure === 'outside' &&
      f.exposure[activeHazard].routeExposure !== 'outside'
  );

  return (
    <div className="space-y-6 animate-ecovia-in">
      {/* Editorial masthead */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-end pb-5 border-b border-[var(--border-hairline)]">
        <div className="xl:col-span-8 space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)] font-mono-tech">
            <span>{localizeRegionLabel(district, t)}</span>
            <span aria-hidden="true">·</span>
            <span>{localizedRefPeriod}</span>
          </div>
          <h1
            className="font-display font-bold text-[var(--ink)] tracking-[-0.02em] leading-[1.08]"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            {t.overview.heroHeading}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] max-w-3xl leading-relaxed">
            {localizedClimateBrief}
          </p>
        </div>

        <div className="xl:col-span-4 flex flex-col xl:items-end justify-end gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <ConfidenceTag level={hazardMeta.confidence} />
            <ConfidenceTag level={hazardMeta.gisVerification} />
          </div>
          <div className="text-xs text-[var(--ink-muted)] font-mono-tech xl:text-right">
            {t.overview.elevationPrefix}: {localizedElevation} · {t.topbar.updatedLabel} {district.lastUpdated}
          </div>
        </div>
      </section>

      {/* Live Observation Band (Open-Meteo — visually distinct from illustrative planning baseline) */}
      <LiveWeatherPanel
        districtName={isNationalView ? t.topbar.allIndiaOption : `${localizedCityName}, ${localizedStateName}`}
        lat={district.center.lat}
        lng={district.center.lng}
        isNationalView={isNationalView}
        onWeatherChange={setLiveWeather}
      />

      {/* Pinned Places (Home / School / Workplace — localStorage only) + 60-Second Daily Risk Brief */}
      <div className="space-y-3">
        <PinnedPlacesBar
          pins={pinnedPlaces}
          activePinId={activePinId}
          maxPins={maxPins}
          isFull={pinsFull}
          districts={allDistricts}
          mapPickType={mapPickType}
          pendingMapLabel={pendingMapLabel}
          onStartMapPick={onStartMapPick}
          onCancelMapPick={onCancelMapPick}
          onAddPin={onAddPin}
          onSelectPin={onSelectPin}
          onDeletePin={onDeletePin}
          briefOpen={briefOpen}
          onToggleBrief={onToggleBrief}
        />

        {briefOpen && activePin && (
          <DailyRiskBriefDrawer
            pin={activePin}
            activeHazard={activeHazard}
            districts={allDistricts}
            facilities={allFacilities}
            cyclones={mapCyclones}
            cycloneThresholdKm={cycloneThresholdKm}
            isDark={isDark}
            onClose={onCloseBrief}
            onInspectFacility={onInspectFacilityFromPin}
            onInspectCyclone={onInspectCyclone}
            onOpenEmergencyDirections={onOpenEmergencyDirections}
          />
        )}
      </div>

      {/* Explicit Illustrative Planning Baseline Divider + KPI strip */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] font-mono-tech text-[10px] uppercase tracking-[0.06em] font-semibold whitespace-nowrap">
              {t.overview.baselineBadge}
            </span>
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--ink-muted)] font-medium">
              {t.overview.baselineSectionTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {getHazardWindowKeys(activeHazard).map((wk) => (
              <span
                key={wk}
                className="font-mono-tech text-[10px] px-2 py-0.5 rounded-[2px] border border-[var(--forest)] bg-[color-mix(in_srgb,var(--forest)_8%,var(--bg-elevated))] text-[var(--forest)] font-semibold whitespace-nowrap"
              >
                {t.window[wk]}
              </span>
            ))}
          </div>
        </div>

        {/* Strict Official-Source Verification Gate Banner */}
        <div className="px-3.5 py-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] rounded-[2px] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[var(--ink-secondary)] leading-snug">
            {t.safety.official_only_gate}
          </span>
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[10px] shrink-0">
            <span className="text-[var(--ink-muted)] uppercase">
              {t.safety.official_bulletins_label}:
            </span>
            {OFFICIAL_BULLETIN_LINKS.map((b) => (
              <a
                key={b.code}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--forest)] hover:underline inline-flex items-center gap-0.5 font-medium"
              >
                {b.code}
                <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <section
          aria-label={t.ui.overviewExtra.keyIndicatorsAria}
          className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]"
        >
          <div className="p-4 lg:p-5">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.overview.kpiFacilities}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono-tech text-3xl font-semibold text-[var(--ink)] tabular-nums">
                {metrics.facilitiesMonitored}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">{t.overview.sampleSites}</span>
            </div>
            <div className="mt-1.5 text-xs text-[var(--ink-secondary)]">
              {localizedCityName} · {t.overview.kpiFacilitiesSub}
            </div>
          </div>

          <div className="p-4 lg:p-5">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.overview.kpiDirectExposure} ({t.hazards[activeHazard]})
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span
                className="font-mono-tech text-3xl font-semibold tabular-nums"
                style={{ color: hazardColor }}
              >
                {metrics.directExposureCount}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                / {metrics.facilitiesMonitored}
              </span>
            </div>
            <div className="mt-1.5 text-xs text-[var(--ink-secondary)]">
              {t.overview.kpiDirectExposureSub}
            </div>
          </div>

          <div className="p-4 lg:p-5">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.overview.kpiAccessBottlenecks}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono-tech text-3xl font-semibold text-[var(--status-caution)] tabular-nums">
                {metrics.routeBottleneckCount}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">
                ({metrics.routeOnlyExposureCount} {t.overview.routeOnlyLabel})
              </span>
            </div>
            <div className="mt-1.5 text-xs text-[var(--ink-secondary)]">
              {t.overview.kpiAccessBottlenecksSub}
            </div>
          </div>

          <div className="p-4 lg:p-5">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.overview.kpiCoverage}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono-tech text-2xl sm:text-[26px] font-semibold text-[var(--ink)] tabular-nums">
                {metrics.gisVerifiedCount}/{metrics.facilitiesMonitored}
              </span>
              <span className="text-xs text-[var(--ink-muted)]">{t.overview.landmarkRefs}</span>
            </div>
            <div className="mt-1.5 text-xs text-[var(--ink-secondary)]">
              {metrics.requiresVerificationCount} {t.overview.kpiCoverageSub}
            </div>
          </div>
        </section>

        <DataDisclaimer
          notice={localizedNotice}
          onInspectSources={() => onNavigate('sources')}
        />
      </div>

      {/* Asymmetric Spatial Workspace: Interactive Map centerpiece + Inspector / National City Index */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-8 flex flex-col">
          <ClimateMap
            district={district}
            facilities={facilities}
            activeHazard={activeHazard}
            selectedFacilityId={selectedFacilityId}
            onSelectFacility={onSelectFacility}
            onHazardChange={onHazardChange}
            isDark={isDark}
            heightClass="h-[440px] sm:h-[500px] lg:h-[540px]"
            focusSelected={focusSelected}
            isNationalView={isNationalView}
            allDistricts={allDistricts}
            allFacilities={allFacilities}
            onSelectCity={onSelectCity}
            onReturnNational={onReturnNational}
            cyclones={mapCyclones}
            selectedCycloneId={selectedCycloneId}
            onSelectCyclone={onSelectCyclone}
            referenceCoord={referenceCoord}
            focusCycloneToken={focusCycloneToken}
            pinnedPlaces={pinnedPlaces}
            activePinId={activePinId}
            mapPickType={mapPickType}
            onSelectPin={onSelectPin}
            onMapPinClick={onMapPinClick}
            onCancelMapPick={onCancelMapPick}
          />
        </div>

        <div className="xl:col-span-4 flex flex-col">
          {isNationalView ? (
            <NationalCityPanel
              districts={allDistricts}
              allFacilities={allFacilities}
              activeHazard={activeHazard}
              isDark={isDark}
              onSelectCity={onSelectCity}
            />
          ) : (
            <FacilityInspector
              facility={selectedFacility}
              activeHazard={activeHazard}
              onInspectExposure={() => onNavigate('exposure')}
              onOpenPreparedness={() => onNavigate('preparedness')}
            />
          )}
        </div>
      </section>

      {/* Live Cyclone & Formation Monitor (prominent in Cyclone mode or when live alerts exist) */}
      {(activeHazard === 'cyclone' || liveCyclones.length > 0 || liveAlerts.length > 0) && (
        <CycloneStatusPanel
          liveCyclones={liveCyclones}
          liveAlerts={liveAlerts}
          sampleSystems={sampleWatchSystems}
          feedSource={feedSource}
          feedAgeMinutes={feedAgeMinutes}
          feedLoading={feedLoading}
          feedFetchedAt={feedFetchedAt}
          showSampleWatch={showSampleWatch}
          cycloneThresholdKm={cycloneThresholdKm}
          otherThresholdKm={otherThresholdKm}
          referenceCoord={referenceCoord}
          referenceLabel={referenceLabel}
          onRefreshFeed={onRefreshCycloneFeed}
          onToggleSampleWatch={onToggleSampleWatch}
          onCycloneThresholdChange={onCycloneThresholdChange}
          onOtherThresholdChange={onOtherThresholdChange}
          onSelectCyclone={onInspectCyclone}
        />
      )}

      {/* Lower Analytical Section: Seasonal Climate Snapshot + Compound Route Alert + Quick Role Brief */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Mini Seasonal Chart */}
        <div className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                {t.overview.referenceSeasonality}
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--ink)] mt-0.5">
                {activeHazard === 'heat'
                  ? t.overview.chartHeatTitle
                  : activeHazard === 'flood'
                  ? t.overview.chartFloodTitle
                  : activeHazard === 'cyclone'
                  ? t.overview.chartCycloneTitle
                  : t.overview.chartDroughtTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('explorer')}
              className="text-xs font-medium text-[var(--forest)] hover:underline whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              {t.overview.explorerLink}
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {activeHazard === 'cyclone' ? (
                <BarChart
                  data={buildCycloneSeriesChart(district.monthlySeries)}
                  margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: '2px',
                      fontSize: '11px',
                      color: 'var(--ink)',
                    }}
                  />
                  <Bar dataKey="bayOfBengal" name={t.cyclone.chartBayLabel} fill={hazardColor} radius={[1, 1, 0, 0]} />
                  <Bar dataKey="arabianSea" name={t.cyclone.chartArabianLabel} fill="var(--amber)" radius={[1, 1, 0, 0]} />
                </BarChart>
              ) : activeHazard === 'flood' ? (
                <BarChart data={district.monthlySeries} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: '2px',
                      fontSize: '11px',
                      color: 'var(--ink)',
                    }}
                  />
                  <Bar dataKey="baselineRainfallMm" name={t.ui.overviewExtra.chartRefRain} fill="var(--sage)" radius={[1, 1, 0, 0]} />
                  <Bar dataKey="rainfallMm" name={t.ui.overviewExtra.chartDemoRain} fill={hazardColor} radius={[1, 1, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={district.monthlySeries} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: '2px',
                      fontSize: '11px',
                      color: 'var(--ink)',
                    }}
                  />
                  {activeHazard === 'heat' ? (
                    <>
                      <Line type="monotone" dataKey="baselineMaxTempC" name={t.ui.overviewExtra.chartBaselineTemp} stroke="var(--sage)" strokeWidth={1.75} strokeDasharray="4 4" dot={false} />
                      <Line type="monotone" dataKey="avgMaxTempC" name={t.ui.overviewExtra.chartDemoTemp} stroke={hazardColor} strokeWidth={2.2} dot={{ r: 2.5 }} />
                    </>
                  ) : (
                    <Line type="monotone" dataKey="moistureIndex" name={t.ui.overviewExtra.chartMoistureIndex} stroke={hazardColor} strokeWidth={2.2} dot={{ r: 2.5 }} />
                  )}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-[var(--ink-muted)] mt-3 leading-snug">
            {hazardMeta.uncertaintyNote}
          </p>
        </div>

        {/* Compound Route Exposure Highlight */}
        <div className="lg:col-span-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              {t.overview.compoundExposureLabel}
            </div>
            <h2 className="font-display text-base font-semibold text-[var(--ink)] mt-0.5">
              {t.overview.routeWatchTitle}
            </h2>
            <p className="text-xs text-[var(--ink-secondary)] mt-2 leading-relaxed">
              {t.overview.routeWatchDesc} ({t.hazards[activeHazard]})
            </p>

            <div className="mt-4 space-y-2.5">
              {routeOnlyFacilities.length === 0 ? (
                <div className="text-xs text-[var(--ink-muted)] py-3 border-t border-[var(--border-hairline)]">
                  — {t.hazards[activeHazard]} · {localizedCityName}
                </div>
              ) : (
                routeOnlyFacilities.slice(0, 4).map((f) => {
                  const rawCity = isNationalView
                    ? allDistricts.find((d) => d.id === f.districtId)
                    : null;
                  const cityLabel = rawCity
                    ? localizeCity(rawCity.id, rawCity.name, t)
                    : null;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        if (isNationalView) {
                          onSelectCity(f.districtId);
                          window.setTimeout(() => onSelectFacility(f.id), 0);
                        } else {
                          onSelectFacility(f.id);
                        }
                      }}
                      className="w-full text-left pt-2.5 border-t border-[var(--border-hairline)] hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      <div className="text-xs font-semibold text-[var(--ink)]">
                        {localizeFacilityName(f, lang, t)}
                        {cityLabel ? (
                          <span className="font-normal text-[var(--ink-muted)]"> · {cityLabel}</span>
                        ) : null}
                      </div>
                      <div className="font-mono-tech text-[10.5px] text-[var(--status-caution)] mt-0.5">
                        {localizeCorridorName(f.feederCorridor.name, t, undefined, lang)}
                      </div>
                    </button>
                  );
                })
              )}
              {routeOnlyFacilities.length > 4 && (
                <div className="font-mono-tech text-[10px] text-[var(--ink-muted)] pt-1">
                  {t.ui.overviewExtra.moreRouteWatchTpl.replace(
                    '{count}',
                    String(routeOnlyFacilities.length - 4)
                  )}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('exposure')}
            className="mt-5 pt-3 border-t border-[var(--border-hairline)] text-xs font-medium text-[var(--forest)] flex items-center justify-between cursor-pointer hover:opacity-80"
          >
            <span>{t.overview.openRouteAnalysis}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Role-Adaptive Quick Preparedness Briefing */}
        <div className="lg:col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                {t.overview.roleBriefingLabel}
              </div>
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {t.hazards[activeHazard]}
              </span>
            </div>

            <div className="flex flex-wrap gap-1 mb-3.5" role="tablist" aria-label={t.ui.overviewExtra.userPerspectiveAria}>
              {ROLE_OPTIONS.map((r) => {
                const active = activeRole === r.id;
                const roleId = r.id as UserRole;
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onRoleChange(roleId)}
                    className={`px-2.5 py-1.5 text-[11px] font-medium border rounded-[2px] whitespace-nowrap cursor-pointer transition-colors ${
                      active
                        ? 'bg-[var(--forest)] text-[#F3F0E7] border-[var(--forest)]'
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {t.roles[roleId]}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {localizedBriefing?.summary || preparedness.summary}
            </p>

            <ul className="mt-3.5 space-y-2 border-t border-[var(--border-hairline)] pt-3">
              {preparedness.actions.slice(0, 3).map((act) => (
                <li key={act.id} className="text-xs text-[var(--ink)] flex items-start gap-2">
                  <span className="font-mono-tech text-[10px] text-[var(--amber)] mt-0.5 shrink-0">
                    —
                  </span>
                  <span className="leading-snug">
                    {localizedBriefing?.actions[act.id]?.title || act.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] space-y-3">
            <button
              type="button"
              onClick={() => setShowAnnouncement((v) => !v)}
              aria-expanded={showAnnouncement}
              className={`w-full h-9 px-3 rounded-[2px] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors border ${
                showAnnouncement
                  ? 'bg-[var(--bg-surface)] text-[var(--ink)] border-[var(--border-strong)]'
                  : 'bg-[#C05633] hover:bg-[#A64728] text-[#FAF8F2] border-[#8D3B20]'
              }`}
            >
              <Megaphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {showAnnouncement
                  ? t.announcement.hideLabel
                  : t.announcement.triggerLabel}
              </span>
            </button>

            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => onNavigate('preparedness')}
                className="font-medium text-[var(--forest)] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {t.overview.fullChecklist}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {preparedness.resources[0] && (
                <a
                  href={preparedness.resources[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech text-[10.5px] text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center gap-1"
                >
                  {preparedness.resources[0].agency}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {showAnnouncement && (
        <AnnouncementGenerator
          locationName={
            isNationalView
              ? t.topbar.allIndiaOption
              : `${localizedCityName}, ${localizedStateName}`
          }
          activeHazard={activeHazard}
          activeRole={activeRole}
          metrics={metrics}
          weather={liveWeather}
          onClose={() => setShowAnnouncement(false)}
        />
      )}
    </div>
  );
}
