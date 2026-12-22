import type { HazardType, PinRiskTier, PinType } from '../types/climate';
import type { LanguageCode } from './translations';

export interface PinnedTranslation {
  barTitle: string;
  privacyNote: string;
  addPinBtn: string;
  cancelBtn: string;
  savePinBtn: string;
  deletePinLabel: string;
  maxReached: string;
  emptyPrompt: string;
  pinTypeLabel: string;
  pinLabelField: string;
  pinLabelPlaceholder: string;
  methodGps: string;
  methodMap: string;
  methodCity: string;
  gpsLoading: string;
  gpsDenied: string;
  gpsUnavailable: string;
  mapPickBanner: string;
  mapPickCancel: string;
  pickCityPlaceholder: string;
  pinTypes: Record<PinType, string>;
  pinRoles: Record<PinType, string>;
  briefTitle: string;
  briefSubtitle: string;
  briefOpenBtn: string;
  briefCloseBtn: string;
  riskTierLabel: string;
  riskTiers: Record<PinRiskTier, string>;
  telemetryLive: string;
  telemetryCached: string;
  telemetryOffline: string;
  telemetryBaseline: string;
  telemetryBaselineHint: string;
  telemetryLiveHint: string;
  refreshWeather: string;
  nearestFacilityLabel: string;
  nearestCycloneLabel: string;
  nearestBottleneckLabel: string;
  noBottleneckNearby: string;
  noCycloneTracked: string;
  sampleWatchTag: string;
  liveGdacsTag: string;
  inspectOnMapBtn: string;
  todayActionsTitle: string;
  copyBriefBtn: string;
  copiedBriefBtn: string;
  openEmergencyBtn: string;
  briefHeaderTpl: string;
  briefBullet1Tpl: string;
  briefBullet2Tpl: string;
  briefBullet3Tpl: string;
  actions: Record<PinType, Record<HazardType, [string, string, string]>>;
}

export const PINNED_TRANSLATIONS: Record<LanguageCode, PinnedTranslation> = {
  en: {
    barTitle: 'Pinned Places',
    privacyNote: 'Stored locally on device',
    addPinBtn: 'Add pin',
    cancelBtn: 'Cancel',
    savePinBtn: 'Save pin',
    deletePinLabel: 'Remove pin',
    maxReached: 'Maximum 6 pins saved',
    emptyPrompt: 'Pin Home, School, or Workplace for a tailored 60-second daily risk brief.',
    pinTypeLabel: 'Place type',
    pinLabelField: 'Custom label',
    pinLabelPlaceholder: 'e.g. Home — Banjara Hills',
    methodGps: 'Use GPS',
    methodMap: 'Click map',
    methodCity: 'Pick city',
    gpsLoading: 'Locating GPS…',
    gpsDenied: 'Location permission denied. Pick a city or click the map instead.',
    gpsUnavailable: 'GPS unavailable on this device. Pick a city or click the map.',
    mapPickBanner: 'Click anywhere on the map to drop your pin',
    mapPickCancel: 'Cancel map pick',
    pickCityPlaceholder: 'Select a city / landmark…',
    pinTypes: {
      home: 'Home',
      school: 'School',
      workplace: 'Workplace',
    },
    pinRoles: {
      home: 'Household brief',
      school: 'School admin brief',
      workplace: 'Municipal / commuter ops',
    },
    briefTitle: '60-Second Daily Risk Brief',
    briefSubtitle: 'Scannable local snapshot backed by telemetry cache, GDACS cyclone feed, and feeder bottlenecks.',
    briefOpenBtn: 'Open 60s brief',
    briefCloseBtn: 'Collapse',
    riskTierLabel: 'Risk level',
    riskTiers: {
      low: 'Low',
      moderate: 'Moderate',
      elevated: 'Elevated',
      high: 'High',
    },
    telemetryLive: 'Live telemetry',
    telemetryCached: 'Cached · {min}m ago',
    telemetryOffline: 'Offline / Cached',
    telemetryBaseline: 'Illustrative baseline',
    telemetryBaselineHint: 'Live reading unavailable — risk tier uses illustrative regional baseline.',
    telemetryLiveHint: 'Risk tier informed by live/cached observation data alongside illustrative site baselines.',
    refreshWeather: 'Refresh',
    nearestFacilityLabel: 'Nearest facility',
    nearestCycloneLabel: 'Nearest cyclone / formation',
    nearestBottleneckLabel: 'Route-only bottleneck',
    noBottleneckNearby: 'No route-only bottleneck flagged for this hazard.',
    noCycloneTracked: 'No cyclone or formation currently tracked.',
    sampleWatchTag: 'Sample watch',
    liveGdacsTag: 'Live GDACS',
    inspectOnMapBtn: 'Inspect',
    todayActionsTitle: '3 actions for today',
    copyBriefBtn: 'Copy 3-Bullet Announcement',
    copiedBriefBtn: 'Copied!',
    openEmergencyBtn: 'Open Emergency Directions',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} Risk',
    briefBullet1Tpl: 'Status ({source}): {temp}, {humidity}% RH, {precip} rain, {wind} wind. Baseline refs are illustrative.',
    briefBullet2Tpl: 'Spatial watch: Nearest facility {fac} ({facDist}, {facBrg}); Cyclone {cyc}; Bottleneck {bot}.',
    briefBullet3Tpl: 'Today ({role}): {action} Emergency helplines: 112 / 1070 / 1077.',
    actions: {
      home: {
        heat: [
          'Close sunlit curtains before 11 AM and keep cross-ventilation open after dusk.',
          'Fill ORS and cool drinking water bottles for elders, children, and outdoor helpers.',
          'Avoid strenuous errands between 12 PM and 4 PM; check the nearest shaded clinic.',
        ],
        flood: [
          'Move medicines, power banks, and documents above floor level now.',
          'Charge phones and keep torches ready; avoid waterlogged underpasses on foot.',
          'Confirm a dry pickup route to the nearest shelter before heavy rain intensifies.',
        ],
        drought: [
          'Store 2 days of covered drinking water and verify household tank lids are sealed.',
          'Check taps, cisterns, and coolers for leaks and reuse greywater for plants.',
          'Track local municipal tanker timings and avoid peak midday evaporation loss.',
        ],
        cyclone: [
          'Secure balcony planters, loose tin sheets, and drying racks indoors today.',
          'Pack a 72-hour dry kit (water, radio, meds, ID copies) and stay clear of glass.',
          'Monitor official IMD RSMC New Delhi advisories and verify shelter route bearing.',
        ],
      },
      school: {
        heat: [
          'Shift outdoor assemblies and sports before 10 AM with shaded water breaks.',
          'Inspect classroom fans, drinking-water stations, and ORS stock in the sick room.',
          'Issue parent dismissal reminders for hydrated travel during peak afternoon heat.',
        ],
        flood: [
          'Clear campus storm drains and inspect low-lying entry gates and approach roads.',
          'Verify early-dismissal contacts and identify backup high-ground pickup points.',
          'Move lab equipment, records, and electrical boards off ground-floor floors.',
        ],
        drought: [
          'Audit RO tanks and restroom taps for leaks; prioritize drinking-water reserve.',
          'Schedule tanker refill orders early if supply pressure drops below threshold.',
          'Remind students to carry refillable water bottles and follow water-saving habits.',
        ],
        cyclone: [
          'Tie down rooftop water-tank lids, signage, and temporary corridor awnings.',
          'Prepare interior masonry classrooms for shelter-in-place if gusts escalate.',
          'Track official SDMA / IMD RSMC closure orders before releasing buses or students.',
        ],
      },
      workplace: {
        heat: [
          'Stagger field-crew shifts to limit direct sun exposure from 12 PM to 4 PM.',
          'Position shaded hydration points along active commuter and maintenance corridors.',
          'Check cooling rooms, backup power, and ambulance access to nearby clinics.',
        ],
        flood: [
          'Pre-position drainage pumps and barricades at flagged route-only bottlenecks.',
          'Share alternate commuter detours avoiding low-lying subways and flooded culverts.',
          'Verify generator fuel and elevated access for critical service staff.',
        ],
        drought: [
          'Monitor feeder-zone water pressure and coordinate priority tanker dispatches.',
          'Suspend non-essential washdowns and inspect cooling-tower makeup water lines.',
          'Publish updated shift hydration and facility water-availability bulletins.',
        ],
        cyclone: [
          'Secure outdoor hoardings, cranes, scaffolding, and rooftop telecom enclosures.',
          'Pre-test emergency radio links and confirm backup routes to civic command centres.',
          'Pause non-essential coastal/highway travel and align shifts with IMD RSMC warnings.',
        ],
      },
    },
  },
  hi: {
    barTitle: 'पिन किए गए स्थान',
    privacyNote: 'केवल डिवाइस पर सुरक्षित',
    addPinBtn: 'पिन जोड़ें',
    cancelBtn: 'रद्द करें',
    savePinBtn: 'पिन सहेजें',
    deletePinLabel: 'पिन हटाएं',
    maxReached: 'अधिकतम 6 पिन सहेजे गए',
    emptyPrompt: '60-सेकंड की दैनिक जोखिम संक्षिप्त रिपोर्ट के लिए घर, स्कूल या कार्यस्थल पिन करें।',
    pinTypeLabel: 'स्थान का प्रकार',
    pinLabelField: 'नाम',
    pinLabelPlaceholder: 'उदा. घर — मुख्य मार्ग',
    methodGps: 'GPS उपयोग करें',
    methodMap: 'मानचित्र पर क्लिक करें',
    methodCity: 'शहर चुनें',
    gpsLoading: 'GPS स्थान खोजा जा रहा है…',
    gpsDenied: 'स्थान अनुमति अस्वीकृत। शहर चुनें या मानचित्र पर क्लिक करें।',
    gpsUnavailable: 'GPS उपलब्ध नहीं। शहर चुनें या मानचित्र पर क्लिक करें।',
    mapPickBanner: 'पिन लगाने के लिए मानचित्र पर कहीं भी क्लिक करें',
    mapPickCancel: 'मानचित्र चयन रद्द करें',
    pickCityPlaceholder: 'शहर / प्रमुख स्थान चुनें…',
    pinTypes: {
      home: 'घर',
      school: 'स्कूल',
      workplace: 'कार्यस्थल',
    },
    pinRoles: {
      home: 'परिवार हेतु संक्षिप्त',
      school: 'स्कूल प्रशासन संक्षिप्त',
      workplace: 'नगर / यातायात संचालन',
    },
    briefTitle: '60-सेकंड दैनिक जोखिम ब्रीफ',
    briefSubtitle: 'कॅश्ड मौसम, GDACS चक्रवात फ़ीड और मार्ग अवरोधों पर आधारित त्वरित स्थानीय सारांश।',
    briefOpenBtn: '60-सेकंड ब्रीफ खोलें',
    briefCloseBtn: 'समेटें',
    riskTierLabel: 'जोखिम स्तर',
    riskTiers: {
      low: 'कम',
      moderate: 'मध्यम',
      elevated: 'बढ़ा हुआ',
      high: 'उच्च',
    },
    telemetryLive: 'लाइव डेटा',
    telemetryCached: 'कॅश्ड · {min}मि पहले',
    telemetryOffline: 'ऑफ़लाइन / कॅश्ड',
    telemetryBaseline: 'उदाहरणात्मक आधाररेखा',
    telemetryBaselineHint: 'लाइव रीडिंग अनुपलब्ध — जोखिम स्तर उदाहरणात्मक क्षेत्रीय आधार पर आधारित है।',
    telemetryLiveHint: 'जोखिम स्तर लाइव/कॅश्ड मौसम और उदाहरणात्मक स्थल आधाररेखा से तैयार है।',
    refreshWeather: 'रिफ्रेश',
    nearestFacilityLabel: 'निकटतम सुविधा',
    nearestCycloneLabel: 'निकटतम चक्रवात / संभावित तंत्र',
    nearestBottleneckLabel: 'केवल-मार्ग अवरोध',
    noBottleneckNearby: 'इस आपदा हेतु कोई केवल-मार्ग अवरोध चिह्नित नहीं।',
    noCycloneTracked: 'वर्तमान में कोई चक्रवात या तंत्र ट्रैक नहीं है।',
    sampleWatchTag: 'नमूना वॉच',
    liveGdacsTag: 'लाइव GDACS',
    inspectOnMapBtn: 'देखें',
    todayActionsTitle: 'आज के 3 ठोस कदम',
    copyBriefBtn: '3-बुलेट सूचना कॉपी करें',
    copiedBriefBtn: 'कॉपी हो गया!',
    openEmergencyBtn: 'आपातकालीन दिशा-निर्देश खोलें',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} जोखिम',
    briefBullet1Tpl: 'स्थिति ({source}): {temp}, {humidity}% नमी, {precip} वर्षा, {wind} हवा। आधाररेखा उदाहरणात्मक है।',
    briefBullet2Tpl: 'दूरी व दिशा: निकटतम सुविधा {fac} ({facDist}, {facBrg}); चक्रवात {cyc}; अवरोध {bot}।',
    briefBullet3Tpl: 'आज ({role}): {action} आपातकालीन हेल्पलाइन: 112 / 1070 / 1077।',
    actions: {
      home: {
        heat: [
          'सुबह 11 बजे से पहले धूप वाले पर्दे बंद रखें और शाम को वेंटिलेशन खोलें।',
          'बुजुर्गों व बच्चों के लिए ORS और ठंडा पीने का पानी तैयार रखें।',
          'दोपहर 12–4 बजे अनावश्यक बाहर जाने से बचें; निकटतम छायादार क्लिनिक की जानकारी रखें।',
        ],
        flood: [
          'दवाइयां, पावर बैंक और जरूरी कागजात फर्श से ऊपर सुरक्षित रखें।',
          'फ़ोन चार्ज करें और टॉर्च रखें; पानी भरे अंडरपास से बचें।',
          'भारी वर्षा बढ़ने से पहले निकटतम आश्रय तक सूखा मार्ग तय रखें।',
        ],
        drought: [
          'दो दिन का ढका हुआ पीने का पानी जमा करें और टंकी का ढक्कन जाँचें।',
          'नल व टंकियों के रिसाव ठीक करें और उपयोग किया पानी पौधों में लगाएं।',
          'नगरपालिका टैंकर समय की जानकारी रखें।',
        ],
        cyclone: [
          'बालकनी के गमले, टिन की चादरें और ढीला सामान अंदर सुरक्षित रखें।',
          '72 घंटे का सूखा किट (पानी, रेडियो, दवाइयां, पहचान-पत्र) तैयार रखें।',
          'IMD RSMC नई दिल्ली की आधिकारिक चेतावनियों पर नजर रखें।',
        ],
      },
      school: {
        heat: [
          'प्रार्थना और खेल गतिविधियां सुबह 10 बजे से पहले रखें और जल-विश्राम दें।',
          'कक्षाओं के पंखे, पेयजल स्टेशन और प्राथमिक उपचार कक्ष में ORS जाँचें।',
          'छुट्टी के समय अभिभावकों को जल व छाया सुरक्षा संदेश भेजें।',
        ],
        flood: [
          'परिसर की नालियां साफ करें और निचले प्रवेश द्वार व संपर्क सड़कें जाँचें।',
          'समय से पूर्व छुट्टी हेतु अभिभावक संपर्क व ऊंचे पिकअप बिंदु तय रखें।',
          'लैब उपकरण, रिकॉर्ड और बिजली बोर्ड ऊंचाई पर रखें।',
        ],
        drought: [
          'RO टैंक व नलों के रिसाव की जाँच करें और पेयजल आरक्षित रखें।',
          'दबाव घटने पर टैंकर की अग्रिम मांग दर्ज करें।',
          'छात्रों को पानी की बोतल लाने और बचत करने हेतु प्रेरित करें।',
        ],
        cyclone: [
          'छत की टंकियों के ढक्कन, साइनबोर्ड और अस्थायी शेड मजबूती से बांधें।',
          'तेज हवाओं में सुरक्षित पक्के आंतरिक कक्ष तैयार रखें।',
          'बस या छात्रों को भेजने से पहले SDMA / IMD RSMC आदेश देखें।',
        ],
      },
      workplace: {
        heat: [
          'दोपहर 12–4 बजे के बीच फ़ील्ड कार्य की शिफ्ट बदलें और छाया दें।',
          'यातायात व कार्य मार्गों पर पेयजल स्टेशन रखें।',
          'कूलिंग रूम, बैकअप बिजली और निकटतम क्लिनिक एम्बुलेंस पहुंच जाँचें।',
        ],
        flood: [
          'चिह्नित मार्ग अवरोधों पर ड्रेनेज पंप व बैरिकेड पहले से तैनात रखें।',
          'जलभराव वाले सबवे से बचते हुए वैकल्पिक यातायात मार्ग साझा करें।',
          'जरूरी कर्मचारियों हेतु जेनरेटर ईंधन व ऊंचा प्रवेश मार्ग सुनिश्चित करें।',
        ],
        drought: [
          'प्रमुख क्षेत्रों में पानी का दबाव देखें और प्राथमिकता टैंकर भेजें।',
          'गैर-आवश्यक धुलाई रोकें और कूलिंग पाइप जाँचें।',
          'शिफ्ट के अनुसार जल उपलब्धता सूचना जारी करें।',
        ],
        cyclone: [
          'होर्डिंग, क्रेन, मचान और छत के उपकरण सुरक्षित बांधें।',
          'आपातकालीन रेडियो लिंक और कमांड सेंटर के वैकल्पिक मार्ग जाँचें।',
          'गैर-आवश्यक तटीय/हाईवे यात्रा रोकें और IMD RSMC अलर्ट का पालन करें।',
        ],
      },
    },
  },
  te: {
    barTitle: 'పిన్ చేసిన ప్రదేశాలు',
    privacyNote: 'పరికరంలో మాత్రమే నిల్వ',
    addPinBtn: 'పిన్ జోడించు',
    cancelBtn: 'రద్దు',
    savePinBtn: 'పిన్ సేవ్ చేయి',
    deletePinLabel: 'పిన్ తొలగించు',
    maxReached: 'గరిష్టంగా 6 పిన్లు సేవ్ అయ్యాయి',
    emptyPrompt: '60-సెకన్ల రోజువారీ రిస్క్ బ్రీఫ్ కోసం ఇల్లు, పాఠశాల లేదా కార్యాలయాన్ని పిన్ చేయండి.',
    pinTypeLabel: 'ప్రదేశ రకం',
    pinLabelField: 'పేరు',
    pinLabelPlaceholder: 'ఉదా. ఇల్లు — ప్రధాన వీధి',
    methodGps: 'GPS వాడు',
    methodMap: 'మ్యాప్ పై క్లిక్',
    methodCity: 'నగరాన్ని ఎంచుకో',
    gpsLoading: 'GPS స్థానం పొందుతోంది…',
    gpsDenied: 'స్థాన అనుమతి నిరాకరించబడింది. నగరాన్ని ఎంచుకోండి లేదా మ్యాప్ పై క్లిక్ చేయండి.',
    gpsUnavailable: 'GPS అందుబాటులో లేదు. నగరాన్ని ఎంచుకోండి లేదా మ్యాప్ పై క్లిక్ చేయండి.',
    mapPickBanner: 'పిన్ ఉంచడానికి మ్యాప్ పై ఎక్కడైనా క్లిక్ చేయండి',
    mapPickCancel: 'రద్దు చేయి',
    pickCityPlaceholder: 'నగరం / ప్రాంతం ఎంచుకోండి…',
    pinTypes: {
      home: 'ఇల్లు',
      school: 'పాఠశాల',
      workplace: 'కార్యాలయం',
    },
    pinRoles: {
      home: 'కుటుంబ సూచన',
      school: 'పాఠశాల నిర్వహణ',
      workplace: 'మున్సిపల్ / రాకపోకలు',
    },
    briefTitle: '60-సెకన్ల రోజువారీ రిస్క్ బ్రీఫ్',
    briefSubtitle: 'క్యాష్ వాతావరణం, GDACS తుఫాను ఫీడ్ మరియు రహదారి అడ్డంకుల తక్షణ సారాంశం.',
    briefOpenBtn: '60సె బ్రీఫ్ తెరువు',
    briefCloseBtn: 'మూసివేయి',
    riskTierLabel: 'రిస్క్ స్థాయి',
    riskTiers: {
      low: 'తక్కువ',
      moderate: 'మధ్యస్థం',
      elevated: 'పెరిగిన',
      high: 'అధికం',
    },
    telemetryLive: 'లైవ్ డేటా',
    telemetryCached: 'క్యాష్ · {min}ని క్రితం',
    telemetryOffline: 'ఆఫ్‌లైన్ / క్యాష్',
    telemetryBaseline: 'నమూనా బేస్‌లైన్',
    telemetryBaselineHint: 'లైవ్ రీడింగ్ అందుబాటులో లేదు — నమూనా ప్రాంతీయ బేస్‌లైన్ వాడబడింది.',
    telemetryLiveHint: 'లైవ్/క్యాష్ వాతావరణం మరియు నమూనా బేస్‌లైన్ ఆధారంగా లెక్కించబడింది.',
    refreshWeather: 'రిఫ్రెష్',
    nearestFacilityLabel: 'సమీప కేంద్రం',
    nearestCycloneLabel: 'సమీప తుఫాను / అల్పపీడనం',
    nearestBottleneckLabel: 'మార్గ అడ్డంకి',
    noBottleneckNearby: 'ఈ విపత్తుకు మార్గ అడ్డంకి గుర్తించబడలేదు.',
    noCycloneTracked: 'ప్రస్తుతం ఏ తుఫాను ట్రాక్ కాలేదు.',
    sampleWatchTag: 'నమూనా వాచ్',
    liveGdacsTag: 'లైవ్ GDACS',
    inspectOnMapBtn: 'చూడు',
    todayActionsTitle: 'ఈరోజు 3 ముఖ్య చర్యలు',
    copyBriefBtn: '3-బుల్లెట్ ప్రకటన కాపీ',
    copiedBriefBtn: 'కాపీ అయింది!',
    openEmergencyBtn: 'అత్యవసర దిశలను తెరువు',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} రిస్క్',
    briefBullet1Tpl: 'స్థితి ({source}): {temp}, {humidity}% తేమ, {precip} వర్షం, {wind} గాలి. బేస్‌లైన్ నమూనా మాత్రమే.',
    briefBullet2Tpl: 'దూరం & దిశ: సమీప కేంద్రం {fac} ({facDist}, {facBrg}); తుఫాను {cyc}; అడ్డంకి {bot}.',
    briefBullet3Tpl: 'ఈరోజు ({role}): {action} అత్యవసర నంబర్లు: 112 / 1070 / 1077.',
    actions: {
      home: {
        heat: [
          'ఉదయం 11 గంటలకు ముందే ఎండ పడే కిటికీలకు తెరలు మూయండి.',
          'పెద్దలు, పిల్లల కోసం ORS మరియు చల్లని త్రాగునీరు సిద్ధం చేయండి.',
          'మధ్యాహ్నం 12–4 మధ్య బయటి పనులు వాయిదా వేయండి.',
        ],
        flood: [
          'మందులు, పవర్ బ్యాంక్, పత్రాలను ఎత్తైన స్థలంలో ఉంచండి.',
          'ఫోన్ ఛార్జ్ చేసి టార్చ్ సిద్ధంగా ఉంచండి; నీరు నిలిచిన అండర్‌పాస్‌లను నివారించండి.',
          'భారీ వర్షం పెరగకముందే సమీప ఆశ్రయానికి సురక్షిత మార్గం గుర్తించండి.',
        ],
        drought: [
          'రెండు రోజుల త్రాగునీటిని మూతలతో నిల్వ చేయండి.',
          'కొళాయి లీకేజీలను సరిదిద్ది నీటిని మొక్కలకు తిరిగి వాడండి.',
          'స్థానిక ట్యాంకర్ సమయాలను గమనించండి.',
        ],
        cyclone: [
          'బాల్కనీలోని కుండీలు, రేకులు, వదులైన వస్తువులను లోపలికి తీసుకోండి.',
          '72 గంటల అత్యవసర కిట్ (నీరు, రేడియో, మందులు) సిద్ధంగా ఉంచండి.',
          'IMD RSMC న్యూఢిల్లీ అధికారిక హెచ్చరికలను అనుసరించండి.',
        ],
      },
      school: {
        heat: [
          'ప్రార్థన మరియు ఆటలను ఉదయం 10 లోపే నిర్వహించండి.',
          'ఫ్యాన్లు, త్రాగునీటి కేంద్రాలు మరియు ORS నిల్వలను తనిఖీ చేయండి.',
          'విద్యార్థుల సురక్షిత ప్రయాణం కోసం తల్లిదండ్రులకు సూచనలు పంపండి.',
        ],
        flood: [
          'క్యాంపస్ డ్రైనేజీలు శుభ్రం చేసి ప్రవేశ రహదారులను పరిశీలించండి.',
          'ముందస్తు సెలవు అవసరమైతే తల్లిదండ్రుల సంప్రదింపు జాబితా సిద్ధం చేయండి.',
          'ల్యాబ్ పరికరాలు మరియు రికార్డులను ఎత్తులో ఉంచండి.',
        ],
        drought: [
          'RO ట్యాంకులు మరియు కొళాయి లీకేజీలను సరిచేయండి.',
          'నీటి ఒత్తిడి తగ్గితే ముందే ట్యాంకర్ ఆర్డర్ చేయండి.',
          'విద్యార్థులకు నీటి పొదుపుపై అవగాహన కల్పించండి.',
        ],
        cyclone: [
          'పైకప్పు ట్యాంక్ మూతలు మరియు బోర్డులను గట్టిగా బిగించండి.',
          'గాలులు పెరిగితే లోపలి పక్కా తరగతి గదులను సిద్ధం చేయండి.',
          'బస్సులను పంపే ముందు SDMA / IMD RSMC ఆదేశాలను చూడండి.',
        ],
      },
      workplace: {
        heat: [
          'మధ్యాహ్నం 12–4 మధ్య ఫీల్డ్ సిబ్బంది షిఫ్ట్‌లను మార్చండి.',
          'రాకపోకల మార్గాల్లో నీటి మరియు నీడ కేంద్రాలను ఏర్పాటు చేయండి.',
          'కూలింగ్ గదులు మరియు సమీప ఆస్పత్రి యాక్సెస్ తనిఖీ చేయండి.',
        ],
        flood: [
          'గుర్తించిన మార్గ అడ్డంకుల వద్ద పంపులు మరియు బారికేడ్లను సిద్ధం చేయండి.',
          'నీరు నిలిచిన సబ్‌వేలను నివారించే ప్రత్యామ్నాయ మార్గాలను పంచుకోండి.',
          'జనరేటర్ ఇంధనం మరియు సిబ్బంది యాక్సెస్ నిర్ధారించండి.',
        ],
        drought: [
          'ముఖ్య ప్రాంతాల్లో నీటి ఒత్తిడిని పర్యవేక్షించి ట్యాంకర్లను సమన్వయం చేయండి.',
          'అనవసరమైన నీటి వినియోగాన్ని తగ్గించండి.',
          'నీటి లభ్యతపై షిఫ్ట్ బులెటిన్ జారీ చేయండి.',
        ],
        cyclone: [
          'హోర్డింగులు, క్రేన్లు, పైకప్పు పరికరాలను సురక్షితంగా కట్టివేయండి.',
          'అత్యవసర రేడియో లింక్ మరియు కమాండ్ సెంటర్ మార్గాలను నిర్ధారించండి.',
          'IMD RSMC హెచ్చరికలకు అనుగుణంగా ప్రయాణాలను నిలిపివేయండి.',
        ],
      },
    },
  },
  ta: {
    barTitle: 'குறித்த இடங்கள்',
    privacyNote: 'சாதனத்தில் மட்டும் சேமிப்பு',
    addPinBtn: 'இடம் சேர்',
    cancelBtn: 'ரத்து',
    savePinBtn: 'சேமி',
    deletePinLabel: 'நீக்கு',
    maxReached: 'அதிகபட்சம் 6 இடங்கள்',
    emptyPrompt: '60-வினாடி தினசரி ஆபத்து சுருக்கத்திற்கு வீடு, பள்ளி அல்லது பணியிடத்தை குறிக்கவும்.',
    pinTypeLabel: 'இட வகை',
    pinLabelField: 'பெயர்',
    pinLabelPlaceholder: 'எ.கா. வீடு — பிரதான சாலை',
    methodGps: 'GPS பயன்படுத்து',
    methodMap: 'வரைபடத்தில் கிளிக்',
    methodCity: 'நகரைத் தேர்',
    gpsLoading: 'GPS இடம் தேடப்படுகிறது…',
    gpsDenied: 'அனுமதி மறுக்கப்பட்டது. நகரைத் தேர்வு செய்யவும் அல்லது வரைபடத்தில் கிளிக் செய்யவும்.',
    gpsUnavailable: 'GPS கிடைக்கவில்லை. நகரைத் தேர்வு செய்யவும்.',
    mapPickBanner: 'குறிக்க வரைபடத்தில் எங்கும் கிளிக் செய்யவும்',
    mapPickCancel: 'ரத்து செய்',
    pickCityPlaceholder: 'நகரம் / அடையாளத்தைத் தேர்…',
    pinTypes: {
      home: 'வீடு',
      school: 'பள்ளி',
      workplace: 'பணியிடம்',
    },
    pinRoles: {
      home: 'குடும்ப சுருக்கம்',
      school: 'பள்ளி நிர்வாகம்',
      workplace: 'நகராட்சி / பயண செயல்பாடு',
    },
    briefTitle: '60-வினாடி தினசரி ஆபத்து சுருக்கம்',
    briefSubtitle: 'வானிலை கேச், GDACS புயல் தரவு மற்றும் சாலை தடைகளின் விரைவு சுருக்கம்.',
    briefOpenBtn: '60வி சுருக்கம் திற',
    briefCloseBtn: 'மூடு',
    riskTierLabel: 'ஆபத்து நிலை',
    riskTiers: {
      low: 'குறைவு',
      moderate: 'மிதமானது',
      elevated: 'உயர்ந்தது',
      high: 'அதிகம்',
    },
    telemetryLive: 'நேரடித் தரவு',
    telemetryCached: 'கேச் · {min}நி முன்',
    telemetryOffline: 'ஆஃப்லைன் / கேச்',
    telemetryBaseline: 'மாதிரி அடிப்படை',
    telemetryBaselineHint: 'நேரடித் தரவு இல்லை — மாதிரி அடிப்படை பயன்படுத்தப்பட்டுள்ளது.',
    telemetryLiveHint: 'நேரடி/கேச் வானிலை மற்றும் மாதிரி அடிப்படையின் இணைந்த மதிப்பீடு.',
    refreshWeather: 'புதுப்பி',
    nearestFacilityLabel: 'அருகிலுள்ள மையம்',
    nearestCycloneLabel: 'அருகிலுள்ள புயல் / காற்றழுத்தம்',
    nearestBottleneckLabel: 'வழித்தட தடை',
    noBottleneckNearby: 'இந்த ஆபத்திற்கு வழித்தட தடை எதுவுமில்லை.',
    noCycloneTracked: 'தற்போது புயல் எதுவும் கண்காணிக்கப்படவில்லை.',
    sampleWatchTag: 'மாதிரி கண்காணிப்பு',
    liveGdacsTag: 'நேரடி GDACS',
    inspectOnMapBtn: 'பார்',
    todayActionsTitle: 'இன்றைய 3 முக்கிய நடவடிக்கைகள்',
    copyBriefBtn: '3-புள்ளி அறிவிப்பை நகலெடு',
    copiedBriefBtn: 'நகலெடுக்கப்பட்டது!',
    openEmergencyBtn: 'அவசர வழிகளைத் திற',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} ஆபத்து',
    briefBullet1Tpl: 'நிலை ({source}): {temp}, {humidity}% ஈரப்பதம், {precip} மழை, {wind} காற்று. அடிப்படை மாதிரி.',
    briefBullet2Tpl: 'தூரம் & திசை: மையம் {fac} ({facDist}, {facBrg}); புயல் {cyc}; தடை {bot}.',
    briefBullet3Tpl: 'இன்று ({role}): {action} அவசர எண்கள்: 112 / 1070 / 1077.',
    actions: {
      home: {
        heat: [
          'காலை 11 மணிக்குள் வெயில் விழும் திரைச்சீலைகளை மூடவும்.',
          'முதியோர் மற்றும் குழந்தைகளுக்கு ORS, குளிர்பானம் தயாராக வைக்கவும்.',
          'மதியம் 12–4 மணிக்குள் வெளியூர் பயணங்களைத் தவிர்க்கவும்.',
        ],
        flood: [
          'மருந்துகள், பவர் பேங்க், ஆவணங்களை உயரமான இடத்தில் வைக்கவும்.',
          'தொலைபேசியை சார்ஜ் செய்து டார்ச் தயாராக வைக்கவும்.',
          'கனமழைக்கு முன் பாதுகாப்பான முகாம் வழியை உறுதி செய்யவும்.',
        ],
        drought: [
          'இரண்டு நாட்களுக்கு குடிநீரை மூடி சேமிக்கவும்.',
          'குழாய் கசிவுகளை சரிசெய்து நீரை சிக்கனமாகப் பயன்படுத்தவும்.',
          'மாநகராட்சி டேங்கர் நேரங்களைக் கண்காணிக்கவும்.',
        ],
        cyclone: [
          'பால்கனி தொட்டிகள் மற்றும் தளர்வான பொருட்களை உள்ளே பாதுகாக்கவும்.',
          '72 மணிநேர அவசர பெட்டியை தயாராக வைக்கவும்.',
          'IMD RSMC புது டெல்லி எச்சரிக்கைகளைப் பின்பற்றவும்.',
        ],
      },
      school: {
        heat: [
          'காலை 10 மணிக்குள் வெளிப்புற விளையாட்டுகளை முடிக்கவும்.',
          'மின்விசிறி, குடிநீர் மற்றும் ORS இருப்பை சரிபார்க்கவும்.',
          'மாணவர்களின் பாதுகாப்பான பயணத்திற்கு பெற்றோருக்கு தகவல் அளிக்கவும்.',
        ],
        flood: [
          'வளாக வடிகால்களை சுத்தம் செய்து அணுகு சாலைகளைப் பார்க்கவும்.',
          'அவசர விடுமுறைக்கு பெற்றோர் தொடர்புகளை தயாராக வைக்கவும்.',
          'ஆய்வக கருவிகள் மற்றும் ஆவணங்களை மேலே மாற்றவும்.',
        ],
        drought: [
          'RO தொட்டி மற்றும் குழாய் கசிவுகளை சரிபார்க்கவும்.',
          'நீர் அழுத்தம் குறைந்தால் டேங்கருக்கு முன்கூட்டியே பதிவு செய்யவும்.',
          'மாணவர்களை குடிநீர் பாட்டில் கொண்டு வர ஊக்குவிக்கவும்.',
        ],
        cyclone: [
          'மேற்கூரை தொட்டி மூடிகள் மற்றும் பலகைகளைக் கட்டவும்.',
          'பலத்த காற்றின் போது பாதுகாப்பான உள் அறைகளைத் தயாராக்கவும்.',
          'SDMA / IMD RSMC அறிவிப்புகளைப் பார்த்து பள்ளி முடிவை எடுக்கவும்.',
        ],
      },
      workplace: {
        heat: [
          'மதியம் 12–4 மணிக்குள் வெளிப்புற பணி நேரங்களை மாற்றியமைக்கவும்.',
          'பணியிட வழித்தடங்களில் குடிநீர் நிழல் மையங்களை அமைக்கவும்.',
          'குளிர் அறைகள் மற்றும் மருத்துவமனை அணுகலைச் சரிபார்க்கவும்.',
        ],
        flood: [
          'தடைபட்ட வழித்தடங்களில் பம்புகள் மற்றும் தடுப்புகளை தயாராக்கவும்.',
          'நீர் தேங்கும் சுரங்கப்பாதைகளை தவிர்த்து மாற்று வழிகளைப் பகிரவும்.',
          'ஜெனரேட்டர் எரிபொருள் இருப்பை உறுதி செய்யவும்.',
        ],
        drought: [
          'நீர் அழுத்தத்தை கண்காணித்து டேங்கர்களை ஒருங்கிணைக்கவும்.',
          'அவசியமற்ற நீர் பயன்பாட்டை நிறுத்தவும்.',
          'நீர் கிடைப்பு குறித்த ஷிப்ட் அறிவிப்பை வெளியிடவும்.',
        ],
        cyclone: [
          'விளம்பர பலகைகள், கிரேன்கள் மற்றும் கூரை சாதனங்களை பாதுகாக்கவும்.',
          'அவசர வானொலி மற்றும் கட்டுப்பாட்டு மைய வழிகளை சரிபார்க்கவும்.',
          'IMD RSMC எச்சரிக்கைகளுக்கு ஏற்ப பயணங்களை ஒத்திவைக்கவும்.',
        ],
      },
    },
  },
  bn: {
    barTitle: 'পিন করা স্থানসমূহ',
    privacyNote: 'শুধু ডিভাইসে সংরক্ষিত',
    addPinBtn: 'পিন যোগ করুন',
    cancelBtn: 'বাতিল',
    savePinBtn: 'সেভ করুন',
    deletePinLabel: 'মুছে ফেলুন',
    maxReached: 'সর্বোচ্চ ৬টি পিন সংরক্ষিত',
    emptyPrompt: '৬০-সেকেন্ডের দৈনিক ঝুঁকি সংক্ষিপ্তসারের জন্য বাড়ি, স্কুল বা কর্মক্ষেত্র পিন করুন।',
    pinTypeLabel: 'স্থানের ধরন',
    pinLabelField: 'নাম',
    pinLabelPlaceholder: 'যেমন: বাড়ি — প্রধান সড়ক',
    methodGps: 'GPS ব্যবহার',
    methodMap: 'ম্যাপে ক্লিক',
    methodCity: 'শহর বাছাই',
    gpsLoading: 'GPS খোঁজা হচ্ছে…',
    gpsDenied: 'অনুমতি মেলেনি। শহর বাছাই করুন বা ম্যাপে ক্লিক করুন।',
    gpsUnavailable: 'GPS উপলব্ধ নয়। শহর বাছাই করুন।',
    mapPickBanner: 'পিন রাখতে ম্যাপের যেকোনো স্থানে ক্লিক করুন',
    mapPickCancel: 'বাতিল করুন',
    pickCityPlaceholder: 'শহর / এলাকা নির্বাচন করুন…',
    pinTypes: {
      home: 'বাড়ি',
      school: 'স্কুল',
      workplace: 'কর্মক্ষেত্র',
    },
    pinRoles: {
      home: 'পরিবারের ব্রিফ',
      school: 'স্কুল প্রশাসন',
      workplace: 'পৌর / যাতায়াত পরিচালনা',
    },
    briefTitle: '৬০-সেকেন্ডের দৈনিক ঝুঁকি ব্রিফ',
    briefSubtitle: 'ক্যাশ আবহাওয়া, GDACS ঘূর্ণিঝড় ফিড ও রাস্তার প্রতিবন্ধকতার দ্রুত সারসংক্ষেপ।',
    briefOpenBtn: '৬০সে ব্রিফ খুলুন',
    briefCloseBtn: 'গুটিয়ে রাখুন',
    riskTierLabel: 'ঝুঁকির মাত্রা',
    riskTiers: {
      low: 'কম',
      moderate: 'মাঝারি',
      elevated: 'বর্ধিত',
      high: 'উচ্চ',
    },
    telemetryLive: 'লাইভ ডেটা',
    telemetryCached: 'ক্যাশ · {min}মি আগে',
    telemetryOffline: 'অফলাইন / ক্যাশ',
    telemetryBaseline: 'নমুনা ভিত্তি',
    telemetryBaselineHint: 'লাইভ ডেটা নেই — নমুনা আঞ্চলিক ভিত্তি ব্যবহার করা হয়েছে।',
    telemetryLiveHint: 'লাইভ/ক্যাশ পর্যবেক্ষণ ও নমুনা ভিত্তির সমন্বয়ে তৈরি।',
    refreshWeather: 'রিফ্রেশ',
    nearestFacilityLabel: 'নিকটতম কেন্দ্র',
    nearestCycloneLabel: 'নিকটতম ঘূর্ণিঝড় / নিম্নচাপ',
    nearestBottleneckLabel: 'রাস্তার প্রতিবন্ধকতা',
    noBottleneckNearby: 'এই দুর্যোগে কোনো রাস্তার প্রতিবন্ধকতা নেই।',
    noCycloneTracked: 'বর্তমানে কোনো ঘূর্ণিঝড় ট্র্যাক নেই।',
    sampleWatchTag: 'নমুনা ওয়াচ',
    liveGdacsTag: 'লাইভ GDACS',
    inspectOnMapBtn: 'দেখুন',
    todayActionsTitle: 'আজকের ৩টি পদক্ষেপ',
    copyBriefBtn: '৩-বুলেট বার্তা কপি',
    copiedBriefBtn: 'কপি হয়েছে!',
    openEmergencyBtn: 'জরুরি দিকনির্দেশ খুলুন',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} ঝুঁকি',
    briefBullet1Tpl: 'অবস্থা ({source}): {temp}, {humidity}% আর্দ্রতা, {precip} বৃষ্টি, {wind} বাতাস। ভিত্তি নমুনা।',
    briefBullet2Tpl: 'দূরত্ব ও দিক: কেন্দ্র {fac} ({facDist}, {facBrg}); ঘূর্ণিঝড় {cyc}; প্রতিবন্ধকতা {bot}।',
    briefBullet3Tpl: 'আজ ({role}): {action} জরুরি নম্বর: 112 / 1070 / 1077।',
    actions: {
      home: {
        heat: [
          'সকাল ১১টার আগে রোদের জানালার পর্দা বন্ধ রাখুন।',
          'প্রবীণ ও শিশুদের জন্য ORS ও ঠান্ডা পানীয় জল রাখুন।',
          'দুপুর ১২–৪টার মধ্যে অপ্রয়োজনীয় বাইরে যাওয়া এড়িয়ে চলুন।',
        ],
        flood: [
          'ওষুধ, পাওয়ার ব্যাংক ও জরুরি কাগজপত্র উঁচুতে রাখুন।',
          'ফোন চার্জ করুন ও টর্চ রাখুন; জলমগ্ন আন্ডারপাস এড়িয়ে চলুন।',
          'ভারী বৃষ্টির আগেই আশ্রয়কেন্দ্রের নিরাপদ পথ ঠিক করুন।',
        ],
        drought: [
          'দুই দিনের পানীয় জল ঢেকে সংরক্ষণ করুন।',
          'কলের ছিদ্র সারিয়ে জলের অপচয় কমান।',
          'পৌর ট্যাঙ্কারের সময়সূচি অনুসরণ করুন।',
        ],
        cyclone: [
          'বারান্দার টব ও আলগা জিনিসপত্র ঘরের ভেতরে রাখুন।',
          '৭২ ঘণ্টার জরুরি কিট প্রস্তুত রাখুন।',
          'IMD RSMC নয়াদিল্লির সতর্কতা অনুসরণ করুন।',
        ],
      },
      school: {
        heat: [
          'সকাল ১০টার আগেই বাইরের খেলাধুলা শেষ করুন।',
          'পাখা, পানীয় জলের কল ও ORS মজুদ পরীক্ষা করুন।',
          'অভিভাবকদের সতর্কতার বার্তা পাঠান।',
        ],
        flood: [
          'ক্যাম্পাসের নালা পরিষ্কার করুন ও প্রবেশপথ পরীক্ষা করুন।',
          'আগাম ছুটির জন্য অভিভাবকদের যোগাযোগ তালিকা প্রস্তুত রাখুন।',
          'ল্যাব যন্ত্রপাতি ও নথি উঁচু স্থানে সরান।',
        ],
        drought: [
          'RO ট্যাঙ্ক ও কলের লিকেজ ঠিক করুন।',
          'জলের চাপ কমলে আগেভাগে ট্যাঙ্কার অর্ডার করুন।',
          'ছাত্রছাত্রীদের জল সাশ্রয়ের অভ্যাস শেখান।',
        ],
        cyclone: [
          'ছাদের ট্যাঙ্কের ঢাকনা ও সাইনবোর্ড শক্ত করে বাঁধুন।',
          'দমকা হাওয়ায় নিরাপদ অভ্যন্তরীণ কক্ষ প্রস্তুত রাখুন।',
          'SDMA / IMD RSMC নির্দেশ মেনে ছুটি ঘোষণা করুন।',
        ],
      },
      workplace: {
        heat: [
          'দুপুর ১২–৪টার মধ্যে মাঠ পর্যায়ের শিফট পরিবর্তন করুন।',
          'যাতায়াতের পথে ছায়া ও জলের ব্যবস্থা রাখুন।',
          'কুলিং রুম ও নিকটতম ক্লিনিক পথ পরীক্ষা করুন।',
        ],
        flood: [
          'চিহ্নিত প্রতিবন্ধকতায় পাম্প ও ব্যারিকেড প্রস্তুত রাখুন।',
          'জলমগ্ন সাবওয়ে এড়িয়ে বিকল্প রুট জানিয়ে দিন।',
          'জেনারেটরের জ্বালানি নিশ্চিত করুন।',
        ],
        drought: [
          'জলের চাপ পর্যবেক্ষণ করে ট্যাঙ্কার পাঠান।',
          'অপ্রয়োজনীয় জল ব্যবহার বন্ধ রাখুন।',
          'জল প্রাপ্যতার বুলেটিন প্রকাশ করুন।',
        ],
        cyclone: [
          'হোর্ডিং, ক্রেন ও ছাদের সরঞ্জাম সুরক্ষিত রাখুন।',
          'জরুরি রেডিও ও কমান্ড সেন্টারের পথ যাচাই করুন।',
          'IMD RSMC সতর্কতা মেনে ভ্রমণ স্থগিত রাখুন।',
        ],
      },
    },
  },
  mr: {
    barTitle: 'पिन केलेली ठिकाणे',
    privacyNote: 'फक्त डिव्हाइसवर जतन',
    addPinBtn: 'पिन जोडा',
    cancelBtn: 'रद्द करा',
    savePinBtn: 'पिन जतन करा',
    deletePinLabel: 'पिन काढा',
    maxReached: 'कमाल 6 पिन जतन केले',
    emptyPrompt: '60-सेकंद दैनिक जोखीम सारांशासाठी घर, शाळा किंवा कामाचे ठिकाण पिन करा.',
    pinTypeLabel: 'ठिकाणाचा प्रकार',
    pinLabelField: 'नाव',
    pinLabelPlaceholder: 'उदा. घर — मुख्य रस्ता',
    methodGps: 'GPS वापरा',
    methodMap: 'नकाशावर क्लिक करा',
    methodCity: 'शहर निवडा',
    gpsLoading: 'GPS स्थान शोधत आहे…',
    gpsDenied: 'परवानगी नाकारली. शहर निवडा किंवा नकाशावर क्लिक करा.',
    gpsUnavailable: 'GPS उपलब्ध नाही. शहर निवडा.',
    mapPickBanner: 'पिन ठेवण्यासाठी नकाशावर कुठेही क्लिक करा',
    mapPickCancel: 'रद्द करा',
    pickCityPlaceholder: 'शहर / ठिकाण निवडा…',
    pinTypes: {
      home: 'घर',
      school: 'शाळा',
      workplace: 'कामाचे ठिकाण',
    },
    pinRoles: {
      home: 'कुटुंब सारांश',
      school: 'शाळा प्रशासन',
      workplace: 'महापालिका / प्रवास यंत्रणा',
    },
    briefTitle: '60-सेकंद दैनिक जोखीम सारांश',
    briefSubtitle: 'कॅश्ड हवामान, GDACS चक्रीवादळ फीड आणि मार्ग अडथळ्यांचा जलद आढावा.',
    briefOpenBtn: '60से सारांश उघडा',
    briefCloseBtn: 'बंद करा',
    riskTierLabel: 'जोखीम पातळी',
    riskTiers: {
      low: 'कमी',
      moderate: 'मध्यम',
      elevated: 'वाढलेली',
      high: 'उच्च',
    },
    telemetryLive: 'थेट डेटा',
    telemetryCached: 'कॅश्ड · {min}मि पूर्वी',
    telemetryOffline: 'ऑफलाईन / कॅश्ड',
    telemetryBaseline: 'नमुना आधाररेखा',
    telemetryBaselineHint: 'थेट नोंद उपलब्ध नाही — नमुना प्रादेशिक आधाररेखा वापरली आहे.',
    telemetryLiveHint: 'थेट/कॅश्ड हवामान आणि नमुना आधाररेखेवर आधारित अंदाज.',
    refreshWeather: 'ताजे करा',
    nearestFacilityLabel: 'जवळचे केंद्र',
    nearestCycloneLabel: 'जवळचे चक्रीवादळ / कमी दाब',
    nearestBottleneckLabel: 'मार्ग अडथळा',
    noBottleneckNearby: 'या आपत्तीसाठी कोणताही मार्ग अडथळा नाही.',
    noCycloneTracked: 'सध्या कोणतेही चक्रीवादळ नोंदवलेले नाही.',
    sampleWatchTag: 'नमुना वॉच',
    liveGdacsTag: 'थेट GDACS',
    inspectOnMapBtn: 'पहा',
    todayActionsTitle: 'आजच्या 3 कृती',
    copyBriefBtn: '3-बुलेट सूचना कॉपी करा',
    copiedBriefBtn: 'कॉपी झाले!',
    openEmergencyBtn: 'आपत्कालीन दिशा उघडा',
    briefHeaderTpl: '{pin} ({role}) · {hazard} — {tier} जोखीम',
    briefBullet1Tpl: 'स्थिती ({source}): {temp}, {humidity}% आर्द्रता, {precip} पाऊस, {wind} वारा. आधाररेखा नमुना.',
    briefBullet2Tpl: 'अंतर व दिशा: केंद्र {fac} ({facDist}, {facBrg}); चक्रीवादळ {cyc}; अडथळा {bot}.',
    briefBullet3Tpl: 'आज ({role}): {action} आपत्कालीन हेल्पलाइन: 112 / 1070 / 1077.',
    actions: {
      home: {
        heat: [
          'सकाळी 11 पूर्वी उन्हाकडील पडदे बंद ठेवा.',
          'ज्येष्ठ व मुलांसाठी ORS आणि थंड पाणी तयार ठेवा.',
          'दुपारी 12–4 अनावश्यक बाहेर पडणे टाळा.',
        ],
        flood: [
          'औषधे, पॉवर बँक आणि कागदपत्रे उंचावर ठेवा.',
          'फोन चार्ज करा आणि टॉर्च ठेवा; पाणी साचलेले सबवे टाळा.',
          'मुसळधार पावसापूर्वी जवळच्या निवाऱ्याचा मार्ग ठरवा.',
        ],
        drought: [
          'दोन दिवसांचे पिण्याचे पाणी झाकून साठवा.',
          'नळांची गळती दुरुस्त करून पाणी बचत करा.',
          'टँकरच्या वेळापत्रकावर लक्ष ठेवा.',
        ],
        cyclone: [
          'बाल्कनीतील कुंड्या व सुटे सामान आत सुरक्षित ठेवा.',
          '72 तासांचे आपत्कालीन किट तयार ठेवा.',
          'IMD RSMC नवी दिल्लीच्या सूचनांचे पालन करा.',
        ],
      },
      school: {
        heat: [
          'सकाळी 10 पूर्वी बाहेरील खेळ व परिपाठ आटोपून घ्या.',
          'पंखे, पिण्याचे पाणी व ORS साठा तपासा.',
          'पालकांना उन्हापासून संरक्षणाच्या सूचना पाठवा.',
        ],
        flood: [
          'परिसरातील गटारे स्वच्छ करून प्रवेशमार्ग तपासा.',
          'लवकर सुट्टीसाठी पालकांचे संपर्क व उंच पिकअप बिंदू ठरवा.',
          'प्रयोगशाळा साहित्य व कागदपत्रे उंचावर ठेवा.',
        ],
        drought: [
          'RO टाक्या व नळांची गळती तपासा.',
          'दाब कमी झाल्यास आगाऊ टँकर नोंदवा.',
          'विद्यार्थ्यांना पाणी बचतीची सवय लावा.',
        ],
        cyclone: [
          'छताच्या टाक्यांची झाकणे व फलक घट्ट बांधा.',
          'वादळी वाऱ्यात सुरक्षित पक्के वर्ग तयार ठेवा.',
          'SDMA / IMD RSMC आदेश पाहूनच सुट्टी जाहीर करा.',
        ],
      },
      workplace: {
        heat: [
          'दुपारी 12–4 दरम्यान फील्ड शिफ्ट बदला.',
          'प्रवासाच्या मार्गावर सावली व पाण्याची सोय करा.',
          'कुलिंग रूम व जवळच्या क्लिनिकचा मार्ग तपासा.',
        ],
        flood: [
          'चिन्हांकित अडथळ्यांवर पंप व बॅरिकेड सज्ज ठेवा.',
          'पाणी साचलेले सबवे टाळून पर्यायी मार्ग कळवा.',
          'जनरेटरचे इंधन सुनिश्चित करा.',
        ],
        drought: [
          'पाणी दाब तपासून प्राधान्याने टँकर पाठवा.',
          'अनावश्यक पाणी वापर थांबवा.',
          'पाणी उपलब्धतेचा शिफ्ट बुलेटिन प्रसिद्ध करा.',
        ],
        cyclone: [
          'होर्डिंग्ज, क्रेन व छतावरील उपकरणे सुरक्षित बांधा.',
          'आपत्कालीन रेडिओ व कमांड सेंटर मार्ग तपासा.',
          'IMD RSMC इशाऱ्यांनुसार प्रवास थांबवा.',
        ],
      },
    },
  },
};
