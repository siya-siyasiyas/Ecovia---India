import { CYCLONE_TRANSLATIONS, type CycloneTranslation } from './cycloneTranslations';
import { PINNED_TRANSLATIONS, type PinnedTranslation } from './pinnedTranslations';
import { ASSISTANT_TRANSLATIONS, type AssistantTranslation } from './assistantTranslations';
import {
  SAFETY_TRANSLATIONS,
  WINDOW_TRANSLATIONS,
  type SafetyTranslation,
  type WindowTranslation,
} from './safetyTranslations';
import {
  UI_EXTRAS_TRANSLATIONS,
  type UiExtrasTranslation,
} from './uiExtrasTranslations';
import { PLACE_TRANSLATIONS, type PlaceTranslation } from './placeTranslations';
import {
  BRIEFING_TRANSLATIONS,
  type BriefingTranslation,
} from './briefingTranslations';

export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'bn' | 'mr';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi' },
  { code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil' },
  { code: 'bn', nativeLabel: 'বাংলা', englishLabel: 'Bengali' },
  { code: 'mr', nativeLabel: 'मराठी', englishLabel: 'Marathi' },
];

export interface BaseTranslationDict {
  brandTagline: string;
  atlasScopeTitle: string;
  atlasScopeDesc: string;
  nav: {
    overview: string;
    explorer: string;
    infrastructure: string;
    exposure: string;
    preparedness: string;
    sources: string;
  };
  topbar: {
    allIndiaOption: string;
    layerLabel: string;
    updatedLabel: string;
    languageLabel: string;
    switchLight: string;
    switchDark: string;
  };
  hazards: {
    heat: string;
    flood: string;
    drought: string;
  };
  roles: {
    school_admin: string;
    household: string;
    municipal_planner: string;
  };
  overview: {
    heroHeading: string;
    elevationPrefix: string;
    kpiFacilities: string;
    kpiFacilitiesSub: string;
    kpiDirectExposure: string;
    kpiDirectExposureSub: string;
    kpiAccessBottlenecks: string;
    kpiAccessBottlenecksSub: string;
    kpiCoverage: string;
    kpiCoverageSub: string;
    sampleSites: string;
    landmarkRefs: string;
    routeOnlyLabel: string;
    baselineSectionTitle: string;
    baselineBadge: string;
    referenceSeasonality: string;
    chartHeatTitle: string;
    chartFloodTitle: string;
    chartDroughtTitle: string;
    explorerLink: string;
    compoundExposureLabel: string;
    routeWatchTitle: string;
    routeWatchDesc: string;
    openRouteAnalysis: string;
    roleBriefingLabel: string;
    fullChecklist: string;
  };
  liveWeather: {
    title: string;
    badge: string;
    temperature: string;
    humidity: string;
    precipitation: string;
    windSpeed: string;
    loading: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
    refresh: string;
    observedAt: string;
    nationalRefNote: string;
    cityRefNote: string;
    separationNote: string;
  };
  map: {
    zones: string;
    feederRoutes: string;
    facilities: string;
    liveRadar: string;
    satellite: string;
    radarLoading: string;
    radarUnavailable: string;
    clickCityHint: string;
    allIndiaOverview: string;
    allIndiaBack: string;
    legendZone: string;
    legendRoute: string;
    legendDirect: string;
    legendRouteOnly: string;
    legendOutside: string;
    legendCityMarker: string;
    legendRadar: string;
    legendSatellite: string;
    legendPolygonsNote: string;
    legendNationalNote: string;
    cityTooltipZoom: string;
    layersLabel: string;
    activeLayerPrefix: string;
  };
  cityPanel: {
    kicker: string;
    title: string;
    subtitle: string;
    sites: string;
    routeFlags: string;
    footerNote: string;
  };
  views: {
    explorerTitle: string;
    explorerKicker: string;
    infrastructureTitle: string;
    infrastructureKicker: string;
    exposureTitle: string;
    exposureKicker: string;
    preparednessTitle: string;
    preparednessKicker: string;
    sourcesTitle: string;
    sourcesKicker: string;
  };
  emergency: {
    buttonLabel: string;
    buttonAria: string;
    modalTitle: string;
    modalSubtitle: string;
    closeLabel: string;
    noticeText: string;
    helplineTitle: string;
    helplineNational: string;
    helplineAmbulance: string;
    stepType: string;
    stepLocate: string;
    stepCentres: string;
    selectTypeHeading: string;
    selectTypeHint: string;
    types: {
      heat: { title: string; desc: string };
      flood: { title: string; desc: string };
      drought: { title: string; desc: string };
      other: { title: string; desc: string };
    };
    locateHeading: string;
    locateHint: string;
    useGpsBtn: string;
    gpsLoading: string;
    gpsDenied: string;
    gpsUnavailable: string;
    gpsReady: string;
    pickCityLabel: string;
    pickCityPlaceholder: string;
    mapStreet: string;
    mapSatellite: string;
    mapTapHint: string;
    selectedCoords: string;
    findCentresBtn: string;
    backBtn: string;
    centresHeading: string;
    centresHint: string;
    sortPriority: string;
    sortNearest: string;
    priorityBadge: string;
    distanceUnitKm: string;
    distanceApproxNote: string;
    viewOnMap: string;
    getDirections: string;
    changeLocation: string;
    noCoordsPrompt: string;
    facilityTypes: {
      hospital: string;
      school: string;
      water: string;
      shelter: string;
      transit: string;
      civic: string;
    };
  };
  announcement: {
    triggerLabel: string;
    hideLabel: string;
    panelTitle: string;
    panelSubtitle: string;
    outputLangLabel: string;
    copyBtn: string;
    copiedBtn: string;
    weatherLiveTag: string;
    weatherLoadingTag: string;
    weatherUnavailableTag: string;
    bullet1Label: string;
    bullet2Label: string;
    bullet3Label: string;
    headerTpl: string;
    bullet1WeatherTpl: string;
    bullet1NoWeatherTpl: string;
    bullet2Tpl: string;
    bullet3Tpl: string;
    helplineLine: string;
    roleActions: {
      school_admin: { heat: string; flood: string; drought: string };
      household: { heat: string; flood: string; drought: string };
      municipal_planner: { heat: string; flood: string; drought: string };
    };
  };
  weatherCache: {
    statusLive: string;
    statusCached: string;
    statusOfflineCached: string;
    lastSynced: string;
    ttlNote: string;
    offlineNotice: string;
    justNow: string;
    minutesAgoTpl: string;
  };
  compass: {
    label: string;
    bearingLabel: string;
    cardinals: {
      n: string;
      e: string;
      s: string;
      w: string;
    };
    northUp: string;
    enableDeviceHeading: string;
    liveHeadingActive: string;
    headingUnavailable: string;
    targetPrefix: string;
    selectHint: string;
  };
}

export interface TranslationDict extends Omit<BaseTranslationDict, 'hazards' | 'overview' | 'emergency' | 'announcement'> {
  hazards: BaseTranslationDict['hazards'] & { cyclone: string };
  overview: BaseTranslationDict['overview'] & { chartCycloneTitle: string };
  emergency: Omit<BaseTranslationDict['emergency'], 'types'> & {
    types: BaseTranslationDict['emergency']['types'] & {
      cyclone: { title: string; desc: string };
    };
  };
  announcement: Omit<BaseTranslationDict['announcement'], 'roleActions'> & {
    roleActions: {
      school_admin: BaseTranslationDict['announcement']['roleActions']['school_admin'] & { cyclone: string };
      household: BaseTranslationDict['announcement']['roleActions']['household'] & { cyclone: string };
      municipal_planner: BaseTranslationDict['announcement']['roleActions']['municipal_planner'] & { cyclone: string };
    };
  };
  cyclone: CycloneTranslation;
  pinned: PinnedTranslation;
  assistant: AssistantTranslation;
  window: WindowTranslation;
  safety: SafetyTranslation;
  ui: UiExtrasTranslation;
  places: PlaceTranslation;
  briefing: BriefingTranslation;
}

const BASE_TRANSLATIONS: Record<LanguageCode, BaseTranslationDict> = {
  en: {
    brandTagline: 'Climate Intelligence for Communities',
    atlasScopeTitle: 'Atlas Scope',
    atlasScopeDesc: 'Heat, flood & drought planning exposure across India. Non-predictive reference tool.',
    nav: {
      overview: 'Overview',
      explorer: 'Climate Explorer',
      infrastructure: 'Infrastructure',
      exposure: 'Exposure Analysis',
      preparedness: 'Preparedness',
      sources: 'Data & Sources',
    },
    topbar: {
      allIndiaOption: 'All India (National Overview)',
      layerLabel: 'Layer',
      updatedLabel: 'Updated',
      languageLabel: 'Select language',
      switchLight: 'Switch to light theme',
      switchDark: 'Switch to dark theme',
    },
    hazards: {
      heat: 'Heat',
      flood: 'Flood',
      drought: 'Drought',
    },
    roles: {
      school_admin: 'School Admin',
      household: 'Household',
      municipal_planner: 'Municipal Planner',
    },
    overview: {
      heroHeading: 'Understanding our climate. Preparing our communities.',
      elevationPrefix: 'Elevation',
      kpiFacilities: 'Facilities Monitored',
      kpiFacilitiesSub: 'Active planning set',
      kpiDirectExposure: 'Direct Exposure',
      kpiDirectExposureSub: 'Inside illustrative zone / margin',
      kpiAccessBottlenecks: 'Access Bottlenecks',
      kpiAccessBottlenecksSub: 'Feeder corridors touching reference zone',
      kpiCoverage: 'Data Coverage Status',
      kpiCoverageSub: 'require GIS / field check',
      sampleSites: 'sample sites',
      landmarkRefs: 'landmark refs',
      routeOnlyLabel: 'route-only',
      baselineSectionTitle: 'Illustrative Planning Baseline (1991–2020 / 2019–2024)',
      baselineBadge: 'ILLUSTRATIVE BASELINE',
      referenceSeasonality: 'Reference Seasonality · Illustrative',
      chartHeatTitle: 'Monthly Mean Max Temperature (°C)',
      chartFloodTitle: 'Monthly Rainfall vs Baseline (mm)',
      chartDroughtTitle: 'Seasonal Moisture Balance (Index)',
      explorerLink: 'Explorer',
      compoundExposureLabel: 'Compound Exposure',
      routeWatchTitle: 'Route-Only Exposure Watch',
      routeWatchDesc: 'Facilities outside the illustrative hazard zone whose feeder corridor intersects a reference zone:',
      openRouteAnalysis: 'Open full route analysis',
      roleBriefingLabel: 'Role Briefing',
      fullChecklist: 'Full checklist',
    },
    liveWeather: {
      title: 'Live Weather (Open-Meteo)',
      badge: 'LIVE OBSERVATION',
      temperature: 'Temperature',
      humidity: 'Humidity',
      precipitation: 'Precipitation',
      windSpeed: 'Wind Speed',
      loading: 'Fetching live observations from Open-Meteo…',
      errorTitle: 'Live weather unavailable',
      errorBody: 'Could not reach the Open-Meteo API right now. Illustrative planning baselines below remain available.',
      retry: 'Retry',
      refresh: 'Refresh',
      observedAt: 'Observed',
      nationalRefNote: 'Central India reference point (22.50° N, 79.00° E)',
      cityRefNote: 'Current station grid estimate',
      separationNote: 'Live feed from Open-Meteo (api.open-meteo.com) — visually separated from the 1991–2020 / 2019–2024 illustrative planning baseline below.',
    },
    map: {
      zones: 'Zones',
      feederRoutes: 'Feeder Routes',
      facilities: 'Facilities',
      liveRadar: 'Live Radar',
      satellite: 'Satellite',
      radarLoading: 'Loading RainViewer radar…',
      radarUnavailable: 'Radar unavailable',
      clickCityHint: 'click a marker to zoom in',
      allIndiaOverview: 'All India (National Overview)',
      allIndiaBack: 'All India overview',
      legendZone: 'Illustrative reference zone',
      legendRoute: 'Exposed feeder corridor',
      legendDirect: 'Direct exposure',
      legendRouteOnly: 'Route-only exposure (!)',
      legendOutside: 'Outside zone',
      legendCityMarker: 'Monitored city marker',
      legendRadar: 'Live Rain Radar (RainViewer)',
      legendSatellite: 'Satellite Imagery (NASA GIBS)',
      legendPolygonsNote: 'Polygons are illustrative planning references',
      legendNationalNote: 'illustrative atlas',
      cityTooltipZoom: 'Click to zoom into city →',
      layersLabel: 'Overlays',
      activeLayerPrefix: 'Active Layer',
    },
    cityPanel: {
      kicker: 'National City Atlas',
      title: 'Select a city to inspect',
      subtitle: 'Sorted by illustrative indicator. Click any row or map marker to zoom in.',
      sites: 'sites',
      routeFlags: 'route flags',
      footerNote: 'Illustrative indicators · non-predictive planning overview',
    },
    views: {
      explorerTitle: 'Historical Reference & Seasonal Indicators',
      explorerKicker: 'Climate Explorer',
      infrastructureTitle: 'Monitored Facilities & GIS Verification',
      infrastructureKicker: 'Infrastructure Registry',
      exposureTitle: 'Direct Facility vs. Access Corridor Exposure',
      exposureKicker: 'Compound Route-Exposure Analysis',
      preparednessTitle: 'Actionable Planning Checklists',
      preparednessKicker: 'Role-Adaptive Preparedness',
      sourcesTitle: 'Transparent Metadata & Limitations',
      sourcesKicker: 'Provenance, Confidence & Coverage Gaps',
    },
    emergency: {
      buttonLabel: 'Emergency',
      buttonAria: 'Open Emergency Assistance panel',
      modalTitle: 'Emergency Assistance',
      modalSubtitle: 'Find nearby support facilities and official Indian helplines',
      closeLabel: 'Close emergency panel',
      noticeText: 'Reference directory notice: illustrative sample sites are listed alongside verified civic landmarks. Always call official emergency services during active danger.',
      helplineTitle: 'Official Helplines',
      helplineNational: '112 National Emergency',
      helplineAmbulance: '108 Ambulance',
      stepType: 'Emergency Type',
      stepLocate: 'Locate',
      stepCentres: 'Resource Centres',
      selectTypeHeading: 'What emergency are you facing?',
      selectTypeHint: 'Select a category to prioritize the most relevant nearby facilities.',
      types: {
        heat: {
          title: 'Heatwave / Heatstroke',
          desc: 'Prioritizes hospitals, health centres, cooling shelters, and shaded schools.',
        },
        flood: {
          title: 'Flood / Waterlogging',
          desc: 'Prioritizes relief shelters, hospitals, elevated schools, and civic hubs.',
        },
        drought: {
          title: 'Severe Drought / Water Shortage',
          desc: 'Prioritizes water infrastructure, distribution nodes, shelters, and civic offices.',
        },
        other: {
          title: 'Other / General Crisis',
          desc: 'Balanced view of hospitals, shelters, civic offices, and transit hubs.',
        },
      },
      locateHeading: 'Share or pin your location',
      locateHint: 'Use device GPS, pick a nearby city, or click directly on the map below.',
      useGpsBtn: 'Use My Satellite / GPS Location',
      gpsLoading: 'Acquiring GPS coordinates…',
      gpsDenied: 'Location permission was denied. Pick a city below or click the map to drop a pin.',
      gpsUnavailable: 'GPS is unavailable on this device or timed out. Drop a pin on the map or select a city.',
      gpsReady: 'Location pinned from device GPS',
      pickCityLabel: 'Or jump to a monitored city',
      pickCityPlaceholder: 'Choose a city…',
      mapStreet: 'Street Map',
      mapSatellite: 'NASA Satellite',
      mapTapHint: 'Click anywhere on the map to move your pin',
      selectedCoords: 'Reference point',
      findCentresBtn: 'Find Nearby Resource Centres',
      backBtn: 'Back',
      centresHeading: 'Nearest Resource Centres',
      centresHint: 'Straight-line distance from your pinned point',
      sortPriority: 'Prioritized',
      sortNearest: 'Strictly Nearest',
      priorityBadge: 'Priority Match',
      distanceUnitKm: 'km',
      distanceApproxNote: 'Straight-line (Haversine) estimate',
      viewOnMap: 'View on Map',
      getDirections: 'Get Directions',
      changeLocation: 'Change Location',
      noCoordsPrompt: 'Set a location first to calculate nearby centres.',
      facilityTypes: {
        hospital: 'Health Facility',
        school: 'School / Campus',
        water: 'Water Node',
        shelter: 'Relief Shelter',
        transit: 'Transit Hub',
        civic: 'Civic Office',
      },
    },
    announcement: {
      triggerLabel: 'Generate Announcement',
      hideLabel: 'Close Announcement',
      panelTitle: '3-Bullet Community Notice',
      panelSubtitle: 'Ready to paste into WhatsApp, SMS, or school & municipal boards.',
      outputLangLabel: 'Notice Language',
      copyBtn: 'Copy Announcement',
      copiedBtn: 'Copied',
      weatherLiveTag: 'Open-Meteo live attached',
      weatherLoadingTag: 'Fetching live weather…',
      weatherUnavailableTag: 'Live weather unavailable',
      bullet1Label: 'Current Situation',
      bullet2Label: 'Exposure / Access Watch',
      bullet3Label: 'Key Action & Helpline',
      headerTpl: 'ECOVIA Notice — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} status ({location}): Live weather {temp}°C, {humidity}% humidity, {precip} mm rain, {wind} km/h wind (Open-Meteo). Underlying planning baseline is illustrative (1991–2020 / 2019–2024).',
      bullet1NoWeatherTpl: '{hazard} status ({location}): Live Open-Meteo reading unavailable right now; check official IMD bulletins. Underlying planning baseline is illustrative (1991–2020 / 2019–2024).',
      bullet2Tpl: 'Access watch: {monitored} monitored facilities, {routeBottlenecks} corridor flags ({routeOnly} route-only bottlenecks) on the {hazard} reference layer.',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'Emergency helplines: 112 (National) / 108 (Ambulance).',
      roleActions: {
        school_admin: {
          heat: 'Shift outdoor assembly & sports away from midday peaks, keep drinking water and ORS stocked, and verify shaded pick-up points.',
          flood: 'Inspect campus drains and low-lying approach roads before arrival, keep dismissal plans ready, and monitor local SDMA bulletins.',
          drought: 'Audit overhead tanks and handwashing taps, fix leaks immediately, and set daily drinking-water reserves for students.',
        },
        household: {
          heat: 'Stay hydrated during afternoon heat peaks, avoid direct sun between 12–4 PM, and check on elderly neighbours.',
          flood: 'Avoid waterlogged underpasses and low feeder roads, charge phones, and keep dry drinking water and documents elevated.',
          drought: 'Store safe drinking water cleanly, repair dripping fixtures, and track official municipal tanker/supply schedules.',
        },
        municipal_planner: {
          heat: 'Inspect cooling shelters, hospital shade access, and midday outdoor worker advisories along flagged transit corridors.',
          flood: 'Clear storm grates and test pumping stations along route-only bottleneck corridors connecting dry hospitals and shelters.',
          drought: 'Verify backup tanker routes, prioritise pressure checks for high-demand wards, and review reservoir reserve advisories.',
        },
      },
    },
    weatherCache: {
      statusLive: 'Live',
      statusCached: 'Cached · {min}m ago',
      statusOfflineCached: 'Offline · using last cached reading',
      lastSynced: 'Last synced',
      ttlNote: '15m local cache',
      offlineNotice: 'Network unreachable — displaying the most recent cached observation from this device.',
      justNow: 'just now',
      minutesAgoTpl: '{min}m ago',
    },
    compass: {
      label: 'Compass',
      bearingLabel: 'Bearing',
      cardinals: { n: 'N', e: 'E', s: 'S', w: 'W' },
      northUp: 'North-up',
      enableDeviceHeading: 'Live Heading',
      liveHeadingActive: 'Sensor On',
      headingUnavailable: 'Sensor unavailable · North-up',
      targetPrefix: 'Bearing to',
      selectHint: 'Select a centre below to aim bearing arrow',
    },
  },
  hi: {
    brandTagline: 'समुदायों के लिए जलवायु सूचना',
    atlasScopeTitle: 'एटलस दायरा',
    atlasScopeDesc: 'भारत में ताप, बाढ़ और सूखे के लिए योजना-स्तरीय जोखिम मूल्यांकन। गैर-भविष्यसूचक संदर्भ उपकरण।',
    nav: {
      overview: 'अवलोकन',
      explorer: 'जलवायु एक्सप्लोरर',
      infrastructure: 'बुनियादी ढाँचा',
      exposure: 'जोखिम विश्लेषण',
      preparedness: 'तैयारी',
      sources: 'डेटा और स्रोत',
    },
    topbar: {
      allIndiaOption: 'अखिल भारत (राष्ट्रीय अवलोकन)',
      layerLabel: 'परत',
      updatedLabel: 'अद्यतन',
      languageLabel: 'भाषा चुनें',
      switchLight: 'लाइट थीम पर जाएँ',
      switchDark: 'डार्क थीम पर जाएँ',
    },
    hazards: {
      heat: 'ताप (गर्मी)',
      flood: 'बाढ़',
      drought: 'सूखा',
    },
    roles: {
      school_admin: 'विद्यालय प्रशासन',
      household: 'परिवार',
      municipal_planner: 'नगर नियोजक',
    },
    overview: {
      heroHeading: 'जलवायु को समझना। समुदायों को तैयार करना।',
      elevationPrefix: 'ऊँचाई',
      kpiFacilities: 'निगरानी किए गए केंद्र',
      kpiFacilitiesSub: 'सक्रिय योजना समूह',
      kpiDirectExposure: 'प्रत्यक्ष जोखिम',
      kpiDirectExposureSub: 'उदाहरण संदर्भ क्षेत्र के भीतर',
      kpiAccessBottlenecks: 'पहुँच मार्ग अवरोध',
      kpiAccessBottlenecksSub: 'संदर्भ क्षेत्र से गुजरने वाले मार्ग',
      kpiCoverage: 'डेटा कवरेज स्थिति',
      kpiCoverageSub: 'GIS / स्थलीय जाँच आवश्यक',
      sampleSites: 'नमूना स्थल',
      landmarkRefs: 'प्रमुख संदर्भ',
      routeOnlyLabel: 'केवल-मार्ग',
      baselineSectionTitle: 'उदाहरण योजना आधाररेखा (1991–2020 / 2019–2024)',
      baselineBadge: 'उदाहरण आधाररेखा',
      referenceSeasonality: 'संदर्भ मौसमी पैटर्न · उदाहरण',
      chartHeatTitle: 'मासिक औसत अधिकतम तापमान (°C)',
      chartFloodTitle: 'मासिक वर्षा बनाम आधाररेखा (mm)',
      chartDroughtTitle: 'मौसमी नमी संतुलन (सूचकांक)',
      explorerLink: 'एक्सप्लोरर',
      compoundExposureLabel: 'संयुक्त जोखिम',
      routeWatchTitle: 'केवल-मार्ग जोखिम निगरानी',
      routeWatchDesc: 'ऐसे केंद्र जो क्षेत्र से बाहर हैं लेकिन उनका संपर्क मार्ग संदर्भ क्षेत्र से गुजरता है:',
      openRouteAnalysis: 'पूर्ण मार्ग विश्लेषण खोलें',
      roleBriefingLabel: 'भूमिका सारांश',
      fullChecklist: 'पूर्ण सूची',
    },
    liveWeather: {
      title: 'लाइव मौसम (Open-Meteo)',
      badge: 'लाइव अवलोकन',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      precipitation: 'वर्षा',
      windSpeed: 'हवा की गति',
      loading: 'Open-Meteo से लाइव मौसम प्राप्त किया जा रहा है…',
      errorTitle: 'लाइव मौसम उपलब्ध नहीं है',
      errorBody: 'अभी Open-Meteo API से संपर्क नहीं हो सका। नीचे उदाहरण योजना आधाररेखा उपलब्ध है।',
      retry: 'पुनः प्रयास करें',
      refresh: 'ताज़ा करें',
      observedAt: 'दर्ज समय',
      nationalRefNote: 'मध्य भारत संदर्भ बिंदु (22.50° N, 79.00° E)',
      cityRefNote: 'वर्तमान स्थानीय ग्रिड अनुमान',
      separationNote: 'Open-Meteo से लाइव फ़ीड — नीचे दिए गए 1991–2020 / 2019–2024 उदाहरण योजना डेटा से स्पष्ट रूप से अलग।',
    },
    map: {
      zones: 'क्षेत्र',
      feederRoutes: 'संपर्क मार्ग',
      facilities: 'सुविधाएँ',
      liveRadar: 'लाइव रडार',
      satellite: 'सैटेलाइट',
      radarLoading: 'RainViewer रडार लोड हो रहा है…',
      radarUnavailable: 'रडार अनुपलब्ध',
      clickCityHint: 'ज़ूम करने के लिए चिह्न पर क्लिक करें',
      allIndiaOverview: 'अखिल भारत (राष्ट्रीय अवलोकन)',
      allIndiaBack: 'अखिल भारत अवलोकन',
      legendZone: 'उदाहरण संदर्भ क्षेत्र',
      legendRoute: 'प्रभावित संपर्क मार्ग',
      legendDirect: 'प्रत्यक्ष जोखिम',
      legendRouteOnly: 'केवल-मार्ग जोखिम (!)',
      legendOutside: 'क्षेत्र के बाहर',
      legendCityMarker: 'निगरानी शहर चिह्न',
      legendRadar: 'लाइव वर्षा रडार (RainViewer)',
      legendSatellite: 'सैटेलाइट चित्र (NASA GIBS)',
      legendPolygonsNote: 'बहुभुज उदाहरण योजना संदर्भ हैं',
      legendNationalNote: 'उदाहरण एटलस',
      cityTooltipZoom: 'शहर देखने के लिए क्लिक करें →',
      layersLabel: 'ओवरले',
      activeLayerPrefix: 'सक्रिय परत',
    },
    cityPanel: {
      kicker: 'राष्ट्रीय शहर एटलस',
      title: 'जाँच के लिए शहर चुनें',
      subtitle: 'उदाहरण संकेतक के अनुसार क्रमबद्ध। ज़ूम करने के लिए क्लिक करें।',
      sites: 'स्थल',
      routeFlags: 'मार्ग संकेत',
      footerNote: 'उदाहरण संकेतक · गैर-भविष्यसूचक योजना अवलोकन',
    },
    views: {
      explorerTitle: 'ऐतिहासिक संदर्भ और मौसमी संकेतक',
      explorerKicker: 'जलवायु एक्सप्लोरर',
      infrastructureTitle: 'निगरानी केंद्र और GIS सत्यापन',
      infrastructureKicker: 'बुनियादी ढाँचा रजिस्ट्री',
      exposureTitle: 'प्रत्यक्ष बनाम संपर्क मार्ग जोखिम',
      exposureKicker: 'संयुक्त मार्ग-जोखिम विश्लेषण',
      preparednessTitle: 'व्यावहारिक योजना जाँच-सूची',
      preparednessKicker: 'भूमिका-आधारित तैयारी',
      sourcesTitle: 'पारदर्शी मेटाडेटा और सीमाएँ',
      sourcesKicker: 'स्रोत, विश्वसनीयता और डेटा अंतर',
    },
    emergency: {
      buttonLabel: 'आपातकाल',
      buttonAria: 'आपातकालीन सहायता पैनल खोलें',
      modalTitle: 'आपातकालीन सहायता',
      modalSubtitle: 'निकटतम सहायता केंद्र और आधिकारिक भारतीय हेल्पलाइन खोजें',
      closeLabel: 'बंद करें',
      noticeText: 'संदर्भ सूचना: सत्यापित प्रमुख स्थलों के साथ उदाहरण नमूना केंद्र भी दिखाए गए हैं। वास्तविक खतरे में तुरंत आधिकारिक आपातकालीन नंबर पर कॉल करें।',
      helplineTitle: 'आधिकारिक हेल्पलाइन',
      helplineNational: '112 राष्ट्रीय आपातकाल',
      helplineAmbulance: '108 एम्बुलेंस',
      stepType: 'आपातकाल प्रकार',
      stepLocate: 'स्थान चुनें',
      stepCentres: 'सहायता केंद्र',
      selectTypeHeading: 'आप किस आपातकाल का सामना कर रहे हैं?',
      selectTypeHint: 'सबसे उपयुक्त केंद्रों को प्राथमिकता देने के लिए श्रेणी चुनें।',
      types: {
        heat: {
          title: 'लू / हीटस्ट्रोक',
          desc: 'अस्पताल, स्वास्थ्य केंद्र, शीतलन आश्रय और विद्यालयों को प्राथमिकता।',
        },
        flood: {
          title: 'बाढ़ / जलभराव',
          desc: 'राहत आश्रय, अस्पताल, विद्यालय और नागरिक केंद्रों को प्राथमिकता।',
        },
        drought: {
          title: 'गंभीर सूखा / जल संकट',
          desc: 'जल बुनियादी ढाँचा, वितरण केंद्र, आश्रय और नागरिक कार्यालयों को प्राथमिकता।',
        },
        other: {
          title: 'अन्य / सामान्य संकट',
          desc: 'अस्पताल, आश्रय, नागरिक कार्यालय और परिवहन केंद्रों की संतुलित सूची।',
        },
      },
      locateHeading: 'अपना स्थान साझा या पिन करें',
      locateHint: 'GPS का उपयोग करें, पास का शहर चुनें, या नीचे नक्शे पर क्लिक करें।',
      useGpsBtn: 'मेरा सैटेलाइट / GPS स्थान उपयोग करें',
      gpsLoading: 'GPS निर्देशांक प्राप्त किए जा रहे हैं…',
      gpsDenied: 'स्थान अनुमति अस्वीकार की गई। नीचे शहर चुनें या नक्शे पर क्लिक करें।',
      gpsUnavailable: 'GPS उपलब्ध नहीं है। नक्शे पर पिन लगाएँ या शहर चुनें।',
      gpsReady: 'GPS से स्थान पिन किया गया',
      pickCityLabel: 'या निगरानी शहर चुनें',
      pickCityPlaceholder: 'शहर चुनें…',
      mapStreet: 'सड़क मानचित्र',
      mapSatellite: 'NASA सैटेलाइट',
      mapTapHint: 'पिन बदलने के लिए नक्शे पर कहीं भी क्लिक करें',
      selectedCoords: 'संदर्भ बिंदु',
      findCentresBtn: 'निकटतम केंद्र खोजें',
      backBtn: 'वापस',
      centresHeading: 'निकटतम सहायता केंद्र',
      centresHint: 'आपके पिन बिंदु से सीधी दूरी',
      sortPriority: 'प्राथमिकता अनुसार',
      sortNearest: 'सबसे निकटतम',
      priorityBadge: 'प्राथमिकता',
      distanceUnitKm: 'km',
      distanceApproxNote: 'सीधी-रेखा (Haversine) अनुमान',
      viewOnMap: 'नक्शे पर देखें',
      getDirections: 'रास्ता देखें',
      changeLocation: 'स्थान बदलें',
      noCoordsPrompt: 'निकटतम केंद्र देखने के लिए पहले स्थान चुनें।',
      facilityTypes: {
        hospital: 'स्वास्थ्य केंद्र',
        school: 'विद्यालय / परिसर',
        water: 'जल केंद्र',
        shelter: 'राहत आश्रय',
        transit: 'परिवहन केंद्र',
        civic: 'नागरिक कार्यालय',
      },
    },
    announcement: {
      triggerLabel: 'सूचना बनाएँ',
      hideLabel: 'सूचना बंद करें',
      panelTitle: '3-बिंदु सामुदायिक सूचना',
      panelSubtitle: 'WhatsApp, SMS, या स्कूल/नगर सूचना पट्ट पर साझा करने के लिए तैयार।',
      outputLangLabel: 'सूचना भाषा',
      copyBtn: 'सूचना कॉपी करें',
      copiedBtn: 'कॉपी हो गई',
      weatherLiveTag: 'Open-Meteo लाइव जुड़ा',
      weatherLoadingTag: 'लाइव मौसम लोड हो रहा है…',
      weatherUnavailableTag: 'लाइव मौसम अनुपलब्ध',
      bullet1Label: 'वर्तमान स्थिति',
      bullet2Label: 'जोखिम / मार्ग निगरानी',
      bullet3Label: 'मुख्य कदम व हेल्पलाइन',
      headerTpl: 'ECOVIA सूचना — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} स्थिति ({location}): लाइव मौसम {temp}°C, आर्द्रता {humidity}%, वर्षा {precip} mm, हवा {wind} km/h (Open-Meteo)। नीचे की योजना आधाररेखा उदाहरण (1991–2020 / 2019–2024) है।',
      bullet1NoWeatherTpl: '{hazard} स्थिति ({location}): अभी Open-Meteo लाइव डेटा उपलब्ध नहीं है; आधिकारिक IMD बुलेटिन देखें। योजना आधाररेखा उदाहरण (1991–2020 / 2019–2024) है।',
      bullet2Tpl: 'पहुँच निगरानी: {hazard} संदर्भ परत पर {monitored} निगरानी केंद्र और {routeBottlenecks} मार्ग संकेत ({routeOnly} केवल-मार्ग अवरोध)।',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'आपातकालीन हेल्पलाइन: 112 (राष्ट्रीय) / 108 (एम्बुलेंस)।',
      roleActions: {
        school_admin: {
          heat: 'दोपहर में बाहरी प्रार्थना/खेल बंद रखें, पीने का पानी व ORS उपलब्ध रखें और छायादार निकास स्थान सुनिश्चित करें।',
          flood: 'स्कूल नालियों व निचले पहुँच मार्गों की जाँच करें, छुट्टी योजना तैयार रखें और स्थानीय प्रशासनिक अलर्ट पर नज़र रखें।',
          drought: 'पानी की टंकियों व नलों की जाँच करें, रिसाव तुरंत ठीक करें और छात्रों के लिए दैनिक पेयजल भंडार सुरक्षित रखें।',
        },
        household: {
          heat: 'दोपहर 12–4 बजे सीधी धूप से बचें, पर्याप्त पानी पिएँ और बुजुर्ग पड़ोसियों का हालचाल लें।',
          flood: 'जलभराव वाले अंडरपास व निचले रास्तों से बचें, फोन चार्ज रखें और पेयजल व दस्तावेज़ ऊँचे स्थान पर रखें।',
          drought: 'स्वच्छ पेयजल सुरक्षित रखें, टपकते नल ठीक करें और नगर निगम जलापूर्ति समय-सारणी पर नज़र रखें।',
        },
        municipal_planner: {
          heat: 'शीतलन आश्रय, अस्पताल छाया मार्ग और दोपहर में बाहर काम करने वाले कर्मियों के निर्देशों की समीक्षा करें।',
          flood: 'अस्पतालों व आश्रयों को जोड़ने वाले चिह्नित मार्गों पर नाले साफ करें और पंपिंग स्टेशनों की जाँच करें।',
          drought: 'बैकअप टैंकर मार्ग सत्यापित करें, उच्च माँग वाले वार्डों में दबाव जाँचें और जलाशय स्थिति की समीक्षा करें।',
        },
      },
    },
    weatherCache: {
      statusLive: 'लाइव',
      statusCached: 'कैश्ड · {min}मि पहले',
      statusOfflineCached: 'ऑफ़लाइन · अंतिम कैश्ड रीडिंग',
      lastSynced: 'अंतिम सिंक',
      ttlNote: '15मि स्थानीय कैश',
      offlineNotice: 'नेटवर्क अनुपलब्ध — इस डिवाइस पर सहेजी गई अंतिम रीडिंग दिखाई जा रही है।',
      justNow: 'अभी',
      minutesAgoTpl: '{min}मि पहले',
    },
    compass: {
      label: 'कम्पास',
      bearingLabel: 'दिशा कोण',
      cardinals: { n: 'उ', e: 'पू', s: 'द', w: 'प' },
      northUp: 'उत्तर-ऊपर',
      enableDeviceHeading: 'लाइव दिशा',
      liveHeadingActive: 'सेंसर चालू',
      headingUnavailable: 'सेंसर अनुपलब्ध · उत्तर-ऊपर',
      targetPrefix: 'दिशा:',
      selectHint: 'दिशा तीर देखने के लिए नीचे एक केंद्र चुनें',
    },
  },
  te: {
    brandTagline: 'సమాజాల కోసం వాతావరణ సమాచారం',
    atlasScopeTitle: 'అట్లాస్ పరిధి',
    atlasScopeDesc: 'భారతదేశంలో వేడి, వరద & కరువు ప్రణాళిక అంచనా సాధనం. అంచనా వేయని సూచిక ప్లాట్‌ఫారమ్.',
    nav: {
      overview: 'అవలోకనం',
      explorer: 'క్లైమేట్ ఎక్స్‌ప్లోరర్',
      infrastructure: 'మౌలిక సదుపాయాలు',
      exposure: 'ప్రమాద విశ్లేషణ',
      preparedness: 'సన్నద్ధత',
      sources: 'డేటా & వనరులు',
    },
    topbar: {
      allIndiaOption: 'అఖిల భారతదేశం (జాతీయ అవలోకనం)',
      layerLabel: 'లేయర్',
      updatedLabel: 'నవీకరించిన తేదీ',
      languageLabel: 'భాషను ఎంచుకోండి',
      switchLight: 'లైట్ థీమ్‌కి మారండి',
      switchDark: 'డార్క్ థీమ్‌కి మారండి',
    },
    hazards: {
      heat: 'వేడి',
      flood: 'వరద',
      drought: 'కరువు',
    },
    roles: {
      school_admin: 'పాఠశాల నిర్వాహకుడు',
      household: 'కుటుంబం',
      municipal_planner: 'మున్సిపల్ ప్లానర్',
    },
    overview: {
      heroHeading: 'వాతావరణాన్ని అర్థం చేసుకుందాం. సమాజాలను సిద్ధం చేద్దాం.',
      elevationPrefix: 'ఎత్తు',
      kpiFacilities: 'పర్యవేక్షణ కేంద్రాలు',
      kpiFacilitiesSub: 'సక్రియ ప్రణాళిక సమితి',
      kpiDirectExposure: 'ప్రత్యక్ష ప్రభావం',
      kpiDirectExposureSub: 'సూచిక జోన్ లోపల ఉన్నవి',
      kpiAccessBottlenecks: 'రహదారి అడ్డంకులు',
      kpiAccessBottlenecksSub: 'రిఫరెన్స్ జోన్‌ను దాటే మార్గాలు',
      kpiCoverage: 'డేటా కవరేజ్ స్థితి',
      kpiCoverageSub: 'GIS / ఫీల్డ్ తనిఖీ అవసరం',
      sampleSites: 'నమూనా కేంద్రాలు',
      landmarkRefs: 'ప్రధాన సూచనలు',
      routeOnlyLabel: 'మార్గం-మాత్రమే',
      baselineSectionTitle: 'ఉదాహరణ ప్రణాళిక బేస్‌లైన్ (1991–2020 / 2019–2024)',
      baselineBadge: 'ఉదాహరణ బేస్‌లైన్',
      referenceSeasonality: 'రిఫరెన్స్ సీజనల్ డేటా · ఉదాహరణ',
      chartHeatTitle: 'నెలవారీ సగటు గరిష్ట ఉష్ణోగ్రత (°C)',
      chartFloodTitle: 'నెలవారీ వర్షపాతం vs బేస్‌లైన్ (mm)',
      chartDroughtTitle: 'సీజనల్ తేమ సమతుల్యత (సూచిక)',
      explorerLink: 'ఎక్స్‌ప్లోరర్',
      compoundExposureLabel: 'ఉమ్మడి ప్రభావం',
      routeWatchTitle: 'మార్గం-మాత్రమే ప్రమాద పరిశీలన',
      routeWatchDesc: 'జోన్ వెలుపల ఉన్నా, రహదారి మార్గాలు ప్రమాద జోన్‌ను తాకే కేంద్రాలు:',
      openRouteAnalysis: 'పూర్తి మార్గ విశ్లేషణ తెరవండి',
      roleBriefingLabel: 'పాత్ర సూచనలు',
      fullChecklist: 'పూర్తి జాబితా',
    },
    liveWeather: {
      title: 'ప్రత్యక్ష వాతావరణం (Open-Meteo)',
      badge: 'ప్రత్యక్ష డేటా',
      temperature: 'ఉష్ణోగ్రత',
      humidity: 'తేమ',
      precipitation: 'వర్షపాతం',
      windSpeed: 'గాలి వేగం',
      loading: 'Open-Meteo నుండి ప్రత్యక్ష వాతావరణం లోడ్ అవుతోంది…',
      errorTitle: 'ప్రత్యక్ష వాతావరణం అందుబాటులో లేదు',
      errorBody: 'ప్రస్తుతం Open-Meteo API అందుబాటులో లేదు. దిగువ ఉన్న ఉదాహరణ బేస్‌లైన్ డేటాను చూడవచ్చు.',
      retry: 'మళ్లీ ప్రయత్నించండి',
      refresh: 'రిఫ్రెష్',
      observedAt: 'నమోదు సమయం',
      nationalRefNote: 'మధ్య భారత సూచన బిందువు (22.50° N, 79.00° E)',
      cityRefNote: 'ప్రస్తుత స్థానిక గ్రిడ్ అంచనా',
      separationNote: 'Open-Meteo ప్రత్యక్ష ఫీడ్ — దిగువ ఉన్న 1991–2020 / 2019–2024 ఉదాహరణ ప్రణాళిక బేస్‌లైన్ నుండి స్పష్టంగా వేరుగా చూపబడింది.',
    },
    map: {
      zones: 'జోన్లు',
      feederRoutes: 'ఫీడర్ మార్గాలు',
      facilities: 'సదుపాయాలు',
      liveRadar: 'లైవ్ రాడార్',
      satellite: 'శాటిలైట్',
      radarLoading: 'RainViewer రాడార్ లోడ్ అవుతోంది…',
      radarUnavailable: 'రాడార్ అందుబాటులో లేదు',
      clickCityHint: 'జూమ్ చేయడానికి మార్కర్ క్లిక్ చేయండి',
      allIndiaOverview: 'అఖిల భారతదేశం (జాతీయ అవలోకనం)',
      allIndiaBack: 'అఖిల భారత అవలోకనం',
      legendZone: 'ఉదాహరణ రిఫరెన్స్ జోన్',
      legendRoute: 'ప్రభావిత ఫీడర్ మార్గం',
      legendDirect: 'ప్రత్యక్ష ప్రభావం',
      legendRouteOnly: 'మార్గం-మాత్రమే (!)',
      legendOutside: 'జోన్ వెలుపల',
      legendCityMarker: 'నగర మార్కర్',
      legendRadar: 'లైవ్ వర్షపు రాడార్ (RainViewer)',
      legendSatellite: 'శాటిలైట్ చిత్రాలు (NASA GIBS)',
      legendPolygonsNote: 'పాలిగాన్లు ఉదాహరణ ప్రణాళిక సూచనలు మాత్రమే',
      legendNationalNote: 'ఉదాహరణ అట్లాస్',
      cityTooltipZoom: 'నగరాన్ని చూడటానికి క్లిక్ చేయండి →',
      layersLabel: 'ఓవర్‌లేలు',
      activeLayerPrefix: 'సక్రియ లేయర్',
    },
    cityPanel: {
      kicker: 'జాతీయ నగర అట్లాస్',
      title: 'నగరాన్ని ఎంచుకోండి',
      subtitle: 'ఉదాహరణ సూచిక ప్రకారం క్రమబద్ధీకరించబడింది. జూమ్ చేయడానికి క్లిక్ చేయండి.',
      sites: 'కేంద్రాలు',
      routeFlags: 'మార్గ హెచ్చరికలు',
      footerNote: 'ఉదాహరణ సూచికలు · ప్రణాళిక అవలోకనం',
    },
    views: {
      explorerTitle: 'చారిత్రక రిఫరెన్స్ & సీజనల్ సూచికలు',
      explorerKicker: 'క్లైమేట్ ఎక్స్‌ప్లోరర్',
      infrastructureTitle: 'పర్యవేక్షణ కేంద్రాలు & GIS ధృవీకరణ',
      infrastructureKicker: 'మౌలిక సదుపాయాల రిజిస్ట్రీ',
      exposureTitle: 'ప్రత్యక్ష కేంద్రం vs రహదారి మార్గ ప్రభావం',
      exposureKicker: 'ఉమ్మడి మార్గ-ప్రభావ విశ్లేషణ',
      preparednessTitle: 'చర్యాత్మక ప్రణాళిక చెక్‌లిస్ట్',
      preparednessKicker: 'పాత్ర-ఆధారిత సన్నద్ధత',
      sourcesTitle: 'పారదర్శక మెటాడేటా & పరిమితులు',
      sourcesKicker: 'మూలాలు, నమ్మకం & డేటా అంతరాలు',
    },
    emergency: {
      buttonLabel: 'అత్యవసరం',
      buttonAria: 'అత్యవసర సహాయ ప్యానెల్ తెరవండి',
      modalTitle: 'అత్యవసర సహాయం',
      modalSubtitle: 'సమీప సహాయ కేంద్రాలు మరియు అధికారిక భారతీయ హెల్ప్‌లైన్‌లను కనుగొనండి',
      closeLabel: 'మూసివేయండి',
      noticeText: 'సూచన గమనిక: ధృవీకరించిన ప్రధాన కేంద్రాలతో పాటు నమూనా కేంద్రాలు కూడా చూపబడ్డాయి. నిజమైన అత్యవసర సమయంలో వెంటనే అధికారిక నంబర్లకు కాల్ చేయండి.',
      helplineTitle: 'అధికారిక హెల్ప్‌లైన్‌లు',
      helplineNational: '112 జాతీయ అత్యవసరం',
      helplineAmbulance: '108 అంబులెన్స్',
      stepType: 'అత్యవసర రకం',
      stepLocate: 'స్థానం గుర్తింపు',
      stepCentres: 'సహాయ కేంద్రాలు',
      selectTypeHeading: 'మీరు ఏ అత్యవసర పరిస్థితిని ఎదుర్కొంటున్నారు?',
      selectTypeHint: 'సంబంధిత కేంద్రాలకు ప్రాధాన్యత ఇవ్వడానికి వర్గాన్ని ఎంచుకోండి.',
      types: {
        heat: {
          title: 'వడగాల్పు / హీట్‌స్ట్రోక్',
          desc: 'ఆసుపత్రులు, ఆరోగ్య కేంద్రాలు, కూలింగ్ షెల్టర్లు మరియు పాఠశాలలకు ప్రాధాన్యత.',
        },
        flood: {
          title: 'వరద / నీటి నిల్వ',
          desc: 'సహాయక షెల్టర్లు, ఆసుపత్రులు, పాఠశాలలు మరియు పౌర కేంద్రాలకు ప్రాధాన్యత.',
        },
        drought: {
          title: 'తీవ్ర కరువు / నీటి కొరత',
          desc: 'నీటి సదుపాయాలు, పంపిణీ కేంద్రాలు, షెల్టర్లు మరియు పౌర కార్యాలయాలకు ప్రాధాన్యత.',
        },
        other: {
          title: 'ఇతర / సాధారణ సంక్షోభం',
          desc: 'ఆసుపత్రులు, షెల్టర్లు, పౌర కార్యాలయాలు మరియు రవాణా కేంద్రాల సమగ్ర జాబితా.',
        },
      },
      locateHeading: 'మీ స్థానాన్ని పంచుకోండి లేదా పిన్ చేయండి',
      locateHint: 'GPS ఉపయోగించండి, సమీప నగరాన్ని ఎంచుకోండి లేదా మ్యాప్‌పై క్లిక్ చేయండి.',
      useGpsBtn: 'నా శాటిలైట్ / GPS స్థానాన్ని ఉపయోగించు',
      gpsLoading: 'GPS వివరాలు సేకరిస్తున్నాం…',
      gpsDenied: 'స్థాన అనుమతి నిరాకరించబడింది. నగరాన్ని ఎంచుకోండి లేదా మ్యాప్‌పై పిన్ ఉంచండి.',
      gpsUnavailable: 'GPS అందుబాటులో లేదు. మ్యాప్‌పై క్లిక్ చేయండి లేదా నగరాన్ని ఎంచుకోండి.',
      gpsReady: 'GPS ద్వారా స్థానం పిన్ చేయబడింది',
      pickCityLabel: 'లేదా నగరాన్ని ఎంచుకోండి',
      pickCityPlaceholder: 'నగరాన్ని ఎంచుకోండి…',
      mapStreet: 'స్ట్రీట్ మ్యాప్',
      mapSatellite: 'NASA శాటిలైట్',
      mapTapHint: 'పిన్ మార్చడానికి మ్యాప్‌పై ఎక్కడైనా క్లిక్ చేయండి',
      selectedCoords: 'సూచన బిందువు',
      findCentresBtn: 'సమీప సహాయ కేంద్రాలను కనుగొనండి',
      backBtn: 'వెనుకకు',
      centresHeading: 'సమీప సహాయ కేంద్రాలు',
      centresHint: 'మీరు పిన్ చేసిన స్థానం నుండి నేరుగా దూరం',
      sortPriority: 'ప్రాధాన్యత ప్రకారం',
      sortNearest: 'అత్యంత సమీపం',
      priorityBadge: 'ప్రాధాన్యత',
      distanceUnitKm: 'km',
      distanceApproxNote: 'నేరుగా దూరం (Haversine) అంచనా',
      viewOnMap: 'మ్యాప్‌లో చూడండి',
      getDirections: 'దారి చూడండి',
      changeLocation: 'స్థానం మార్చండి',
      noCoordsPrompt: 'సమీప కేంద్రాలను లెక్కించడానికి ముందుగా స్థానాన్ని ఎంచుకోండి.',
      facilityTypes: {
        hospital: 'ఆరోగ్య కేంద్రం',
        school: 'పాఠశాల / ప్రాంగణం',
        water: 'నీటి కేంద్రం',
        shelter: 'సహాయ షెల్టర్',
        transit: 'రవాణా కేంద్రం',
        civic: 'పౌర కార్యాలయం',
      },
    },
    announcement: {
      triggerLabel: 'ప్రకటన రూపొందించు',
      hideLabel: 'ప్రకటన మూసివేయి',
      panelTitle: '3-పాయింట్ల సమాజ ప్రకటన',
      panelSubtitle: 'WhatsApp, SMS, లేదా పాఠశాల/మున్సిపల్ నోటీస్ బోర్డులలో పంచుకోవడానికి సిద్ధం.',
      outputLangLabel: 'ప్రకటన భాష',
      copyBtn: 'ప్రకటన కాపీ చేయండి',
      copiedBtn: 'కాపీ అయింది',
      weatherLiveTag: 'Open-Meteo ప్రత్యక్ష డేటా జతచేయబడింది',
      weatherLoadingTag: 'ప్రత్యక్ష వాతావరణం లోడ్ అవుతోంది…',
      weatherUnavailableTag: 'ప్రత్యక్ష వాతావరణం అందుబాటులో లేదు',
      bullet1Label: 'ప్రస్తుత పరిస్థితి',
      bullet2Label: 'ప్రమాద / మార్గ పరిశీలన',
      bullet3Label: 'ముఖ్య చర్య & హెల్ప్‌లైన్',
      headerTpl: 'ECOVIA ప్రకటన — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} స్థితి ({location}): ప్రత్యక్ష వాతావరణం {temp}°C, తేమ {humidity}%, వర్షపాతం {precip} mm, గాలి {wind} km/h (Open-Meteo). ప్రణాళిక బేస్‌లైన్ ఉదాహరణ మాత్రమే (1991–2020 / 2019–2024).',
      bullet1NoWeatherTpl: '{hazard} స్థితి ({location}): ప్రస్తుతం Open-Meteo ప్రత్యక్ష డేటా అందుబాటులో లేదు; IMD అధికారిక హెచ్చరికలను చూడండి. ప్రణాళిక బేస్‌లైన్ ఉదాహరణ మాత్రమే.',
      bullet2Tpl: 'మార్గ పరిశీలన: {hazard} రిఫరెన్స్ లేయర్‌లో {monitored} పర్యవేక్షణ కేంద్రాలు, {routeBottlenecks} మార్గ హెచ్చరికలు ({routeOnly} మార్గం-మాత్రమే అడ్డంకులు).',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'అత్యవసర హెల్ప్‌లైన్‌లు: 112 (జాతీయ) / 108 (అంబులెన్స్).',
      roleActions: {
        school_admin: {
          heat: 'మధ్యాహ్నం బయటి కార్యక్రమాలు నివారించండి, తాగునీరు & ORS సిద్ధంగా ఉంచండి, నీడ ఉన్న పికప్ స్థలాలను నిర్ధారించండి.',
          flood: 'పాఠశాల కాలువలు మరియు లోతట్టు రహదారులను తనిఖీ చేసి, స్థానిక SDMA సూచనలను అనుసరించండి.',
          drought: 'నీటి ట్యాంకులు మరియు కుళాయిలను పరిశీలించి లీకులను అరికట్టండి; విద్యార్థులకు రోజువారీ తాగునీటి నిల్వను ఉంచండి.',
        },
        household: {
          heat: 'మధ్యాహ్నం 12–4 గంటల ఎండను నివారించండి, తగినంత నీరు త్రాగండి మరియు వృద్ధుల ఆరోగ్యాన్ని గమనించండి.',
          flood: 'నీరు నిలిచిన అండర్‌పాస్‌లు, లోతట్టు మార్గాలను నివారించండి; ఫోన్లు ఛార్జ్ చేసి ముఖ్య పత్రాలను సురక్షితంగా ఉంచండి.',
          drought: 'సురక్షిత తాగునీటిని నిల్వ చేయండి, లీక్ అవుతున్న కుళాయిలను మరమ్మతు చేయండి, నీటి సరఫరా సమయాలను గమనించండి.',
        },
        municipal_planner: {
          heat: 'కూలింగ్ షెల్టర్లు, ఆసుపత్రి నీడ మార్గాలు మరియు కార్మికుల మధ్యాహ్న సూచనలను తనిఖీ చేయండి.',
          flood: 'ఆసుపత్రులు & షెల్టర్లను కలిపే రహదారులలో కాలువలను శుభ్రపరిచి పంపింగ్ స్టేషన్లను సిద్ధం చేయండి.',
          drought: 'బ్యాకప్ ట్యాంకర్ మార్గాలను ధృవీకరించండి మరియు అత్యవసర వార్డులలో నీటి సరఫరాను పర్యవేక్షించండి.',
        },
      },
    },
    weatherCache: {
      statusLive: 'లైవ్',
      statusCached: 'క్యాష్ · {min}ని క్రితం',
      statusOfflineCached: 'ఆఫ్‌లైన్ · చివరి క్యాష్ డేటా',
      lastSynced: 'చివరి సింక్',
      ttlNote: '15ని స్థానిక క్యాష్',
      offlineNotice: 'నెట్‌వర్క్ అందుబాటులో లేదు — ఈ పరికరంలోని చివరి క్యాష్ రీడింగ్ చూపబడుతోంది.',
      justNow: 'ఇప్పుడే',
      minutesAgoTpl: '{min}ని క్రితం',
    },
    compass: {
      label: 'దిక్సూచి',
      bearingLabel: 'దిశ కోణం',
      cardinals: { n: 'ఉ', e: 'తూ', s: 'ద', w: 'ప' },
      northUp: 'ఉత్తరం-పైకి',
      enableDeviceHeading: 'లైవ్ దిశ',
      liveHeadingActive: 'సెన్సార్ ఆన్',
      headingUnavailable: 'సెన్సార్ అందుబాటులో లేదు · ఉత్తరం-పైకి',
      targetPrefix: 'దిశ:',
      selectHint: 'దిశ బాణం కోసం దిగువ కేంద్రాన్ని ఎంచుకోండి',
    },
  },
  ta: {
    brandTagline: 'சமூகங்களுக்கான காலநிலை நுண்ணறிவு',
    atlasScopeTitle: 'அட்லஸ் வரம்பு',
    atlasScopeDesc: 'இந்தியாவில் வெப்பம், வெள்ளம் மற்றும் வறட்சி திட்டமிடல் மதிப்பீட்டு கருவி.',
    nav: {
      overview: 'கண்ணோட்டம்',
      explorer: 'காலநிலை ஆய்வி',
      infrastructure: 'கட்டமைப்பு',
      exposure: 'பாதிப்பு பகுப்பாய்வு',
      preparedness: 'முன்னேற்பாடு',
      sources: 'தரவு & ஆதாரங்கள்',
    },
    topbar: {
      allIndiaOption: 'அகில இந்தியா (தேசிய கண்ணோட்டம்)',
      layerLabel: 'அடுக்கு',
      updatedLabel: 'புதுப்பிப்பு',
      languageLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
      switchLight: 'லைட் தீம்',
      switchDark: 'டார்க் தீம்',
    },
    hazards: {
      heat: 'வெப்பம்',
      flood: 'வெள்ளம்',
      drought: 'வறட்சி',
    },
    roles: {
      school_admin: 'பள்ளி நிர்வாகம்',
      household: 'குடும்பம்',
      municipal_planner: 'நகராட்சி திட்டமிடுபவர்',
    },
    overview: {
      heroHeading: 'காலநிலையைப் புரிந்துகொள்வோம். சமூகங்களைத் தயார்படுத்துவோம்.',
      elevationPrefix: 'உயரம்',
      kpiFacilities: 'கண்காணிக்கப்படும் இடங்கள்',
      kpiFacilitiesSub: 'செயலில் உள்ள திட்டத் தொகுப்பு',
      kpiDirectExposure: 'நேரடி பாதிப்பு',
      kpiDirectExposureSub: 'மாதிரி மண்டலத்திற்குள் உள்ளவை',
      kpiAccessBottlenecks: 'பாதை தடைகள்',
      kpiAccessBottlenecksSub: 'மண்டலத்தை கடக்கும் இணைப்பு பாதைகள்',
      kpiCoverage: 'தரவு உள்ளடக்கம்',
      kpiCoverageSub: 'GIS / கள ஆய்வு தேவை',
      sampleSites: 'மாதிரி இடங்கள்',
      landmarkRefs: 'முக்கிய குறிப்புகள்',
      routeOnlyLabel: 'பாதை-மட்டும்',
      baselineSectionTitle: 'மாதிரி திட்டமிடல் அடிப்படை (1991–2020 / 2019–2024)',
      baselineBadge: 'மாதிரி அடிப்படை',
      referenceSeasonality: 'பருவநிலை குறிப்பு · மாதிரி',
      chartHeatTitle: 'மாதாந்திர சராசரி அதிகபட்ச வெப்பநிலை (°C)',
      chartFloodTitle: 'மாதாந்திர மழைப்பொழிவு vs அடிப்படை (mm)',
      chartDroughtTitle: 'பருவகால ஈரப்பத சமநிலை (குறியீடு)',
      explorerLink: 'ஆய்வி',
      compoundExposureLabel: 'கூட்டு பாதிப்பு',
      routeWatchTitle: 'பாதை-மட்டும் பாதிப்பு கண்காணிப்பு',
      routeWatchDesc: 'மண்டலத்திற்கு வெளியே இருந்தாலும் பாதை கடக்கும் முக்கிய இடங்கள்:',
      openRouteAnalysis: 'முழு பாதை பகுப்பாய்வைத் திற',
      roleBriefingLabel: 'பங்கு குறிப்பு',
      fullChecklist: 'முழுப் பட்டியல்',
    },
    liveWeather: {
      title: 'நேரலை வானிலை (Open-Meteo)',
      badge: 'நேரலை தரவு',
      temperature: 'வெப்பநிலை',
      humidity: 'ஈரப்பதம்',
      precipitation: 'மழைப்பொழிவு',
      windSpeed: 'காற்று வேகம்',
      loading: 'Open-Meteo நேரலை வானிலை ஏற்றப்படுகிறது…',
      errorTitle: 'நேரலை வானிலை கிடைக்கவில்லை',
      errorBody: 'தற்போது Open-Meteo API-ஐ அணுக முடியவில்லை. கீழே உள்ள மாதிரி திட்டமிடல் தரவு கிடைக்கிறது.',
      retry: 'மீண்டும் முயற்சி',
      refresh: 'புதுப்பி',
      observedAt: 'பதிவான நேரம்',
      nationalRefNote: 'மத்திய இந்தியா குறிப்பு புள்ளி (22.50° N, 79.00° E)',
      cityRefNote: 'தற்போதைய உள்ளூர் கணிப்பு',
      separationNote: 'Open-Meteo நேரலை தரவு — கீழே உள்ள 1991–2020 / 2019–2024 மாதிரி அடிப்படையிலிருந்து தெளிவாகப் பிரிக்கப்பட்டுள்ளது.',
    },
    map: {
      zones: 'மண்டலங்கள்',
      feederRoutes: 'இணைப்பு பாதைகள்',
      facilities: 'வசதிகள்',
      liveRadar: 'நேரலை ரேடார்',
      satellite: 'செயற்கைக்கோள்',
      radarLoading: 'RainViewer ரேடார் ஏற்றப்படுகிறது…',
      radarUnavailable: 'ரேடார் கிடைக்கவில்லை',
      clickCityHint: 'பெரிதாக்க நகரத்தை கிளிக் செய்க',
      allIndiaOverview: 'அகில இந்தியா (தேசிய கண்ணோட்டம்)',
      allIndiaBack: 'அகில இந்தியா கண்ணோட்டம்',
      legendZone: 'மாதிரி குறிப்பு மண்டலம்',
      legendRoute: 'பாதிக்கப்பட்ட பாதை',
      legendDirect: 'நேரடி பாதிப்பு',
      legendRouteOnly: 'பாதை-மட்டும் (!)',
      legendOutside: 'மண்டலத்திற்கு வெளியே',
      legendCityMarker: 'நகரக் குறியீடு',
      legendRadar: 'நேரலை மழை ரேடார் (RainViewer)',
      legendSatellite: 'செயற்கைக்கோள் படம் (NASA GIBS)',
      legendPolygonsNote: 'மண்டலங்கள் மாதிரி திட்டமிடல் குறிப்புகள் மட்டுமே',
      legendNationalNote: 'மாதிரி அட்லஸ்',
      cityTooltipZoom: 'நகரத்தைப் பார்க்க கிளிக் செய்க →',
      layersLabel: 'அடுக்குகள்',
      activeLayerPrefix: 'செயலில் உள்ள அடுக்கு',
    },
    cityPanel: {
      kicker: 'தேசிய நகர அட்லஸ்',
      title: 'ஆய்வு செய்ய நகரத்தைத் தேர்க',
      subtitle: 'மாதிரி குறியீடு அடிப்படையில் வரிசைப்படுத்தப்பட்டது.',
      sites: 'இடங்கள்',
      routeFlags: 'பாதை குறியீடுகள்',
      footerNote: 'மாதிரி குறியீடுகள் · திட்டமிடல் கண்ணோட்டம்',
    },
    views: {
      explorerTitle: 'வரலாற்று குறிப்பு & பருவகால குறியீடுகள்',
      explorerKicker: 'காலநிலை ஆய்வி',
      infrastructureTitle: 'கண்காணிக்கப்படும் இடங்கள் & GIS சரிபார்ப்பு',
      infrastructureKicker: 'கட்டமைப்பு பதிவேடு',
      exposureTitle: 'நேரடி இடம் vs பாதை பாதிப்பு',
      exposureKicker: 'கூட்டு பாதை-பாதிப்பு பகுப்பாய்வு',
      preparednessTitle: 'செயல் திட்டப் பட்டியல்',
      preparednessKicker: 'பங்கு-சார்ந்த முன்னேற்பாடு',
      sourcesTitle: 'வெளிப்படையான தரவு & வரம்புகள்',
      sourcesKicker: 'ஆதாரங்கள், நம்பிக்கை & தரவு இடைவெளி',
    },
    emergency: {
      buttonLabel: 'அவசரம்',
      buttonAria: 'அவசர உதவிப் பலகத்தைத் திற',
      modalTitle: 'அவசர உதவி',
      modalSubtitle: 'அருகிலுள்ள உதவி மையங்கள் மற்றும் அதிகாரப்பூர்வ உதவி எண்களைக் கண்டறியவும்',
      closeLabel: 'மூடு',
      noticeText: 'குறிப்பு: சரிபார்க்கப்பட்ட முக்கிய இடங்களுடன் மாதிரி மையங்களும் காட்டப்படுகின்றன. உண்மையான அவசரநிலையில் உடனடியாக அதிகாரப்பூர்வ எண்களைத் தொடர்புகொள்ளவும்.',
      helplineTitle: 'அதிகாரப்பூர்வ உதவி எண்கள்',
      helplineNational: '112 தேசிய அவசரம்',
      helplineAmbulance: '108 ஆம்புலன்ஸ்',
      stepType: 'அவசர வகை',
      stepLocate: 'இடம்',
      stepCentres: 'உதவி மையங்கள்',
      selectTypeHeading: 'எந்த அவசர நிலையை எதிர்கொள்கிறீர்கள்?',
      selectTypeHint: 'பொருத்தமான மையங்களுக்கு முன்னுரிமை அளிக்க வகையைத் தேர்ந்தெடுக்கவும்.',
      types: {
        heat: {
          title: 'வெப்ப அலை / வெப்பத் தாக்குதல்',
          desc: 'மருத்துவமனைகள், சுகாதார மையங்கள், குளிரூட்டும் தங்குமிடங்கள் மற்றும் பள்ளிகள்.',
        },
        flood: {
          title: 'வெள்ளம் / நீர் தேக்கம்',
          desc: 'நிவாரண முகாம்கள், மருத்துவமனைகள், பள்ளிகள் மற்றும் நகராட்சி மையங்கள்.',
        },
        drought: {
          title: 'கடுமையான வறட்சி / நீர் பற்றாக்குறை',
          desc: 'நீர் விநியோக மையங்கள், தங்குமிடங்கள் மற்றும் குடிமை அலுவலகங்கள்.',
        },
        other: {
          title: 'பிற / பொது நெருக்கடி',
          desc: 'மருத்துவமனைகள், முகாம்கள், அலுவலகங்கள் மற்றும் போக்குவரத்து மையங்கள்.',
        },
      },
      locateHeading: 'உங்கள் இடத்தைப் பகிரவும் அல்லது குறிக்கவும்',
      locateHint: 'GPS-ஐ பயன்படுத்தவும், நகரத்தைத் தேர்ந்தெடுக்கவும் அல்லது வரைபடத்தில் கிளிக் செய்யவும்.',
      useGpsBtn: 'எனது செயற்கைக்கோள் / GPS இடத்தைப் பயன்படுத்து',
      gpsLoading: 'GPS இருப்பிடம் பெறப்படுகிறது…',
      gpsDenied: 'இருப்பிட அனுமதி மறுக்கப்பட்டது. நகரத்தைத் தேர்ந்தெடுக்கவும் அல்லது வரைபடத்தில் கிளிக் செய்யவும்.',
      gpsUnavailable: 'GPS கிடைக்கவில்லை. வரைபடத்தில் குறிக்கவும் அல்லது நகரத்தைத் தேர்ந்தெடுக்கவும்.',
      gpsReady: 'GPS மூலம் இடம் குறிக்கப்பட்டது',
      pickCityLabel: 'அல்லது நகரத்தைத் தேர்ந்தெடுக்கவும்',
      pickCityPlaceholder: 'நகரத்தைத் தேர்க…',
      mapStreet: 'தெரு வரைபடம்',
      mapSatellite: 'NASA செயற்கைக்கோள்',
      mapTapHint: 'இடத்தை மாற்ற வரைபடத்தில் கிளிக் செய்யவும்',
      selectedCoords: 'குறிப்பு புள்ளி',
      findCentresBtn: 'அருகிலுள்ள மையங்களைக் கண்டறி',
      backBtn: 'பின்',
      centresHeading: 'அருகிலுள்ள உதவி மையங்கள்',
      centresHint: 'உங்கள் இடத்திலிருந்து நேர்க்கோட்டுத் தூரம்',
      sortPriority: 'முன்னுரிமைப்படி',
      sortNearest: 'மிக அருகில்',
      priorityBadge: 'முன்னுரிமை',
      distanceUnitKm: 'km',
      distanceApproxNote: 'நேர்க்கோட்டு (Haversine) மதிப்பீடு',
      viewOnMap: 'வரைபடத்தில் பார்',
      getDirections: 'வழி பெறு',
      changeLocation: 'இடம் மாற்று',
      noCoordsPrompt: 'மையங்களைக் காண முதலில் இடத்தைத் தேர்ந்தெடுக்கவும்.',
      facilityTypes: {
        hospital: 'சுகாதார மையம்',
        school: 'பள்ளி / வளாகம்',
        water: 'நீர் மையம்',
        shelter: 'நிவாரண முகாம்',
        transit: 'போக்குவரத்து மையம்',
        civic: 'நகராட்சி அலுவலகம்',
      },
    },
    announcement: {
      triggerLabel: 'அறிவிப்பை உருவாக்கு',
      hideLabel: 'அறிவிப்பை மூடு',
      panelTitle: '3-புள்ளி சமூக அறிவிப்பு',
      panelSubtitle: 'WhatsApp, SMS அல்லது பள்ளி/நகராட்சி அறிவிப்புப் பலகையில் பகிரத் தயார்.',
      outputLangLabel: 'அறிவிப்பு மொழி',
      copyBtn: 'அறிவிப்பை நகலெடு',
      copiedBtn: 'நகலெடுக்கப்பட்டது',
      weatherLiveTag: 'Open-Meteo நேரலை இணைக்கப்பட்டது',
      weatherLoadingTag: 'நேரலை வானிலை ஏற்றப்படுகிறது…',
      weatherUnavailableTag: 'நேரலை வானிலை கிடைக்கவில்லை',
      bullet1Label: 'தற்போதைய நிலை',
      bullet2Label: 'பாதிப்பு / பாதை கண்காணிப்பு',
      bullet3Label: 'முக்கிய நடவடிக்கை & உதவி எண்',
      headerTpl: 'ECOVIA அறிவிப்பு — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} நிலை ({location}): நேரலை வானிலை {temp}°C, ஈரப்பதம் {humidity}%, மழை {precip} mm, காற்று {wind} km/h (Open-Meteo). திட்டமிடல் அடிப்படை தரவு மாதிரியானது (1991–2020 / 2019–2024).',
      bullet1NoWeatherTpl: '{hazard} நிலை ({location}): Open-Meteo நேரலை தரவு தற்போது கிடைக்கவில்லை; IMD அறிவிப்புகளைப் பார்க்கவும். திட்டமிடல் அடிப்படை தரவு மாதிரியானது.',
      bullet2Tpl: 'பாதை கண்காணிப்பு: {hazard} அடுக்கில் {monitored} கண்காணிப்பு மையங்கள், {routeBottlenecks} பாதை குறியீடுகள் ({routeOnly} பாதை-மட்டும் தடைகள்).',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'அவசர உதவி எண்கள்: 112 (தேசியம்) / 108 (ஆம்புலன்ஸ்).',
      roleActions: {
        school_admin: {
          heat: 'மதிய வெயில் நேர விளையாட்டுகளை மாற்றவும், குடிநீர் & ORS இருப்பை உறுதிசெய்யவும்.',
          flood: 'வளாக வடிகால்கள் மற்றும் தாழ்வான அணுகு சாலைகளைப் பரிசோதித்து, SDMA அறிவிப்புகளைப் பின்பற்றவும்.',
          drought: 'தண்ணீர் தொட்டிகள் மற்றும் குழாய்களில் கசிவுகளை சரிசெய்து, குடிநீர் இருப்பை உறுதிசெய்யவும்.',
        },
        household: {
          heat: 'மதியம் 12–4 மணி நேர வெயிலைத் தவிர்க்கவும், போதுமான நீர் அருந்தவும், முதியோரைக் கவனிக்கவும்.',
          flood: 'நீர் தேங்கிய சுரங்கப்பாதைகள் & தாழ்வான சாலைகளைத் தவிர்த்து, ஆவணங்களைப் பாதுகாப்பாக வைக்கவும்.',
          drought: 'பாதுகாப்பான குடிநீரை சேமித்து, நீர் கசிவுகளை சரிசெய்து, விநியோக அட்டவணையைப் பின்பற்றவும்.',
        },
        municipal_planner: {
          heat: 'குளிரூட்டும் தங்குமிடங்கள், மருத்துவமனை நிழல் அணுகல் மற்றும் தொழிலாளர் வழிகாட்டுதல்களைச் சரிபார்க்கவும்.',
          flood: 'மருத்துவமனைகள் மற்றும் முகாம்களை இணைக்கும் பாதைகளில் வடிகால்களை சுத்தம் செய்து பம்ப்களைத் தயாராக வைக்கவும்.',
          drought: 'மாற்று டேங்கர் வழிகளைச் சரிபார்த்து, தேவை அதிகமான வார்டுகளுக்கு முன்னுரிமை அளிக்கவும்.',
        },
      },
    },
    weatherCache: {
      statusLive: 'நேரலை',
      statusCached: 'சேமிப்பு · {min}நி முன்',
      statusOfflineCached: 'ஆஃப்லைன் · கடைசி சேமிப்புத் தரவு',
      lastSynced: 'கடைசி ஒத்திசைவு',
      ttlNote: '15நி உள்ளூர் சேமிப்பு',
      offlineNotice: 'நெட்வொர்க் இல்லை — கடைசியாகச் சேமிக்கப்பட்ட வாசிப்பு காட்டப்படுகிறது.',
      justNow: 'இப்போது',
      minutesAgoTpl: '{min}நி முன்',
    },
    compass: {
      label: 'திசைகாட்டி',
      bearingLabel: 'திசை கோணம்',
      cardinals: { n: 'வ', e: 'கி', s: 'தெ', w: 'மே' },
      northUp: 'வடக்கு-மேல்',
      enableDeviceHeading: 'நேரலை திசை',
      liveHeadingActive: 'சென்சார் இயக்கம்',
      headingUnavailable: 'சென்சார் இல்லை · வடக்கு-மேல்',
      targetPrefix: 'திசை:',
      selectHint: 'திசை அம்பைக் காண கீழே ஒரு மையத்தைத் தேர்ந்தெடுக்கவும்',
    },
  },
  bn: {
    brandTagline: 'সমাজের জন্য জলবায়ু তথ্য',
    atlasScopeTitle: 'অ্যাটলাস পরিধি',
    atlasScopeDesc: 'ভারতজুড়ে তাপপ্রবাহ, বন্যা ও খরা পরিকল্পনা মূল্যায়নের নন-প্রেডিক্টিভ সহায়ক প্ল্যাটফর্ম।',
    nav: {
      overview: 'সংক্ষিপ্ত বিবরণ',
      explorer: 'জলবায়ু এক্সপ্লোরার',
      infrastructure: 'অবকাঠামো',
      exposure: 'ঝুঁকি বিশ্লেষণ',
      preparedness: 'প্রস্তুতি',
      sources: 'তথ্য ও উৎস',
    },
    topbar: {
      allIndiaOption: 'সমগ্র ভারত (জাতীয় দৃশ্য)',
      layerLabel: 'স্তর',
      updatedLabel: 'হালনাগাদ',
      languageLabel: 'ভাষা নির্বাচন করুন',
      switchLight: 'লাইট থিম',
      switchDark: 'ডার্ক থিম',
    },
    hazards: {
      heat: 'তাপপ্রবাহ',
      flood: 'বন্যা',
      drought: 'খরা',
    },
    roles: {
      school_admin: 'স্কুল প্রশাসন',
      household: 'পরিবার',
      municipal_planner: 'পৌর পরিকল্পনাকারী',
    },
    overview: {
      heroHeading: 'জলবায়ু বুঝতে শেখা। সমাজকে প্রস্তুত করা।',
      elevationPrefix: 'উচ্চতা',
      kpiFacilities: 'পর্যবেক্ষণকৃত কেন্দ্র',
      kpiFacilitiesSub: 'সক্রিয় পরিকল্পনা তালিকা',
      kpiDirectExposure: 'সরাসরি ঝুঁকি',
      kpiDirectExposureSub: 'নমুনা রেফারেন্স জোনের মধ্যে',
      kpiAccessBottlenecks: 'প্রবেশপথের প্রতিবন্ধকতা',
      kpiAccessBottlenecksSub: 'রেফারেন্স জোন অতিক্রমকারী পথ',
      kpiCoverage: 'তথ্য কভারেজ অবস্থা',
      kpiCoverageSub: 'GIS / মাঠ পর্যায়ের যাচাই প্রয়োজন',
      sampleSites: 'নমুনা স্থান',
      landmarkRefs: 'প্রধান রেফারেন্স',
      routeOnlyLabel: 'শুধু-পথ',
      baselineSectionTitle: 'নমুনা পরিকল্পনা বেসলাইন (1991–2020 / 2019–2024)',
      baselineBadge: 'নমুনা বেসলাইন',
      referenceSeasonality: 'মৌসুমি রেফারেন্স · নমুনা',
      chartHeatTitle: 'মাসিক গড় সর্বোচ্চ তাপমাত্রা (°C)',
      chartFloodTitle: 'মাসিক বৃষ্টিপাত বনাম বেসলাইন (mm)',
      chartDroughtTitle: 'মৌসুমি আর্দ্রতা সূচক',
      explorerLink: 'এক্সপ্লোরার',
      compoundExposureLabel: 'যৌথ ঝুঁকি',
      routeWatchTitle: 'শুধু-পথ ঝুঁকি পর্যবেক্ষণ',
      routeWatchDesc: 'জোনের বাইরে থাকা সত্ত্বেও যাদের সংযোগ সড়ক রেফারেন্স জোন অতিক্রম করে:',
      openRouteAnalysis: 'সম্পূর্ণ পথ বিশ্লেষণ খুলুন',
      roleBriefingLabel: 'ভূমিকা সংক্ষেপ',
      fullChecklist: 'সম্পূর্ণ তালিকা',
    },
    liveWeather: {
      title: 'লাইভ আবহাওয়া (Open-Meteo)',
      badge: 'লাইভ পর্যবেক্ষণ',
      temperature: 'তাপমাত্রা',
      humidity: 'আর্দ্রতা',
      precipitation: 'বৃষ্টিপাত',
      windSpeed: 'বাতাসের গতি',
      loading: 'Open-Meteo থেকে লাইভ আবহাওয়া আনা হচ্ছে…',
      errorTitle: 'লাইভ আবহাওয়া পাওয়া যাচ্ছে না',
      errorBody: 'এই মুহূর্তে Open-Meteo API-তে সংযোগ করা যায়নি। নিচের নমুনা বেসলাইন ডেটা ব্যবহারযোগ্য রয়েছে।',
      retry: 'আবার চেষ্টা',
      refresh: 'রিফ্রেশ',
      observedAt: 'পর্যবেক্ষণ সময়',
      nationalRefNote: 'মধ্য ভারত রেফারেন্স বিন্দু (22.50° N, 79.00° E)',
      cityRefNote: 'বর্তমান স্থানীয় গ্রিড অনুমান',
      separationNote: 'Open-Meteo থেকে লাইভ ফিড — নিচের 1991–2020 / 2019–2024 নমুনা পরিকল্পনা বেসলাইন থেকে স্পষ্টভাবে আলাদা।',
    },
    map: {
      zones: 'এলাকা',
      feederRoutes: 'সংযোগ সড়ক',
      facilities: 'স্থাপনা',
      liveRadar: 'লাইভ রাডার',
      satellite: 'স্যাটেলাইট',
      radarLoading: 'RainViewer রাডার লোড হচ্ছে…',
      radarUnavailable: 'রাডার অনুপলব্ধ',
      clickCityHint: 'জুম করতে মার্কারে ক্লিক করুন',
      allIndiaOverview: 'সমগ্র ভারত (জাতীয় দৃশ্য)',
      allIndiaBack: 'সমগ্র ভারত দৃশ্য',
      legendZone: 'নমুনা রেফারেন্স জোন',
      legendRoute: 'ঝুঁকিপূর্ণ সংযোগ সড়ক',
      legendDirect: 'সরাসরি ঝুঁকি',
      legendRouteOnly: 'শুধু-পথ ঝুঁকি (!)',
      legendOutside: 'জোনের বাইরে',
      legendCityMarker: 'শহর মার্কার',
      legendRadar: 'লাইভ বৃষ্টি রাডার (RainViewer)',
      legendSatellite: 'স্যাটেলাইট চিত্র (NASA GIBS)',
      legendPolygonsNote: 'বহুভুজগুলো নমুনা পরিকল্পনা রেফারেন্স মাত্র',
      legendNationalNote: 'নমুনা অ্যাটলাস',
      cityTooltipZoom: 'শহর দেখতে ক্লিক করুন →',
      layersLabel: 'ওভারলে',
      activeLayerPrefix: 'সক্রিয় স্তর',
    },
    cityPanel: {
      kicker: 'জাতীয় শহর অ্যাটলাস',
      title: 'পরিদর্শনের জন্য শহর নির্বাচন করুন',
      subtitle: 'নমুনা সূচক অনুযায়ী সাজানো। জুম করতে ক্লিক করুন।',
      sites: 'স্থাপনা',
      routeFlags: 'পথ সংকেত',
      footerNote: 'নমুনা সূচক · পরিকল্পনা সংক্ষিপ্তসার',
    },
    views: {
      explorerTitle: 'ঐতিহাসিক রেফারেন্স ও মৌসুমি সূচক',
      explorerKicker: 'জলবায়ু এক্সপ্লোরার',
      infrastructureTitle: 'স্থাপনা ও GIS যাচাইকরণ',
      infrastructureKicker: 'অবকাঠামো তালিকা',
      exposureTitle: 'সরাসরি স্থাপনা বনাম প্রবেশপথ ঝুঁকি',
      exposureKicker: 'যৌথ পথ-ঝুঁকি বিশ্লেষণ',
      preparednessTitle: 'কার্যকর পরিকল্পনা তালিকা',
      preparednessKicker: 'ভূমিকা-ভিত্তিক প্রস্তুতি',
      sourcesTitle: 'স্বচ্ছ মেটাডেটা ও সীমাবদ্ধতা',
      sourcesKicker: 'উৎস, নির্ভরযোগ্যতা ও তথ্য ঘাটতি',
    },
    emergency: {
      buttonLabel: 'জরুরি সাহায্য',
      buttonAria: 'জরুরি সহায়তা প্যানেল খুলুন',
      modalTitle: 'জরুরি সহায়তা',
      modalSubtitle: 'নিকটবর্তী সহায়তা কেন্দ্র ও সরকারি ভারতীয় হেল্পলাইন খুঁজুন',
      closeLabel: 'বন্ধ করুন',
      noticeText: 'তথ্য বিজ্ঞপ্তি: যাচাইকৃত প্রধান কেন্দ্রের পাশাপাশি নমুনা কেন্দ্রও দেখানো হয়েছে। প্রকৃত জরুরি অবস্থায় অবিলম্বে সরকারি হেল্পলাইনে কল করুন।',
      helplineTitle: 'সরকারি হেল্পলাইন',
      helplineNational: '112 জাতীয় জরুরি',
      helplineAmbulance: '108 অ্যাম্বুলেন্স',
      stepType: 'জরুরি ধরন',
      stepLocate: 'অবস্থান',
      stepCentres: 'সহায়তা কেন্দ্র',
      selectTypeHeading: 'আপনি কোন জরুরি পরিস্থিতির মুখোমুখি?',
      selectTypeHint: 'প্রাসঙ্গিক কেন্দ্রগুলোকে অগ্রাধিকার দিতে ধরন নির্বাচন করুন।',
      types: {
        heat: {
          title: 'তাপপ্রবাহ / হিটস্ট্রোক',
          desc: 'হাসপাতাল, স্বাস্থ্যকেন্দ্র, শীতল আশ্রয় ও বিদ্যালয়গুলোকে অগ্রাধিকার।',
        },
        flood: {
          title: 'বন্যা / জলাবদ্ধতা',
          desc: 'ত্রাণ আশ্রয়কেন্দ্র, হাসপাতাল, বিদ্যালয় ও নাগরিক কেন্দ্রগুলোকে অগ্রাধিকার।',
        },
        drought: {
          title: 'তীব্র খরা / পানীয় জল সংকট',
          desc: 'জল সরবরাহ কেন্দ্র, আশ্রয় ও নাগরিক কার্যালয়গুলোকে অগ্রাধিকার।',
        },
        other: {
          title: 'অন্যান্য / সাধারণ সংকট',
          desc: 'হাসপাতাল, আশ্রয়, নাগরিক কার্যালয় ও পরিবহন কেন্দ্রের তালিকা।',
        },
      },
      locateHeading: 'আপনার অবস্থান জানান বা পিন করুন',
      locateHint: 'GPS ব্যবহার করুন, একটি শহর বেছে নিন বা নিচের মানচিত্রে ক্লিক করুন।',
      useGpsBtn: 'আমার স্যাটেলাইট / GPS অবস্থান ব্যবহার করুন',
      gpsLoading: 'GPS অবস্থান সংগ্রহ করা হচ্ছে…',
      gpsDenied: 'অবস্থানের অনুমতি প্রত্যাখ্যাত হয়েছে। নিচের শহর বেছে নিন বা মানচিত্রে ক্লিক করুন।',
      gpsUnavailable: 'GPS পাওয়া যায়নি। মানচিত্রে পিন বসান বা একটি শহর নির্বাচন করুন।',
      gpsReady: 'GPS থেকে অবস্থান পিন করা হয়েছে',
      pickCityLabel: 'অথবা শহর নির্বাচন করুন',
      pickCityPlaceholder: 'শহর বেছে নিন…',
      mapStreet: 'সড়ক মানচিত্র',
      mapSatellite: 'NASA স্যাটেলাইট',
      mapTapHint: 'পিন সরাতে মানচিত্রের যেকোনো স্থানে ক্লিক করুন',
      selectedCoords: 'রেফারেন্স বিন্দু',
      findCentresBtn: 'নিকটবর্তী কেন্দ্র খুঁজুন',
      backBtn: 'পেছনে',
      centresHeading: 'নিকটবর্তী সহায়তা কেন্দ্র',
      centresHint: 'আপনার পিন করা অবস্থান থেকে সরলরৈখিক দূরত্ব',
      sortPriority: 'অগ্রাধিকার অনুযায়ী',
      sortNearest: 'সবচেয়ে কাছে',
      priorityBadge: 'অগ্রাধিকার',
      distanceUnitKm: 'km',
      distanceApproxNote: 'সরলরৈখিক (Haversine) আনুমানিক দূরত্ব',
      viewOnMap: 'মানচিত্রে দেখুন',
      getDirections: 'পথ নির্দেশনা',
      changeLocation: 'অবস্থান পরিবর্তন',
      noCoordsPrompt: 'কেন্দ্র দেখতে প্রথমে অবস্থান নির্বাচন করুন।',
      facilityTypes: {
        hospital: 'স্বাস্থ্যকেন্দ্র',
        school: 'বিদ্যালয় / ক্যাম্পাস',
        water: 'জল কেন্দ্র',
        shelter: 'ত্রাণ আশ্রয়কেন্দ্র',
        transit: 'পরিবহন কেন্দ্র',
        civic: 'নাগরিক কার্যালয়',
      },
    },
    announcement: {
      triggerLabel: 'বিজ্ঞপ্তি তৈরি করুন',
      hideLabel: 'বিজ্ঞপ্তি বন্ধ করুন',
      panelTitle: '৩-পয়েন্টের সামাজিক বিজ্ঞপ্তি',
      panelSubtitle: 'WhatsApp, SMS বা স্কুল/পৌর নোটিশ বোর্ডে শেয়ার করার জন্য প্রস্তুত।',
      outputLangLabel: 'বিজ্ঞপ্তির ভাষা',
      copyBtn: 'বিজ্ঞপ্তি কপি করুন',
      copiedBtn: 'কপি হয়েছে',
      weatherLiveTag: 'Open-Meteo লাইভ সংযুক্ত',
      weatherLoadingTag: 'লাইভ আবহাওয়া আনা হচ্ছে…',
      weatherUnavailableTag: 'লাইভ আবহাওয়া অনুপলব্ধ',
      bullet1Label: 'বর্তমান পরিস্থিতি',
      bullet2Label: 'ঝুঁকি / প্রবেশপথ পর্যবেক্ষণ',
      bullet3Label: 'মূল পদক্ষেপ ও হেল্পলাইন',
      headerTpl: 'ECOVIA বিজ্ঞপ্তি — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} পরিস্থিতি ({location}): লাইভ আবহাওয়া {temp}°C, আর্দ্রতা {humidity}%, বৃষ্টিপাত {precip} mm, বাতাস {wind} km/h (Open-Meteo)। পরিকল্পনা বেসলাইনটি নমুনা তথ্য (1991–2020 / 2019–2024)।',
      bullet1NoWeatherTpl: '{hazard} পরিস্থিতি ({location}): Open-Meteo লাইভ তথ্য এই মুহূর্তে পাওয়া যাচ্ছে না; IMD বুলেটিন দেখুন। পরিকল্পনা বেসলাইনটি নমুনা তথ্য।',
      bullet2Tpl: 'প্রবেশপথ পর্যবেক্ষণ: {hazard} স্তরে {monitored}টি পর্যবেক্ষণ কেন্দ্র, {routeBottlenecks}টি পথ সংকেত ({routeOnly}টি শুধু-পথ প্রতিবন্ধকতা)।',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'জরুরি হেল্পলাইন: 112 (জাতীয়) / 108 (অ্যাম্বুলেন্স)।',
      roleActions: {
        school_admin: {
          heat: 'দুপুরের বাইরের খেলাধুলা ও সমাবেশ পরিবর্তন করুন, বিশুদ্ধ পানীয় জল ও ORS মজুত রাখুন।',
          flood: 'বিদ্যালয়ের নর্দমা ও নিচু সংযোগ সড়ক পরীক্ষা করুন এবং স্থানীয় SDMA সতর্কবার্তা অনুসরণ করুন।',
          drought: 'পানির ট্যাংক ও কল পরীক্ষা করে লিক সারান এবং শিক্ষার্থীদের জন্য দৈনিক পানীয় জলের মজুত রাখুন।',
        },
        household: {
          heat: 'দুপুর ১২–৪টা সরাসরি রোদ এড়িয়ে চলুন, পর্যাপ্ত জল পান করুন এবং প্রবীণ প্রতিবেশীদের খোঁজ নিন।',
          flood: 'জলাবদ্ধ আন্ডারপাস ও নিচু সড়ক এড়িয়ে চলুন, ফোন চার্জ রাখুন এবং জরুরি কাগজপত্র উঁচু স্থানে রাখুন।',
          drought: 'নিরাপদ পানীয় জল সংরক্ষণ করুন, ফোঁটা ফোঁটা জল পড়া কল সারান এবং সরবরাহ সময়সূচি অনুসরণ করুন।',
        },
        municipal_planner: {
          heat: 'কুলিং শেল্টার, হাসপাতালের ছায়াযুক্ত প্রবেশপথ এবং দুপুরের কর্মীদের নির্দেশিকা পর্যালোচনা করুন।',
          flood: 'হাসপাতাল ও আশ্রয়কেন্দ্র সংযোগকারী চিহ্নিত সড়কে নর্দমা পরিষ্কার ও পাম্প প্রস্তুত রাখুন।',
          drought: 'বিকল্প ট্যাংকার রুট যাচাই করুন এবং উচ্চ চাহিদাযুক্ত ওয়ার্ডগুলোতে জল চাপ পরীক্ষা করুন।',
        },
      },
    },
    weatherCache: {
      statusLive: 'লাইভ',
      statusCached: 'ক্যাশড · {min}মি আগে',
      statusOfflineCached: 'অফলাইন · শেষ ক্যাশড তথ্য',
      lastSynced: 'শেষ সিঙ্ক',
      ttlNote: '১৫মি স্থানীয় ক্যাশ',
      offlineNotice: 'নেটওয়ার্ক নেই — এই ডিভাইসে সংরক্ষিত শেষ পাঠ দেখানো হচ্ছে।',
      justNow: 'এইমাত্র',
      minutesAgoTpl: '{min}মি আগে',
    },
    compass: {
      label: 'কম্পাস',
      bearingLabel: 'দিক কোণ',
      cardinals: { n: 'উ', e: 'পূ', s: 'দ', w: 'প' },
      northUp: 'উত্তর-উপরে',
      enableDeviceHeading: 'লাইভ দিক',
      liveHeadingActive: 'সেন্সর চালু',
      headingUnavailable: 'সেন্সর অনুপলব্ধ · উত্তর-উপরে',
      targetPrefix: 'দিক:',
      selectHint: 'দিকনির্দেশক তীর দেখতে নিচে একটি কেন্দ্র বেছে নিন',
    },
  },
  mr: {
    brandTagline: 'समुदायांसाठी हवामान माहिती',
    atlasScopeTitle: 'अ‍ॅटलस व्याप्ती',
    atlasScopeDesc: 'भारतातील उष्णता, पूर आणि दुष्काळ नियोजन मूल्यांकन साधन.',
    nav: {
      overview: 'आढावा',
      explorer: 'हवामान एक्सप्लोरर',
      infrastructure: 'पायाभूत सुविधा',
      exposure: 'धोका विश्लेषण',
      preparedness: 'पूर्वतयारी',
      sources: 'डेटा आणि स्रोत',
    },
    topbar: {
      allIndiaOption: 'अखिल भारत (राष्ट्रीय आढावा)',
      layerLabel: 'थर',
      updatedLabel: 'अद्ययावत',
      languageLabel: 'भाषा निवडा',
      switchLight: 'लाईट थीम',
      switchDark: 'डार्क थीम',
    },
    hazards: {
      heat: 'उष्णता',
      flood: 'पूर',
      drought: 'दुष्काळ',
    },
    roles: {
      school_admin: 'शाळा प्रशासन',
      household: 'कुटुंब',
      municipal_planner: 'नगर नियोजक',
    },
    overview: {
      heroHeading: 'हवामान समजून घेऊया. समुदायांची तयारी करूया.',
      elevationPrefix: 'उंची',
      kpiFacilities: 'निरीक्षण केलेली केंद्रे',
      kpiFacilitiesSub: 'सक्रिय नियोजन संच',
      kpiDirectExposure: 'थेट धोका',
      kpiDirectExposureSub: 'नमुना संदर्भ क्षेत्रामध्ये',
      kpiAccessBottlenecks: 'पोहोच मार्ग अडथळे',
      kpiAccessBottlenecksSub: 'संदर्भ क्षेत्र ओलांडणारे मार्ग',
      kpiCoverage: 'डेटा कव्हरेज स्थिती',
      kpiCoverageSub: 'GIS / क्षेत्रीय तपासणी आवश्यक',
      sampleSites: 'नमुना स्थळे',
      landmarkRefs: 'प्रमुख संदर्भ',
      routeOnlyLabel: 'फक्त-मार्ग',
      baselineSectionTitle: 'नमुना नियोजन बेसलाईन (1991–2020 / 2019–2024)',
      baselineBadge: 'नमुना बेसलाईन',
      referenceSeasonality: 'हंगामी संदर्भ · नमुना',
      chartHeatTitle: 'मासिक सरासरी कमाल तापमान (°C)',
      chartFloodTitle: 'मासिक पाऊस विरुद्ध बेसलाईन (mm)',
      chartDroughtTitle: 'हंगामी ओलावा समतोल (निर्देशांक)',
      explorerLink: 'एक्सप्लोरर',
      compoundExposureLabel: 'संयुक्त धोका',
      routeWatchTitle: 'फक्त-मार्ग धोका निरीक्षण',
      routeWatchDesc: 'क्षेत्राबाहेर असलेली परंतु ज्यांचे संपर्क मार्ग संदर्भ क्षेत्रातून जातात अशी केंद्रे:',
      openRouteAnalysis: 'पूर्ण मार्ग विश्लेषण उघडा',
      roleBriefingLabel: 'भूमिका सारांश',
      fullChecklist: 'पूर्ण यादी',
    },
    liveWeather: {
      title: 'थेट हवामान (Open-Meteo)',
      badge: 'थेट नोंद',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      precipitation: 'पाऊस',
      windSpeed: 'वाऱ्याचा वेग',
      loading: 'Open-Meteo कडून थेट हवामान मिळवत आहे…',
      errorTitle: 'थेट हवामान उपलब्ध नाही',
      errorBody: 'सध्या Open-Meteo API शी संपर्क होऊ शकला नाही. खालील नमुना बेसलाईन डेटा उपलब्ध आहे.',
      retry: 'पुन्हा प्रयत्न करा',
      refresh: 'रिफ्रेश',
      observedAt: 'नोंद वेळ',
      nationalRefNote: 'मध्य भारत संदर्भ बिंदू (22.50° N, 79.00° E)',
      cityRefNote: 'सध्याचा स्थानिक ग्रिड अंदाज',
      separationNote: 'Open-Meteo थेट फीड — खालील 1991–2020 / 2019–2024 नमुना नियोजन बेसलाईनपासून स्पष्टपणे वेगळे.',
    },
    map: {
      zones: 'क्षेत्रे',
      feederRoutes: 'संपर्क मार्ग',
      facilities: 'सुविधा',
      liveRadar: 'थेट रडार',
      satellite: 'उपग्रह',
      radarLoading: 'RainViewer रडार लोड होत आहे…',
      radarUnavailable: 'रडार अनुपलब्ध',
      clickCityHint: 'झूम करण्यासाठी चिन्हावर क्लिक करा',
      allIndiaOverview: 'अखिल भारत (राष्ट्रीय आढावा)',
      allIndiaBack: 'अखिल भारत आढावा',
      legendZone: 'नमुना संदर्भ क्षेत्र',
      legendRoute: 'धोकादायक संपर्क मार्ग',
      legendDirect: 'थेट धोका',
      legendRouteOnly: 'फक्त-मार्ग धोका (!)',
      legendOutside: 'क्षेत्राबाहेर',
      legendCityMarker: 'शहर चिन्ह',
      legendRadar: 'थेट पाऊस रडार (RainViewer)',
      legendSatellite: 'उपग्रह प्रतिमा (NASA GIBS)',
      legendPolygonsNote: 'बहुभुज केवळ नमुना नियोजन संदर्भ आहेत',
      legendNationalNote: 'नमुना अ‍ॅटलस',
      cityTooltipZoom: 'शहर पाहण्यासाठी क्लिक करा →',
      layersLabel: 'ओव्हरले',
      activeLayerPrefix: 'सक्रिय थर',
    },
    cityPanel: {
      kicker: 'राष्ट्रीय शहर अ‍ॅटलस',
      title: 'तपासणीसाठी शहर निवडा',
      subtitle: 'नमुना निर्देशांकानुसार क्रमवारी. झूम करण्यासाठी क्लिक करा.',
      sites: 'स्थळे',
      routeFlags: 'मार्ग सूचना',
      footerNote: 'नमुना निर्देशांक · नियोजन आढावा',
    },
    views: {
      explorerTitle: 'ऐतिहासिक संदर्भ आणि हंगामी निर्देशांक',
      explorerKicker: 'हवामान एक्सप्लोरर',
      infrastructureTitle: 'सुविधा आणि GIS पडताळणी',
      infrastructureKicker: 'पायाभूत सुविधा नोंदणी',
      exposureTitle: 'थेट सुविधा विरुद्ध मार्ग धोका',
      exposureKicker: 'संयुक्त मार्ग-धोका विश्लेषण',
      preparednessTitle: 'कृतीशील नियोजन तपासणी यादी',
      preparednessKicker: 'भूमिका-आधारित पूर्वतयारी',
      sourcesTitle: 'पारदर्शक मेटाडेटा आणि मर्यादा',
      sourcesKicker: 'स्रोत, विश्वासार्हता आणि डेटा तफावत',
    },
    emergency: {
      buttonLabel: 'तातडीची मदत',
      buttonAria: 'तातडीची मदत पॅनेल उघडा',
      modalTitle: 'तातडीची मदत',
      modalSubtitle: 'जवळची मदत केंद्रे आणि अधिकृत भारतीय हेल्पलाईन शोधा',
      closeLabel: 'बंद करा',
      noticeText: 'संदर्भ सूचना: पडताळलेल्या प्रमुख स्थळांसोबत नमुना केंद्रेही दाखवली आहेत. प्रत्यक्ष आपत्कालीन परिस्थितीत त्वरित अधिकृत क्रमांकावर कॉल करा.',
      helplineTitle: 'अधिकृत हेल्पलाईन',
      helplineNational: '112 राष्ट्रीय आपत्कालीन',
      helplineAmbulance: '108 रुग्णवाहिका',
      stepType: 'आपत्कालीन प्रकार',
      stepLocate: 'स्थान',
      stepCentres: 'मदत केंद्रे',
      selectTypeHeading: 'तुम्ही कोणत्या आपत्कालीन स्थितीचा सामना करत आहात?',
      selectTypeHint: 'योग्य केंद्रांना प्राधान्य देण्यासाठी प्रकार निवडा.',
      types: {
        heat: {
          title: 'उष्णतेची लाट / उष्माघात',
          desc: 'रुग्णालये, आरोग्य केंद्रे, थंड निवारे आणि शाळांना प्राधान्य.',
        },
        flood: {
          title: 'पूर / पाणी साचणे',
          desc: 'मदत निवारे, रुग्णालये, शाळा आणि नागरी केंद्रांना प्राधान्य.',
        },
        drought: {
          title: 'तीव्र दुष्काळ / पाणी टंचाई',
          desc: 'पाणीपुरवठा केंद्रे, निवारे आणि नागरी कार्यालयांना प्राधान्य.',
        },
        other: {
          title: 'इतर / सामान्य संकट',
          desc: 'रुग्णालये, निवारे, नागरी कार्यालये आणि वाहतूक केंद्रांची सूची.',
        },
      },
      locateHeading: 'तुमचे स्थान शेअर करा किंवा पिन करा',
      locateHint: 'GPS वापरा, जवळचे शहर निवडा किंवा खालील नकाशावर क्लिक करा.',
      useGpsBtn: 'माझे उपग्रह / GPS स्थान वापरा',
      gpsLoading: 'GPS निर्देशांक मिळवत आहे…',
      gpsDenied: 'स्थान परवानगी नाकारली गेली. खाली शहर निवडा किंवा नकाशावर क्लिक करा.',
      gpsUnavailable: 'GPS उपलब्ध नाही. नकाशावर पिन ठेवा किंवा शहर निवडा.',
      gpsReady: 'GPS वरून स्थान पिन केले',
      pickCityLabel: 'किंवा शहर निवडा',
      pickCityPlaceholder: 'शहर निवडा…',
      mapStreet: 'रस्ता नकाशा',
      mapSatellite: 'NASA उपग्रह',
      mapTapHint: 'पिन बदलण्यासाठी नकाशावर कोठेही क्लिक करा',
      selectedCoords: 'संदर्भ बिंदू',
      findCentresBtn: 'जवळची मदत केंद्रे शोधा',
      backBtn: 'मागे',
      centresHeading: 'जवळची मदत केंद्रे',
      centresHint: 'तुमच्या पिन बिंदूपासून सरळ अंतर',
      sortPriority: 'प्राधान्यानुसार',
      sortNearest: 'सर्वात जवळची',
      priorityBadge: 'प्राधान्य',
      distanceUnitKm: 'km',
      distanceApproxNote: 'सरळ-रेषा (Haversine) अंदाज',
      viewOnMap: 'नकाशावर पहा',
      getDirections: 'दिशा पहा',
      changeLocation: 'स्थान बदला',
      noCoordsPrompt: 'केंद्रे पाहण्यासाठी आधी स्थान निवडा.',
      facilityTypes: {
        hospital: 'आरोग्य केंद्र',
        school: 'शाळा / परिसर',
        water: 'पाणी केंद्र',
        shelter: 'मदत निवारा',
        transit: 'वाहतूक केंद्र',
        civic: 'नागरी कार्यालय',
      },
    },
    announcement: {
      triggerLabel: 'सूचना तयार करा',
      hideLabel: 'सूचना बंद करा',
      panelTitle: '३-मुद्द्यांची सामुदायिक सूचना',
      panelSubtitle: 'WhatsApp, SMS किंवा शाळा/नागरी सूचना फलकावर शेअर करण्यासाठी तयार.',
      outputLangLabel: 'सूचनेची भाषा',
      copyBtn: 'सूचना कॉपी करा',
      copiedBtn: 'कॉपी झाली',
      weatherLiveTag: 'Open-Meteo थेट जोडले',
      weatherLoadingTag: 'थेट हवामान मिळवत आहे…',
      weatherUnavailableTag: 'थेट हवामान अनुपलब्ध',
      bullet1Label: 'सध्याची स्थिती',
      bullet2Label: 'धोका / मार्ग निरीक्षण',
      bullet3Label: 'मुख्य कृती व हेल्पलाईन',
      headerTpl: 'ECOVIA सूचना — {location} ({hazard} · {role})',
      bullet1WeatherTpl: '{hazard} स्थिती ({location}): थेट हवामान {temp}°C, आर्द्रता {humidity}%, पाऊस {precip} mm, वारा {wind} km/h (Open-Meteo). नियोजन बेसलाईन नमुना डेटा आहे (1991–2020 / 2019–2024).',
      bullet1NoWeatherTpl: '{hazard} स्थिती ({location}): सध्या Open-Meteo थेट डेटा उपलब्ध नाही; अधिकृत IMD सूचना पहा. नियोजन बेसलाईन नमुना डेटा आहे.',
      bullet2Tpl: 'मार्ग निरीक्षण: {hazard} थरावर {monitored} केंद्रे आणि {routeBottlenecks} मार्ग सूचना ({routeOnly} फक्त-मार्ग अडथळे).',
      bullet3Tpl: '{role}: {action} {helplines}',
      helplineLine: 'आपत्कालीन हेल्पलाईन: 112 (राष्ट्रीय) / 108 (रुग्णवाहिका).',
      roleActions: {
        school_admin: {
          heat: 'दुपारी मैदानी उपक्रम टाळा, पिण्याचे पाणी व ORS साठा ठेवा आणि सावलीची ठिकाणे निश्चित करा.',
          flood: 'परिसरातील गटारे व सखल संपर्क रस्ते तपासा आणि स्थानिक SDMA सूचनांचे पालन करा.',
          drought: 'पाण्याच्या टाक्या व नळांची गळती तातडीने दुरुस्त करा आणि विद्यार्थ्यांसाठी पिण्याच्या पाण्याचा साठा राखा.',
        },
        household: {
          heat: 'दुपारी १२–४ थेट ऊन टाळा, पुरेसे पाणी प्या आणि ज्येष्ठ नागरिकांची काळजी घ्या.',
          flood: 'पाणी साचलेले सबवे व सखल रस्ते टाळा, फोन चार्ज ठेवा आणि आवश्यक कागदपत्रे उंचावर ठेवा.',
          drought: 'सुरक्षित पिण्याचे पाणी साठवा, गळके नळ दुरुस्त करा आणि पाणीपुरवठा वेळापत्रकावर लक्ष ठेवा.',
        },
        municipal_planner: {
          heat: 'थंड निवारे, रुग्णालयांचे सावलीयुक्त मार्ग आणि कामगारांच्या दुपारच्या सूचनांचा आढावा घ्या.',
          flood: 'रुग्णालये व निवारे जोडणाऱ्या चिन्हांकित मार्गांवर गटारे साफ करून पंप यंत्रणा सज्ज ठेवा.',
          drought: 'पर्यायी टँकर मार्ग तपासा आणि जास्त मागणी असलेल्या प्रभागांमध्ये पाणी दाब निरीक्षण करा.',
        },
      },
    },
    weatherCache: {
      statusLive: 'थेट',
      statusCached: 'कॅश्ड · {min}मि पूर्वी',
      statusOfflineCached: 'ऑफलाईन · शेवटची कॅश्ड नोंद',
      lastSynced: 'शेवटचे सिंक',
      ttlNote: '15मि स्थानिक कॅश',
      offlineNotice: 'नेटवर्क उपलब्ध नाही — या डिव्हाइसवरील शेवटची कॅश्ड नोंद दाखवली आहे.',
      justNow: 'आत्ताच',
      minutesAgoTpl: '{min}मि पूर्वी',
    },
    compass: {
      label: 'होकायंत्र',
      bearingLabel: 'दिशा कोन',
      cardinals: { n: 'उ', e: 'पू', s: 'द', w: 'प' },
      northUp: 'उत्तर-वर',
      enableDeviceHeading: 'थेट दिशा',
      liveHeadingActive: 'सेन्सर सुरू',
      headingUnavailable: 'सेन्सर अनुपलब्ध · उत्तर-वर',
      targetPrefix: 'दिशा:',
      selectHint: 'दिशा बाणासाठी खालील केंद्र निवडा',
    },
  },
};

function enrichWithCyclone(code: LanguageCode): TranslationDict {
  const base = BASE_TRANSLATIONS[code];
  const cyc = CYCLONE_TRANSLATIONS[code];
  return {
    ...base,
    hazards: {
      ...base.hazards,
      cyclone: cyc.hazardLabel,
    },
    overview: {
      ...base.overview,
      chartCycloneTitle: cyc.chartTitle,
    },
    emergency: {
      ...base.emergency,
      types: {
        ...base.emergency.types,
        cyclone: {
          title: cyc.emergencyTypeTitle,
          desc: cyc.emergencyTypeDesc,
        },
      },
    },
    announcement: {
      ...base.announcement,
      roleActions: {
        school_admin: {
          ...base.announcement.roleActions.school_admin,
          cyclone: cyc.roleActionSchool,
        },
        household: {
          ...base.announcement.roleActions.household,
          cyclone: cyc.roleActionHousehold,
        },
        municipal_planner: {
          ...base.announcement.roleActions.municipal_planner,
          cyclone: cyc.roleActionMunicipal,
        },
      },
    },
    cyclone: cyc,
    pinned: PINNED_TRANSLATIONS[code],
    assistant: ASSISTANT_TRANSLATIONS[code],
    window: WINDOW_TRANSLATIONS[code],
    safety: SAFETY_TRANSLATIONS[code],
    ui: UI_EXTRAS_TRANSLATIONS[code],
    places: PLACE_TRANSLATIONS[code],
    briefing: BRIEFING_TRANSLATIONS[code],
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: enrichWithCyclone('en'),
  hi: enrichWithCyclone('hi'),
  te: enrichWithCyclone('te'),
  ta: enrichWithCyclone('ta'),
  bn: enrichWithCyclone('bn'),
  mr: enrichWithCyclone('mr'),
};

const warnedMissingKeys = new Set<string>();

function isDevRuntime(): boolean {
  try {
    return Boolean((import.meta as { env?: { DEV?: boolean } }).env?.DEV);
  } catch {
    return false;
  }
}

/**
 * Look up a dot-separated translation key with English fallback.
 * In development mode, warns once per missing/empty key in non-English locales.
 */
export function translateKey(lang: LanguageCode, keyPath: string): string {
  const parts = keyPath.split('.');
  const resolveFrom = (obj: unknown): unknown => {
    let cur: unknown = obj;
    for (const part of parts) {
      if (cur && typeof cur === 'object' && part in (cur as Record<string, unknown>)) {
        cur = (cur as Record<string, unknown>)[part];
      } else {
        return undefined;
      }
    }
    return cur;
  };

  const localized = resolveFrom(TRANSLATIONS[lang]);
  if (typeof localized === 'string' && localized.trim().length > 0) {
    return localized;
  }

  const fallback = resolveFrom(TRANSLATIONS.en);
  if (lang !== 'en' && isDevRuntime()) {
    const id = `${lang}:${keyPath}`;
    if (!warnedMissingKeys.has(id)) {
      warnedMissingKeys.add(id);
      console.warn(
        `[i18n] Missing translation key "${keyPath}" for locale "${lang}" — falling back to English.`
      );
    }
  }
  return typeof fallback === 'string' ? fallback : keyPath;
}

/**
 * Wraps a translation dictionary with a dev-only Proxy so accessing any missing
 * key at runtime logs a warning once and falls back to English instead of
 * silently shipping undefined or raw untranslated keys.
 */
export function createGuardedTranslation(
  lang: LanguageCode,
  dict: TranslationDict = TRANSLATIONS[lang]
): TranslationDict {
  if (lang === 'en' || !isDevRuntime()) return dict;

  const wrap = (target: unknown, fallback: unknown, path: string): unknown => {
    if (!target || typeof target !== 'object') return target;
    return new Proxy(target as Record<string, unknown>, {
      get(obj, prop) {
        if (typeof prop === 'symbol') return Reflect.get(obj, prop);
        const nextPath = path ? `${path}.${prop}` : prop;
        const val = obj[prop];
        const fbVal =
          fallback && typeof fallback === 'object'
            ? (fallback as Record<string, unknown>)[prop]
            : undefined;

        if (val === undefined || val === null || val === '') {
          const warnId = `${lang}:${nextPath}`;
          if (fbVal !== undefined && !warnedMissingKeys.has(warnId)) {
            warnedMissingKeys.add(warnId);
            console.warn(
              `[i18n] Missing translation key "${nextPath}" for locale "${lang}" — falling back to English.`
            );
          }
          return fbVal;
        }
        if (typeof val === 'object') {
          return wrap(val, fbVal, nextPath);
        }
        return val;
      },
    });
  };

  return wrap(dict, TRANSLATIONS.en, '') as TranslationDict;
}

