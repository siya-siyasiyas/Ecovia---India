import type { LanguageCode } from './translations';

export interface UiExtrasTranslation {
  confidence: {
    HIGH_CONFIDENCE: string;
    LIMITED_COVERAGE: string;
    LOW_CONFIDENCE: string;
    REQUIRES_GIS_VERIFICATION: string;
    ILLUSTRATIVE_DATA: string;
  };
  exposure: {
    outside: string;
    directExposed: string;
    routeIntersects: string;
    directMargin: string;
    routeMargin: string;
  };
  disclaimer: {
    prefix: string;
    viewProvenance: string;
    nationalNotice: string;
    cityNotice: string;
  };
  overviewExtra: {
    indiaRoot: string;
    baselineWord: string;
    sampleComposite: string;
    nationalBrief: string;
    cityBriefTpl: string;
    moreRouteWatchTpl: string;
    chartRefRain: string;
    chartDemoRain: string;
    chartBaselineTemp: string;
    chartDemoTemp: string;
    chartMoistureIndex: string;
    referencePeriodTpl: string;
    nationalRefPeriod: string;
    cycloneRefPeriod: string;
    elevationTpl: string;
    nationalElevation: string;
    keyIndicatorsAria: string;
    userPerspectiveAria: string;
    selectDistrictLabel: string;
    openNavMenuAria: string;
    closeNavMenuAria: string;
  };
  cycloneMeta: {
    basins: {
      bayOfBengal: string;
      arabianSea: string;
      northIndianOcean: string;
    };
    alertLevels: {
      Red: string;
      Orange: string;
      Green: string;
      Watch: string;
    };
    categories: {
      superCyclonic: string;
      extremelySevere: string;
      verySevere: string;
      severe: string;
      cyclonicStorm: string;
      cyclonicStormSample: string;
      deepDepression: string;
      depressionLow: string;
      tropicalDisturbance: string;
      potentialFormationSample: string;
    };
    samples: {
      bobName: string;
      bobSummary: string;
      bobTimestamp: string;
      arbName: string;
      arbSummary: string;
      arbTimestamp: string;
    };
  };
  inspector: {
    kicker: string;
    emptyTitle: string;
    emptyBody: string;
    markerHintTpl: string;
    directExposureLabel: string;
    routeExposureLabel: string;
    corridorLabel: string;
    compoundTitle: string;
    compoundBody: string;
    recommendedInspection: string;
    routeAnalysisBtn: string;
    preparednessBtn: string;
  };
  prepUi: {
    heroDescTpl: string;
    activeHazardContext: string;
    activeCorridorTitleTpl: string;
    corridorsPrefix: string;
    actionsHeadingTpl: string;
    clearMarks: string;
    routeDependent: string;
    officialResourcesTitle: string;
    officialResourcesBody: string;
    timeframes: {
      preSeason: string;
      routine: string;
      activeAdvisory: string;
      coordination: string;
    };
    priorities: {
      essential: string;
      recommended: string;
      coordination: string;
    };
  };
}

export const UI_EXTRAS_TRANSLATIONS: Record<LanguageCode, UiExtrasTranslation> = {
  en: {
    confidence: {
      HIGH_CONFIDENCE: 'HIGH CONFIDENCE',
      LIMITED_COVERAGE: 'LIMITED COVERAGE',
      LOW_CONFIDENCE: 'LOW CONFIDENCE',
      REQUIRES_GIS_VERIFICATION: 'REQUIRES GIS VERIFICATION',
      ILLUSTRATIVE_DATA: 'ILLUSTRATIVE DATA',
    },
    exposure: {
      outside: 'Outside Zone',
      directExposed: 'Directly Exposed',
      routeIntersects: 'Route Intersects Zone',
      directMargin: 'Zone Margin',
      routeMargin: 'Potential Margin',
    },
    disclaimer: {
      prefix: 'Planning & Exposure Tool:',
      viewProvenance: 'View provenance',
      nationalNotice: 'National composite built from illustrative demonstration series for 13 cities across India. Map markers indicate representative planning locations—not official hazard declarations.',
      cityNotice: 'Illustrative demonstration dataset structured on regional climatological patterns. Polygons represent planning reference zones—not statutory floodlines or official hazard declarations.',
    },
    overviewExtra: {
      indiaRoot: 'India',
      baselineWord: 'baseline',
      sampleComposite: 'sample composite',
      nationalBrief: 'Composite overview synthesizing illustrative Heat, Flood, Drought, and Cyclone planning baselines across 13 representative cities spanning India’s coastal, plateau, Gangetic plain, arid, Himalayan foothill, and northeastern regions. Click any city marker to inspect detailed facilities, feeder routes, and preparedness checklists.',
      cityBriefTpl: 'Regional climate planning profile for {city}, {state}. Review live Open-Meteo conditions above alongside illustrative Heat, Flood, Drought, and Cyclone baselines and corridor access checks below.',
      moreRouteWatchTpl: '+{count} more across monitored cities',
      chartRefRain: '1991–2020 Ref (mm)',
      chartDemoRain: 'Demo Cycle (mm)',
      chartBaselineTemp: 'Baseline (°C)',
      chartDemoTemp: 'Demo Cycle (°C)',
      chartMoistureIndex: 'Moisture Index',
      referencePeriodTpl: '1991–2020 baseline · 2019–2024 sample series',
      nationalRefPeriod: '1991–2020 baseline · 2019–2024 sample composite',
      cycloneRefPeriod: 'Bimodal peak (Apr–May & Oct–Dec) · Live GDACS overlay',
      elevationTpl: '{range} above MSL',
      nationalElevation: '0 – 1,500+ m (national span)',
      keyIndicatorsAria: 'Key planning indicators',
      userPerspectiveAria: 'User perspective',
      selectDistrictLabel: 'Select district',
      openNavMenuAria: 'Open navigation menu',
      closeNavMenuAria: 'Close navigation',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'Bay of Bengal',
        arabianSea: 'Arabian Sea',
        northIndianOcean: 'North Indian Ocean',
      },
      alertLevels: {
        Red: 'Red',
        Orange: 'Orange',
        Green: 'Green',
        Watch: 'Watch',
      },
      categories: {
        superCyclonic: 'Super Cyclonic Storm',
        extremelySevere: 'Extremely Severe Cyclonic Storm',
        verySevere: 'Very Severe Cyclonic Storm',
        severe: 'Severe Cyclonic Storm',
        cyclonicStorm: 'Cyclonic Storm',
        cyclonicStormSample: 'Cyclonic Storm (Sample)',
        deepDepression: 'Deep Depression',
        depressionLow: 'Depression / Low Pressure',
        tropicalDisturbance: 'Tropical Disturbance',
        potentialFormationSample: 'Potential Formation / Disturbance',
      },
      samples: {
        bobName: 'Bay of Bengal Reference System (Sample)',
        bobSummary: 'Illustrative planning track across the central Bay of Bengal demonstrating pulsing center markers, wind-radius halos, and directional forecast cones. Not an active storm warning.',
        bobTimestamp: 'Illustrative scenario',
        arbName: 'Arabian Sea Low-Pressure Area (Watch Sample)',
        arbSummary: 'Illustrative disturbance watch zone depicting a developing low-pressure area with dashed amber styling to clearly distinguish watch zones from confirmed cyclones.',
        arbTimestamp: 'Illustrative watch',
      },
    },
    inspector: {
      kicker: 'Facility Inspector',
      emptyTitle: 'Select a facility on the map',
      emptyBody: 'Click any facility marker or feeder corridor to inspect direct hazard exposure, access-route bottlenecks, data confidence, and recommended inspection steps.',
      markerHintTpl: 'Markers marked with {symbol} indicate facilities outside the reference zone whose feeder route intersects a potentially exposed area.',
      directExposureLabel: 'Direct Facility Exposure',
      routeExposureLabel: 'Access Route Exposure',
      corridorLabel: 'Corridor',
      compoundTitle: 'Compound Access Note',
      compoundBody: 'The building sits outside the illustrative reference hazard area, but its feeder corridor intersects a potentially exposed zone. Exposure is a planning indicator—not proof of road closure.',
      recommendedInspection: 'Recommended Inspection',
      routeAnalysisBtn: 'Route Analysis',
      preparednessBtn: 'Preparedness',
    },
    prepUi: {
      heroDescTpl: 'Guidance dynamically adapts to your planning perspective, active hazard layer, and any feeder-corridor exposure flags recorded in {location}.',
      activeHazardContext: 'Active Hazard Context',
      activeCorridorTitleTpl: 'Active Corridor Context — {count} Flagged Feeder Route(s)',
      corridorsPrefix: 'Corridors',
      actionsHeadingTpl: 'Inspection & Readiness Actions ({done}/{total} marked)',
      clearMarks: 'Clear marks',
      routeDependent: '◇ Route-dependent',
      officialResourcesTitle: 'Official Public Resources',
      officialResourcesBody: 'During active severe weather, always rely on official bulletins issued by IMD, CWC, NDMA, and your respective State Disaster Management Authority (SDMA).',
      timeframes: {
        preSeason: 'Pre-season',
        routine: 'Routine inspection',
        activeAdvisory: 'Active advisory',
        coordination: 'Coordination',
      },
      priorities: {
        essential: 'Essential',
        recommended: 'Recommended',
        coordination: 'Coordination',
      },
    },
  },
  hi: {
    confidence: {
      HIGH_CONFIDENCE: 'उच्च विश्वसनीयता',
      LIMITED_COVERAGE: 'सीमित कवरेज',
      LOW_CONFIDENCE: 'कम विश्वसनीयता',
      REQUIRES_GIS_VERIFICATION: 'GIS सत्यापन आवश्यक',
      ILLUSTRATIVE_DATA: 'उदाहरणात्मक डेटा',
    },
    exposure: {
      outside: 'क्षेत्र के बाहर',
      directExposed: 'प्रत्यक्ष जोखिम',
      routeIntersects: 'मार्ग क्षेत्र को काटता है',
      directMargin: 'क्षेत्र सीमा',
      routeMargin: 'संभावित सीमा',
    },
    disclaimer: {
      prefix: 'योजना व जोखिम उपकरण:',
      viewProvenance: 'डेटा स्रोत देखें',
      nationalNotice: 'भारत के 13 शहरों के उदाहरणात्मक प्रदर्शन डेटा से बना राष्ट्रीय संकलन। मानचित्र चिह्न प्रतिनिधि योजना स्थान दर्शाते हैं—आधिकारिक आपदा घोषणाएँ नहीं।',
      cityNotice: 'क्षेत्रीय जलवायु पैटर्न पर आधारित उदाहरणात्मक प्रदर्शन डेटासेट। बहुभुज केवल योजना संदर्भ क्षेत्र हैं—वैधानिक बाढ़ सीमा या आधिकारिक घोषणा नहीं।',
    },
    overviewExtra: {
      indiaRoot: 'भारत',
      baselineWord: 'आधाररेखा',
      sampleComposite: 'नमूना संकलन',
      nationalBrief: 'भारत के तटीय, पठारी, गंगा के मैदान, शुष्क, हिमालयी तलहटी और पूर्वोत्तर क्षेत्रों के 13 प्रतिनिधि शहरों में ताप, बाढ़, सूखा और चक्रवात योजना आधाररेखाओं का संयुक्त अवलोकन। सुविधाएँ, संपर्क मार्ग और तैयारी सूची देखने के लिए किसी शहर चिह्न पर क्लिक करें।',
      cityBriefTpl: '{city}, {state} के लिए क्षेत्रीय जलवायु योजना प्रोफ़ाइल। ऊपर लाइव Open-Meteo स्थिति और नीचे उदाहरणात्मक ताप, बाढ़, सूखा व चक्रवात आधाररेखा देखें।',
      moreRouteWatchTpl: 'निगरानी शहरों में +{count} और',
      chartRefRain: '1991–2020 संदर्भ (mm)',
      chartDemoRain: 'डेमो चक्र (mm)',
      chartBaselineTemp: 'आधाररेखा (°C)',
      chartDemoTemp: 'डेमो चक्र (°C)',
      chartMoistureIndex: 'नमी सूचकांक',
      referencePeriodTpl: '1991–2020 आधाररेखा · 2019–2024 नमूना श्रृंखला',
      nationalRefPeriod: '1991–2020 आधाररेखा · 2019–2024 नमूना संकलन',
      cycloneRefPeriod: 'द्वि-मौसमी शिखर (अप्रैल–मई व अक्टूबर–दिसंबर) · लाइव GDACS ओवरले',
      elevationTpl: 'MSL से {range}',
      nationalElevation: '0 – 1,500+ मी (राष्ट्रीय विस्तार)',
      keyIndicatorsAria: 'मुख्य योजना संकेतक',
      userPerspectiveAria: 'उपयोगकर्ता भूमिका',
      selectDistrictLabel: 'ज़िला चुनें',
      openNavMenuAria: 'नेविगेशन मेनू खोलें',
      closeNavMenuAria: 'नेविगेशन बंद करें',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'बंगाल की खाड़ी',
        arabianSea: 'अरब सागर',
        northIndianOcean: 'उत्तर हिंद महासागर',
      },
      alertLevels: {
        Red: 'लाल',
        Orange: 'नारंगी',
        Green: 'हरा',
        Watch: 'निगरानी',
      },
      categories: {
        superCyclonic: 'महाचक्रवाती तूफान',
        extremelySevere: 'अत्यंत गंभीर चक्रवाती तूफान',
        verySevere: 'अति गंभीर चक्रवाती तूफान',
        severe: 'गंभीर चक्रवाती तूफान',
        cyclonicStorm: 'चक्रवाती तूफान',
        cyclonicStormSample: 'चक्रवाती तूफान (नमूना)',
        deepDepression: 'गहरा अवदाब',
        depressionLow: 'अवदाब / निम्न दबाव',
        tropicalDisturbance: 'उष्णकटिबंधीय विक्षोभ',
        potentialFormationSample: 'संभावित निर्माण / विक्षोभ',
      },
      samples: {
        bobName: 'बंगाल की खाड़ी संदर्भ प्रणाली (नमूना)',
        bobSummary: 'मध्य बंगाल की खाड़ी में उदाहरणात्मक योजना ट्रैक जो पल्सिंग केंद्र चिह्न, पवन-त्रिज्या घेरा और पूर्वानुमान शंकु दिखाता है। यह सक्रिय तूफान चेतावनी नहीं है।',
        bobTimestamp: 'उदाहरणात्मक परिदृश्य',
        arbName: 'अरब सागर निम्न-दबाव क्षेत्र (वॉच नमूना)',
        arbSummary: 'डैश्ड एम्बर शैली में संभावित निम्न-दबाव क्षेत्र दर्शाने वाला उदाहरणात्मक वॉच ज़ोन, ताकि निगरानी क्षेत्र को पुष्टि किए गए चक्रवात से अलग दिखाया जा सके।',
        arbTimestamp: 'उदाहरणात्मक निगरानी',
      },
    },
    inspector: {
      kicker: 'सुविधा निरीक्षक',
      emptyTitle: 'मानचित्र पर कोई सुविधा चुनें',
      emptyBody: 'प्रत्यक्ष आपदा जोखिम, मार्ग अवरोध, डेटा विश्वसनीयता और अनुशंसित जाँच चरण देखने के लिए किसी सुविधा चिह्न या संपर्क मार्ग पर क्लिक करें।',
      markerHintTpl: 'जिन चिह्नों पर {symbol} है वे संदर्भ क्षेत्र से बाहर हैं, पर उनका संपर्क मार्ग संभावित जोखिम क्षेत्र से गुजरता है।',
      directExposureLabel: 'प्रत्यक्ष सुविधा जोखिम',
      routeExposureLabel: 'पहुँच मार्ग जोखिम',
      corridorLabel: 'मार्ग',
      compoundTitle: 'संयुक्त पहुँच नोट',
      compoundBody: 'भवन उदाहरणात्मक जोखिम क्षेत्र के बाहर है, परंतु इसका संपर्क मार्ग संभावित प्रभावित क्षेत्र को काटता है। यह योजना संकेतक है—मार्ग बंद होने का प्रमाण नहीं।',
      recommendedInspection: 'अनुशंसित निरीक्षण',
      routeAnalysisBtn: 'मार्ग विश्लेषण',
      preparednessBtn: 'तैयारी',
    },
    prepUi: {
      heroDescTpl: 'मार्गदर्शन आपकी भूमिका, सक्रिय आपदा परत और {location} में दर्ज संपर्क-मार्ग जोखिम संकेतों के अनुसार स्वतः बदलता है।',
      activeHazardContext: 'सक्रिय आपदा संदर्भ',
      activeCorridorTitleTpl: 'सक्रिय मार्ग संदर्भ — {count} चिह्नित संपर्क मार्ग',
      corridorsPrefix: 'मार्ग',
      actionsHeadingTpl: 'निरीक्षण व तैयारी कार्य ({done}/{total} चिह्नित)',
      clearMarks: 'चिह्न हटाएँ',
      routeDependent: '◇ मार्ग-आधारित',
      officialResourcesTitle: 'आधिकारिक सार्वजनिक संसाधन',
      officialResourcesBody: 'सक्रिय गंभीर मौसम में सदैव IMD, CWC, NDMA और संबंधित राज्य आपदा प्रबंधन प्राधिकरण (SDMA) के आधिकारिक बुलेटिन पर भरोसा करें।',
      timeframes: {
        preSeason: 'मौसम पूर्व',
        routine: 'नियमित जाँच',
        activeAdvisory: 'सक्रिय सलाह',
        coordination: 'समन्वय',
      },
      priorities: {
        essential: 'अनिवार्य',
        recommended: 'अनुशंसित',
        coordination: 'समन्वय',
      },
    },
  },
  te: {
    confidence: {
      HIGH_CONFIDENCE: 'అధిక విశ్వసనీయత',
      LIMITED_COVERAGE: 'పరిమిత కవరేజ్',
      LOW_CONFIDENCE: 'తక్కువ విశ్వసనీయత',
      REQUIRES_GIS_VERIFICATION: 'GIS ధృవీకరణ అవసరం',
      ILLUSTRATIVE_DATA: 'నమూనా డేటా',
    },
    exposure: {
      outside: 'జోన్ వెలుపల',
      directExposed: 'ప్రత్యక్ష ప్రభావం',
      routeIntersects: 'మార్గం జోన్‌ను దాటుతుంది',
      directMargin: 'జోన్ సరిహద్దు',
      routeMargin: 'సంభావ్య సరిహద్దు',
    },
    disclaimer: {
      prefix: 'ప్రణాళిక & ప్రభావ సాధనం:',
      viewProvenance: 'డేటా మూలాలు చూడండి',
      nationalNotice: 'భారతదేశంలోని 13 నగరాల నమూనా డేటాతో రూపొందించిన జాతీయ సంకలనం. మ్యాప్ గుర్తులు ప్రణాళిక స్థానాలను చూపుతాయి—అధికారిక ప్రకటనలు కావు.',
      cityNotice: 'ప్రాంతీయ వాతావరణ నమూనాలపై ఆధారపడిన ప్రదర్శన డేటాసెట్. బహుభుజులు ప్రణాళిక సూచిక ప్రాంతాలు మాత్రమే—అధికారిక వరద హద్దులు కావు.',
    },
    overviewExtra: {
      indiaRoot: 'భారతదేశం',
      baselineWord: 'బేస్‌లైన్',
      sampleComposite: 'నమూనా సంకలనం',
      nationalBrief: 'భారతదేశంలోని తీర, పీఠభూమి, గంగా మైదానం, శుష్క, హిమాలయ పాదపీఠ మరియు ఈశాన్య ప్రాంతాల 13 నగరాల వేడి, వరద, కరువు మరియు తుఫాను ప్రణాళిక బేస్‌లైన్ల సమీకృత అవలోకనం. వివరాల కోసం ఏదైనా నగర మార్కర్‌ను క్లిక్ చేయండి.',
      cityBriefTpl: '{city}, {state} ప్రాంతీయ వాతావరణ ప్రణాళిక ప్రొఫైల్. పైన ప్రత్యక్ష Open-Meteo వాతావరణం మరియు క్రింద నమూనా వేడి, వరద, కరువు & తుఫాను బేస్‌లైన్లను చూడండి.',
      moreRouteWatchTpl: 'పర్యవేక్షణ నగరాలలో మరో +{count}',
      chartRefRain: '1991–2020 సూచన (mm)',
      chartDemoRain: 'నమూనా చక్రం (mm)',
      chartBaselineTemp: 'బేస్‌లైన్ (°C)',
      chartDemoTemp: 'నమూనా చక్రం (°C)',
      chartMoistureIndex: 'తేమ సూచిక',
      referencePeriodTpl: '1991–2020 బేస్‌లైన్ · 2019–2024 నమూనా శ్రేణి',
      nationalRefPeriod: '1991–2020 బేస్‌లైన్ · 2019–2024 నమూనా సంకలనం',
      cycloneRefPeriod: 'రెండు శిఖర కాలాలు (ఏప్రిల్–మే & అక్టోబర్–డిసెంబర్) · లైవ్ GDACS ఓవర్లే',
      elevationTpl: 'MSL పైన {range}',
      nationalElevation: '0 – 1,500+ మీ (జాతీయ పరిధి)',
      keyIndicatorsAria: 'ప్రధాన ప్రణాళిక సూచికలు',
      userPerspectiveAria: 'వినియోగదారు పాత్ర',
      selectDistrictLabel: 'జిల్లాను ఎంచుకోండి',
      openNavMenuAria: 'నావిగేషన్ మెనూ తెరవండి',
      closeNavMenuAria: 'నావిగేషన్ మూసివేయండి',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'బంగాళాఖాతం',
        arabianSea: 'అరేబియా సముద్రం',
        northIndianOcean: 'ఉత్తర హిందూ మహాసముద్రం',
      },
      alertLevels: {
        Red: 'ఎరుపు',
        Orange: 'నారింజ',
        Green: 'ఆకుపచ్చ',
        Watch: 'నిఘా',
      },
      categories: {
        superCyclonic: 'సూపర్ తుఫాను',
        extremelySevere: 'అత్యంత తీవ్ర తుఫాను',
        verySevere: 'చాలా తీవ్ర తుఫాను',
        severe: 'తీవ్ర తుఫాను',
        cyclonicStorm: 'తుఫాను',
        cyclonicStormSample: 'తుఫాను (నమూనా)',
        deepDepression: 'తీవ్ర వాయుగుండం',
        depressionLow: 'వాయుగుండం / అల్పపీడనం',
        tropicalDisturbance: 'ఉష్ణమండల కల్లోలం',
        potentialFormationSample: 'సంభావ్య ఏర్పడటం / కల్లోలం',
      },
      samples: {
        bobName: 'బంగాళాఖాతం సూచన వ్యవస్థ (నమూనా)',
        bobSummary: 'మధ్య బంగాళాఖాతంలో పల్సింగ్ మార్కర్లు, గాలి పరిధి మరియు అంచనా మార్గాన్ని చూపించే నమూనా ట్రాక్. ఇది సక్రియ తుఫాను హెచ్చరిక కాదు.',
        bobTimestamp: 'నమూనా దృశ్యం',
        arbName: 'అరేబియా సముద్ర అల్పపీడన ప్రాంతం (నిఘా నమూనా)',
        arbSummary: 'నిర్ధారిత తుఫానుల నుండి నిఘా ప్రాంతాలను స్పష్టంగా వేరు చేసే డ్యాష్డ్ ఆంబర్ శైలి నమూనా వాచ్ జోన్.',
        arbTimestamp: 'నమూనా నిఘా',
      },
    },
    inspector: {
      kicker: 'సదుపాయ పరిశీలన',
      emptyTitle: 'మ్యాప్‌లో ఒక కేంద్రాన్ని ఎంచుకోండి',
      emptyBody: 'ప్రత్యక్ష ప్రభావం, రహదారి అడ్డంకులు, డేటా విశ్వసనీయత మరియు సూచించిన తనిఖీ చర్యలను చూడటానికి ఏదైనా మార్కర్‌పై క్లిక్ చేయండి.',
      markerHintTpl: '{symbol} గుర్తు ఉన్న కేంద్రాలు జోన్ వెలుపల ఉన్నా, వాటి రహదారి మార్గం ప్రమాద ప్రాంతాన్ని తాకుతుంది.',
      directExposureLabel: 'ప్రత్యక్ష కేంద్ర ప్రభావం',
      routeExposureLabel: 'రహదారి మార్గ ప్రభావం',
      corridorLabel: 'మార్గం',
      compoundTitle: 'ఉమ్మడి ప్రాప్యత గమనిక',
      compoundBody: 'భవనం సూచిక జోన్ వెలుపల ఉన్నా, దాని అనుసంధాన రహదారి ప్రమాద ప్రాంతాన్ని దాటుతుంది. ఇది ప్రణాళిక సూచన మాత్రమే—రహదారి మూసివేతకు రుజువు కాదు.',
      recommendedInspection: 'సూచించిన తనిఖీ',
      routeAnalysisBtn: 'మార్గ విశ్లేషణ',
      preparednessBtn: 'సన్నద్ధత',
    },
    prepUi: {
      heroDescTpl: 'మీ పాత్ర, సక్రియ విపత్తు పొర మరియు {location} లో నమోదైన రహదారి సంకేతాల ఆధారంగా సూచనలు స్వయంచాలకంగా మారతాయి.',
      activeHazardContext: 'సక్రియ విపత్తు సందర్భం',
      activeCorridorTitleTpl: 'సక్రియ మార్గ సందర్భం — {count} గుర్తించిన మార్గం(లు)',
      corridorsPrefix: 'మార్గాలు',
      actionsHeadingTpl: 'తనిఖీ & సన్నద్ధత చర్యలు ({done}/{total} గుర్తించినవి)',
      clearMarks: 'గుర్తులు తొలగించు',
      routeDependent: '◇ మార్గం-ఆధారిత',
      officialResourcesTitle: 'అధికారిక ప్రజా వనరులు',
      officialResourcesBody: 'తీవ్ర వాతావరణ సమయంలో ఎల్లప్పుడూ IMD, CWC, NDMA మరియు రాష్ట్ర విపత్తు నిర్వహణ సంస్థ (SDMA) అధికారిక బులెటిన్‌లను అనుసరించండి.',
      timeframes: {
        preSeason: 'సీజన్ ముందు',
        routine: 'సాధారణ తనిఖీ',
        activeAdvisory: 'సక్రియ సూచన',
        coordination: 'సమన్వయం',
      },
      priorities: {
        essential: 'తప్పనిసరి',
        recommended: 'సిఫార్సు',
        coordination: 'సమన్వయం',
      },
    },
  },
  ta: {
    confidence: {
      HIGH_CONFIDENCE: 'அதிக நம்பகத்தன்மை',
      LIMITED_COVERAGE: 'வரையறுக்கப்பட்ட தகவல்',
      LOW_CONFIDENCE: 'குறைந்த நம்பகத்தன்மை',
      REQUIRES_GIS_VERIFICATION: 'GIS சரிபார்ப்பு தேவை',
      ILLUSTRATIVE_DATA: 'மாதிரி தரவு',
    },
    exposure: {
      outside: 'மண்டலத்திற்கு வெளியே',
      directExposed: 'நேரடி பாதிப்பு',
      routeIntersects: 'பாதை மண்டலத்தை கடக்கிறது',
      directMargin: 'மண்டல விளிம்பு',
      routeMargin: 'சாத்தியமான விளிம்பு',
    },
    disclaimer: {
      prefix: 'திட்டமிடல் & பாதிப்பு கருவி:',
      viewProvenance: 'தரவு ஆதாரம் காண்க',
      nationalNotice: 'இந்தியாவின் 13 நகரங்களின் மாதிரி தரவிலிருந்து உருவாக்கப்பட்ட தேசிய தொகுப்பு. வரைபடக் குறியீடுகள் அதிகாரப்பூர்வ பேரிடர் அறிவிப்புகள் அல்ல.',
      cityNotice: 'பிராந்திய காலநிலை முறைகளை அடிப்படையாகக் கொண்ட மாதிரி தரவுத்தொகுப்பு. பகுதிகள் திட்டமிடல் குறிப்புகள் மட்டுமே—அதிகாரப்பூர்வ வெள்ள எல்லைகள் அல்ல.',
    },
    overviewExtra: {
      indiaRoot: 'இந்தியா',
      baselineWord: 'அடிப்படை',
      sampleComposite: 'மாதிரி தொகுப்பு',
      nationalBrief: 'இந்தியாவின் கடலோர, பீடபூமி, கங்கை சமவெளி, வறண்ட, இமயமலை அடிவார மற்றும் வடகிழக்கு பகுதிகளைச் சேர்ந்த 13 நகரங்களின் வெப்பம், வெள்ளம், வறட்சி மற்றும் புயல் திட்டமிடல் அடிப்படைகளின் ஒருங்கிணைந்த பார்வை. விவரங்களுக்கு நகர குறியீட்டை கிளிக் செய்யவும்.',
      cityBriefTpl: '{city}, {state} பகுதிக்கான காலநிலை திட்டமிடல் விவரம். மேலே நேரடி Open-Meteo வானிலை மற்றும் கீழே மாதிரி அடிப்படைகளைப் பார்க்கவும்.',
      moreRouteWatchTpl: 'கண்காணிக்கப்படும் நகரங்களில் +{count} மேலும்',
      chartRefRain: '1991–2020 குறிப்பு (mm)',
      chartDemoRain: 'மாதிரி சுழற்சி (mm)',
      chartBaselineTemp: 'அடிப்படை (°C)',
      chartDemoTemp: 'மாதிரி சுழற்சி (°C)',
      chartMoistureIndex: 'ஈரப்பத குறியீடு',
      referencePeriodTpl: '1991–2020 அடிப்படை · 2019–2024 மாதிரி தொடர்',
      nationalRefPeriod: '1991–2020 அடிப்படை · 2019–2024 மாதிரி தொகுப்பு',
      cycloneRefPeriod: 'இரு பருவ உச்சம் (ஏப்–மே & அக்–டிச) · நேரடி GDACS அடுக்கு',
      elevationTpl: 'MSL-க்கு மேல் {range}',
      nationalElevation: '0 – 1,500+ மீ (தேசிய அளவு)',
      keyIndicatorsAria: 'முக்கிய திட்டமிடல் குறியீடுகள்',
      userPerspectiveAria: 'பயனர் கோணம்',
      selectDistrictLabel: 'மாவட்டத்தைத் தேர்ந்தெடு',
      openNavMenuAria: 'வழிசெலுத்தல் பட்டியைத் திற',
      closeNavMenuAria: 'வழிசெலுத்தலை மூடு',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'வங்காள விரிகுடா',
        arabianSea: 'அரபிக் கடல்',
        northIndianOcean: 'வட இந்தியப் பெருங்கடல்',
      },
      alertLevels: {
        Red: 'சிவப்பு',
        Orange: 'ஆரஞ்சு',
        Green: 'பச்சை',
        Watch: 'கண்காணிப்பு',
      },
      categories: {
        superCyclonic: 'அதிதீவிர சூப்பர் புயல்',
        extremelySevere: 'மிகத் தீவிர புயல்',
        verySevere: 'கடுமையான புயல்',
        severe: 'தீவிர புயல்',
        cyclonicStorm: 'புயல்',
        cyclonicStormSample: 'புயல் (மாதிரி)',
        deepDepression: 'ஆழ்ந்த காற்றழுத்த தாழ்வு மண்டலம்',
        depressionLow: 'காற்றழுத்த தாழ்வு பகுதி',
        tropicalDisturbance: 'வெப்பமண்டல சலனம்',
        potentialFormationSample: 'உருவாக வாய்ப்புள்ள மண்டலம்',
      },
      samples: {
        bobName: 'வங்காள விரிகுடா குறிப்பு அமைப்பு (மாதிரி)',
        bobSummary: 'மத்திய வங்காள விரிகுடாவில் காற்று-ஆர வளையம் மற்றும் முன்னறிவிப்பு பாதையை காட்டும் மாதிரி டிராக். இது நேரடி புயல் எச்சரிக்கை அல்ல.',
        bobTimestamp: 'மாதிரி காட்சி',
        arbName: 'அரபிக் கடல் குறைந்த அழுத்த பகுதி (கண்காணிப்பு மாதிரி)',
        arbSummary: 'உறுதிப்படுத்தப்பட்ட புயல்களிலிருந்து கண்காணிப்பு மண்டலங்களை வேறுபடுத்திக் காட்டும் மாதிரி மண்டலம்.',
        arbTimestamp: 'மாதிரி கண்காணிப்பு',
      },
    },
    inspector: {
      kicker: 'வசதி ஆய்வாளர்',
      emptyTitle: 'வரைபடத்தில் ஒரு மையத்தைத் தேர்ந்தெடுக்கவும்',
      emptyBody: 'நேரடி பாதிப்பு, வழித்தட தடைகள், தரவு நம்பகத்தன்மை மற்றும் பரிந்துரைக்கப்பட்ட ஆய்வுகளைப் பார்க்க ஒரு குறியீட்டை கிளிக் செய்யவும்.',
      markerHintTpl: '{symbol} குறியிடப்பட்ட மையங்கள் மண்டலத்திற்கு வெளியே இருந்தாலும் அவற்றின் அணுகல் பாதை பாதிப்பு மண்டலத்தை கடக்கிறது.',
      directExposureLabel: 'நேரடி மைய பாதிப்பு',
      routeExposureLabel: 'அணுகல் பாதை பாதிப்பு',
      corridorLabel: 'வழித்தடம்',
      compoundTitle: 'கூட்டு அணுகல் குறிப்பு',
      compoundBody: 'கட்டிடம் குறிப்பு மண்டலத்திற்கு வெளியே உள்ளது; ஆனால் அதன் பாதை பாதிக்கப்படக்கூடிய பகுதியை கடக்கிறது. இது சாலை மூடல் சான்று அல்ல.',
      recommendedInspection: 'பரிந்துரைக்கப்பட்ட ஆய்வு',
      routeAnalysisBtn: 'பாதை பகுப்பாய்வு',
      preparednessBtn: 'முன்னேற்பாடு',
    },
    prepUi: {
      heroDescTpl: 'உங்கள் பங்கு, செயலில் உள்ள பேரிடர் அடுக்கு மற்றும் {location} இல் உள்ள வழித்தட குறியீடுகளுக்கு ஏற்ப வழிகாட்டுதல் தானாக மாறும்.',
      activeHazardContext: 'செயலில் உள்ள பேரிடர் சூழல்',
      activeCorridorTitleTpl: 'செயலில் உள்ள வழித்தட சூழல் — {count} குறியிடப்பட்ட பாதை(கள்)',
      corridorsPrefix: 'வழித்தடங்கள்',
      actionsHeadingTpl: 'ஆய்வு & தயார்நிலை நடவடிக்கைகள் ({done}/{total} குறிக்கப்பட்டது)',
      clearMarks: 'குறிகளை அழி',
      routeDependent: '◇ பாதை சார்ந்தது',
      officialResourcesTitle: 'அதிகாரப்பூர்வ பொது வளங்கள்',
      officialResourcesBody: 'தீவிர வானிலையின்போது எப்போதும் IMD, CWC, NDMA மற்றும் மாநில பேரிடர் மேலாண்மை ஆணைய (SDMA) அறிவிப்புகளைப் பின்பற்றவும்.',
      timeframes: {
        preSeason: 'பருவத்திற்கு முன்',
        routine: 'வழக்கமான ஆய்வு',
        activeAdvisory: 'செயலில் உள்ள அறிவிப்பு',
        coordination: 'ஒருங்கிணைப்பு',
      },
      priorities: {
        essential: 'அவசியம்',
        recommended: 'பரிந்துரை',
        coordination: 'ஒருங்கிணைப்பு',
      },
    },
  },
  bn: {
    confidence: {
      HIGH_CONFIDENCE: 'উচ্চ নির্ভরযোগ্যতা',
      LIMITED_COVERAGE: 'সীমিত কভারেজ',
      LOW_CONFIDENCE: 'কম নির্ভরযোগ্যতা',
      REQUIRES_GIS_VERIFICATION: 'GIS যাচাই প্রয়োজন',
      ILLUSTRATIVE_DATA: 'নমুনা ডেটা',
    },
    exposure: {
      outside: 'এলাকার বাইরে',
      directExposed: 'সরাসরি ঝুঁকিপূর্ণ',
      routeIntersects: 'রুট এলাকা অতিক্রম করে',
      directMargin: 'সীমান্ত অঞ্চল',
      routeMargin: 'সম্ভাব্য সীমান্ত',
    },
    disclaimer: {
      prefix: 'পরিকল্পনা ও ঝুঁকি সরঞ্জাম:',
      viewProvenance: 'তথ্যসূত্র দেখুন',
      nationalNotice: 'ভারতের ১৩টি শহরের নমুনা তথ্য নিয়ে গঠিত জাতীয় সংকলন। মানচিত্রের চিহ্নগুলো প্রতিনিধিত্বমূলক পরিকল্পনার স্থান—সরকারি দুর্যোগ ঘোষণা নয়।',
      cityNotice: 'আঞ্চলিক জলবায়ু ধারার ওপর ভিত্তি করে তৈরি প্রদর্শনী ডেটাসেট। বহুভুজগুলো কেবল পরিকল্পনার রেফারেন্স এলাকা—আইনি বন্যা সীমা নয়।',
    },
    overviewExtra: {
      indiaRoot: 'ভারত',
      baselineWord: 'বেসলাইন',
      sampleComposite: 'নমুনা সংকলন',
      nationalBrief: 'ভারতের উপকূলীয়, মালভূমি, গাঙ্গেয় সমভূমি, শুষ্ক, হিমালয় পাদদেশ এবং উত্তর-পূর্বাঞ্চলের ১৩টি শহরের তাপপ্রবাহ, বন্যা, খরা ও ঘূর্ণিঝড় পরিকল্পনা বেসলাইনের সমন্বিত চিত্র। বিস্তারিত দেখতে যেকোনো শহরের চিহ্নে ক্লিক করুন।',
      cityBriefTpl: '{city}, {state}-এর জন্য আঞ্চলিক জলবায়ু পরিকল্পনা প্রোফাইল। উপরে লাইভ Open-Meteo তথ্য এবং নিচে নমুনা বেসলাইনগুলো দেখুন।',
      moreRouteWatchTpl: 'পর্যবেক্ষণকৃত শহরে আরও +{count}টি',
      chartRefRain: '১৯৯১–২০২০ রেফারেন্স (mm)',
      chartDemoRain: 'ডেমো চক্র (mm)',
      chartBaselineTemp: 'বেসলাইন (°C)',
      chartDemoTemp: 'ডেমো চক্র (°C)',
      chartMoistureIndex: 'আর্দ্রতা সূচক',
      referencePeriodTpl: '১৯৯১–২০২০ বেসলাইন · ২০১৯–২০২৪ নমুনা সিরিজ',
      nationalRefPeriod: '১৯৯১–২০২০ বেসলাইন · ২০১৯–২০২৪ নমুনা সংকলন',
      cycloneRefPeriod: 'দ্বি-মৌসুমি শীর্ষ (এপ্রিল–মে ও অক্টোবর–ডিসেম্বর) · লাইভ GDACS ওভারলে',
      elevationTpl: 'MSL থেকে {range}',
      nationalElevation: '০ – ১,৫০০+ মি (জাতীয় পরিসর)',
      keyIndicatorsAria: 'মূল পরিকল্পনা সূচক',
      userPerspectiveAria: 'ব্যবহারকারীর ভূমিকা',
      selectDistrictLabel: 'জেলা নির্বাচন করুন',
      openNavMenuAria: 'নেভিগেশন মেনু খুলুন',
      closeNavMenuAria: 'নেভিগেশন বন্ধ করুন',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'বঙ্গোপসাগর',
        arabianSea: 'আরব সাগর',
        northIndianOcean: 'উত্তর ভারত মহাসাগর',
      },
      alertLevels: {
        Red: 'লাল',
        Orange: 'কমলা',
        Green: 'সবুজ',
        Watch: 'নজরদারি',
      },
      categories: {
        superCyclonic: 'সুপার ঘূর্ণিঝড়',
        extremelySevere: 'অতি প্রবল ঘূর্ণিঝড়',
        verySevere: 'তীব্রতর ঘূর্ণিঝড়',
        severe: 'প্রবল ঘূর্ণিঝড়',
        cyclonicStorm: 'ঘূর্ণিঝড়',
        cyclonicStormSample: 'ঘূর্ণিঝড় (নমুনা)',
        deepDepression: 'গভীর নিম্নচাপ',
        depressionLow: 'নিম্নচাপ / লঘুচাপ',
        tropicalDisturbance: 'ক্রান্তীয় অস্থিরতা',
        potentialFormationSample: 'সম্ভাব্য সৃষ্টি / অস্থিরতা',
      },
      samples: {
        bobName: 'বঙ্গোপসাগর রেফারেন্স সিস্টেম (নমুনা)',
        bobSummary: 'মধ্য বঙ্গোপসাগরে পালসিং মার্কার, বাতাসের ব্যাসার্ধ ও পূর্বাভাস পথ প্রদর্শনের নমুনা ট্র্যাক। এটি সক্রিয় ঘূর্ণিঝড় সতর্কতা নয়।',
        bobTimestamp: 'নমুনা পরিস্থিতি',
        arbName: 'আরব সাগর লঘুচাপ অঞ্চল (ওয়াচ নমুনা)',
        arbSummary: 'নিশ্চিত ঘূর্ণিঝড় থেকে নজরদারি অঞ্চল আলাদা করে দেখাতে ড্যাশড অ্যাম্বার শৈলীতে নমুনা ওয়াচ জোন।',
        arbTimestamp: 'নমুনা নজরদারি',
      },
    },
    inspector: {
      kicker: 'সুবিধা পরিদর্শক',
      emptyTitle: 'মানচিত্রে একটি কেন্দ্র নির্বাচন করুন',
      emptyBody: 'সরাসরি ঝুঁকি, পথের বাধা, তথ্যের নির্ভরযোগ্যতা এবং প্রস্তাবিত পরিদর্শনের ধাপ দেখতে যেকোনো মার্কারে ক্লিক করুন।',
      markerHintTpl: '{symbol} চিহ্নযুক্ত কেন্দ্রগুলো রেফারেন্স এলাকার বাইরে থাকলেও তাদের সংযোগ সড়ক সম্ভাব্য ঝুঁকিপূর্ণ এলাকা অতিক্রম করে।',
      directExposureLabel: 'সরাসরি কেন্দ্রের ঝুঁকি',
      routeExposureLabel: 'সংযোগ সড়কের ঝুঁকি',
      corridorLabel: 'করিডোর',
      compoundTitle: 'যৌগিক প্রবেশাধিকার নোট',
      compoundBody: 'ভবনটি নমুনা ঝুঁকি এলাকার বাইরে হলেও এর সংযোগ পথ সম্ভাব্য ঝুঁকিপূর্ণ এলাকা অতিক্রম করে। এটি রাস্তা বন্ধের প্রমাণ নয়।',
      recommendedInspection: 'প্রস্তাবিত পরিদর্শন',
      routeAnalysisBtn: 'রুট বিশ্লেষণ',
      preparednessBtn: 'প্রস্তুতি',
    },
    prepUi: {
      heroDescTpl: 'আপনার ভূমিকা, সক্রিয় দুর্যোগ স্তর এবং {location}-এ চিহ্নিত সংযোগ পথের ওপর ভিত্তি করে নির্দেশনা স্বয়ংক্রিয়ভাবে পরিবর্তিত হয়।',
      activeHazardContext: 'সক্রিয় দুর্যোগ প্রেক্ষাপট',
      activeCorridorTitleTpl: 'সক্রিয় করিডোর প্রেক্ষাপট — {count}টি চিহ্নিত রুট',
      corridorsPrefix: 'করিডোর',
      actionsHeadingTpl: 'পরিদর্শন ও প্রস্তুতিমূলক কাজ ({done}/{total} চিহ্নিত)',
      clearMarks: 'চিহ্ন মুছুন',
      routeDependent: '◇ রুট-নির্ভর',
      officialResourcesTitle: 'সরকারি জনসম্পদ',
      officialResourcesBody: 'তীব্র আবহাওয়ার সময় সর্বদা IMD, CWC, NDMA এবং রাজ্য দুর্যোগ ব্যবস্থাপনা কর্তৃপক্ষের (SDMA) সরকারি বুলেটিন অনুসরণ করুন।',
      timeframes: {
        preSeason: 'মৌসুম পূর্ব',
        routine: 'নিয়মিত পরিদর্শন',
        activeAdvisory: 'সক্রিয় নির্দেশনা',
        coordination: 'সমন্বয়',
      },
      priorities: {
        essential: 'অত্যাবশ্যক',
        recommended: 'সুপারিশকৃত',
        coordination: 'সমন্বয়',
      },
    },
  },
  mr: {
    confidence: {
      HIGH_CONFIDENCE: 'उच्च विश्वासार्हता',
      LIMITED_COVERAGE: 'मर्यादित कव्हरेज',
      LOW_CONFIDENCE: 'कमी विश्वासार्हता',
      REQUIRES_GIS_VERIFICATION: 'GIS पडताळणी आवश्यक',
      ILLUSTRATIVE_DATA: 'नमुना डेटा',
    },
    exposure: {
      outside: 'क्षेत्राबाहेर',
      directExposed: 'थेट धोका',
      routeIntersects: 'मार्ग क्षेत्रातून जातो',
      directMargin: 'क्षेत्र सीमेवर',
      routeMargin: 'संभाव्य सीमा',
    },
    disclaimer: {
      prefix: 'नियोजन व जोखीम साधन:',
      viewProvenance: 'डेटा स्रोत पहा',
      nationalNotice: 'भारतातील 13 शहरांच्या नमुना डेटावर आधारित राष्ट्रीय संकलन. नकाशावरील चिन्हे प्रातिनिधिक नियोजन ठिकाणे आहेत—अधिकृत आपत्ती घोषणा नाहीत.',
      cityNotice: 'प्रादेशिक हवामान नमुन्यांवर आधारित प्रात्यक्षिक डेटासेट. बहुभुज केवळ नियोजन संदर्भ क्षेत्रे आहेत—वैधानिक पूररेषा नाहीत.',
    },
    overviewExtra: {
      indiaRoot: 'भारत',
      baselineWord: 'आधाररेषा',
      sampleComposite: 'नमुना संकलन',
      nationalBrief: 'भारतातील किनारी, पठारी, गंगेचे मैदान, शुष्क, हिमालयाच्या पायथ्याचा आणि ईशान्य प्रदेशातील 13 प्रातिनिधिक शहरांसाठी उष्णता, पूर, दुष्काळ व चक्रीवादळ नियोजन आधाररेषांचे एकत्रित विहंगावलोकन. तपशीलासाठी कोणत्याही शहर चिन्हावर क्लिक करा.',
      cityBriefTpl: '{city}, {state} साठी प्रादेशिक हवामान नियोजन प्रोफाइल. वर थेट Open-Meteo स्थिती आणि खाली नमुना आधाररेषा पहा.',
      moreRouteWatchTpl: 'निरीक्षण शहरांमध्ये आणखी +{count}',
      chartRefRain: '1991–2020 संदर्भ (mm)',
      chartDemoRain: 'डेमो चक्र (mm)',
      chartBaselineTemp: 'आधाररेषा (°C)',
      chartDemoTemp: 'डेमो चक्र (°C)',
      chartMoistureIndex: 'आर्द्रता निर्देशांक',
      referencePeriodTpl: '1991–2020 आधाररेषा · 2019–2024 नमुना मालिका',
      nationalRefPeriod: '1991–2020 आधाररेषा · 2019–2024 नमुना संकलन',
      cycloneRefPeriod: 'द्वि-हंगामी शिखर (एप्रिल–मे व ऑक्टोबर–डिसेंबर) · लाइव्ह GDACS ओव्हरले',
      elevationTpl: 'MSL पासून {range}',
      nationalElevation: '0 – 1,500+ मी (राष्ट्रीय विस्तार)',
      keyIndicatorsAria: 'मुख्य नियोजन निर्देशक',
      userPerspectiveAria: 'वापरकर्ता भूमिका',
      selectDistrictLabel: 'जिल्हा निवडा',
      openNavMenuAria: 'नेव्हिगेशन मेनू उघडा',
      closeNavMenuAria: 'नेव्हिगेशन बंद करा',
    },
    cycloneMeta: {
      basins: {
        bayOfBengal: 'बंगालचा उपसागर',
        arabianSea: 'अरबी समुद्र',
        northIndianOcean: 'उत्तर हिंदी महासागर',
      },
      alertLevels: {
        Red: 'लाल',
        Orange: 'नारिंगी',
        Green: 'हिरवा',
        Watch: 'निरीक्षण',
      },
      categories: {
        superCyclonic: 'महाचक्रीवादळ',
        extremelySevere: 'अत्यंत तीव्र चक्रीवादळ',
        verySevere: 'अति तीव्र चक्रीवादळ',
        severe: 'तीव्र चक्रीवादळ',
        cyclonicStorm: 'चक्रीवादळ',
        cyclonicStormSample: 'चक्रीवादळ (नमुना)',
        deepDepression: 'तीव्र कमी दाबाचे क्षेत्र',
        depressionLow: 'कमी दाबाचे क्षेत्र',
        tropicalDisturbance: 'उष्णकटिबंधीय अस्थिरता',
        potentialFormationSample: 'संभाव्य निर्मिती / अस्थिरता',
      },
      samples: {
        bobName: 'बंगालचा उपसागर संदर्भ प्रणाली (नमुना)',
        bobSummary: 'मध्य बंगालच्या उपसागरातील नमुना ट्रॅक जो पल्सिंग केंद्र चिन्हे, वारा-त्रिज्या कडे आणि अंदाज मार्ग दर्शवतो. हा सक्रिय वादळ इशारा नाही.',
        bobTimestamp: 'नमुना परिदृश्य',
        arbName: 'अरबी समुद्र कमी-दाब क्षेत्र (वॉच नमुना)',
        arbSummary: 'निश्चित चक्रीवादळांपासून निरीक्षण क्षेत्र वेगळे दाखवण्यासाठी डॅश्ड अंबर शैलीतील नमुना वॉच झोन.',
        arbTimestamp: 'नमुना निरीक्षण',
      },
    },
    inspector: {
      kicker: 'सुविधा निरीक्षक',
      emptyTitle: 'नकाशावर एखादे केंद्र निवडा',
      emptyBody: 'थेट धोका, मार्ग अडथळे, डेटा विश्वासार्हता आणि शिफारस केलेले तपासणी टप्पे पाहण्यासाठी कोणत्याही चिन्हावर क्लिक करा.',
      markerHintTpl: '{symbol} चिन्हांकित केंद्रे संदर्भ क्षेत्राबाहेर असली तरी त्यांचा जोडमार्ग संभाव्य धोकादायक क्षेत्रातून जातो.',
      directExposureLabel: 'थेट केंद्र जोखीम',
      routeExposureLabel: 'जोडमार्ग जोखीम',
      corridorLabel: 'मार्ग',
      compoundTitle: 'संयुक्त प्रवेश नोंद',
      compoundBody: 'इमारत नमुना क्षेत्राबाहेर आहे, परंतु तिचा जोडमार्ग संभाव्य प्रभावित क्षेत्रातून जातो. हा रस्ता बंद असल्याचा पुरावा नाही.',
      recommendedInspection: 'शिफारस केलेली तपासणी',
      routeAnalysisBtn: 'मार्ग विश्लेषण',
      preparednessBtn: 'तयारी',
    },
    prepUi: {
      heroDescTpl: 'मार्गदर्शन तुमची भूमिका, सक्रिय आपत्ती स्तर आणि {location} मधील नोंदवलेल्या मार्ग संकेतांनुसार आपोआप बदलते.',
      activeHazardContext: 'सक्रिय आपत्ती संदर्भ',
      activeCorridorTitleTpl: 'सक्रिय मार्ग संदर्भ — {count} चिन्हांकित जोडमार्ग',
      corridorsPrefix: 'मार्ग',
      actionsHeadingTpl: 'तपासणी व तयारीची कामे ({done}/{total} चिन्हांकित)',
      clearMarks: 'चिन्हे काढा',
      routeDependent: '◇ मार्ग-आधारित',
      officialResourcesTitle: 'अधिकृत सार्वजनिक संसाधने',
      officialResourcesBody: 'तीव्र हवामानात नेहमी IMD, CWC, NDMA आणि संबंधित राज्य आपत्ती व्यवस्थापन प्राधिकरणाच्या (SDMA) अधिकृत बुलेटिनवरच अवलंबून राहा.',
      timeframes: {
        preSeason: 'हंगामपूर्व',
        routine: 'नियमित तपासणी',
        activeAdvisory: 'सक्रिय सूचना',
        coordination: 'समन्वय',
      },
      priorities: {
        essential: 'अत्यावश्यक',
        recommended: 'शिफारस',
        coordination: 'समन्वय',
      },
    },
  },
};
