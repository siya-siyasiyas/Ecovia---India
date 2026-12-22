import type { HazardType, UserRole } from '../types/climate';
import type { LanguageCode } from './translations';

export interface LocalizedActionText {
  title: string;
  detail: string;
}

export interface LocalizedBriefingEntry {
  summary: string;
  routeWarning: string;
  actions: Record<string, LocalizedActionText>;
}

export interface BriefingTranslation {
  roleDescriptions: Record<UserRole, string>;
  guides: Record<UserRole, Record<HazardType, LocalizedBriefingEntry>>;
}

export const BRIEFING_TRANSLATIONS: Record<LanguageCode, BriefingTranslation> = {
  en: {
    roleDescriptions: {
      school_admin: 'Campuses, classrooms, student commute routes',
      household: 'Home readiness, safe water, family travel',
      municipal_planner: 'Civic drains, feeder corridors, public assets',
    },
    guides: {
      school_admin: {
        heat: {
          summary: 'Focus on classroom airflow, safe hydration, shaded arrival/departure windows, and identifying exposed student walking or bus corridors.',
          routeWarning: 'One or more school-linked feeder corridors intersect a reference heat corridor. Consider adjusting afternoon dispersal timing and shaded pickup points.',
          actions: {
            'sa-heat-1': { title: 'Audit drinking-water stations and refill schedules', detail: 'Check that shaded taps, earthen pots, or filtered coolers serve every wing with clean backup storage during high-demand afternoon hours.' },
            'sa-heat-2': { title: 'Inspect classroom ventilation and ceiling fans', detail: 'Test cross-ventilation louvers, operable windows, curtains on west-facing facades, and fan/backup power functionality in top-floor classrooms.' },
            'sa-heat-3': { title: 'Reschedule outdoor sports and assemblies', detail: 'Plan physical education and open-ground assemblies before 09:30 or indoors whenever official IMD heat warnings are issued.' },
            'sa-heat-4': { title: 'Identify vulnerable classrooms and commuter waiting points', detail: 'Flag tin-roofed rooms and unshaded bus stops along exposed feeder routes so students wait in ventilated indoor areas during pickup.' },
          },
        },
        flood: {
          summary: 'Prioritise perimeter drainage clearance, safe electrical storage, and verifying whether student feeder roads cross low-lying stormwater basins.',
          routeWarning: 'Associated school or referral corridors intersect an illustrative low-lying drainage basin. Verify alternate high-ground pickup routes with parents before monsoon onset.',
          actions: {
            'sa-flood-1': { title: 'Clear rooftop downpipes and courtyard storm drains', detail: 'Remove leaves, silt, and construction debris from campus drains and check outflow alignment to the street stormwater channel.' },
            'sa-flood-2': { title: 'Map alternate high-ground student pickup routes', detail: 'Check whether approach roads cross low railway underpasses or bridge depressions and share agreed alternate dispersal points with guardians.' },
            'sa-flood-3': { title: 'Elevate records, laboratory chemicals, and distribution boards', detail: 'Store vital registers, IT routers, and floor-level sockets above historical plinth watermarks in ground-floor blocks.' },
            'sa-flood-4': { title: 'Confirm early-dismissal communication workflow', detail: 'Assign one coordinator to track official district collector / SDMA rain-closure announcements rather than informal rumours.' },
          },
        },
        drought: {
          summary: 'Maintain clean drinking-water storage, inspect rainwater-harvesting filters, and plan contingency tanker access during dry pre-monsoon months.',
          routeWarning: 'A facility or supply-tanker route falls inside an illustrative water-deficit zone. Confirm backup potable delivery schedules ahead of peak summer.',
          actions: {
            'sa-drought-1': { title: 'Inspect overhead tanks and underground sumps', detail: 'Clean storage tanks, seal lids against evaporation/contamination, and fix leaking taps and flush cisterns.' },
            'sa-drought-2': { title: 'Service rooftop rainwater-harvesting recharge pits', detail: 'Clear first-flush diverters and filter media before seasonal rains so groundwater recharge functions effectively.' },
            'sa-drought-3': { title: 'Confirm municipal tanker contingency point', detail: 'Ensure the campus gate and access lane can accommodate potable delivery vehicles if local borewell yield drops.' },
          },
        },
        cyclone: {
          summary: 'Secure roofs, loose signage, and glass openings ahead of cyclonic squalls, maintain safe shelter rooms away from large windows, and follow district collector closure directives.',
          routeWarning: 'One or more school feeder corridors lie along coastal or tree-lined routes vulnerable to windblown debris during cyclone advisories. Confirm early dismissal and safe pickup points.',
          actions: {
            'sa-cyclone-1': { title: 'Secure loose rooftop sheets, water-tank lids, and signage', detail: 'Fasten solar panels, notice boards, overhead tanks, and temporary sheds prior to peak cyclone seasons (Apr–May and Oct–Dec).' },
            'sa-cyclone-2': { title: 'Designate interior shelter rooms and emergency lighting', detail: 'Identify ground-floor masonry rooms away from glass panes and keep charged lanterns, potable water, and first-aid kits accessible.' },
            'sa-cyclone-3': { title: 'Prune overhanging tree limbs along pickup lanes', detail: 'Work with municipal teams to inspect brittle branches near bus bays and feeder corridors ahead of storm season.' },
            'sa-cyclone-4': { title: 'Track official IMD RSMC & SDMA closure orders', detail: 'Disseminate only verified district collector suspension notices and confirm student headcounts before releasing buses.' },
          },
        },
      },
      household: {
        heat: {
          summary: 'Keep indoor spaces cool naturally, maintain safe hydration supplies, and plan errands or hospital visits around cooler morning and evening hours.',
          routeWarning: 'Local commuter links cross an illustrative urban heat corridor. Allow extra hydration and shade breaks when travelling with elders or children.',
          actions: {
            'hh-heat-1': { title: 'Maintain steady hydration and ORS supplies', detail: 'Keep safe drinking water and oral rehydration sachets accessible for elders, outdoor workers, and children during warm spells.' },
            'hh-heat-2': { title: 'Shade windows and ventilate after sunset', detail: 'Close sunlit curtains/shutters during midday peaks and open opposing windows at night or early morning to release trapped indoor heat.' },
            'hh-heat-3': { title: 'Shift midday travel outside peak solar hours', detail: 'Combine errands, clinic visits, and outdoor chores into cooler morning or late afternoon windows along exposed feeder corridors.' },
            'hh-heat-4': { title: 'Check in on older neighbours and outdoor staff', detail: 'Confirm that nearby elderly households have working fans, water access, and a nearby shaded clinic contact.' },
          },
        },
        flood: {
          summary: 'Prepare essential documents, understand local low-lying streets before heavy rain, and never equate a dry doorstep with a dry feeder road.',
          routeWarning: 'Even when a building is outside a reference flood zone, connecting feeder roads may cross low-lying basins. Avoid driving or walking through standing water.',
          actions: {
            'hh-flood-1': { title: 'Assemble a waterproof document and medicine pouch', detail: 'Keep copies of identification, prescriptions, emergency contacts, torch, and charged power bank in a dry upper shelf location.' },
            'hh-flood-2': { title: 'Identify alternate uphill routes to the nearest hospital', detail: 'Check which underpasses or low junctions tend to pond near your home so emergency trips do not depend on a single exposed feeder road.' },
            'hh-flood-3': { title: 'Keep balcony drains and street entry grates clear', detail: 'Clear household rainwater pipes regularly and report blocked municipal storm-drain grates through civic grievance channels.' },
            'hh-flood-4': { title: 'Follow official district advisories for movement', detail: 'Postpone non-essential travel during heavy-rain alerts; never cross moving or standing stormwater over submerged curbs.' },
          },
        },
        drought: {
          summary: 'Follow responsible household water-use habits, inspect plumbing for quiet leaks, and rely on official municipal water-supply bulletins.',
          routeWarning: 'Local supply corridors fall inside an illustrative dry-season deficit zone. Track municipal water-board schedule notices and store potable water safely.',
          actions: {
            'hh-drought-1': { title: 'Fix dripping taps, float valves, and cistern leaks', detail: 'Quiet tank overflows and worn washers can waste hundreds of litres daily during scarce dry months.' },
            'hh-drought-2': { title: 'Separate potable and non-potable household water', detail: 'Use covered, food-grade containers for drinking water and reuse clean rinse water for floor cleaning or plants where hygienic.' },
            'hh-drought-3': { title: 'Monitor official municipal supply timings', detail: 'Follow verified updates from the local municipal water board or civic helpline regarding maintenance shutdowns or tanker allocation.' },
          },
        },
        cyclone: {
          summary: 'Prepare a 72-hour essentials kit, reinforce windows and loose terrace items, stay indoors away from coastal surge zones, and monitor official IMD RSMC bulletins.',
          routeWarning: 'Access roads near coastal stretches or tall avenue trees can become blocked by debris or power lines during cyclonic winds. Plan shelter-in-place or early relocation.',
          actions: {
            'hh-cyclone-1': { title: 'Pack a 72-hour dry kit with torches, power banks & meds', detail: 'Store drinking water, dry rations, waterproof document pouches, battery torch, and essential medicines in an easily reachable grab bag.' },
            'hh-cyclone-2': { title: 'Clear balconies, terraces, and loose outdoor items', detail: 'Move flower pots, tin sheets, clothes racks, and unsecured tank covers indoors whenever a depression or cyclone watch is declared.' },
            'hh-cyclone-3': { title: 'Keep mobile phones charged and note official helplines', detail: 'Charge backup banks early and keep national emergency numbers (112 / 108) and local SDMA helpline saved offline.' },
            'hh-cyclone-4': { title: 'Avoid travel during landfall & fallen-wire aftermath', detail: 'Remain away from glass doors and never venture out immediately after the calm eye passes; avoid downed cables and submerged lanes.' },
          },
        },
      },
      municipal_planner: {
        heat: {
          summary: 'Focus planning audits on high-exposure public transit nodes, unshaded hospital/school queues, and collecting missing ward-level thermal sensor data.',
          routeWarning: 'Feeder corridors linking hospitals, civic hubs, or schools intersect illustrative heat zones. Prioritise shade trees, drinking-water kiosks, and transit shelter cooling.',
          actions: {
            'mp-heat-1': { title: 'Commission ward-level thermal & WBGT baseline audits', detail: 'Supplement airport/coastal station normals with mobile loggers inside dense commercial cores, industrial valleys, and school courtyards.' },
            'mp-heat-2': { title: 'Prioritise shaded pedestrian and ambulance feeder corridors', detail: 'Review tree canopy gaps, bus-shelter roofs, and public drinking-water points along exposed corridors serving KGH, stations, and schools.' },
            'mp-heat-3': { title: 'Audit readiness of cooling-centre candidates', detail: 'Confirm potable water supply, ventilation, backup power, and safe daytime access at designated community halls and shelters.' },
            'mp-heat-4': { title: 'Coordinate cool-roof pilots on municipal schools & clinics', detail: 'Track roof material inventories across public buildings to prioritise high-reflectance coatings ahead of pre-monsoon peaks.' },
          },
        },
        flood: {
          summary: 'Inspect stormwater culvert capacity, verify compound feeder-corridor bottlenecks around dry-site hospitals, and replace illustrative polygons with field GIS.',
          routeWarning: 'Compound exposure detected: critical facilities outside reference hazard zones rely on feeder corridors crossing potentially flood-exposed basins. Field GIS verification required.',
          actions: {
            'mp-flood-1': { title: 'Verify stormwater drainage & culvert GIS inventory', detail: 'Survey invert levels, drain bottlenecks, and railway underpass sumps to upgrade illustrative reference zones to verified hazard layers.' },
            'mp-flood-2': { title: 'Inspect potentially exposed hospital & relief access corridors', detail: 'Walk low-lying feeder segments connecting KGH, PHCs, and schools to verify storm-grate clearance and pre-position portable dewatering pumps.' },
            'mp-flood-3': { title: 'Pre-designate secondary high-ground detour routes', detail: 'Coordinate with traffic police and emergency ambulance services on alternate routing when low junction corridors receive heavy rainfall.' },
            'mp-flood-4': { title: 'Review official local flood-management resources', detail: 'Cross-check municipal SOPs against SDMA/CWC reservoir release thresholds and tidal outfall schedules before monsoon onset.' },
          },
        },
        drought: {
          summary: 'Link live reservoir telemetry to ward demand profiles, map tanker access bottlenecks, and reduce distribution loss in peri-urban uplands.',
          routeWarning: 'Fringe water-supply or tanker corridors fall inside illustrative deficit zones. Validate bulk delivery routing and peri-urban storage buffers.',
          actions: {
            'mp-drought-1': { title: 'Integrate live reservoir and borewell piezometer feeds', detail: 'Replace illustrative moisture indices with real municipal storage volumes and groundwater observation wells.' },
            'mp-drought-2': { title: 'Audit non-revenue water and distribution leaks', detail: 'Target main-line pressure drops and valve losses before dry-season demand peaks across tail-end wards.' },
            'mp-drought-3': { title: 'Validate tanker replenishment routes to fringe zones', detail: 'Confirm filling-point capacity, road clearance, and priority delivery sequencing for schools, PHCs, and upland habitations.' },
          },
        },
        cyclone: {
          summary: 'Coordinate early-warning shelters, pre-position tree-clearing crews along hospital feeder corridors, verify generator fuel stocks, and audit storm-surge coastal zones.',
          routeWarning: 'Primary civic and hospital feeder routes face windblown-debris or squall-flooding risk during active cyclone advisories. Pre-stage clearance teams and secondary detours.',
          actions: {
            'mp-cyclone-1': { title: 'Audit cyclone shelter readiness, generators & water reserves', detail: 'Verify structural shutters, potable water storage, sanitation, and 72-hour diesel reserves at designated public relief halls and hospitals.' },
            'mp-cyclone-2': { title: 'Pre-stage tree-clearing and power-isolation teams on lifelines', detail: 'Assign rapid-response crews to keep ambulance corridors to district hospitals clear of fallen poles and avenue trees.' },
            'mp-cyclone-3': { title: 'Coordinate coastal evacuation & storm-surge advisories', detail: 'Align municipal announcements with IMD RSMC New Delhi cone bulletins, fisheries warnings, and SDMA coastal shelter opening triggers.' },
            'mp-cyclone-4': { title: 'Upgrade rooftop telecom, VHF & solar backup resilience', detail: 'Ensure ward control rooms maintain battery/VHF radio redundancy if cellular towers lose grid power during severe wind gusts.' },
          },
        },
      },
    },
  },
  hi: {
    roleDescriptions: {
      school_admin: 'परिसर, कक्षाएँ, छात्र आवागमन मार्ग',
      household: 'घर की तैयारी, सुरक्षित पानी, पारिवारिक यात्रा',
      municipal_planner: 'नाले, संपर्क मार्ग, सार्वजनिक संपत्तियाँ',
    },
    guides: {
      school_admin: {
        heat: {
          summary: 'कक्षाओं में हवा के प्रवाह, सुरक्षित पेयजल, छायादार आगमन/प्रस्थान समय और धूप वाले छात्र मार्गों की पहचान पर ध्यान दें।',
          routeWarning: 'एक या अधिक विद्यालय संपर्क मार्ग संदर्भ ताप क्षेत्र से गुजरते हैं। दोपहर की छुट्टी व छायादार पिकअप बिंदु की समीक्षा करें।',
          actions: {
            'sa-heat-1': { title: 'पेयजल केंद्रों व रिफिल समय की जाँच करें', detail: 'दोपहर की अधिक माँग में हर हिस्से में छायादार नल, मटके या फ़िल्टर कूलर व स्वच्छ बैकअप भंडार सुनिश्चित करें।' },
            'sa-heat-2': { title: 'कक्षाओं का वेंटिलेशन व पंखे जाँचें', detail: 'क्रॉस-वेंटिलेशन, पश्चिमी खिड़कियों के पर्दे और ऊपरी मंज़िल के पंखों व बैकअप बिजली का परीक्षण करें।' },
            'sa-heat-3': { title: 'बाहरी खेल व प्रार्थना सभा का समय बदलें', detail: 'IMD की आधिकारिक लू चेतावनी जारी होने पर खेल व सभा सुबह 09:30 से पहले या कमरे के अंदर रखें।' },
            'sa-heat-4': { title: 'गर्म कक्षाओं व बस प्रतीक्षा बिंदुओं को चिह्नित करें', detail: 'टिन-छत वाले कमरों और बिना छाया वाले स्टॉप को पहचानकर छात्रों को हवादार अंदरूनी स्थान पर रोकें।' },
          },
        },
        flood: {
          summary: 'परिसर के नालों की सफाई, विद्युत उपकरणों की सुरक्षा और निचले रास्तों से गुजरने वाले छात्र मार्गों की जाँच को प्राथमिकता दें।',
          routeWarning: 'विद्यालय या संपर्क मार्ग उदाहरणात्मक निचले जल-निकासी क्षेत्र से गुजरते हैं। मानसून से पहले वैकल्पिक ऊँचे मार्ग तय करें।',
          actions: {
            'sa-flood-1': { title: 'छत के पाइप व आंगन के नाले साफ करें', detail: 'पत्तियाँ, गाद व मलबा हटाकर सड़क के मुख्य नाले से सही निकासी सुनिश्चित करें।' },
            'sa-flood-2': { title: 'ऊँचे स्थान पर वैकल्पिक पिकअप मार्ग तय करें', detail: 'निचले रेलवे अंडरपास व पुलों की जाँच कर अभिभावकों के साथ वैकल्पिक निकास बिंदु साझा करें।' },
            'sa-flood-3': { title: 'अभिलेख, रसायन व बिजली बोर्ड ऊँचे रखें', detail: 'महत्वपूर्ण रजिस्टर, राउटर और निचले सॉकेट को जलस्तर चिह्न से ऊपर सुरक्षित रखें।' },
            'sa-flood-4': { title: 'शीघ्र अवकाश सूचना प्रक्रिया तय करें', detail: 'अफवाहों के बजाय जिलाधिकारी/SDMA की आधिकारिक वर्षा-बंद घोषणाएँ ट्रैक करने हेतु एक समन्वयक नियुक्त करें।' },
          },
        },
        drought: {
          summary: 'स्वच्छ पेयजल भंडारण बनाए रखें, वर्षा-जल संचयन फ़िल्टर की जाँच करें और गर्मी में टैंकर पहुँच मार्ग की योजना रखें।',
          routeWarning: 'परिसर या जल-टैंकर मार्ग उदाहरणात्मक जल-कमी क्षेत्र में है। भीषण गर्मी से पहले बैकअप पेयजल आपूर्ति समय तय करें।',
          actions: {
            'sa-drought-1': { title: 'ऊपरी टंकियों व भूमिगत संप की जाँच करें', detail: 'टंकियाँ साफ करें, ढक्कन सील रखें और टपकते नल व फ्लश तुरंत ठीक करें।' },
            'sa-drought-2': { title: 'वर्षा-जल संचयन गड्ढों की सफाई करें', detail: 'मानसून से पहले फ़िल्टर मीडिया और डाइवर्टर साफ करें ताकि भूजल पुनर्भरण प्रभावी हो।' },
            'sa-drought-3': { title: 'नगर टैंकर बैकअप बिंदु सुनिश्चित करें', detail: 'बोरवेल घटने पर परिसर गेट व मार्ग से पेयजल टैंकर के आने की सुविधा सुनिश्चित करें।' },
          },
        },
        cyclone: {
          summary: 'चक्रवाती हवाओं से पहले छत, ढीले बोर्ड व कांच सुरक्षित करें, भीतरी आश्रय कक्ष तय करें और आधिकारिक बंद आदेशों का पालन करें।',
          routeWarning: 'तटीय या पेड़ों वाले विद्यालय मार्ग चक्रवात में मलबे से बाधित हो सकते हैं। शीघ्र छुट्टी व सुरक्षित पिकअप की पुष्टि करें।',
          actions: {
            'sa-cyclone-1': { title: 'छत की चादरें, टंकी ढक्कन व साइनबोर्ड बांधें', detail: 'अप्रैल–मई व अक्टूबर–दिसंबर चक्रवात सत्र से पहले सोलर पैनल, बोर्ड व अस्थायी शेड सुरक्षित करें।' },
            'sa-cyclone-2': { title: 'भीतरी आश्रय कक्ष व आपात लाइट तय करें', detail: 'कांच से दूर भूतल पक्के कमरे पहचानें और चार्ज लालटेन, पानी व प्राथमिक उपचार किट रखें।' },
            'sa-cyclone-3': { title: 'पिकअप मार्ग पर झुकी डालियाँ छंटवाएँ', detail: 'नगर टीमों के साथ बस बे और फीडर मार्गों के पास कमजोर शाखाओं की जाँच करें।' },
            'sa-cyclone-4': { title: 'IMD RSMC व SDMA बंद आदेशों का पालन करें', detail: 'केवल सत्यापित जिलाधिकारी सूचनाएँ साझा करें और बसें छोड़ने से पहले छात्र संख्या जाँचें।' },
          },
        },
      },
      household: {
        heat: {
          summary: 'घर को प्राकृतिक रूप से ठंडा रखें, पर्याप्त पानी व ORS उपलब्ध रखें और बाहर के काम सुबह या शाम में करें।',
          routeWarning: 'स्थानीय यात्रा मार्ग उदाहरणात्मक ताप क्षेत्र से गुजरते हैं। बुजुर्गों व बच्चों के साथ पानी व छाया विराम रखें।',
          actions: {
            'hh-heat-1': { title: 'पेयजल और ORS की नियमित व्यवस्था रखें', detail: 'गर्मी के दिनों में बुजुर्गों, बच्चों व बाहर काम करने वालों के लिए सुरक्षित पानी व ORS पास रखें।' },
            'hh-heat-2': { title: 'खिड़कियों पर छाया करें व रात में हवा लें', detail: 'दोपहर में धूप वाले पर्दे बंद रखें और सुबह/शाम आमने-सामने की खिड़कियाँ खोलकर घर ठंडा करें।' },
            'hh-heat-3': { title: 'दोपहर की यात्रा ठंडे घंटों में बदलें', detail: 'खरीदारी, क्लिनिक और बाहरी कार्य सुबह या देर शाम को निपटाएँ।' },
            'hh-heat-4': { title: 'बुजुर्ग पड़ोसियों का हालचाल लें', detail: 'जाँचें कि उनके पास पंखा, पीने का पानी और नजदीकी क्लिनिक संपर्क उपलब्ध है।' },
          },
        },
        flood: {
          summary: 'आवश्यक दस्तावेज़ सुरक्षित रखें, निचले मार्ग पहचानें और सूखे दरवाजे को सूखी सड़क न समझें।',
          routeWarning: 'भवन क्षेत्र के बाहर होने पर भी संपर्क सड़कें जलभराव क्षेत्र से गुजर सकती हैं। खड़े पानी में पैदल या वाहन न ले जाएँ।',
          actions: {
            'hh-flood-1': { title: 'वाटरप्रूफ दस्तावेज़ व दवा पाउच तैयार रखें', detail: 'पहचान पत्र, पर्चे, संपर्क नंबर, टॉर्च और चार्ज पावर बैंक ऊँची सूखी जगह रखें।' },
            'hh-flood-2': { title: 'अस्पताल जाने का वैकल्पिक ऊँचा मार्ग पहचानें', detail: 'पास के जलभराव वाले अंडरपास व चौराहों को चिह्नित कर वैकल्पिक मार्ग जान लें।' },
            'hh-flood-3': { title: 'बालकनी व सड़क जाली साफ रखें', detail: 'बरसाती पाइप साफ रखें और बंद नगर नालियों की सूचना नागरिक हेल्पलाइन पर दें।' },
            'hh-flood-4': { title: 'आवागमन पर आधिकारिक सलाह मानें', detail: 'भारी बारिश में गैर-जरूरी यात्रा टालें और बहते या रुके पानी को पार न करें।' },
          },
        },
        drought: {
          summary: 'जिम्मेदार जल उपयोग अपनाएँ, छोटे रिसाव जाँचें और आधिकारिक जलापूर्ति बुलेटिन पर नज़र रखें।',
          routeWarning: 'स्थानीय आपूर्ति मार्ग उदाहरणात्मक कमी क्षेत्र में हैं। नगर जल बोर्ड की समय-सारणी पर नज़र रखें।',
          actions: {
            'hh-drought-1': { title: 'टपकते नल, फ्लोट वाल्व व सिस्टर्न ठीक करें', detail: 'सूखे महीनों में छोटे रिसाव प्रतिदिन सैकड़ों लीटर पानी बर्बाद कर सकते हैं।' },
            'hh-drought-2': { title: 'पीने और अन्य उपयोग के पानी को अलग रखें', detail: 'पीने का पानी ढके स्वच्छ बर्तन में रखें और साफ धुलाई का पानी पौधों/सफाई में पुनः उपयोग करें।' },
            'hh-drought-3': { title: 'आधिकारिक जलापूर्ति समय की निगरानी करें', detail: 'रखरखाव कटौती या टैंकर आवंटन हेतु नगर जल बोर्ड की सत्यापित सूचनाएँ देखें।' },
          },
        },
        cyclone: {
          summary: '72 घंटे की आपात किट रखें, खिड़कियाँ व छत का सामान सुरक्षित करें और आधिकारिक IMD RSMC बुलेटिन देखते रहें।',
          routeWarning: 'तटीय व पेड़-कतार वाले मार्ग मलबे या बिजली के तारों से अवरुद्ध हो सकते हैं। घर में रहें या समय से पहले सुरक्षित स्थान जाएँ।',
          actions: {
            'hh-cyclone-1': { title: 'टॉर्च, पावर बैंक व दवाओं की 72 घंटे किट तैयार करें', detail: 'पेयजल, सूखा राशन, वाटरप्रूफ दस्तावेज़, बैटरी टॉर्च और जरूरी दवाएँ आसान बैग में रखें।' },
            'hh-cyclone-2': { title: 'बालकनी व छत की ढीली वस्तुएँ अंदर रखें', detail: 'गमले, टिन, कपड़े के स्टैंड व टंकी के ढक्कन चक्रवात निगरानी शुरू होते ही हटा लें।' },
            'hh-cyclone-3': { title: 'फोन चार्ज रखें व हेल्पलाइन नंबर लिख लें', detail: 'पावर बैंक चार्ज करें और 112 / 108 व स्थानीय SDMA नंबर ऑफ़लाइन सहेजें।' },
            'hh-cyclone-4': { title: 'लैंडफॉल व गिरे तारों के बाद बाहर न निकलें', detail: 'कांच के दरवाजों से दूर रहें और शांत केंद्र गुजरने के तुरंत बाद बाहर न जाएं।' },
          },
        },
      },
      municipal_planner: {
        heat: {
          summary: 'अधिक जोखिम वाले ट्रांजिट हब, बिना छाया वाले अस्पताल/स्कूल कतारों और वार्ड-स्तरीय तापमान सेंसर अंतर पर ध्यान दें।',
          routeWarning: 'अस्पतालों व विद्यालयों को जोड़ने वाले मार्ग ताप क्षेत्रों से गुजरते हैं। छायादार पेड़, पेयजल कियोस्क व शेल्टर ठंडक को प्राथमिकता दें।',
          actions: {
            'mp-heat-1': { title: 'वार्ड-स्तरीय थर्मल व WBGT ऑडिट कराएँ', detail: 'घने बाजारों, औद्योगिक क्षेत्रों और विद्यालय प्रांगणों में मोबाइल लॉगर से स्टेशन डेटा पूरक करें।' },
            'mp-heat-2': { title: 'छायादार पैदल व एम्बुलेंस मार्ग प्राथमिकता दें', detail: 'अस्पतालों, स्टेशनों और स्कूलों तक जाने वाले मार्गों पर पेड़, बस शेड व पानी बिंदुओं की जाँच करें।' },
            'mp-heat-3': { title: 'शीतलन केंद्रों की तत्परता जाँचें', detail: 'सामुदायिक भवनों में पेयजल, वेंटिलेशन, बैकअप बिजली व सुरक्षित दिन-समय प्रवेश की पुष्टि करें।' },
            'mp-heat-4': { title: 'नगर स्कूलों व क्लिनिक पर कूल-रूफ पायलट करें', detail: 'उच्च-परावर्तन कोटिंग की प्राथमिकता के लिए सार्वजनिक भवनों की छत सूची तैयार करें।' },
          },
        },
        flood: {
          summary: 'बरसाती नालों की क्षमता जाँचें, सूखे अस्पतालों के पास मार्ग अवरोध पहचानें और फील्ड GIS से बहुभुज अद्यतन करें।',
          routeWarning: 'संयुक्त जोखिम मिला: संदर्भ क्षेत्र से बाहर के महत्वपूर्ण केंद्र संभावित बाढ़-प्रभावित मार्गों पर निर्भर हैं। फील्ड GIS जाँच आवश्यक है।',
          actions: {
            'mp-flood-1': { title: 'स्टॉर्म ड्रेन व कल्वर्ट GIS सूची सत्यापित करें', detail: 'इनवर्ट लेवल व अंडरपास संप का सर्वे कर उदाहरणात्मक क्षेत्रों को सत्यापित परतों में बदलें।' },
            'mp-flood-2': { title: 'अस्पताल व राहत पहुँच मार्गों का निरीक्षण करें', detail: 'प्रमुख अस्पतालों, PHC व स्कूलों को जोड़ने वाले निचले मार्गों पर जाली सफाई व पंप तैनाती जाँचें।' },
            'mp-flood-3': { title: 'ऊँचे वैकल्पिक डिटूर मार्ग पहले से तय करें', detail: 'भारी बारिश में यातायात पुलिस व एम्बुलेंस सेवाओं के साथ वैकल्पिक मार्गों का समन्वय करें।' },
            'mp-flood-4': { title: 'आधिकारिक बाढ़ प्रबंधन संसाधनों की समीक्षा करें', detail: 'मानसून पूर्व SDMA/CWC जलाशय छोड़ने की सीमा व ज्वारीय निकासी समय जाँचें।' },
          },
        },
        drought: {
          summary: 'लाइव जलाशय डेटा को वार्ड माँग से जोड़ें, टैंकर अवरोध पहचानें और बाहरी क्षेत्रों में वितरण रिसाव घटाएँ।',
          routeWarning: 'बाहरी जल आपूर्ति व टैंकर मार्ग उदाहरणात्मक कमी क्षेत्रों में आते हैं। थोक वितरण मार्ग व भंडारण बफर जाँचें।',
          actions: {
            'mp-drought-1': { title: 'लाइव जलाशय व बोरवेल पीजोमीटर फ़ीड जोड़ें', detail: 'उदाहरणात्मक नमी सूचकांकों को वास्तविक भंडारण व भूजल कुओं से बदलें।' },
            'mp-drought-2': { title: 'जल हानि व वितरण रिसाव ऑडिट करें', detail: 'सूखे की माँग से पहले मुख्य लाइन दबाव कमी और वाल्व रिसाव दूर करें।' },
            'mp-drought-3': { title: 'बाहरी क्षेत्रों के लिए टैंकर मार्ग सत्यापित करें', detail: 'विद्यालयों, PHC व ऊँचे इलाकों के लिए भरने की क्षमता व सड़क सुगमता की पुष्टि करें।' },
          },
        },
        cyclone: {
          summary: 'पूर्व-चेतावनी आश्रय समन्वयित करें, अस्पताल मार्गों पर वृक्ष-हटाओ दल तैनात रखें और जनरेटर ईंधन व तटीय क्षेत्र ऑडिट करें।',
          routeWarning: 'सक्रिय चक्रवात सलाह में मुख्य नागरिक व अस्पताल मार्ग मलबे या जलभराव से बाधित हो सकते हैं। निकासी दल पहले से तैनात करें।',
          actions: {
            'mp-cyclone-1': { title: 'चक्रवात आश्रय, जनरेटर व जल भंडार ऑडिट करें', detail: 'निर्धारित राहत भवनों व अस्पतालों में शटर, पेयजल, स्वच्छता व 72 घंटे डीज़ल जाँचें।' },
            'mp-cyclone-2': { title: 'जीवनरेखा मार्गों पर वृक्ष-हटाओ दल तैयार रखें', detail: 'जिला अस्पतालों के एम्बुलेंस मार्गों से गिरे खंभे व पेड़ हटाने हेतु त्वरित दल नियुक्त करें।' },
            'mp-cyclone-3': { title: 'तटीय निकासी व स्टॉर्म सर्ज सलाह समन्वयित करें', detail: 'नगर सूचनाओं को IMD RSMC नई दिल्ली बुलेटिन, मत्स्य चेतावनी व SDMA संकेतों के साथ मिलाएँ।' },
            'mp-cyclone-4': { title: 'टेलीकॉम, VHF व सौर बैकअप मजबूती बढ़ाएँ', detail: 'बिजली व मोबाइल टावर बंद होने पर वार्ड नियंत्रण कक्षों में बैटरी/VHF रेडियो बैकअप सुनिश्चित करें।' },
          },
        },
      },
    },
  },
  te: {
    roleDescriptions: {
      school_admin: 'పాఠశాల ప్రాంగణం, తరగతి గదులు, విద్యార్థుల మార్గాలు',
      household: 'ఇంటి సిద్ధత, సురక్షిత నీరు, కుటుంబ ప్రయాణం',
      municipal_planner: 'మురుగు కాలువలు, రహదారి మార్గాలు, ప్రజా ఆస్తులు',
    },
    guides: {
      school_admin: {
        heat: { summary: 'తరగతి గదుల్లో గాలి ప్రవాహం, సురక్షిత తాగునీరు, నీడలో రాకపోకల సమయాలు మరియు ఎండ తీవ్రమైన విద్యార్థి మార్గాలపై దృష్టి పెట్టండి.', routeWarning: 'ఒకటి లేదా అంతకంటే ఎక్కువ పాఠశాల మార్గాలు వేడి జోన్‌ను దాటుతున్నాయి. మధ్యాహ్న విడిచిపెట్టే సమయాలు, నీడ ఉన్న పికప్ పాయింట్లను సమీక్షించండి.', actions: { 'sa-heat-1': { title: 'తాగునీటి కేంద్రాలను తనిఖీ చేయండి', detail: 'మధ్యాహ్న అవసరాల కోసం ప్రతి విభాగంలో నీడ ఉన్న కుళాయిలు, కూలర్లు & బ్యాకప్ నిల్వ ఉంచండి.' }, 'sa-heat-2': { title: 'వెంటిలేషన్ మరియు ఫ్యాన్లను పరిశీలించండి', detail: 'కిటికీల కర్టెన్లు, క్రాస్-వెంటిలేషన్ మరియు పై అంతస్తు ఫ్యాన్ల పనితీరును పరీక్షించండి.' }, 'sa-heat-3': { title: 'బహిరంగ క్రీడలు & ప్రార్థనల సమయం మార్చండి', detail: 'IMD వేడి హెచ్చరికలు ఉన్నప్పుడు ఉదయం 09:30 లోపు లేదా లోపల నిర్వహించండి.' }, 'sa-heat-4': { title: 'అధిక వేడి తరగతులను & బస్ స్టాప్‌లను గుర్తించండి', detail: 'రేకుల పైకప్పు గదులు మరియు నీడ లేని వేచి ఉండే ప్రదేశాలను గుర్తించి విద్యార్థులను లోపల ఉంచండి.' } } },
        flood: { summary: 'క్యాంపస్ డ్రైనేజీ శుభ్రత, విద్యుత్ భద్రత మరియు లోతట్టు రహదారుల పరిశీలనకు ప్రాధాన్యత ఇవ్వండి.', routeWarning: 'పాఠశాల అనుసంధాన మార్గాలు లోతట్టు డ్రైనేజీ బేసిన్‌ను దాటుతున్నాయి. వర్షాకాలం ముందు ప్రత్యామ్నాయ ఎత్తైన మార్గాలు నిర్ణయించండి.', actions: { 'sa-flood-1': { title: 'పైకప్పు పైపులు & డ్రైన్లు శుభ్రం చేయండి', detail: 'ఆకులు, మట్టి మరియు చెత్త తొలగించి వీధి డ్రైన్లకు సజావుగా ప్రవాహం ఉండేలా చూడండి.' }, 'sa-flood-2': { title: 'ప్రత్యామ్నాయ ఎత్తైన పికప్ మార్గాలు సిద్ధం చేయండి', detail: 'అండర్‌పాస్‌లు & వంతెనలను తనిఖీ చేసి తల్లిదండ్రులతో సురక్షిత పికప్ పాయింట్లను పంచుకోండి.' }, 'sa-flood-3': { title: 'రికార్డులు, ల్యాబ్ రసాయనాలు ఎత్తులో ఉంచండి', detail: 'ముఖ్యమైన ఫైళ్లు, రౌటర్లు & సాకెట్లను వరద స్థాయికి పైన భద్రపరచండి.' }, 'sa-flood-4': { title: 'ముందస్తు సెలవు సమాచార విధానం ఖరారు చేయండి', detail: 'వదంతులను కాకుండా అధికారిక SDMA / కలెక్టర్ ప్రకటనలను ట్రాక్ చేయడానికి సమన్వయకర్తను నియమించండి.' } } },
        drought: { summary: 'తాగునీటి నిల్వలను శుభ్రంగా ఉంచండి, వర్షపు నీటి సంరక్షణ ఫిల్టర్లను తనిఖీ చేయండి మరియు ట్యాంకర్ ప్రణాళిక సిద్ధం చేయండి.', routeWarning: 'సదుపాయం లేదా ట్యాంకర్ మార్గం నీటి కొరత జోన్‌లో ఉంది. వేసవికి ముందే బ్యాకప్ నీటి సరఫరా ఖరారు చేయండి.', actions: { 'sa-drought-1': { title: 'ఓవర్‌హెడ్ ట్యాంకులు & సంప్‌లను తనిఖీ చేయండి', detail: 'ట్యాంకులను శుభ్రం చేసి, మూతలు మూసి, లీకయ్యే కుళాయిలను వెంటనే మరమ్మతు చేయండి.' }, 'sa-drought-2': { title: 'వర్షపు నీటి రీఛార్జ్ గుంటలను సిద్ధం చేయండి', detail: 'వర్షాలకు ముందే ఫిల్టర్ మీడియా & ఫస్ట్-ఫ్లష్ డైవర్టర్లను శుభ్రం చేయండి.' }, 'sa-drought-3': { title: 'మున్సిపల్ ట్యాంకర్ పాయింట్‌ను నిర్ధారించండి', detail: 'బోర్‌వెల్ తగ్గితే ట్యాంకర్ వాహనం ప్రవేశించేందుకు గేట్ మార్గాన్ని సిద్ధంగా ఉంచండి.' } } },
        cyclone: { summary: 'తుఫాను గాలులకు ముందే పైకప్పులు, బోర్డులు & అద్దాలను భద్రపరచి, సురక్షిత లోపలి గదులను సిద్ధం చేసి అధికారిక ఆదేశాలను పాటించండి.', routeWarning: 'తీర లేదా చెట్ల వరుస ఉన్న పాఠశాల మార్గాలు శిథిలాలతో మూసుకుపోవచ్చు. ముందస్తు సెలవు & పికప్ పాయింట్లను నిర్ధారించండి.', actions: { 'sa-cyclone-1': { title: 'పైకప్పు షీట్లు, ట్యాంక్ మూతలు & బోర్డులు బిగించండి', detail: 'తుఫాను సీజన్లకు ముందే సోలార్ ప్యానెల్స్ మరియు తాత్కాలిక షెడ్లను భద్రపరచండి.' }, 'sa-cyclone-2': { title: 'లోపలి ఆశ్రయ గదులు & అత్యవసర లైట్లు సిద్ధం చేయండి', detail: 'అద్దాలకు దూరంగా ఉన్న పక్కా గదులలో నీరు, టార్చ్ & ప్రథమ చికిత్స కిట్లు ఉంచండి.' }, 'sa-cyclone-3': { title: 'పికప్ మార్గాలలో బలహీన కొమ్మలను కత్తిరించండి', detail: 'మున్సిపల్ బృందాలతో కలిసి బస్ బేల వద్ద ప్రమాదకర చెట్ల కొమ్మలను తొలగించండి.' }, 'sa-cyclone-4': { title: 'IMD RSMC & SDMA సెలవు ఆదేశాలను పాటించండి', detail: 'ధృవీకరించిన అధికారిక ప్రకటనలనే పంచుకోండి; బస్సులను పంపే ముందు విద్యార్థుల సంఖ్యను నిర్ధారించండి.' } } },
      },
      household: {
        heat: { summary: 'ఇంటిని సహజంగా చల్లగా ఉంచుకోండి, నీరు/ORS అందుబాటులో ఉంచి ఉదయం లేదా సాయంత్రం మాత్రమే బయటి పనులు చేయండి.', routeWarning: 'స్థానిక ప్రయాణ మార్గాలు వేడి కారిడార్‌ను దాటుతున్నాయి. పెద్దలు/పిల్లలతో నీరు & నీడ విరామాలు తీసుకోండి.', actions: { 'hh-heat-1': { title: 'తాగునీరు మరియు ORS నిల్వ ఉంచండి', detail: 'వృద్ధులు, పిల్లలు & బయటి కార్మికుల కోసం ఎల్లప్పుడూ సురక్షిత నీరు & ORS ఉంచండి.' }, 'hh-heat-2': { title: 'మధ్యాహ్నం కర్టెన్లు మూసి, రాత్రి గాలి రానివ్వండి', detail: 'ఎండ సమయంలో కిటికీలు మూసి, సూర్యాస్తమయం తర్వాత ఎదురుగా ఉండే కిటికీలు తెరవండి.' }, 'hh-heat-3': { title: 'మధ్యాహ్న ప్రయాణాలను తగ్గించండి', detail: 'ఆసుపత్రి పనులు మరియు షాపింగ్ ఉదయం లేదా సాయంత్రం చల్లని వేళల్లో పూర్తి చేయండి.' }, 'hh-heat-4': { title: 'వృద్ధ పొరుగువారిని పరామర్శించండి', detail: 'వారి వద్ద ఫ్యాన్లు, నీరు మరియు సమీప క్లినిక్ నంబర్ ఉందో లేదో చూడండి.' } } },
        flood: { summary: 'ముఖ్య పత్రాలు సిద్ధం చేయండి, లోతట్టు వీధులను తెలుసుకోండి మరియు నిలబడి ఉన్న నీటిలో ప్రయాణించవద్దు.', routeWarning: 'ఇల్లు జోన్ వెలుపల ఉన్నా రహదారులు మునిగిపోవచ్చు. నిలబడిన లేదా ప్రవహించే నీటిని దాటవద్దు.', actions: { 'hh-flood-1': { title: 'వాటర్‌ప్రూఫ్ డాక్యుమెంట్లు & మందుల పౌచ్ ఉంచండి', detail: 'గుర్తింపు పత్రాలు, ప్రిస్క్రిప్షన్లు, టార్చ్ & పవర్ బ్యాంక్ ఎత్తైన ప్రదేశంలో ఉంచండి.' }, 'hh-flood-2': { title: 'ఆసుపత్రికి ప్రత్యామ్నాయ ఎత్తైన మార్గాన్ని తెలుసుకోండి', detail: 'నీరు నిలిచే అండర్‌పాస్‌లను తప్పించుకునే సురక్షిత దారులను ముందే గుర్తించండి.' }, 'hh-flood-3': { title: 'బాల్కనీ & వీధి డ్రైన్ గ్రిల్‌లను శుభ్రంగా ఉంచండి', detail: 'పైపులను శుభ్రం చేసి, మూసుకున్న డ్రైన్లను పౌర హెల్ప్‌లైన్‌లో నివేదించండి.' }, 'hh-flood-4': { title: 'ప్రయాణంపై అధికారిక సూచనలు పాటించండి', detail: 'భారీ వర్షపు హెచ్చరికల్లో అనవసర ప్రయాణం వాయిదా వేయండి.' } } },
        drought: { summary: 'బాధ్యతాయుత నీటి వినియోగాన్ని పాటించండి, లీకేజీలను తనిఖీ చేసి అధికారిక సరఫరా సమయాలను అనుసరించండి.', routeWarning: 'స్థానిక సరఫరా మార్గాలు కొరత జోన్‌లో ఉన్నాయి. మున్సిపల్ ట్యాంకర్/సరఫరా నోటీసులను గమనించండి.', actions: { 'hh-drought-1': { title: 'లీకయ్యే కుళాయిలు & వాల్వ్‌లను మరమ్మతు చేయండి', detail: 'చిన్న లీకేజీలు వేసవిలో రోజూ వందల లీటర్ల నీటిని వృథా చేస్తాయి.' }, 'hh-drought-2': { title: 'తాగునీరు మరియు ఇతర నీటిని వేరు చేయండి', detail: 'తాగునీటిని మూత ఉన్న పాత్రల్లో నిల్వ చేసి శుభ్రమైన నీటిని మొక్కలకు/శుభ్రతకు తిరిగి వాడండి.' }, 'hh-drought-3': { title: 'మున్సిపల్ సరఫరా సమయాలను గమనించండి', detail: 'మరమ్మతులు లేదా ట్యాంకర్ షెడ్యూల్ కోసం అధికారిక నీటి బోర్డు అప్‌డేట్లను అనుసరించండి.' } } },
        cyclone: { summary: '72 గంటల అత్యవసర కిట్ సిద్ధం చేయండి, కిటికీలు & బాల్కనీ వస్తువులను భద్రపరచి IMD RSMC బులెటిన్‌లను గమనించండి.', routeWarning: 'తీర మరియు చెట్ల మార్గాలు శిథిలాలు లేదా విద్యుత్ తీగలతో మూసుకుపోవచ్చు.', actions: { 'hh-cyclone-1': { title: '72 గంటల అత్యవసర కిట్ సిద్ధం చేయండి', detail: 'తాగునీరు, పొడి ఆహారం, పత్రాలు, టార్చ్, పవర్ బ్యాంక్ & మందులు బ్యాగ్‌లో ఉంచండి.' }, 'hh-cyclone-2': { title: 'బాల్కనీ & టెర్రస్ వస్తువులను లోపలికి తీసుకెళ్లండి', detail: 'తుఫాను నిఘా ప్రారంభమైన వెంటనే పూల కుండీలు, రేకులు & వదులైన వస్తువులను తీసేయండి.' }, 'hh-cyclone-3': { title: 'ఫోన్ ఛార్జ్ చేసి హెల్ప్‌లైన్ నంబర్లు సేవ్ చేయండి', detail: '112 / 108 మరియు స్థానిక SDMA నంబర్లను ఆఫ్‌లైన్‌లో రాసుకోండి.' }, 'hh-cyclone-4': { title: 'ల్యాండ్‌ఫాల్ & తీగలు తెగిన తర్వాత బయటకు వెళ్లకండి', detail: 'అద్దాల తలుపులకు దూరంగా ఉండి, నిశ్శబ్ద కేంద్రం దాటిన వెంటనే బయటకు రావద్దు.' } } },
      },
      municipal_planner: {
        heat: { summary: 'రద్దీ రవాణా కేంద్రాలు, నీడ లేని ఆసుపత్రి/పాఠశాల క్యూలు మరియు వార్డు స్థాయి ఉష్ణ సెన్సార్ లోపాలపై దృష్టి పెట్టండి.', routeWarning: 'ఆసుపత్రులు & పాఠశాలల మార్గాలు వేడి జోన్లను దాటుతున్నాయి. నీడ చెట్లు & తాగునీటి కియోస్క్‌లకు ప్రాధాన్యత ఇవ్వండి.', actions: { 'mp-heat-1': { title: 'వార్డు స్థాయి థర్మల్ & WBGT ఆడిట్లు నిర్వహించండి', detail: 'వాణిజ్య మరియు పారిశ్రామిక ప్రాంతాల్లో మొబైల్ లాగర్లతో డేటాను పూర్తి చేయండి.' }, 'mp-heat-2': { title: 'నీడ ఉన్న నడక & అంబులెన్స్ మార్గాలకు ప్రాధాన్యత', detail: 'ఆసుపత్రులు మరియు స్టేషన్లకు వెళ్లే మార్గాల్లో చెట్ల నీడ & నీటి పాయింట్లను తనిఖీ చేయండి.' }, 'mp-heat-3': { title: 'కూలింగ్ సెంటర్ల సిద్ధతను తనిఖీ చేయండి', detail: 'కమ్యూనిటీ హాళ్లలో నీరు, వెంటిలేషన్ & బ్యాకప్ విద్యుత్‌ను నిర్ధారించండి.' }, 'mp-heat-4': { title: 'పాఠశాలలు & క్లినిక్‌లలో కూల్-రూఫ్ పైలట్లు', detail: 'రిఫ్లెక్టివ్ కోటింగ్‌ల కోసం ప్రభుత్వ భవనాల పైకప్పు జాబితాను సిద్ధం చేయండి.' } } },
        flood: { summary: 'డ్రైనేజీ సామర్థ్యాన్ని తనిఖీ చేసి, పొడి ఆసుపత్రుల రహదారి అడ్డంకులను గుర్తించి ఫీల్డ్ GIS తో అప్‌డేట్ చేయండి.', routeWarning: 'ఉమ్మడి ప్రభావం గుర్తించబడింది: జోన్ వెలుపలి కేంద్రాలు వరద ప్రభావిత మార్గాలపై ఆధారపడతాయి. ఫీల్డ్ GIS అవసరం.', actions: { 'mp-flood-1': { title: 'డ్రైనేజీ & కల్వర్ట్ GIS జాబితాను ధృవీకరించండి', detail: 'నమూనా ప్రాంతాలను నిజమైన డ్రైనేజీ సర్వేలతో అప్‌గ్రేడ్ చేయండి.' }, 'mp-flood-2': { title: 'ఆసుపత్రి & సహాయ మార్గాలను తనిఖీ చేయండి', detail: 'గ్రిల్స్ శుభ్రం చేసి పోర్టబుల్ పంపులను ముందే సిద్ధం చేయండి.' }, 'mp-flood-3': { title: 'ప్రత్యామ్నాయ ఎత్తైన డైవర్షన్ మార్గాలు నిర్ణయించండి', detail: 'ట్రాఫిక్ పోలీసులతో మరియు అంబులెన్స్ సేవలతో సమన్వయం చేయండి.' }, 'mp-flood-4': { title: 'అధికారిక వరద నిర్వహణ వనరులను సమీక్షించండి', detail: 'SDMA/CWC రిజర్వాయర్ విడుదల పరిమితులు మరియు టైడల్ షెడ్యూళ్లను తనిఖీ చేయండి.' } } },
        drought: { summary: 'రిజర్వాయర్ డేటాను వార్డు డిమాండ్‌తో అనుసంధానించి, ట్యాంకర్ అడ్డంకులను గుర్తించి నీటి వృథాను తగ్గించండి.', routeWarning: 'సరఫరా & ట్యాంకర్ మార్గాలు కొరత జోన్లలో ఉన్నాయి. బల్క్ డెలివరీ రూటింగ్‌ను ధృవీకరించండి.', actions: { 'mp-drought-1': { title: 'లైవ్ రిజర్వాయర్ & బోర్‌వెల్ డేటాను కలపండి', detail: 'నమూనా సూచికలను నిజమైన నీటి నిల్వలతో భర్తీ చేయండి.' }, 'mp-drought-2': { title: 'నీటి నష్టం మరియు లీకేజీ ఆడిట్ చేయండి', detail: 'వేసవికి ముందే ప్రధాన పైప్‌లైన్ ఒత్తిడి తగ్గుదలలను సరిచేయండి.' }, 'mp-drought-3': { title: 'శివారు ప్రాంతాలకు ట్యాంకర్ మార్గాలను నిర్ధారించండి', detail: 'పాఠశాలలు మరియు PHC లకు నింపే సామర్థ్యం & రహదారి క్లియరెన్స్ నిర్ధారించండి.' } } },
        cyclone: { summary: 'ఆశ్రయాలను సమన్వయం చేసి, ఆసుపత్రి మార్గాలలో చెట్ల తొలగింపు బృందాలను ఉంచి, జనరేటర్ ఇంధనాన్ని తనిఖీ చేయండి.', routeWarning: 'తుఫాను సమయంలో ముఖ్య ఆసుపత్రి మార్గాలు శిథిలాలతో మూసుకుపోయే అవకాశం ఉంది. క్లియరెన్స్ బృందాలను సిద్ధం చేయండి.', actions: { 'mp-cyclone-1': { title: 'ఆశ్రయాలు, జనరేటర్లు & నీటి నిల్వలను ఆడిట్ చేయండి', detail: 'షట్టర్లు, తాగునీరు & 72 గంటల డీజిల్ నిల్వలను నిర్ధారించండి.' }, 'mp-cyclone-2': { title: 'లైఫ్‌లైన్ మార్గాలపై చెట్ల తొలగింపు బృందాలను ఉంచండి', detail: 'ఆసుపత్రి మార్గాలను తక్షణమే తెరవడానికి రాపిడ్ రెస్పాన్స్ బృందాలను నియమించండి.' }, 'mp-cyclone-3': { title: 'తీర తరలింపు & స్టార్మ్ సర్జ్ సూచనల సమన్వయం', detail: 'IMD RSMC న్యూఢిల్లీ మరియు SDMA హెచ్చరికలతో ప్రకటనలను అనుసంధానించండి.' }, 'mp-cyclone-4': { title: 'టెలికాం, VHF & సోలార్ బ్యాకప్‌ను బలోపేతం చేయండి', detail: 'సెల్‌ఫోన్ టవర్లు ఆగినా వార్డు కంట్రోల్ రూమ్‌లలో VHF రేడియో సిద్ధంగా ఉంచండి.' } } },
      },
    },
  },
  ta: {
    roleDescriptions: {
      school_admin: 'வளாகங்கள், வகுப்பறைகள், மாணவர் பாதைகள்',
      household: 'வீட்டுத் தயார்நிலை, பாதுகாப்பான நீர், குடும்பப் பயணம்',
      municipal_planner: 'வடிகால்கள், அணுகல் சாலைகள், பொதுச் சொத்துகள்',
    },
    guides: {
      school_admin: {
        heat: { summary: 'வகுப்பறை காற்றோட்டம், குடிநீர், நிழலான வருகை/வெளியேற்ற நேரங்கள் மற்றும் வெப்பப் பாதைகளில் கவனம் செலுத்துங்கள்.', routeWarning: 'பள்ளி அணுகல் பாதைகள் வெப்ப மண்டலத்தை கடக்கின்றன. மதியம் வெளியேற்ற நேரத்தை மாற்றவும்.', actions: { 'sa-heat-1': { title: 'குடிநீர் நிலையங்களைத் தணிக்கை செய்யவும்', detail: 'மதிய தேவைக்காக நிழலான குடிநீர் மற்றும் காப்பு சேமிப்பை உறுதிசெய்யவும்.' }, 'sa-heat-2': { title: 'காற்றோட்டம் மற்றும் மின்விசிறிகளைச் சரிபார்க்கவும்', detail: 'ஜன்னல் திரைச்சீலைகள் மற்றும் மேல் தள மின்விசிறிகளைச் சோதிக்கவும்.' }, 'sa-heat-3': { title: 'வெளிப்புற விளையாட்டு மற்றும் கூட்டம் மாற்றவும்', detail: 'IMD எச்சரிக்கையின்போது காலை 09:30 முன் அல்லது உள்ளரங்கில் நடத்தவும்.' }, 'sa-heat-4': { title: 'வெப்பமான வகுப்பறைகளை அடையாளம் காணவும்', detail: 'தகரக் கூரை அறைகள் மற்றும் நிழலில்லாத பேருந்து நிறுத்தங்களைக் குறிக்கவும்.' } } },
        flood: { summary: 'வளாக வடிகால் சுத்தம், மின் பாதுகாப்பு மற்றும் தாழ்வான சாலைகளைச் சரிபார்ப்பதில் முன்னுரிமை அளிக்கவும்.', routeWarning: 'பள்ளி பாதைகள் தாழ்வான வடிகால் பகுதியை கடக்கின்றன. மாற்று உயரமான பாதைகளைத் திட்டமிடவும்.', actions: { 'sa-flood-1': { title: 'கூரை குழாய்கள் மற்றும் வடிகால்களைச் சுத்தம் செய்யவும்', detail: 'இலைகள், சகதியை அகற்றி தெரு வடிகால் இணைப்பைச் சரிபார்க்கவும்.' }, 'sa-flood-2': { title: 'மாற்று உயரமான பிக்கப் பாதைகளைத் திட்டமிடவும்', detail: 'சுரங்கப்பாதைகளைத் தவிர்த்து பெற்றோருடன் மாற்று இடங்களைப் பகிரவும்.' }, 'sa-flood-3': { title: 'ஆவணங்கள் மற்றும் மின் பலகைகளை உயரத்தில் வைக்கவும்', detail: 'பதிவேடுகள், ரவுட்டர்கள் மற்றும் சாக்கெட்டுகளை நீர்மட்டத்திற்கு மேல் பாதுகாக்கவும்.' }, 'sa-flood-4': { title: 'முன்கூட்டிய விடுமுறை தகவல்தொடர்பை உறுதிசெய்யவும்', detail: 'அதிகாரப்பூர்வ SDMA / ஆட்சியர் அறிவிப்புகளை மட்டும் கண்காணிக்கவும்.' } } },
        drought: { summary: 'சுத்தமான குடிநீர் சேமிப்பைப் பராமரித்து, மழைநீர் சேகரிப்பு வடிகட்டிகளை ஆய்வு செய்யுங்கள்.', routeWarning: 'வளாகம் அல்லது டேங்கர் பாதை நீர்ப்பற்றாக்குறை மண்டலத்தில் உள்ளது.', actions: { 'sa-drought-1': { title: 'தொட்டிகள் மற்றும் நிலத்தடி சேமிப்பை ஆய்வு செய்யவும்', detail: 'தொட்டிகளைச் சுத்தம் செய்து கசிவுள்ள குழாய்களைச் சரிசெய்யவும்.' }, 'sa-drought-2': { title: 'மழைநீர் சேகரிப்பு குழிகளைப் பராமரிக்கவும்', detail: 'பருவமழைக்கு முன் வடிகட்டிகளைச் சுத்தம் செய்யவும்.' }, 'sa-drought-3': { title: 'நகராட்சி டேங்கர் இடத்தை உறுதிசெய்யவும்', detail: 'குடிநீர் டேங்கர் நுழைய வாயில் பாதையைத் தயாராக வைக்கவும்.' } } },
        cyclone: { summary: 'கூரைகள், பலகைகள் மற்றும் கண்ணாடிகளைப் பாதுகாத்து, உள் பாதுகாப்பு அறைகளைத் தயார் செய்து அதிகாரப்பூர்வ ஆணைகளைப் பின்பற்றவும்.', routeWarning: 'கடலோர அல்லது மரங்கள் நிறைந்த பள்ளிப் பாதைகள் இடிபாடுகளால் தடைபடலாம்.', actions: { 'sa-cyclone-1': { title: 'கூரை தகடுகள், தொட்டி மூடிகள், பலகைகளைப் பாதுகாக்கவும்', detail: 'புயல் பருவத்திற்கு முன் தற்காலிக கூரைகள் மற்றும் பலகைகளைக் கட்டவும்.' }, 'sa-cyclone-2': { title: 'உள் பாதுகாப்பு அறைகள் மற்றும் விளக்குகளைத் தயார் செய்யவும்', detail: 'கண்ணாடியில்லாத தரைத்தள அறைகளில் நீர் மற்றும் முதலுதவி பெட்டி வைக்கவும்.' }, 'sa-cyclone-3': { title: 'அணுகல் பாதைகளில் மரக்கிளைகளை வெட்டவும்', detail: 'பேருந்து நிறுத்தங்கள் அருகே உள்ள பலவீனமான கிளைகளை அகற்றவும்.' }, 'sa-cyclone-4': { title: 'IMD RSMC & SDMA விடுமுறை ஆணைகளைப் பின்பற்றவும்', detail: 'அதிகாரப்பூர்வ அறிவிப்புகளை மட்டும் பகிரவும்.' } } },
      },
      household: {
        heat: { summary: 'வீட்டை இயற்கையாகக் குளிர்ச்சியாக வைத்து, நீர்/ORS கையிருப்பு வைத்திருக்கவும்.', routeWarning: 'உள்ளூர் பாதைகள் வெப்ப மண்டலத்தை கடக்கின்றன; பெரியோர்/குழந்தைகளுடன் நிழல் இடைவெளி எடுக்கவும்.', actions: { 'hh-heat-1': { title: 'குடிநீர் மற்றும் ORS கையிருப்பு', detail: 'வெப்ப நாட்களில் பாதுகாப்பான குடிநீர் மற்றும் ORS தயாராக வைக்கவும்.' }, 'hh-heat-2': { title: 'மதியம் திரைச்சீலை மூடி இரவில் காற்றோட்டம் செய்யவும்', detail: 'மாலையில் எதிர் ஜன்னல்களைத் திறந்து வெப்பத்தை வெளியேற்றவும்.' }, 'hh-heat-3': { title: 'மதிய பயணங்களைத் தவிர்க்கவும்', detail: 'மருத்துவமனை மற்றும் வெளிப் பணிகளை காலை/மாலை வேளைக்கு மாற்றவும்.' }, 'hh-heat-4': { title: 'முதிய அண்டை வீட்டாரை நலம் விசாரிக்கவும்', detail: 'அவர்களிடம் விசிறி மற்றும் நீர் வசதி உள்ளதா என உறுதிசெய்யவும்.' } } },
        flood: { summary: 'முக்கிய ஆவணங்களைத் தயார் செய்து, தேங்கி நிற்கும் மழைநீரைக் கடக்க வேண்டாம்.', routeWarning: 'வீடு வெளியே இருந்தாலும் அணுகல் சாலைகள் வெள்ளத்தில் மூழ்கலாம்.', actions: { 'hh-flood-1': { title: 'நீர்புகா ஆவண மற்றும் மருந்து பை', detail: 'அடையாள அட்டை, டார்ச், பவர் பேங்க் ஆகியவற்றை உயரத்தில் வைக்கவும்.' }, 'hh-flood-2': { title: 'மருத்துவமனைக்கு மாற்று உயரமான பாதை', detail: 'நீர் தேங்கும் சுரங்கப்பாதைகளைத் தவிர்க்கும் வழிகளை அறிக.' }, 'hh-flood-3': { title: 'பால்கனி மற்றும் தெரு வடிகால்களைச் சுத்தம் செய்', detail: 'அடைப்புகளை நகராட்சிக்குத் தெரிவிக்கவும்.' }, 'hh-flood-4': { title: 'அதிகாரப்பூர்வ பயண அறிவிப்புகளைப் பின்பற்று', detail: 'கனமழையின்போது தேவையற்ற பயணத்தைத் தவிர்க்கவும்.' } } },
        drought: { summary: 'நீர் சிக்கனத்தைப் பின்பற்றி, கசிவுகளைச் சரிசெய்து அதிகாரப்பூர்வ விநியோக அட்டவணையைப் பின்பற்றுங்கள்.', routeWarning: 'உள்ளூர் விநியோகப் பாதைகள் பற்றாக்குறை மண்டலத்தில் உள்ளன.', actions: { 'hh-drought-1': { title: 'ஒழுகும் குழாய்கள் மற்றும் வால்வுகளைச் சரிசெய்யவும்', detail: 'சிறிய கசிவுகள் தினமும் நூற்றுக்கணக்கான லிட்டர் நீரை வீணாக்கும்.' }, 'hh-drought-2': { title: 'குடிநீர் மற்றும் பிற நீரைப் பிரிக்கவும்', detail: 'சுத்தமான நீரைச் செடிகள் அல்லது சுத்தத்திற்கு மறுபயன்பாடு செய்யவும்.' }, 'hh-drought-3': { title: 'நகராட்சி விநியோக நேரங்களைக் கண்காணிக்கவும்', detail: 'டேங்கர் அல்லது பராமரிப்பு அறிவிப்புகளைப் பின்பற்றவும்.' } } },
        cyclone: { summary: '72 மணி நேர அவசரப் பெட்டியைத் தயார் செய்து, IMD RSMC அறிவிப்புகளைக் கண்காணிக்கவும்.', routeWarning: 'கடலோர மற்றும் மர வழித்தடங்கள் இடிபாடுகளால் அடைபடலாம்.', actions: { 'hh-cyclone-1': { title: '72 மணி நேர அவசரப் பெட்டி', detail: 'நீர், உலர் உணவு, டார்ச், பவர் பேங்க் மற்றும் மருந்துகளை வைக்கவும்.' }, 'hh-cyclone-2': { title: 'பால்கனி மற்றும் மொட்டை மாடி பொருட்களை அகற்று', detail: 'தொட்டிகள், தகடுகள் மற்றும் தளர்வான பொருட்களை உள்ளே எடுத்து வைக்கவும்.' }, 'hh-cyclone-3': { title: 'தொலைபேசியை சார்ஜ் செய்து எண்களைச் சேமி', detail: '112 / 108 மற்றும் SDMA எண்களை ஆஃப்லைனில் வைத்திருங்கள்.' }, 'hh-cyclone-4': { title: 'கரை கடக்கும் நேரத்தில் வெளியே செல்ல வேண்டாம்', detail: 'கண்ணாடியிலிருந்து விலகி இருங்கள்; அறுந்த மின்கம்பிகளைத் தொட வேண்டாம்.' } } },
      },
      municipal_planner: {
        heat: { summary: 'போக்குவரத்து முனைகள், மருத்துவமனை வரிசைகள் மற்றும் வார்டு வெப்ப சென்சார் இடைவெளிகளில் கவனம் செலுத்துங்கள்.', routeWarning: 'முக்கிய அணுகல் பாதைகள் வெப்ப மண்டலங்களை கடக்கின்றன; நிழல் மற்றும் நீர்க்குழாய்களுக்கு முன்னுரிமை அளிக்கவும்.', actions: { 'mp-heat-1': { title: 'வார்டு அளவிலான WBGT தணிக்கை', detail: 'சந்தைகள் மற்றும் பள்ளிகளில் மொபைல் லாகர்கள் மூலம் தரவைச் சேகரிக்கவும்.' }, 'mp-heat-2': { title: 'நிழலான நடை மற்றும் ஆம்புலன்ஸ் பாதைகள்', detail: 'மருத்துவமனை மற்றும் பள்ளி வழித்தடங்களில் நிழல் மற்றும் நீர் வசதியை ஆய்வு செய்யவும்.' }, 'mp-heat-3': { title: 'குளிரூட்டும் மையங்களின் தயார்நிலை', detail: 'சமூக கூடங்களில் நீர், காற்றோட்டம் மற்றும் மின் காப்பை உறுதிசெய்யவும்.' }, 'mp-heat-4': { title: 'கூல்-ரூஃப் முன்னோட்டத் திட்டங்கள்', detail: 'பொதுக் கட்டிடக் கூரைப் பட்டியலைத் தயாரிக்கவும்.' } } },
        flood: { summary: 'வடிகால் திறன், மருத்துவமனை பாதை தடைகள் மற்றும் GIS சரிபார்ப்பை மேற்கொள்ளவும்.', routeWarning: 'மண்டலத்திற்கு வெளியிலுள்ள மையங்களும் வெள்ள வழித்தடங்களை நம்பியுள்ளன; கள GIS தேவை.', actions: { 'mp-flood-1': { title: 'வடிகால் மற்றும் கால்வாய் GIS சரிபார்ப்பு', detail: 'மாதிரி பகுதிகளை நேரடி கள அளவீடுகளுடன் மேம்படுத்தவும்.' }, 'mp-flood-2': { title: 'மருத்துவமனை மற்றும் நிவாரணப் பாதை ஆய்வு', detail: 'வடிகால் கிரேட்டுகளைச் சுத்தம் செய்து பம்புகளைத் தயாராக வைக்கவும்.' }, 'mp-flood-3': { title: 'மாற்று உயரமான வழித்தடங்கள்', detail: 'போக்குவரத்து காவல்துறையுடன் மாற்று வழிகளை ஒருங்கிணைக்கவும்.' }, 'mp-flood-4': { title: 'அதிகாரப்பூர்வ வெள்ள மேலாண்மை ஆய்வு', detail: 'SDMA/CWC அணை திறப்பு மற்றும் ஓத நேரங்களைச் சரிபார்க்கவும்.' } } },
        drought: { summary: 'நீர்த்தேக்கத் தரவை வார்டு தேவையுடன் இணைத்து, டேங்கர் தடைகளை நீக்கவும்.', routeWarning: 'புறநகர் விநியோகப் பாதைகள் பற்றாக்குறை மண்டலத்தில் உள்ளன.', actions: { 'mp-drought-1': { title: 'நேரடி நீர்த்தேக்க மற்றும் ஆழ்துளைத் தரவு இணைப்பு', detail: 'மாதிரி குறியீடுகளை உண்மையான சேமிப்பு அளவுகளால் மாற்றவும்.' }, 'mp-drought-2': { title: 'நீர் இழப்பு மற்றும் கசிவு தணிக்கை', detail: 'கோடைக்கு முன் குழாய் அழுத்தக் குறைவுகளைச் சரிசெய்யவும்.' }, 'mp-drought-3': { title: 'புறநகர் டேங்கர் பாதை உறுதிசெய்தல்', detail: 'பள்ளிகள் மற்றும் PHC-களுக்கான விநியோக வழியைச் சரிபார்க்கவும்.' } } },
        cyclone: { summary: 'புயல் முகாம்கள், மரம் அகற்றும் குழுக்கள் மற்றும் ஜெனரேட்டர் எரிபொருளை ஒருங்கிணைக்கவும்.', routeWarning: 'மருத்துவமனை அணுகல் பாதைகள் இடிபாடுகளால் தடைபட வாய்ப்புள்ளது.', actions: { 'mp-cyclone-1': { title: 'முகாம்கள், ஜெனரேட்டர் மற்றும் நீர் இருப்பு தணிக்கை', detail: '72 மணி நேர டீசல் மற்றும் குடிநீர் இருப்பை உறுதிசெய்யவும்.' }, 'mp-cyclone-2': { title: 'முக்கிய பாதைகளில் மரம் அகற்றும் குழுக்கள்', detail: 'ஆம்புலன்ஸ் வழித்தடங்களைத் திறந்து வைக்க விரைவுக் குழுக்களை நியமிக்கவும்.' }, 'mp-cyclone-3': { title: 'கடலோர வெளியேற்ற ஒருங்கிணைப்பு', detail: 'IMD RSMC மற்றும் SDMA எச்சரிக்கைகளுடன் அறிவிப்புகளை இணைக்கவும்.' }, 'mp-cyclone-4': { title: 'தொலைத்தொடர்பு மற்றும் VHF காப்பு வலுப்படுத்துதல்', detail: 'மின்சாரம் துண்டிக்கப்பட்டாலும் கட்டுப்பாட்டு அறைகளில் VHF ரேடியோ இருக்கட்டும்.' } } },
      },
    },
  },
  bn: {
    roleDescriptions: {
      school_admin: 'ক্যাম্পাস, শ্রেণিকক্ষ, শিক্ষার্থীদের যাতায়াত পথ',
      household: 'বাড়ির প্রস্তুতি, নিরাপদ জল, পারিবারিক ভ্রমণ',
      municipal_planner: 'নর্দমা, সংযোগ সড়ক, সরকারি সম্পদ',
    },
    guides: {
      school_admin: {
        heat: { summary: 'শ্রেণিকক্ষে বাতাস চলাচল, নিরাপদ পানীয় জল, ছায়াযুক্ত যাতায়াতের সময় ও উন্মুক্ত পথের ওপর গুরুত্ব দিন।', routeWarning: 'এক বা একাধিক স্কুল সংযোগ সড়ক তাপ করিডোর অতিক্রম করে; ছুটির সময় ও ছায়াযুক্ত পিকআপ পর্যালোচনা করুন।', actions: { 'sa-heat-1': { title: 'পানীয় জলের স্টেশন ও রিফিল যাচাই করুন', detail: 'বিকেলের চাহিদার সময় প্রতিটি অংশে ছায়াযুক্ত জল ও ব্যাকআপ সংরক্ষণ নিশ্চিত করুন।' }, 'sa-heat-2': { title: 'শ্রেণিকক্ষের ভেন্টিলেশন ও পাখা পরীক্ষা করুন', detail: 'জানালার পর্দা ও ওপরের তলার পাখা/ব্যাকআপ বিদ্যুৎ পরীক্ষা করুন।' }, 'sa-heat-3': { title: 'বাইরের খেলাধুলা ও সমাবেশের সময় বদলান', detail: 'IMD সতর্কতার সময় সকাল ০৯:৩০-এর আগে বা ঘরের ভেতরে রাখুন।' }, 'sa-heat-4': { title: 'তাপ-ঝুঁকিপূর্ণ কক্ষ ও বাস স্টপ চিহ্নিত করুন', detail: 'টিনের ছাদের কক্ষ ও ছায়াহীন স্টপ চিহ্নিত করে শিক্ষার্থীদের ভেতরে রাখুন।' } } },
        flood: { summary: 'ক্যাম্পাসের নালা পরিষ্কার, বৈদ্যুতিক সুরক্ষা ও নিচু সংযোগ সড়ক যাচাইয়ে অগ্রাধিকার দিন।', routeWarning: 'স্কুলের সংযোগ সড়ক নিচু নিষ্কাশন অঞ্চল অতিক্রম করে; বিকল্প উঁচু রুট ঠিক করুন।', actions: { 'sa-flood-1': { title: 'ছাদের পাইপ ও আঙিনার নালা পরিষ্কার করুন', detail: 'পাতা, পলি ও আবর্জনা সরিয়ে রাস্তার নালার সঙ্গে সংযোগ নিশ্চিত করুন।' }, 'sa-flood-2': { title: 'বিকল্প উঁচু পিকআপ রুট নির্ধারণ করুন', detail: 'নিচু আন্ডারপাস এড়িয়ে অভিভাবকদের সঙ্গে বিকল্প স্থান ভাগ করুন।' }, 'sa-flood-3': { title: 'নথি ও বৈদ্যুতিক বোর্ড ওপরে রাখুন', detail: 'গুরুত্বপূর্ণ রেজিস্টার, রাউটার ও সকেট জলের স্তরের ওপরে সংরক্ষণ করুন।' }, 'sa-flood-4': { title: 'আগাম ছুটির যোগাযোগ ব্যবস্থা ঠিক করুন', detail: 'গুজব নয়, কেবল সরকারি SDMA / জেলা শাসকের ঘোষণা অনুসরণ করুন।' } } },
        drought: { summary: 'নিরাপদ পানীয় জল সংরক্ষণ, বৃষ্টির জল সংরক্ষণ ফিল্টার ও গ্রীষ্মকালীন ট্যাংকার পরিকল্পনা বজায় রাখুন।', routeWarning: 'ক্যাম্পাস বা ট্যাংকার রুট জল-ঘাটতি অঞ্চলের মধ্যে রয়েছে।', actions: { 'sa-drought-1': { title: 'ওভারহেড ট্যাংক ও সাম্প পরীক্ষা করুন', detail: 'ট্যাংক পরিষ্কার করুন এবং ছিদ্রযুক্ত কল অবিলম্বে মেরামত করুন।' }, 'sa-drought-2': { title: 'বৃষ্টির জল রিচার্জ পিট পরিষ্কার করুন', detail: 'বর্ষার আগে ফিল্টার মিডিয়া ও ডাইভার্টার পরিষ্কার করুন।' }, 'sa-drought-3': { title: 'পৌর ট্যাংকারের বিকল্প স্থান নিশ্চিত করুন', detail: 'বোরওয়েল কমলে ট্যাংকার প্রবেশের পথ প্রস্তুত রাখুন।' } } },
        cyclone: { summary: 'ঘূর্ণিঝড়ের আগে ছাদ, সাইনবোর্ড ও কাঁচ নিরাপদ করুন এবং নিরাপদ ভেতরের কক্ষ প্রস্তুত রাখুন।', routeWarning: 'উপকূলীয় বা গাছপালা ঘেরা স্কুল রুট ধ্বংসাবশেষে বন্ধ হয়ে যেতে পারে।', actions: { 'sa-cyclone-1': { title: 'ছাদের টিন, ট্যাংকের ঢাকনা ও সাইনবোর্ড বাঁধুন', detail: 'ঘূর্ণিঝড় মৌসুমের আগে অস্থায়ী শেড ও সোলার প্যানেল নিরাপদ করুন।' }, 'sa-cyclone-2': { title: 'ভেতরের আশ্রয়কক্ষ ও জরুরি আলো প্রস্তুত রাখুন', detail: 'কাঁচ থেকে দূরে নিচতলার পাকা কক্ষে জল ও প্রাথমিক চিকিৎসার কিট রাখুন।' }, 'sa-cyclone-3': { title: 'পিকআপ লেনের ঝুঁকিপূর্ণ ডাল ছাঁটাই করুন', detail: 'পৌর দলের সঙ্গে বাস বে সংলগ্ন দুর্বল ডাল পরীক্ষা করুন।' }, 'sa-cyclone-4': { title: 'IMD RSMC ও SDMA ছুটির নির্দেশ মানুন', detail: 'কেবল যাচাইকৃত সরকারি নির্দেশ প্রচার করুন।' } } },
      },
      household: {
        heat: { summary: 'ঘর স্বাভাবিকভাবে ঠান্ডা রাখুন, জল/ORS রাখুন এবং সকাল বা সন্ধ্যায় বাইরের কাজ সারুন।', routeWarning: 'স্থানীয় যাতায়াত পথ তাপ করিডোর অতিক্রম করে; বয়স্ক ও শিশুদের জন্য ছায়া-বিরতি নিন।', actions: { 'hh-heat-1': { title: 'পানীয় জল ও ORS মজুত রাখুন', detail: 'গরমে বয়স্ক ও শিশুদের জন্য নিরাপদ জল ও ORS হাতের কাছে রাখুন।' }, 'hh-heat-2': { title: 'দুপুরে পর্দা বন্ধ রাখুন ও রাতে হাওয়া ঢুকতে দিন', detail: 'সূর্যাস্তের পর বিপরীত জানালা খুলে ভেতরের গরম বের করুন।' }, 'hh-heat-3': { title: 'দুপুরের ভ্রমণ ঠান্ডা সময়ে সরান', detail: 'বাজার বা ক্লিনিকের কাজ সকাল বা বিকেলে করুন।' }, 'hh-heat-4': { title: 'বয়স্ক প্রতিবেশীদের খোঁজ নিন', detail: 'তাঁদের পাখা, জল ও ক্লিনিক যোগাযোগ আছে কিনা দেখুন।' } } },
        flood: { summary: 'জরুরি নথি প্রস্তুত রাখুন, নিচু রাস্তা চিনে রাখুন এবং জমা জলে হাঁটা বা গাড়ি চালানো এড়িয়ে চলুন।', routeWarning: 'বাড়ি এলাকার বাইরে হলেও সংযোগ সড়ক প্লাবিত হতে পারে।', actions: { 'hh-flood-1': { title: 'জলনিরোধক নথি ও ওষুধের থলি প্রস্তুত করুন', detail: 'পরিচয়পত্র, টর্চ ও পাওয়ার ব্যাংক উঁচু শুকনো জায়গায় রাখুন।' }, 'hh-flood-2': { title: 'হাসপাতালে যাওয়ার বিকল্প উঁচু রাস্তা চিনুন', detail: 'জলজমা আন্ডারপাস এড়ানোর পথ আগেই জেনে রাখুন।' }, 'hh-flood-3': { title: 'বারান্দা ও রাস্তার নর্দমার জালি পরিষ্কার রাখুন', detail: 'বন্ধ নালা পৌর হেল্পলাইনে জানান।' }, 'hh-flood-4': { title: 'চলাচলে সরকারি পরামর্শ মানুন', detail: 'ভারী বৃষ্টির সতর্কতায় অপ্রয়োজনীয় ভ্রমণ বাতিল করুন।' } } },
        drought: { summary: 'দায়িত্বশীল জল ব্যবহার করুন, লিক সারান এবং সরকারি জল সরবরাহের সময়সূচি অনুসরণ করুন।', routeWarning: 'স্থানীয় সরবরাহ পথ শুষ্ক-ঘাটতি অঞ্চলের অন্তর্গত।', actions: { 'hh-drought-1': { title: 'চুইয়ে পড়া কল ও ভালভ মেরামত করুন', detail: 'ছোট লিক প্রতিদিন শত শত লিটার জল নষ্ট করতে পারে।' }, 'hh-drought-2': { title: 'পানীয় ও অন্যান্য জল আলাদা রাখুন', detail: 'পানীয় জল ঢেকে রাখুন এবং ধোয়ার পরিষ্কার জল গাছে ব্যবহার করুন।' }, 'hh-drought-3': { title: 'সরকারি জল সরবরাহের সময় লক্ষ্য করুন', detail: 'ট্যাংকার বা রক্ষণাবেক্ষণের নোটিশ অনুসরণ করুন।' } } },
        cyclone: { summary: '৭২ ঘণ্টার জরুরি কিট রাখুন, জানালা ও বারান্দার জিনিস নিরাপদ করুন এবং IMD RSMC বুলেটিন দেখুন।', routeWarning: 'উপকূলীয় ও গাছঘেরা সড়ক ধ্বংসাবশেষ বা তারে অবরুদ্ধ হতে পারে।', actions: { 'hh-cyclone-1': { title: '৭২ ঘণ্টার জরুরি কিট তৈরি করুন', detail: 'জল, শুকনো খাবার, টর্চ, পাওয়ার ব্যাংক ও ওষুধ রাখুন।' }, 'hh-cyclone-2': { title: 'বারান্দা ও ছাদের আলগা জিনিস ভেতরে নিন', detail: 'টব, টিন ও খোলা ঢাকনা নজরদারি শুরুর সঙ্গে সঙ্গে সরান।' }, 'hh-cyclone-3': { title: 'ফোন চার্জ রাখুন ও হেল্পলাইন লিখে রাখুন', detail: '112 / 108 ও SDMA নম্বর অফলাইনে সংরক্ষণ করুন।' }, 'hh-cyclone-4': { title: 'ল্যান্ডফল ও ছেঁড়া তারের সময় বেরোবেন না', detail: 'কাঁচ থেকে দূরে থাকুন এবং শান্ত মুহূর্তের পরপরই বাইরে যাবেন না।' } } },
      },
      municipal_planner: {
        heat: { summary: 'ঝুঁকিপূর্ণ ট্রানজিট হাব, ছায়াহীন হাসপাতাল/স্কুল লাইন ও ওয়ার্ড থার্মাল সেন্সর ঘাটতির দিকে নজর দিন।', routeWarning: 'হাসপাতাল ও স্কুল করিডোর তাপ অঞ্চল অতিক্রম করে; ছায়া ও জলের কিয়স্ক অগ্রাধিকার দিন।', actions: { 'mp-heat-1': { title: 'ওয়ার্ড-স্তরের থার্মাল ও WBGT অডিট', detail: 'ঘন বাজার ও স্কুল প্রাঙ্গণে মোবাইল লগার দিয়ে তথ্য বাড়ান।' }, 'mp-heat-2': { title: 'ছায়াযুক্ত হাঁটা ও অ্যাম্বুলেন্স করিডোর', detail: 'হাসপাতাল ও স্টেশন রাস্তায় গাছ ও পানীয় জলের ব্যবস্থা যাচাই করুন।' }, 'mp-heat-3': { title: 'কুলিং সেন্টারের প্রস্তুতি যাচাই', detail: 'কমিউনিটি হলে জল, ভেন্টিলেশন ও ব্যাকআপ বিদ্যুৎ নিশ্চিত করুন।' }, 'mp-heat-4': { title: 'কুল-রুফ পাইলট প্রকল্প', detail: 'সরকারি ভবনের ছাদের তালিকা তৈরি করুন।' } } },
        flood: { summary: 'নর্দমার ধারণক্ষমতা যাচাই করুন, হাসপাতালের পথের বাধা দেখুন এবং ফিল্ড GIS দিয়ে আপডেট করুন।', routeWarning: 'এলাকার বাইরের কেন্দ্রও ঝুঁকিপূর্ণ পথের ওপর নির্ভরশীল; ফিল্ড GIS যাচাই প্রয়োজন।', actions: { 'mp-flood-1': { title: 'ড্রেনেজ ও কালভার্ট GIS যাচাই', detail: 'নমুনা এলাকাগুলো বাস্তব জরিপ দিয়ে উন্নত করুন।' }, 'mp-flood-2': { title: 'হাসপাতাল ও ত্রাণ পথ পরিদর্শন', detail: 'নালা পরিষ্কার ও পোর্টেবল পাম্প প্রস্তুত রাখুন।' }, 'mp-flood-3': { title: 'বিকল্প উঁচু ডিটুর রুট নির্ধারণ', detail: 'ট্রাফিক পুলিশ ও অ্যাম্বুলেন্সের সঙ্গে সমন্বয় করুন।' }, 'mp-flood-4': { title: 'সরকারি বন্যা ব্যবস্থাপনা পর্যালোচনা', detail: 'SDMA/CWC জলাধার ছাড়ার সীমা যাচাই করুন।' } } },
        drought: { summary: 'লাইভ জলাধার ডেটাকে ওয়ার্ড চাহিদার সঙ্গে যুক্ত করুন এবং ট্যাংকার বাধা ও লিক কমান।', routeWarning: 'প্রান্তিক সরবরাহ রুট ঘাটতি অঞ্চলের মধ্যে পড়ে।', actions: { 'mp-drought-1': { title: 'লাইভ জলাধার ও বোরওয়েল ফিড যুক্ত করুন', detail: 'নমুনা সূচককে বাস্তব মজুত দিয়ে প্রতিস্থাপন করুন।' }, 'mp-drought-2': { title: 'জল অপচয় ও লিক অডিট', detail: 'গ্রীষ্মের আগেই প্রধান লাইনের চাপ হ্রাস সারান।' }, 'mp-drought-3': { title: 'প্রান্তিক ট্যাংকার রুট যাচাই করুন', detail: 'স্কুল ও PHC-তে সরবরাহ সক্ষমতা নিশ্চিত করুন।' } } },
        cyclone: { summary: 'আশ্রয়কেন্দ্র, গাছ অপসারণ দল ও জেনারেটর জ্বালানি সমন্বয় করুন।', routeWarning: 'প্রধান হাসপাতাল রুট ধ্বংসাবশেষে বন্ধ হওয়ার ঝুঁকিতে রয়েছে।', actions: { 'mp-cyclone-1': { title: 'আশ্রয়কেন্দ্র, জেনারেটর ও জল মজুত অডিট', detail: '৭২ ঘণ্টার ডিজেল ও পানীয় জল নিশ্চিত করুন।' }, 'mp-cyclone-2': { title: 'জীবনরেখা পথে গাছ অপসারণ দল মোতায়েন', detail: 'অ্যাম্বুলেন্স রুট পরিষ্কার রাখতে দ্রুত দল প্রস্তুত রাখুন।' }, 'mp-cyclone-3': { title: 'উপকূলীয় সরিয়ে নেওয়ার সমন্বয়', detail: 'IMD RSMC ও SDMA বুলেটিনের সঙ্গে ঘোষণা মেলান।' }, 'mp-cyclone-4': { title: 'টেলিকম, VHF ও সৌর ব্যাকআপ বৃদ্ধি', detail: 'বিদ্যুৎ গেলে কন্ট্রোল রুমে VHF রেডিও চালু রাখুন।' } } },
      },
    },
  },
  mr: {
    roleDescriptions: {
      school_admin: 'शाळा परिसर, वर्गखोल्या, विद्यार्थी मार्ग',
      household: 'घरची तयारी, सुरक्षित पाणी, कौटुंबिक प्रवास',
      municipal_planner: 'नाले, जोडमार्ग, सार्वजनिक मालमत्ता',
    },
    guides: {
      school_admin: {
        heat: { summary: 'वर्गखोल्यांतील वायुविजन, सुरक्षित पिण्याचे पाणी, सावलीतील येण्या-जाण्याच्या वेळा व उष्ण मार्गांवर लक्ष द्या.', routeWarning: 'एक किंवा अधिक शाळा जोडमार्ग उष्णता क्षेत्रातून जातात; दुपारची सुट्टी व सावलीचे पिकअप तपासा.', actions: { 'sa-heat-1': { title: 'पिण्याच्या पाण्याचे केंद्र व रिफिल तपासा', detail: 'दुपारच्या गरजेसाठी सर्व भागांत सावलीचे पाणी व बॅकअप साठा ठेवा.' }, 'sa-heat-2': { title: 'वर्गातील वायुविजन व पंखे तपासा', detail: 'खिडक्यांचे पडदे व वरच्या मजल्यावरील पंखे/बॅकअप वीज तपासा.' }, 'sa-heat-3': { title: 'मैदानी खेळ व परिपाठाची वेळ बदला', detail: 'IMD इशाऱ्यादरम्यान सकाळी 09:30 पूर्वी किंवा आत घ्या.' }, 'sa-heat-4': { title: 'उष्ण वर्गखोल्या व बस थांबे चिन्हांकित करा', detail: 'पत्र्याच्या खोल्या व उन्हातील थांबे ओळखून विद्यार्थ्यांना हवेशीर जागी थांबवा.' } } },
        flood: { summary: 'परिसरातील नाल्यांची स्वच्छता, विद्युत सुरक्षा आणि सखल मार्गांच्या तपासणीला प्राधान्य द्या.', routeWarning: 'शाळेचे जोडमार्ग सखल निचरा क्षेत्रातून जातात; पर्यायी उंच मार्ग ठरवा.', actions: { 'sa-flood-1': { title: 'छताचे पाइप व आवारातील नाले साफ करा', detail: 'पाने, गाळ व कचरा काढून रस्त्याच्या नाल्याशी जोडणी तपासा.' }, 'sa-flood-2': { title: 'पर्यायी उंच पिकअप मार्ग ठरवा', detail: 'सखल अंडरपास टाळून पालकांशी पर्यायी ठिकाणे शेअर करा.' }, 'sa-flood-3': { title: 'दस्तऐवज व विद्युत बोर्ड उंच ठेवा', detail: 'नोंदवह्या, राउटर व सॉकेट पूरपातळीच्या वर ठेवा.' }, 'sa-flood-4': { title: 'लवकर सुट्टीची सूचना प्रक्रिया ठरवा', detail: 'अफवांऐवजी अधिकृत SDMA / जिल्हाधिकारी घोषणा तपासा.' } } },
        drought: { summary: 'स्वच्छ पिण्याचे पाणी साठा ठेवा, पर्जन्यजल संचयन फिल्टर तपासा व टँकर नियोजन करा.', routeWarning: 'परिसर किंवा टँकर मार्ग पाणीटंचाई क्षेत्रात आहे.', actions: { 'sa-drought-1': { title: 'टाक्या व भूमिगत साठा तपासा', detail: 'टाक्या साफ करून गळणारे नळ त्वरित दुरुस्त करा.' }, 'sa-drought-2': { title: 'पर्जन्यजल पुनर्भरण खड्डे साफ करा', detail: 'पावसापूर्वी फिल्टर व डायव्हर्टर स्वच्छ करा.' }, 'sa-drought-3': { title: 'महापालिका टँकर बिंदू निश्चित करा', detail: 'बोअरवेल कमी झाल्यास टँकर येण्यासाठी प्रवेशमार्ग खुला ठेवा.' } } },
        cyclone: { summary: 'वादळापूर्वी छत, फलक व काचा सुरक्षित करा, आतील निवारा खोल्या ठरवा व अधिकृत आदेश पाळा.', routeWarning: 'किनारी किंवा झाडांनी वेढलेले शाळा मार्ग अडखळू शकतात.', actions: { 'sa-cyclone-1': { title: 'छताचे पत्रे, टाकी झाकणे व फलक बांधा', detail: 'वादळ हंगामापूर्वी तात्पुरते शेड व सौर पॅनेल सुरक्षित करा.' }, 'sa-cyclone-2': { title: 'आतील निवारा खोल्या व आपात लाइट तयार ठेवा', detail: 'काचांपासून दूर पक्क्या खोल्यांत पाणी व प्रथमोपचार किट ठेवा.' }, 'sa-cyclone-3': { title: 'पिकअप मार्गावरील धोकादायक फांद्या छाटा', detail: 'महापालिका पथकासोबत बस बे जवळील झाडे तपासा.' }, 'sa-cyclone-4': { title: 'IMD RSMC व SDMA बंद आदेश पाळा', detail: 'फक्त सत्यापित अधिकृत सूचनाच प्रसारित करा.' } } },
      },
      household: {
        heat: { summary: 'घर नैसर्गिकरीत्या थंड ठेवा, पाणी/ORS जवळ ठेवा व बाहेरची कामे सकाळी किंवा संध्याकाळी करा.', routeWarning: 'स्थानिक प्रवास मार्ग उष्णता क्षेत्रातून जातात; ज्येष्ठ व मुलांसह सावलीत विश्रांती घ्या.', actions: { 'hh-heat-1': { title: 'पिण्याचे पाणी व ORS साठा ठेवा', detail: 'उष्ण दिवसांत ज्येष्ठ व मुलांसाठी सुरक्षित पाणी जवळ ठेवा.' }, 'hh-heat-2': { title: 'दुपारी पडदे लावा व रात्री वायुविजन करा', detail: 'सूर्यास्तानंतर समोरासमोरील खिडक्या उघडून उष्णता बाहेर सोडा.' }, 'hh-heat-3': { title: 'दुपारचा प्रवास थंड वेळेत करा', detail: 'खरेदी व दवाखान्याची कामे सकाळी किंवा संध्याकाळी करा.' }, 'hh-heat-4': { title: 'ज्येष्ठ शेजाऱ्यांची चौकशी करा', detail: 'त्यांच्याकडे पंखा, पाणी व क्लिनिक नंबर असल्याची खात्री करा.' } } },
        flood: { summary: 'महत्त्वाची कागदपत्रे तयार ठेवा, सखल रस्ते ओळखा व साचलेल्या पाण्यात जाऊ नका.', routeWarning: 'घर बाहेर असले तरी जोडमार्ग पाण्याखाली जाऊ शकतात.', actions: { 'hh-flood-1': { title: 'वॉटरप्रूफ कागदपत्रे व औषध पाऊच', detail: 'ओळखपत्रे, टॉर्च व पॉवर बँक उंच कोरड्या जागी ठेवा.' }, 'hh-flood-2': { title: 'रुग्णालयाचा पर्यायी उंच मार्ग जाणून घ्या', detail: 'पाणी साचणारे अंडरपास टाळणारे मार्ग आधीच पहा.' }, 'hh-flood-3': { title: 'बाल्कनी व रस्त्याच्या जाळ्या साफ ठेवा', detail: 'तुंबलेल्या नाल्यांची तक्रार नागरी हेल्पलाइनवर करा.' }, 'hh-flood-4': { title: 'प्रवासासाठी अधिकृत सूचना पाळा', detail: 'अतिवृष्टी इशाऱ्यात अनावश्यक प्रवास टाळा.' } } },
        drought: { summary: 'जबाबदारीने पाणी वापरा, गळती दुरुस्त करा व अधिकृत पाणीपुरवठा वेळापत्रक पहा.', routeWarning: 'स्थानिक पुरवठा मार्ग टंचाई क्षेत्रात येतात.', actions: { 'hh-drought-1': { title: 'गळणारे नळ व व्हॉल्व्ह दुरुस्त करा', detail: 'लहान गळती दररोज शेकडो लिटर पाणी वाया घालवते.' }, 'hh-drought-2': { title: 'पिण्याचे व इतर पाणी वेगळे ठेवा', detail: 'पिण्याचे पाणी झाकून ठेवा व धुतलेले स्वच्छ पाणी झाडांसाठी वापरा.' }, 'hh-drought-3': { title: 'अधिकृत पाणीपुरवठा वेळा पहा', detail: 'दुरुस्ती किंवा टँकर माहितीसाठी मंडळाच्या सूचना पाळा.' } } },
        cyclone: { summary: '72 तासांचे आपत्कालीन किट तयार ठेवा, बाल्कनीतील वस्तू आत घ्या व IMD RSMC बुलेटिन पहा.', routeWarning: 'किनारी व झाडांचे मार्ग कचऱ्याने किंवा तारांनी बंद होऊ शकतात.', actions: { 'hh-cyclone-1': { title: '72 तासांचे आपत्कालीन किट', detail: 'पाणी, सुके अन्न, टॉर्च, पॉवर बँक व औषधे तयार ठेवा.' }, 'hh-cyclone-2': { title: 'बाल्कनी व टेरेसवरील सैल वस्तू आत घ्या', detail: 'कुंड्या, पत्रे व झाकणे निरीक्षण सुरू होताच सुरक्षित ठेवा.' }, 'hh-cyclone-3': { title: 'फोन चार्ज ठेवा व हेल्पलाइन जतन करा', detail: '112 / 108 व SDMA क्रमांक ऑफलाइन लिहून ठेवा.' }, 'hh-cyclone-4': { title: 'वादळ व तुटलेल्या तारांदरम्यान बाहेर पडू नका', detail: 'काचांपासून दूर राहा व शांत वेळेनंतर लगेच बाहेर जाऊ नका.' } } },
      },
      municipal_planner: {
        heat: { summary: 'जोखीमपूर्ण वाहतूक केंद्रे, सावलीहीन रुग्णालय/शाळा रांगा व वॉर्ड थर्मल सेन्सर तपासा.', routeWarning: 'जोडमार्ग उष्णता क्षेत्रांतून जातात; सावली व पाणपोईला प्राधान्य द्या.', actions: { 'mp-heat-1': { title: 'वॉर्ड-स्तरीय थर्मल व WBGT ऑडिट', detail: 'बाजारपेठ व शाळा आवारांत मोबाइल लॉगर वापरा.' }, 'mp-heat-2': { title: 'सावलीचे पादचारी व रुग्णवाहिका मार्ग', detail: 'रुग्णालय व स्थानक मार्गांवर झाडे व पाण्याचे बिंदू तपासा.' }, 'mp-heat-3': { title: 'कूलिंग सेंटरची सज्जता तपासा', detail: 'सभागृहांत पाणी, वायुविजन व बॅकअप वीज निश्चित करा.' }, 'mp-heat-4': { title: 'कूल-रूफ पायलट प्रकल्प', detail: 'सरकारी इमारतींच्या छतांची यादी तयार करा.' } } },
        flood: { summary: 'नाल्यांची क्षमता तपासा, रुग्णालय मार्ग अडथळे ओळखा व फील्ड GIS ने अद्यतन करा.', routeWarning: 'क्षेत्राबाहेरील केंद्रेही बाधित मार्गांवर अवलंबून आहेत; फील्ड GIS आवश्यक.', actions: { 'mp-flood-1': { title: 'ड्रेनेज व कल्व्हर्ट GIS पडताळणी', detail: 'नमुना क्षेत्रे प्रत्यक्ष सर्वेक्षणाने अद्ययावत करा.' }, 'mp-flood-2': { title: 'रुग्णालय व मदत मार्ग तपासणी', detail: 'जाळ्या साफ करून पंप सज्ज ठेवा.' }, 'mp-flood-3': { title: 'पर्यायी उंच वळण मार्ग ठरवा', detail: 'वाहतूक पोलीस व रुग्णवाहिकांशी समन्वय साधा.' }, 'mp-flood-4': { title: 'अधिकृत पूर व्यवस्थापन आढावा', detail: 'SDMA/CWC धरण विसर्ग मर्यादा तपासा.' } } },
        drought: { summary: 'लाइव्ह जलाशय डेटा वॉर्ड मागणीशी जोडा आणि टँकर अडथळे व गळती कमी करा.', routeWarning: 'बाहेरील पुरवठा मार्ग टंचाई क्षेत्रात आहेत.', actions: { 'mp-drought-1': { title: 'लाइव्ह जलाशय व बोअरवेल फीड जोडा', detail: 'नमुना निर्देशांकाऐवजी वास्तविक साठा वापरा.' }, 'mp-drought-2': { title: 'पाणी गळती व नुकसान ऑडिट', detail: 'उन्हाळ्यापूर्वी मुख्य वाहिनीचा दाब तपासा.' }, 'mp-drought-3': { title: 'बाहेरील टँकर मार्ग पडताळा', detail: 'शाळा व PHC साठी पुरवठा क्षमता निश्चित करा.' } } },
        cyclone: { summary: 'निवारा केंद्रे, झाड-हटव पथके व जनरेटर इंधन यांचे समन्वयन करा.', routeWarning: 'मुख्य रुग्णालय मार्ग कचऱ्याने बंद होण्याची शक्यता आहे.', actions: { 'mp-cyclone-1': { title: 'निवारा, जनरेटर व पाणीसाठा ऑडिट', detail: '72 तासांचे डिझेल व पिण्याचे पाणी निश्चित करा.' }, 'mp-cyclone-2': { title: 'मुख्य मार्गांवर झाड-हटव पथके सज्ज ठेवा', detail: 'रुग्णवाहिका मार्ग खुला ठेवण्यासाठी शीघ्र पथके नेमा.' }, 'mp-cyclone-3': { title: 'किनारी स्थलांतर समन्वय', detail: 'IMD RSMC व SDMA बुलेटिनशी घोषणा जुळवा.' }, 'mp-cyclone-4': { title: 'टेलिकॉम, VHF व सौर बॅकअप बळकट करा', detail: 'वीज गेल्यास नियंत्रण कक्षांत VHF रेडिओ सुरू ठेवा.' } } },
      },
    },
  },
};
