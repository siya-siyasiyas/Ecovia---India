import type { AlertWindowKey } from '../config/alertWindows';
import type { LanguageCode } from './translations';

export type WindowTranslation = Record<AlertWindowKey, string>;

export interface SafetyTranslation {
  official_only_gate: string;
  unverified_ref_disclaimer: string;
  not_verified_dispatch: string;
  unverified_pin_badge: string;
  confirm_external_ref: string;
  stale_warning: string;
  stop_relying_fallback: string;
  confirm_open_btn: string;
  cancel_btn: string;
  official_bulletins_label: string;
  verified_source_label: string;
}

export const WINDOW_TRANSLATIONS: Record<LanguageCode, WindowTranslation> = {
  en: {
    cyclone_watch: 'Cyclone Watch · 48–72 hours before',
    cyclone_warning: 'Cyclone Warning · 24 hours before',
    cyclone_evac: 'Cyclone Evacuation Drill · 6–12 hours before',
    flood_warning: 'Flood Warning · 3–6 hours before',
    flash_flood_warning: 'Flash Flood Warning · up to 4 hours before',
    heatwave_warning: 'Heatwave Warning · 24 hours before',
  },
  hi: {
    cyclone_watch: 'चक्रवात निगरानी · 48–72 घंटे पहले',
    cyclone_warning: 'चक्रवात चेतावनी · 24 घंटे पहले',
    cyclone_evac: 'चक्रवात निकासी अभ्यास · 6–12 घंटे पहले',
    flood_warning: 'बाढ़ चेतावनी · 3–6 घंटे पहले',
    flash_flood_warning: 'अचानक बाढ़ चेतावनी · 4 घंटे तक पहले',
    heatwave_warning: 'लू चेतावनी · 24 घंटे पहले',
  },
  te: {
    cyclone_watch: 'తుఫాను నిఘా · 48–72 గంటల ముందు',
    cyclone_warning: 'తుఫాను హెచ్చరిక · 24 గంటల ముందు',
    cyclone_evac: 'తుఫాను తరలింపు కసరత్తు · 6–12 గంటల ముందు',
    flood_warning: 'వరద హెచ్చరిక · 3–6 గంటల ముందు',
    flash_flood_warning: 'ఆకస్మిక వరద హెచ్చరిక · 4 గంటల వరకు ముందు',
    heatwave_warning: 'వడగాలుల హెచ్చరిక · 24 గంటల ముందు',
  },
  ta: {
    cyclone_watch: 'புயல் கண்காணிப்பு · 48–72 மணி நேரம் முன்',
    cyclone_warning: 'புயல் எச்சரிக்கை · 24 மணி நேரம் முன்',
    cyclone_evac: 'புயல் வெளியேற்ற ஒத்திகை · 6–12 மணி நேரம் முன்',
    flood_warning: 'வெள்ள எச்சரிக்கை · 3–6 மணி நேரம் முன்',
    flash_flood_warning: 'திடீர் வெள்ள எச்சரிக்கை · 4 மணி நேரம் வரை முன்',
    heatwave_warning: 'வெப்ப அலை எச்சரிக்கை · 24 மணி நேரம் முன்',
  },
  bn: {
    cyclone_watch: 'ঘূর্ণিঝড় নজরদারি · ৪৮–৭২ ঘণ্টা আগে',
    cyclone_warning: 'ঘূর্ণিঝড় সতর্কতা · ২৪ ঘণ্টা আগে',
    cyclone_evac: 'ঘূর্ণিঝড় সরিয়ে নেওয়ার মহড়া · ৬–১২ ঘণ্টা আগে',
    flood_warning: 'বন্যা সতর্কতা · ৩–৬ ঘণ্টা আগে',
    flash_flood_warning: 'আকস্মিক বন্যা সতর্কতা · সর্বোচ্চ ৪ ঘণ্টা আগে',
    heatwave_warning: 'তাপপ্রবাহ সতর্কতা · ২৪ ঘণ্টা আগে',
  },
  mr: {
    cyclone_watch: 'चक्रीवादळ निरीक्षण · 48–72 तास आधी',
    cyclone_warning: 'चक्रीवादळ इशारा · 24 तास आधी',
    cyclone_evac: 'चक्रीवादळ स्थलांतर सराव · 6–12 तास आधी',
    flood_warning: 'पूर इशारा · 3–6 तास आधी',
    flash_flood_warning: 'अचानक पूर इशारा · 4 तासांपर्यंत आधी',
    heatwave_warning: 'उष्णतेची लाट इशारा · 24 तास आधी',
  },
};

export const SAFETY_TRANSLATIONS: Record<LanguageCode, SafetyTranslation> = {
  en: {
    official_only_gate: 'Only advisories verified with an official source (IMD, CWC, NDMA, or GDACS) and timestamp appear as active alerts. AI chat and user notes never trigger official alerts.',
    unverified_ref_disclaimer: 'Reference coordinates shown here are illustrative/landmark estimates — always confirm live access, road closures, and site status locally.',
    not_verified_dispatch: 'Not a verified emergency dispatch system. For life-threatening emergencies call 112 (National Emergency) or 108 (Ambulance) immediately.',
    unverified_pin_badge: 'Unverified pin · GIS check needed',
    confirm_external_ref: 'You are opening an external map reference for an illustrative landmark coordinate. Verify the route and local conditions before travelling.',
    stale_warning: 'Cached data is {min}m old — verify with official live bulletins before acting.',
    stop_relying_fallback: 'Stop relying on app estimates when GPS fails or data is missing/expired. Use official IMD/CWC/NDMA bulletins or call 112 / 108 directly.',
    confirm_open_btn: 'Open external map',
    cancel_btn: 'Cancel',
    official_bulletins_label: 'Official bulletins',
    verified_source_label: 'Verified source',
  },
  hi: {
    official_only_gate: 'केवल आधिकारिक स्रोत (IMD, CWC, NDMA, या GDACS) व समय-मुहर वाली चेतावनियां ही सक्रिय अलर्ट के रूप में दिखती हैं। AI चैट या उपयोगकर्ता नोट्स आधिकारिक अलर्ट नहीं हैं।',
    unverified_ref_disclaimer: 'यहाँ दिखाए गए निर्देशांक उदाहरणात्मक/अनुमानित हैं — यात्रा से पहले स्थानीय पहुँच व मार्ग स्थिति की पुष्टि करें।',
    not_verified_dispatch: 'यह सत्यापित आपातकालीन डिस्पैच प्रणाली नहीं है। गंभीर आपात स्थिति में तुरंत 112 या 108 पर कॉल करें।',
    unverified_pin_badge: 'असत्यापित पिन · GIS जाँच आवश्यक',
    confirm_external_ref: 'आप एक उदाहरणात्मक स्थान के लिए बाहरी मानचित्र लिंक खोल रहे हैं। यात्रा से पहले मार्ग और स्थानीय स्थिति सत्यापित करें।',
    stale_warning: 'कॅश्ड डेटा {min} मिनट पुराना है — निर्णय लेने से पहले आधिकारिक बुलेटिन देखें।',
    stop_relying_fallback: 'GPS विफल होने या डेटा अनुपलब्ध/पुराना होने पर ऐप अनुमानों पर निर्भर न रहें। सीधे IMD/CWC/NDMA बुलेटिन देखें या 112 / 108 पर कॉल करें।',
    confirm_open_btn: 'बाहरी मानचित्र खोलें',
    cancel_btn: 'रद्द करें',
    official_bulletins_label: 'आधिकारिक बुलेटिन',
    verified_source_label: 'सत्यापित स्रोत',
  },
  te: {
    official_only_gate: 'అధికారిక మూలం (IMD, CWC, NDMA, లేదా GDACS) మరియు టైమ్‌స్టాంప్ ఉన్న హెచ్చరికలే క్రియాశీల అలర్ట్‌లుగా కనిపిస్తాయి. AI చాట్ లేదా యూజర్ గమనికలు అధికారిక అలర్ట్‌లు కావు.',
    unverified_ref_disclaimer: 'ఇక్కడ చూపిన కోఆర్డినేట్లు నమూనా అంచనాలు మాత్రమే — స్థానిక రహదారి పరిస్థితిని తప్పక నిర్ధారించుకోండి.',
    not_verified_dispatch: 'ఇది ధృవీకరించబడిన అత్యవసర డిస్పాచ్ వ్యవస్థ కాదు. తక్షణ ప్రమాదంలో 112 లేదా 108కు కాల్ చేయండి.',
    unverified_pin_badge: 'ధృవీకరించని పిన్ · GIS తనిఖీ అవసరం',
    confirm_external_ref: 'మీరు నమూనా ప్రదేశం కోసం బాహ్య మ్యాప్ లింక్ తెరుస్తున్నారు. ప్రయాణానికి ముందు మార్గాన్ని నిర్ధారించుకోండి.',
    stale_warning: 'క్యాష్ డేటా {min} నిమిషాల పాతది — చర్య తీసుకునే ముందు అధికారిక బులెటిన్‌లు చూడండి.',
    stop_relying_fallback: 'GPS విఫలమైతే లేదా డేటా గడువు ముగిస్తే యాప్ అంచనాలపై ఆధారపడకండి. అధికారిక IMD/CWC/NDMA బులెటిన్‌లు చూడండి లేదా 112 / 108కు కాల్ చేయండి.',
    confirm_open_btn: 'బాహ్య మ్యాప్ తెరువు',
    cancel_btn: 'రద్దు',
    official_bulletins_label: 'అధికారిక బులెటిన్‌లు',
    verified_source_label: 'ధృవీకరించిన మూలం',
  },
  ta: {
    official_only_gate: 'அதிகாரப்பூர்வ ஆதாரம் (IMD, CWC, NDMA, அல்லது GDACS) மற்றும் நேர முத்திரை உள்ள எச்சரிக்கைகள் மட்டுமே செயலில் உள்ள அலர்ட்டாக காட்டப்படும். AI உரையாடல் அதிகாரப்பூர்வ அலர்ட் அல்ல.',
    unverified_ref_disclaimer: 'இங்குள்ள இடக் குறியீடுகள் மாதிரி மதிப்பீடுகள் மட்டுமே — பயணத்திற்கு முன் உள்ளூர் சாலை நிலையை உறுதிப்படுத்தவும்.',
    not_verified_dispatch: 'இது சரிபார்க்கப்பட்ட அவசர அனுப்புதல் அமைப்பு அல்ல. உடனடி அவசரத்திற்கு 112 அல்லது 108ஐ அழைக்கவும்.',
    unverified_pin_badge: 'சரிபார்க்கப்படாத பின் · GIS ஆய்வு தேவை',
    confirm_external_ref: 'மாதிரி இடத்திற்கான வெளிப்புற வரைபட இணைப்பைத் திறக்கிறீர்கள். பயணத்திற்கு முன் வழியை உறுதிப்படுத்தவும்.',
    stale_warning: 'கேச் தரவு {min} நிமிடம் பழமையானது — அதிகாரப்பூர்வ அறிவிப்புகளைச் சரிபார்க்கவும்.',
    stop_relying_fallback: 'GPS தோல்வியடைந்தாலோ தரவு பழமையானாலோ செயலி மதிப்பீடுகளை நம்ப வேண்டாம். IMD/CWC/NDMA அறிவிப்புகளைப் பார்க்கவும் அல்லது 112 / 108ஐ அழைக்கவும்.',
    confirm_open_btn: 'வெளிப்புற வரைபடம் திற',
    cancel_btn: 'ரத்து',
    official_bulletins_label: 'அதிகாரப்பூர்வ அறிவிப்புகள்',
    verified_source_label: 'சரிபார்க்கப்பட்ட ஆதாரம்',
  },
  bn: {
    official_only_gate: 'শুধুমাত্র সরকারি উৎস (IMD, CWC, NDMA, বা GDACS) ও সময়চিহ্নসহ যাচাইকৃত সতর্কতাই সক্রিয় অ্যালার্ট হিসেবে দেখানো হয়। AI চ্যাট কখনোই সরকারি অ্যালার্ট নয়।',
    unverified_ref_disclaimer: 'এখানে দেখানো স্থানাঙ্কগুলো নমুনা অনুমান মাত্র — যাত্রার আগে স্থানীয় পথের অবস্থা যাচাই করুন।',
    not_verified_dispatch: 'এটি যাচাইকৃত জরুরি ডিসপ্যাচ সিস্টেম নয়। জীবন-হুমকির জরুরি অবস্থায় অবিলম্বে 112 বা 108 নম্বরে কল করুন।',
    unverified_pin_badge: 'অযাচাইকৃত পিন · GIS যাচাই প্রয়োজন',
    confirm_external_ref: 'আপনি একটি নমুনা স্থানের জন্য বাহ্যিক ম্যাপ লিংক খুলছেন। যাত্রার আগে রুট ও স্থানীয় অবস্থা যাচাই করুন।',
    stale_warning: 'ক্যাশ ডেটা {min} মিনিট পুরোনো — পদক্ষেপ নেওয়ার আগে সরকারি বুলেটিন যাচাই করুন।',
    stop_relying_fallback: 'GPS ব্যর্থ হলে বা ডেটা পুরোনো/অনুপস্থিত থাকলে অ্যাপ অনুমানের ওপর নির্ভর করবেন না। সরাসরি IMD/CWC/NDMA বুলেটিন দেখুন বা 112 / 108 নম্বরে কল করুন।',
    confirm_open_btn: 'বাহ্যিক ম্যাপ খুলুন',
    cancel_btn: 'বাতিল',
    official_bulletins_label: 'সরকারি বুলেটিন',
    verified_source_label: 'যাচাইকৃত উৎস',
  },
  mr: {
    official_only_gate: 'फक्त अधिकृत स्रोत (IMD, CWC, NDMA किंवा GDACS) आणि वेळेची नोंद असलेल्या सूचनाच सक्रिय अलर्ट म्हणून दिसतात. AI चॅट अधिकृत अलर्ट नाही.',
    unverified_ref_disclaimer: 'येथे दर्शविलेले निर्देशांक नमुना/अंदाजित आहेत — प्रवासापूर्वी स्थानिक रस्ता स्थिती तपासा.',
    not_verified_dispatch: 'ही सत्यापित आपत्कालीन डिस्पॅच प्रणाली नाही. गंभीर आपत्कालीन स्थितीत त्वरित 112 किंवा 108 वर कॉल करा.',
    unverified_pin_badge: 'असत्यापित पिन · GIS तपासणी आवश्यक',
    confirm_external_ref: 'तुम्ही नमुना ठिकाणासाठी बाह्य नकाशा लिंक उघडत आहात. प्रवासापूर्वी मार्ग आणि स्थानिक परिस्थिती तपासा.',
    stale_warning: 'कॅश्ड डेटा {min} मिनिटे जुना आहे — कृतीपूर्वी अधिकृत बुलेटिन तपासा.',
    stop_relying_fallback: 'GPS अयशस्वी झाल्यास किंवा डेटा उपलब्ध/ताजा नसल्यास अ‍ॅप अंदाजावर अवलंबून राहू नका. थेट IMD/CWC/NDMA बुलेटिन पहा किंवा 112 / 108 वर कॉल करा.',
    confirm_open_btn: 'बाह्य नकाशा उघडा',
    cancel_btn: 'रद्द करा',
    official_bulletins_label: 'अधिकृत बुलेटिन',
    verified_source_label: 'सत्यापित स्रोत',
  },
};
