/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import type {
  CycloneEvent,
  HazardType,
  LatLngTuple,
  NavSection,
  PinType,
  PinnedPlace,
  UserRole,
} from './types/climate';
import {
  ALL_INDIA_ID,
  buildNationalOverviewDistrict,
  computeDistrictMetrics,
  localClimateDataProvider,
  readWeatherCache,
} from './data/dataProvider';
import {
  DEFAULT_CYCLONE_THRESHOLD_KM,
  DEFAULT_OTHER_ALERT_THRESHOLD_KM,
  ILLUSTRATIVE_WATCH_SYSTEMS,
} from './data/cycloneData';
import { adaptCycloneEvent } from './services/cycloneFeedAdapter';
import { findNearestDistrict, PIN_TYPE_TO_ROLE } from './services/pinnedPlaces';
import { useCycloneFeed } from './hooks/useCycloneFeed';
import { usePinnedPlaces } from './hooks/usePinnedPlaces';
import { useLanguage } from './i18n/LanguageContext';
import { NavRail } from './components/Shell/NavRail';
import { TopBar } from './components/Shell/TopBar';
import { DisasterAlertBanner } from './components/Common/DisasterAlertBanner';
import { OverviewView } from './components/Views/OverviewView';
import { ClimateExplorerView } from './components/Views/ClimateExplorerView';
import { InfrastructureView } from './components/Views/InfrastructureView';
import { ExposureAnalysisView } from './components/Views/ExposureAnalysisView';
import { PreparednessView } from './components/Views/PreparednessView';
import { DataSourcesView } from './components/Views/DataSourcesView';
import { EmergencyModal, type EmergencyType } from './components/Emergency/EmergencyModal';
import { EcoviaAssistantDrawer } from './components/EcoviaAssistantDrawer';
import {
  buildAssistantContext,
  type AssistantAction,
} from './services/assistantService';

const THEME_KEY = 'ecovia_theme';

export default function App() {
  const { t } = useLanguage();
  const districts = useMemo(() => localClimateDataProvider.getDistricts(), []);
  const allFacilities = useMemo(() => localClimateDataProvider.getAllFacilities(), []);
  const nationalDistrict = useMemo(
    () => buildNationalOverviewDistrict(districts),
    [districts]
  );
  const datasetSources = useMemo(() => localClimateDataProvider.getDatasetRegistry(), []);
  const adaptedSampleSystems = useMemo(
    () => ILLUSTRATIVE_WATCH_SYSTEMS.map(adaptCycloneEvent),
    []
  );

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [activeDistrictId, setActiveDistrictId] = useState<string>(ALL_INDIA_ID);
  const [activeHazard, setActiveHazard] = useState<HazardType>('heat');
  const [activeRole, setActiveRole] = useState<UserRole>('municipal_planner');
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [emergencyOpen, setEmergencyOpen] = useState<boolean>(false);
  const [assistantOpen, setAssistantOpen] = useState<boolean>(false);
  const [focusFacility, setFocusFacility] = useState<boolean>(false);

  // User GPS / dropped pin coordinate shared between Emergency modal and proximity alerts
  const [userPinCoord, setUserPinCoord] = useState<LatLngTuple | null>(null);

  // Pinned Places (Home / School / Workplace) — strictly stored in localStorage
  const {
    pins: pinnedPlaces,
    activePin,
    activePinId,
    maxPins,
    isFull: pinsFull,
    addPin,
    deletePin,
    selectPin,
  } = usePinnedPlaces();
  const [mapPickType, setMapPickType] = useState<PinType | null>(null);
  const [pendingMapLabel, setPendingMapLabel] = useState<string>('');
  const [briefOpen, setBriefOpen] = useState<boolean>(true);
  const [emergencyLaunch, setEmergencyLaunch] = useState<{
    coord: LatLngTuple | null;
    step: 1 | 2 | 3;
    type: EmergencyType;
    token: number;
  }>({ coord: null, step: 1, type: 'heat', token: 0 });

  const [showSampleWatch, setShowSampleWatch] = useState<boolean>(false);
  const [cycloneThresholdKm, setCycloneThresholdKm] = useState<number>(DEFAULT_CYCLONE_THRESHOLD_KM);
  const [otherThresholdKm, setOtherThresholdKm] = useState<number>(DEFAULT_OTHER_ALERT_THRESHOLD_KM);
  const [selectedCycloneId, setSelectedCycloneId] = useState<string | null>(null);
  const [focusCycloneToken, setFocusCycloneToken] = useState<number>(0);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  const isNationalView = activeDistrictId === ALL_INDIA_ID;

  const activeDistrict = useMemo(() => {
    if (isNationalView) return nationalDistrict;
    return districts.find((d) => d.id === activeDistrictId) || nationalDistrict;
  }, [isNationalView, nationalDistrict, districts, activeDistrictId]);

  const referenceCoord: LatLngTuple =
    userPinCoord ?? activePin?.coordinates ?? activeDistrict.center;
  const referenceLabel = userPinCoord
    ? 'GPS / Pin'
    : activePin
    ? activePin.label
    : isNationalView
    ? 'All India'
    : activeDistrict.name;

  // Dedicated hook wrapping fetchCycloneFeed + getProximityAlerts + 15m cache + snooze persistence
  const {
    cyclones: liveCyclones,
    alerts: liveAlerts,
    proximityAlerts,
    snoozedInRangeCount,
    source: feedSource,
    cacheAgeMinutes: feedAgeMinutes,
    fetchedAt: feedFetchedAt,
    loading: feedLoading,
    refresh: refreshCycloneFeed,
    snoozeAlert,
    unmuteAll,
  } = useCycloneFeed({
    referenceCoord,
    cycloneThresholdKm,
    otherThresholdKm,
  });

  const mapFeedSource =
    feedSource === 'cached'
      ? 'cache'
      : feedSource === 'offline'
      ? 'offline-cache'
      : feedSource;

  // Map overlays show live GDACS cyclones + toggleable illustrative watch references
  const mapCyclones = useMemo(
    () =>
      showSampleWatch
        ? [...liveCyclones, ...adaptedSampleSystems]
        : liveCyclones,
    [liveCyclones, showSampleWatch, adaptedSampleSystems]
  );

  const facilities = useMemo(() => {
    if (isNationalView) return allFacilities;
    return localClimateDataProvider.getFacilitiesByDistrict(activeDistrict.id);
  }, [isNationalView, allFacilities, activeDistrict.id]);

  const metrics = useMemo(
    () => computeDistrictMetrics(facilities, activeHazard),
    [facilities, activeHazard]
  );

  const preparedness = useMemo(
    () => localClimateDataProvider.getPreparedness(activeRole, activeHazard),
    [activeRole, activeHazard]
  );

  const handleHazardChange = (h: HazardType) => {
    setActiveHazard(h);
    if (h === 'cyclone') {
      setShowSampleWatch(true);
    }
  };

  const handleDistrictChange = (newDistrictId: string) => {
    setFocusFacility(false);
    setActiveDistrictId(newDistrictId);
    if (newDistrictId === ALL_INDIA_ID) {
      setSelectedFacilityId(null);
    } else {
      const nextFacilities = localClimateDataProvider.getFacilitiesByDistrict(newDistrictId);
      setSelectedFacilityId(nextFacilities[0]?.id ?? null);
    }
  };

  const handleInspectOnMap = (facilityId: string, hazard?: HazardType) => {
    const target = allFacilities.find((f) => f.id === facilityId);
    if (hazard) {
      handleHazardChange(hazard);
    }
    if (target) {
      setActiveDistrictId(target.districtId);
    }
    setSelectedFacilityId(facilityId);
    setFocusFacility(true);
    setActiveSection('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectCyclone = (cyclone: CycloneEvent) => {
    if (cyclone.isIllustrative) {
      setShowSampleWatch(true);
    }
    setActiveDistrictId(ALL_INDIA_ID);
    setActiveHazard('cyclone');
    setSelectedCycloneId(cyclone.id);
    setFocusCycloneToken((n) => n + 1);
    setActiveSection('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMapPick = (type: PinType, label: string) => {
    setMapPickType(type);
    setPendingMapLabel(label);
    setActiveSection('overview');
  };

  const handleMapPinClick = (coord: LatLngTuple) => {
    if (!mapPickType) return;
    const nearest = findNearestDistrict(coord, districts);
    const defaultTitle = t.pinned.pinTypes[mapPickType];
    const created = addPin({
      type: mapPickType,
      label: pendingMapLabel.trim() || `${defaultTitle} · ${nearest?.name ?? 'Pin'}`,
      coordinates: coord,
      districtId: nearest?.id,
      source: 'map',
    });
    setMapPickType(null);
    setPendingMapLabel('');
    if (created) {
      setActiveRole(PIN_TYPE_TO_ROLE[created.type]);
      setBriefOpen(true);
    }
  };

  const handleSelectPin = (id: string) => {
    selectPin(id);
    const found = pinnedPlaces.find((p) => p.id === id);
    if (found) {
      setActiveRole(PIN_TYPE_TO_ROLE[found.type]);
      setBriefOpen(true);
    }
  };

  const handleOpenEmergencyDirections = (pin: PinnedPlace, hazard: HazardType) => {
    setUserPinCoord(pin.coordinates);
    setEmergencyLaunch((prev) => ({
      coord: pin.coordinates,
      step: 3,
      type: hazard,
      token: prev.token + 1,
    }));
    setEmergencyOpen(true);
  };

  // Build grounded snapshot for ECOVIA Assistant from live state + 15m weather cache
  const assistantContext = useMemo(() => {
    const coord = activePin?.coordinates ?? activeDistrict.center;
    const scopeKey = activePin
      ? `pin_${activePin.coordinates.lat.toFixed(2)}_${activePin.coordinates.lng.toFixed(2)}`
      : undefined;
    const cached =
      readWeatherCache(coord.lat, coord.lng, scopeKey) ||
      readWeatherCache(activeDistrict.center.lat, activeDistrict.center.lng);
    const cacheAgeMin = cached
      ? Math.floor(Math.max(0, Date.now() - cached.fetchedAt) / 60000)
      : 0;
    const weatherSource = cached ? (cacheAgeMin < 15 ? 'cache' : 'offline-cache') : null;

    return buildAssistantContext({
      district: activeDistrict,
      isNationalView,
      activeHazard,
      activeRole,
      metrics,
      weather: cached?.data ?? null,
      weatherSource,
      weatherCacheAgeMin: cacheAgeMin,
      cycloneSource: feedSource ?? 'offline',
      cycloneCacheAgeMin: feedAgeMinutes,
      liveCyclones,
      mapCyclones,
      proximityAlerts,
      activePin,
      allDistricts: districts,
      allFacilities,
      cycloneThresholdKm,
      t,
    });
  }, [
    activePin,
    activeDistrict,
    isNationalView,
    activeHazard,
    activeRole,
    metrics,
    feedSource,
    feedAgeMinutes,
    liveCyclones,
    mapCyclones,
    proximityAlerts,
    districts,
    allFacilities,
    cycloneThresholdKm,
    t,
    assistantOpen,
  ]);

  const handleAssistantAction = (action: AssistantAction) => {
    switch (action.type) {
      case 'switch_hazard':
        if (
          action.value === 'heat' ||
          action.value === 'flood' ||
          action.value === 'drought' ||
          action.value === 'cyclone'
        ) {
          handleHazardChange(action.value);
        }
        break;
      case 'focus_city':
        if (action.value && districts.some((d) => d.id === action.value)) {
          handleDistrictChange(action.value);
          setActiveSection('overview');
          setAssistantOpen(false);
        }
        break;
      case 'focus_pin':
        if (activePin) {
          handleSelectPin(activePin.id);
          if (activePin.districtId) {
            handleDistrictChange(activePin.districtId);
          }
          setActiveSection('overview');
          setAssistantOpen(false);
        }
        break;
      case 'open_emergency_step2':
        setEmergencyLaunch((prev) => ({
          coord: activePin?.coordinates ?? referenceCoord,
          step: 2,
          type: activeHazard,
          token: prev.token + 1,
        }));
        setAssistantOpen(false);
        setEmergencyOpen(true);
        break;
      case 'open_emergency_step3':
        setEmergencyLaunch((prev) => ({
          coord: activePin?.coordinates ?? referenceCoord,
          step: 3,
          type: activeHazard,
          token: prev.token + 1,
        }));
        setAssistantOpen(false);
        setEmergencyOpen(true);
        break;
      case 'copy_announcement': {
        const locName = activePin
          ? `${activePin.label} (${activeDistrict.name})`
          : isNationalView
          ? t.topbar.allIndiaOption
          : `${activeDistrict.name}, ${activeDistrict.state}`;
        const hLabel = t.hazards[activeHazard];
        const rLabel = t.roles[activeRole];
        const header = t.announcement.headerTpl
          .replace('{location}', locName)
          .replace('{hazard}', hLabel)
          .replace('{role}', rLabel);
        const w = assistantContext.weather;
        const b1 =
          w.source !== 'unavailable'
            ? t.announcement.bullet1WeatherTpl
                .replace('{hazard}', hLabel)
                .replace('{location}', locName)
                .replace('{temp}', String(w.temperatureC))
                .replace('{humidity}', String(w.humidityPct))
                .replace('{precip}', String(w.precipitationMm))
                .replace('{wind}', String(w.windSpeedKmh))
            : t.announcement.bullet1NoWeatherTpl
                .replace('{hazard}', hLabel)
                .replace('{location}', locName);
        const b2 = t.announcement.bullet2Tpl
          .replace('{monitored}', String(metrics.facilitiesMonitored))
          .replace('{routeBottlenecks}', String(metrics.routeBottleneckCount))
          .replace('{routeOnly}', String(metrics.routeOnlyExposureCount))
          .replace('{hazard}', hLabel);
        const b3 = t.announcement.bullet3Tpl
          .replace('{role}', rLabel)
          .replace('{action}', t.announcement.roleActions[activeRole][activeHazard])
          .replace('{helplines}', t.announcement.helplineLine);
        const plain = `${header}\n• ${b1}\n• ${b2}\n• ${b3}`;
        if (navigator.clipboard && window.isSecureContext) {
          void navigator.clipboard.writeText(plain);
        }
        break;
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--ink)]">
      <NavRail
        activeSection={activeSection}
        onSelect={handleNavigate}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          districts={districts}
          activeDistrict={activeDistrict}
          activeHazard={activeHazard}
          activeSection={activeSection}
          isDark={isDark}
          onDistrictChange={handleDistrictChange}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenEmergency={() => setEmergencyOpen(true)}
          onOpenAssistant={() => setAssistantOpen(true)}
        />

        {/* Proximity Disaster Alert Banner — strictly LIVE non-snoozed events from getProximityAlerts */}
        <DisasterAlertBanner
          proximityAlerts={proximityAlerts}
          snoozedInRangeCount={snoozedInRangeCount}
          referenceLabel={referenceLabel}
          onMuteEvent={(id) => snoozeAlert(id)}
          onUnmuteAll={unmuteAll}
          onInspectCyclone={handleInspectCyclone}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1480px] w-full mx-auto">
          {activeSection === 'overview' && (
            <OverviewView
              district={activeDistrict}
              facilities={facilities}
              metrics={metrics}
              activeHazard={activeHazard}
              activeRole={activeRole}
              selectedFacilityId={selectedFacilityId}
              preparedness={preparedness}
              isDark={isDark}
              isNationalView={isNationalView}
              allDistricts={districts}
              allFacilities={allFacilities}
              onSelectFacility={setSelectedFacilityId}
              onSelectCity={handleDistrictChange}
              onReturnNational={() => handleDistrictChange(ALL_INDIA_ID)}
              onHazardChange={handleHazardChange}
              onRoleChange={setActiveRole}
              onNavigate={handleNavigate}
              focusSelected={focusFacility}
              liveCyclones={liveCyclones}
              liveAlerts={liveAlerts}
              sampleWatchSystems={adaptedSampleSystems}
              mapCyclones={mapCyclones}
              feedSource={mapFeedSource}
              feedAgeMinutes={feedAgeMinutes}
              feedLoading={feedLoading}
              feedFetchedAt={feedFetchedAt}
              showSampleWatch={showSampleWatch}
              cycloneThresholdKm={cycloneThresholdKm}
              otherThresholdKm={otherThresholdKm}
              referenceCoord={referenceCoord}
              referenceLabel={referenceLabel}
              selectedCycloneId={selectedCycloneId}
              focusCycloneToken={focusCycloneToken}
              onRefreshCycloneFeed={() => refreshCycloneFeed(true)}
              onToggleSampleWatch={() => setShowSampleWatch((v) => !v)}
              onCycloneThresholdChange={setCycloneThresholdKm}
              onOtherThresholdChange={setOtherThresholdKm}
              onSelectCyclone={(c) => setSelectedCycloneId(c?.id ?? null)}
              onInspectCyclone={handleInspectCyclone}
              pinnedPlaces={pinnedPlaces}
              activePin={activePin}
              activePinId={activePinId}
              maxPins={maxPins}
              pinsFull={pinsFull}
              mapPickType={mapPickType}
              pendingMapLabel={pendingMapLabel}
              briefOpen={briefOpen}
              onToggleBrief={() => setBriefOpen((v) => !v)}
              onCloseBrief={() => setBriefOpen(false)}
              onStartMapPick={handleStartMapPick}
              onCancelMapPick={() => {
                setMapPickType(null);
                setPendingMapLabel('');
              }}
              onMapPinClick={handleMapPinClick}
              onAddPin={(input) => {
                const created = addPin(input);
                if (created) {
                  setActiveRole(PIN_TYPE_TO_ROLE[created.type]);
                  setBriefOpen(true);
                }
              }}
              onSelectPin={handleSelectPin}
              onDeletePin={deletePin}
              onInspectFacilityFromPin={handleInspectOnMap}
              onOpenEmergencyDirections={handleOpenEmergencyDirections}
            />
          )}

          {activeSection === 'explorer' && (
            <ClimateExplorerView
              district={activeDistrict}
              activeHazard={activeHazard}
              isDark={isDark}
              onHazardChange={handleHazardChange}
              onOpenSources={() => handleNavigate('sources')}
            />
          )}

          {activeSection === 'infrastructure' && (
            <InfrastructureView
              district={activeDistrict}
              facilities={facilities}
              activeHazard={activeHazard}
              onInspectOnMap={handleInspectOnMap}
              onOpenSources={() => handleNavigate('sources')}
            />
          )}

          {activeSection === 'exposure' && (
            <ExposureAnalysisView
              district={activeDistrict}
              facilities={facilities}
              activeHazard={activeHazard}
              selectedFacilityId={selectedFacilityId}
              isDark={isDark}
              isNationalView={isNationalView}
              allDistricts={districts}
              allFacilities={allFacilities}
              onSelectFacility={setSelectedFacilityId}
              onSelectCity={handleDistrictChange}
              onReturnNational={() => handleDistrictChange(ALL_INDIA_ID)}
              onHazardChange={handleHazardChange}
              cyclones={mapCyclones}
              referenceCoord={referenceCoord}
            />
          )}

          {activeSection === 'preparedness' && (
            <PreparednessView
              district={activeDistrict}
              facilities={facilities}
              activeHazard={activeHazard}
              activeRole={activeRole}
              preparedness={preparedness}
              isDark={isDark}
              onHazardChange={handleHazardChange}
              onRoleChange={setActiveRole}
            />
          )}

          {activeSection === 'sources' && (
            <DataSourcesView
              district={activeDistrict}
              sources={datasetSources}
            />
          )}
        </main>

        <footer className="mt-8 px-4 sm:px-6 lg:px-8 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--ink-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            ECOVIA — Climate Intelligence for Communities · Planning &amp; exposure reference prototype
          </span>
          <div className="flex items-center gap-4 font-mono-tech">
            <span>Basemap: OpenStreetMap</span>
            <button
              type="button"
              onClick={() => handleNavigate('sources')}
              className="underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
            >
              Data &amp; limitations
            </button>
          </div>
        </footer>
      </div>

      <EmergencyModal
        open={emergencyOpen}
        onClose={() => setEmergencyOpen(false)}
        districts={districts}
        allFacilities={allFacilities}
        activeDistrict={activeDistrict}
        activeHazard={activeHazard}
        activeRole={activeRole}
        isDark={isDark}
        onViewFacilityOnMap={handleInspectOnMap}
        liveCyclones={liveCyclones}
        mapCyclones={mapCyclones}
        cycloneThresholdKm={cycloneThresholdKm}
        onUserCoordChange={setUserPinCoord}
        initialCoord={emergencyLaunch.coord}
        initialStep={emergencyLaunch.step}
        initialEmergencyType={emergencyLaunch.type}
        initialLaunchToken={emergencyLaunch.token}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <EcoviaAssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        context={assistantContext}
        onExecuteAction={handleAssistantAction}
        onSwitchHazard={handleHazardChange}
      />
    </div>
  );
}
