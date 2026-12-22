import type { LanguageCode, TranslationDict } from './translations';
import type {
  ConfidenceLevel,
  CycloneBasin,
  CycloneEvent,
  DistrictRecord,
  ExposureStatus,
  FacilityRecord,
} from '../types/climate';

export interface PlaceTranslation {
  countryIndia: string;
  cities: Record<string, string>;
  states: Record<string, string>;
  /** Optional localized facility names; preserves recognizable English acronyms in parentheses. */
  facilities: Record<string, string>;
  /** Optional localized feeder corridor names (falls back safely to English corridor string). */
  corridors: Record<string, string>;
}

export const PLACE_TRANSLATIONS: Record<LanguageCode, PlaceTranslation> = {
  en: {
    countryIndia: 'India',
    cities: {
      'all-india': 'All India (National Overview)',
      visakhapatnam: 'Visakhapatnam',
      chennai: 'Chennai',
      nagpur: 'Nagpur',
      delhi: 'Delhi NCR',
      mumbai: 'Mumbai',
      bengaluru: 'Bengaluru',
      kolkata: 'Kolkata',
      hyderabad: 'Hyderabad',
      ahmedabad: 'Ahmedabad',
      jaipur: 'Jaipur',
      guwahati: 'Guwahati',
      kochi: 'Kochi',
      lucknow: 'Lucknow',
    },
    states: {
      'Andhra Pradesh': 'Andhra Pradesh',
      'Tamil Nadu': 'Tamil Nadu',
      Maharashtra: 'Maharashtra',
      Delhi: 'Delhi',
      Karnataka: 'Karnataka',
      'West Bengal': 'West Bengal',
      Telangana: 'Telangana',
      Gujarat: 'Gujarat',
      Rajasthan: 'Rajasthan',
      Assam: 'Assam',
      Kerala: 'Kerala',
      'Uttar Pradesh': 'Uttar Pradesh',
    },
    facilities: {
      'vsk-kgh': 'King George Hospital (KGH)',
      'vsk-gvmc': 'GVMC Central Office (Tenneti Bhavan)',
      'ngp-gmch': 'GMCH Nagpur (Medical College Hospital)',
      'del-aiims': 'AIIMS New Delhi',
      'mum-kem': 'KEM Hospital (King Edward Memorial)',
      'blr-victoria': 'Victoria Hospital (BMCRI)',
      'kol-sskm': 'SSKM Hospital (IPGMER)',
      'jai-sms': 'SMS Hospital (Sawai Man Singh)',
      'guw-gmch': 'GMCH Guwahati (Bhangagarh)',
      'lko-kgmu': 'KGMU Hospital (King George Medical)',
    },
    corridors: {},
  },
  hi: {
    countryIndia: 'भारत',
    cities: {
      'all-india': 'अखिल भारत (राष्ट्रीय अवलोकन)',
      visakhapatnam: 'विशाखापत्तनम',
      chennai: 'चेन्नई',
      nagpur: 'नागपुर',
      delhi: 'दिल्ली NCR',
      mumbai: 'मुंबई',
      bengaluru: 'बेंगलुरु',
      kolkata: 'कोलकाता',
      hyderabad: 'हैदराबाद',
      ahmedabad: 'अहमदाबाद',
      jaipur: 'जयपुर',
      guwahati: 'गुवाहाटी',
      kochi: 'कोच्चि',
      lucknow: 'लखनऊ',
    },
    states: {
      'Andhra Pradesh': 'आंध्र प्रदेश',
      'Tamil Nadu': 'तमिलनाडु',
      Maharashtra: 'महाराष्ट्र',
      Delhi: 'दिल्ली',
      Karnataka: 'कर्नाटक',
      'West Bengal': 'पश्चिम बंगाल',
      Telangana: 'तेलंगाना',
      Gujarat: 'गुजरात',
      Rajasthan: 'राजस्थान',
      Assam: 'असम',
      Kerala: 'केरल',
      'Uttar Pradesh': 'उत्तर प्रदेश',
    },
    facilities: {
      'vsk-kgh': 'किंग जॉर्ज अस्पताल (KGH)',
      'vsk-rly': 'विशाखापत्तनम रेलवे स्टेशन',
      'vsk-gvmc': 'GVMC केंद्रीय कार्यालय (तेन्नेटी भवन)',
      'vsk-au': 'आंध्र विश्वविद्यालय मुख्य परिसर',
      'vsk-kphc': 'कंचेरपालेम प्राथमिक स्वास्थ्य केंद्र',
      'vsk-gajuwaka': 'गाजुवाका सामुदायिक चक्रवात आश्रय',
      'vsk-mvp-water': 'MVP कॉलोनी सेक्टर 6 जलाशय',
      'vsk-pendurthi-school': 'जिला परिषद हाई स्कूल, पेंदुर्थी',
      'chn-rgggh': 'राजीव गांधी राजकीय सामान्य अस्पताल',
      'chn-saidapet': 'सैदापेट मॉडल उच्चतर माध्यमिक विद्यालय',
      'chn-velachery': 'वेलाचेरी राहत एवं सामुदायिक हॉल',
      'chn-chembarambakkam': 'चेंबरमबक्कम जल ग्रहण केंद्र',
      'ngp-gmch': 'शासकीय चिकित्सा महाविद्यालय व अस्पताल (GMCH)',
      'ngp-sitabuldi-school': 'सीताबर्डी नगर माध्यमिक विद्यालय',
      'ngp-ambazari': 'अंबाझरी जल प्रदाय केंद्र',
      'ngp-hingna': 'हिंगणा सामुदायिक स्वास्थ्य केंद्र',
      'del-aiims': 'अखिल भारतीय आयुर्विज्ञान संस्थान (AIIMS नई दिल्ली)',
      'del-ndls': 'नई दिल्ली रेलवे स्टेशन',
      'del-ito-shelter': 'ITO नागरिक राहत एवं सामुदायिक केंद्र',
      'del-najafgarh': 'नजफगढ़ जल आपूर्ति केंद्र',
      'mum-kem': 'के.ई.एम. अस्पताल (KEM)',
      'mum-dadar': 'दादर रेल इंटरचेंज',
      'mum-kurla': 'कुर्ला राहत एवं नागरिक हॉल',
      'mum-bhandup': 'भांडुप जल परिसर केंद्र',
      'blr-victoria': 'विक्टोरिया अस्पताल (BMCRI)',
      'blr-bellandur': 'बेलंदूर पब्लिक स्कूल',
      'blr-yelahanka': 'यलहंका जल प्रदाय केंद्र',
      'kol-sskm': 'एस.एस.के.एम. अस्पताल (SSKM / IPGMER)',
      'kol-dhapa': 'धापा सामुदायिक विद्यालय एवं आश्रय',
      'kol-saltlake': 'सॉल्ट लेक सेक्टर V उपयोगिता केंद्र',
      'hyd-ogh': 'उस्मानिया सामान्य अस्पताल',
      'hyd-sec': 'सिकंदराबाद रेलवे स्टेशन',
      'hyd-himayat': 'हिमायत सागर उपयोगिता केंद्र',
      'amd-civil': 'सिविल अस्पताल अहमदाबाद',
      'amd-school': 'साबरमती रिवरफ्रंट नगर विद्यालय',
      'amd-vatva': 'वटवा जल वितरण डिपो',
      'jai-sms': 'सवाई मानसिंह अस्पताल (SMS)',
      'jai-sanganer': 'सांगानेर राजकीय विद्यालय',
      'jai-ramgarh': 'रामगढ़ जलग्रहण केंद्र',
      'guw-gmch': 'गुवाहाटी चिकित्सा महाविद्यालय (GMCH भांगागढ़)',
      'guw-zooroad': 'ज़ू रोड सामुदायिक आश्रय',
      'guw-pandu': 'पांडु घाट जल बिंदु',
      'koc-gh': 'एर्नाकुलम सामान्य अस्पताल',
      'koc-vyttila': 'वित्तिला गतिशीलता एवं जल निकासी केंद्र',
      'koc-aluva': 'अलुवा नागरिक आश्रय एवं जल ग्रहण',
      'lko-kgmu': 'किंग जॉर्ज चिकित्सा विश्वविद्यालय (KGMU)',
      'lko-gomti': 'गोमती नगर नागरिक विद्यालय एवं आश्रय',
      'lko-chinhat': 'चिनहट जल आपूर्ति केंद्र',
    },
    corridors: {
      'KGH Down Rd – Jagadamba – Station Feeder': 'KGH डाउन रोड – जगदंबा – स्टेशन फीडर',
      'Gnanapuram – Kancherapalem Approach': 'ज्ञानापुरम – कंचेरपालेम संपर्क मार्ग',
      'Medical Sq – Sitabuldi Referral Link': 'मेडिकल स्क्वायर – सीताबर्डी रेफरल मार्ग',
      'Aurobindo Marg – Central Referral Link': 'अरबिंदो मार्ग – केंद्रीय रेफरल लिंक',
      'Parel – Hindmata Ambulance Spine': 'परेल – हिंदमाता एम्बुलेंस मार्ग',
    },
  },
  te: {
    countryIndia: 'భారతదేశం',
    cities: {
      'all-india': 'అఖిల భారతదేశం (జాతీయ అవలోకనం)',
      visakhapatnam: 'విశాఖపట్నం',
      chennai: 'చెన్నై',
      nagpur: 'నాగ్‌పూర్',
      delhi: 'ఢిల్లీ NCR',
      mumbai: 'ముంబై',
      bengaluru: 'బెంగళూరు',
      kolkata: 'కోల్‌కతా',
      hyderabad: 'హైదరాబాద్',
      ahmedabad: 'అహ్మదాబాద్',
      jaipur: 'జైపూర్',
      guwahati: 'గౌహతి',
      kochi: 'కొచ్చి',
      lucknow: 'లక్నో',
    },
    states: {
      'Andhra Pradesh': 'ఆంధ్రప్రదేశ్',
      'Tamil Nadu': 'తమిళనాడు',
      Maharashtra: 'మహారాష్ట్ర',
      Delhi: 'ఢిల్లీ',
      Karnataka: 'కర్ణాటక',
      'West Bengal': 'పశ్చిమ బెంగాల్',
      Telangana: 'తెలంగాణ',
      Gujarat: 'గుజరాత్',
      Rajasthan: 'రాజస్థాన్',
      Assam: 'అస్సాం',
      Kerala: 'కేరళ',
      'Uttar Pradesh': 'ఉత్తరప్రదేశ్',
    },
    facilities: {
      'vsk-kgh': 'కింగ్ జార్జ్ ఆసుపత్రి (KGH)',
      'vsk-rly': 'విశాఖపట్నం రైల్వే స్టేషన్',
      'vsk-gvmc': 'GVMC ప్రధాన కార్యాలయం (తెన్నేటి భవన్)',
      'vsk-au': 'ఆంధ్ర విశ్వవిద్యాలయం ప్రధాన ప్రాంగణం',
      'vsk-kphc': 'కంచరపాలెం ప్రాథమిక ఆరోగ్య కేంద్రం',
      'vsk-gajuwaka': 'గాజువాక సామాజిక తుఫాను ఆశ్రయం',
      'vsk-mvp-water': 'MVP కాలనీ సెక్టార్ 6 నీటి రిజర్వాయర్',
      'vsk-pendurthi-school': 'జిల్లా పరిషత్ హైస్కూల్, పెందుర్తి',
      'chn-rgggh': 'రాజీవ్ గాంధీ ప్రభుత్వ సాధారణ ఆసుపత్రి',
      'ngp-gmch': 'GMCH నాగ్‌పూర్ (మెడికల్ కాలేజ్ ఆసుపత్రి)',
      'del-aiims': 'AIIMS న్యూఢిల్లీ',
      'mum-kem': 'KEM ఆసుపత్రి (కింగ్ ఎడ్వర్డ్ మెమోరియల్)',
      'blr-victoria': 'విక్టోరియా ఆసుపత్రి (BMCRI)',
      'kol-sskm': 'SSKM ఆసుపత్రి (IPGMER)',
      'hyd-ogh': 'ఉస్మానియా జనరల్ ఆసుపత్రి',
      'hyd-sec': 'సికింద్రాబాద్ రైల్వే స్టేషన్',
      'hyd-himayat': 'హిమాయత్ సాగర్ యుటిలిటీ కేంద్రం',
      'amd-civil': 'సివిల్ ఆసుపత్రి అహ్మదాబాద్',
      'jai-sms': 'SMS ఆసుపత్రి (సవాయ్ మాన్ సింగ్)',
      'guw-gmch': 'GMCH గౌహతి (భంగఘర్)',
      'koc-gh': 'ఎర్నాకులం జనరల్ ఆసుపత్రి',
      'lko-kgmu': 'KGMU ఆసుపత్రి (కింగ్ జార్జ్ మెడికల్)',
    },
    corridors: {
      'KGH Down Rd – Jagadamba – Station Feeder': 'KGH డౌన్ రోడ్ – జగదాంబ – స్టేషన్ ఫీడర్',
      'Afzal Gunj – Musi Bridge Link': 'అఫ్జల్ గంజ్ – మూసీ వంతెన మార్గం',
    },
  },
  ta: {
    countryIndia: 'இந்தியா',
    cities: {
      'all-india': 'அனைத்து இந்தியா (தேசிய பார்வை)',
      visakhapatnam: 'விசாகப்பட்டினம்',
      chennai: 'சென்னை',
      nagpur: 'நாக்பூர்',
      delhi: 'டெல்லி NCR',
      mumbai: 'மும்பை',
      bengaluru: 'பெங்களூரு',
      kolkata: 'கொல்கத்தா',
      hyderabad: 'ஹைதராபாத்',
      ahmedabad: 'அகமதாபாத்',
      jaipur: 'ஜெய்ப்பூர்',
      guwahati: 'குவஹாத்தி',
      kochi: 'கொச்சி',
      lucknow: 'லக்னோ',
    },
    states: {
      'Andhra Pradesh': 'ஆந்திரப் பிரதேசம்',
      'Tamil Nadu': 'தமிழ்நாடு',
      Maharashtra: 'மகாராஷ்டிரா',
      Delhi: 'டெல்லி',
      Karnataka: 'கர்நாடகா',
      'West Bengal': 'மேற்கு வங்காளம்',
      Telangana: 'தெலங்கானா',
      Gujarat: 'குஜராத்',
      Rajasthan: 'ராஜஸ்தான்',
      Assam: 'அசாம்',
      Kerala: 'கேரளா',
      'Uttar Pradesh': 'உத்தரப் பிரதேசம்',
    },
    facilities: {
      'vsk-kgh': 'கிங் ஜார்ஜ் மருத்துவமனை (KGH)',
      'vsk-gvmc': 'GVMC தலைமை அலுவலகம் (தென்னேட்டி பவன்)',
      'chn-rgggh': 'ராஜீவ் காந்தி அரசு பொது மருத்துவமனை',
      'chn-saidapet': 'சைதாப்பேட்டை மாதிரி மேல்நிலைப் பள்ளி',
      'chn-velachery': 'வேளச்சேரி நிவாரண & சமூக கூடம்',
      'chn-chembarambakkam': 'செம்பரம்பாக்கம் நீரேற்று முனை',
      'ngp-gmch': 'GMCH நாக்பூர் (மருத்துவக் கல்லூரி)',
      'del-aiims': 'AIIMS புதுடெல்லி',
      'mum-kem': 'KEM மருத்துவமனை',
      'blr-victoria': 'விக்டோரியா மருத்துவமனை (BMCRI)',
      'kol-sskm': 'SSKM மருத்துவமனை (IPGMER)',
      'hyd-ogh': 'உஸ்மானியா பொது மருத்துவமனை',
      'amd-civil': 'சிவில் மருத்துவமனை அகமதாபாத்',
      'jai-sms': 'SMS மருத்துவமனை (சவாய் மான் சிங்)',
      'guw-gmch': 'GMCH குவஹாத்தி',
      'koc-gh': 'எர்ணாகுளம் பொது மருத்துவமனை',
      'lko-kgmu': 'KGMU மருத்துவமனை',
    },
    corridors: {
      'Park Town – Poonamallee High Rd': 'பார்க் டவுன் – பூந்தமல்லி நெடுஞ்சாலை',
      'Velachery Bypass – Vijayanagar Link': 'வேளச்சேரி பைபாஸ் – விஜயநகர் இணைப்பு',
    },
  },
  bn: {
    countryIndia: 'ভারত',
    cities: {
      'all-india': 'সমগ্র ভারত (জাতীয় চিত্র)',
      visakhapatnam: 'বিশাখাপত্তনম',
      chennai: 'চেন্নাই',
      nagpur: 'নাগপুর',
      delhi: 'দিল্লি NCR',
      mumbai: 'মুম্বাই',
      bengaluru: 'বেঙ্গালুরু',
      kolkata: 'কলকাতা',
      hyderabad: 'হায়দরাবাদ',
      ahmedabad: 'আহমেদাবাদ',
      jaipur: 'জয়পুর',
      guwahati: 'গুয়াহাটি',
      kochi: 'কোচি',
      lucknow: 'লখনউ',
    },
    states: {
      'Andhra Pradesh': 'অন্ধ্র প্রদেশ',
      'Tamil Nadu': 'তামিলনাড়ু',
      Maharashtra: 'মহারাষ্ট্র',
      Delhi: 'দিল্লি',
      Karnataka: 'কর্ণাটক',
      'West Bengal': 'পশ্চিমবঙ্গ',
      Telangana: 'তেলেঙ্গানা',
      Gujarat: 'গুজরাট',
      Rajasthan: 'রাজস্থান',
      Assam: 'আসাম',
      Kerala: 'কেরালা',
      'Uttar Pradesh': 'উত্তর প্রদেশ',
    },
    facilities: {
      'vsk-kgh': 'কিং জর্জ হাসপাতাল (KGH)',
      'vsk-gvmc': 'GVMC কেন্দ্রীয় কার্যালয়',
      'chn-rgggh': 'রাজীব গান্ধী সরকারি সাধারণ হাসপাতাল',
      'ngp-gmch': 'GMCH নাগপুর',
      'del-aiims': 'AIIMS নয়াদিল্লি',
      'mum-kem': 'KEM হাসপাতাল',
      'blr-victoria': 'ভিক্টোরিয়া হাসপাতাল (BMCRI)',
      'kol-sskm': 'এস.এস.কে.এম. হাসপাতাল (SSKM / IPGMER)',
      'kol-dhapa': 'ধাপা কমিউনিটি স্কুল ও আশ্রয়কেন্দ্র',
      'kol-saltlake': 'সল্টলেক সেক্টর V ইউটিলিটি নোড',
      'hyd-ogh': 'ওসমানিয়া জেনারেল হাসপাতাল',
      'amd-civil': 'সিভিল হাসপাতাল আহমেদাবাদ',
      'jai-sms': 'SMS হাসপাতাল (সাওয়াই মান সিং)',
      'guw-gmch': 'GMCH গুয়াহাটি',
      'koc-gh': 'এর্নাকুলাম জেনারেল হাসপাতাল',
      'lko-kgmu': 'KGMU হাসপাতাল',
    },
    corridors: {
      'AJC Bose Rd – Central Link': 'এ.জে.সি. বোস রোড – কেন্দ্রীয় সংযোগ',
      'EM Bypass – Dhapa Approach': 'ইএম বাইপাস – ধাপা সংযোগ সড়ক',
    },
  },
  mr: {
    countryIndia: 'भारत',
    cities: {
      'all-india': 'अखिल भारत (राष्ट्रीय अवलोकन)',
      visakhapatnam: 'विशाखापट्टणम',
      chennai: 'चेन्नई',
      nagpur: 'नागपूर',
      delhi: 'दिल्ली NCR',
      mumbai: 'मुंबई',
      bengaluru: 'बेंगळुरू',
      kolkata: 'कोलकाता',
      hyderabad: 'हैदराबाद',
      ahmedabad: 'अहमदाबाद',
      jaipur: 'जयपूर',
      guwahati: 'गुवाहाटी',
      kochi: 'कोची',
      lucknow: 'लखनौ',
    },
    states: {
      'Andhra Pradesh': 'आंध्र प्रदेश',
      'Tamil Nadu': 'तामिळनाडू',
      Maharashtra: 'महाराष्ट्र',
      Delhi: 'दिल्ली',
      Karnataka: 'कर्नाटक',
      'West Bengal': 'पश्चिम बंगाल',
      Telangana: 'तेलंगणा',
      Gujarat: 'गुजरात',
      Rajasthan: 'राजस्थान',
      Assam: 'आसाम',
      Kerala: 'केरळ',
      'Uttar Pradesh': 'उत्तर प्रदेश',
    },
    facilities: {
      'vsk-kgh': 'किंग जॉर्ज रुग्णालय (KGH)',
      'vsk-gvmc': 'GVMC मुख्य कार्यालय',
      'chn-rgggh': 'राजीव गांधी शासकीय सामान्य रुग्णालय',
      'ngp-gmch': 'शासकीय वैद्यकीय महाविद्यालय रुग्णालय (GMCH नागपूर)',
      'ngp-sitabuldi-school': 'सीताबर्डी महापालिका माध्यमिक शाळा',
      'ngp-ambazari': 'अंबाझरी जलशुद्धीकरण केंद्र',
      'ngp-hingna': 'हिंगणा सामुदायिक आरोग्य केंद्र',
      'del-aiims': 'AIIMS नवी दिल्ली',
      'mum-kem': 'के.ई.एम. रुग्णालय (KEM)',
      'mum-dadar': 'दादर रेल्वे जंक्शन',
      'mum-kurla': 'कुर्ला मदत व नागरी सभागृह',
      'mum-bhandup': 'भांडुप जलसंकुल केंद्र',
      'blr-victoria': 'व्हिक्टोरिया रुग्णालय (BMCRI)',
      'kol-sskm': 'SSKM रुग्णालय (IPGMER)',
      'hyd-ogh': 'उस्मानिया सामान्य रुग्णालय',
      'amd-civil': 'सिव्हिल रुग्णालय अहमदाबाद',
      'jai-sms': 'SMS रुग्णालय (सवाई मान सिंग)',
      'guw-gmch': 'GMCH गुवाहाटी',
      'koc-gh': 'एर्नाकुलम सामान्य रुग्णालय',
      'lko-kgmu': 'KGMU रुग्णालय',
    },
    corridors: {
      'Medical Sq – Sitabuldi Referral Link': 'मेडिकल चौक – सीताबर्डी रेफरल मार्ग',
      'Parel – Hindmata Ambulance Spine': 'परळ – हिंदमाता रुग्णवाहिका मार्ग',
      'LBS Marg – Mithi Crossing': 'एल.बी.एस. मार्ग – मिठी क्रॉसिंग',
    },
  },
};

/* ---------------- Lookup Helpers with Safe Fallback ---------------- */

export function localizeCity(id: string, fallbackName: string, t: TranslationDict): string {
  return t.places.cities[id] || fallbackName;
}

export function localizeState(stateName: string, t: TranslationDict): string {
  return t.places.states[stateName] || stateName;
}

export function localizeRegionLabel(district: DistrictRecord, t: TranslationDict): string {
  if (district.id === 'all-india') {
    return `${t.ui.overviewExtra.indiaRoot} / ${t.topbar.allIndiaOption}`;
  }
  const city = localizeCity(district.id, district.name, t);
  const state = localizeState(district.state, t);
  return `${t.ui.overviewExtra.indiaRoot} / ${state} / ${city}`;
}

export function localizeFacilityName(
  facility: Pick<FacilityRecord, 'id' | 'name'> & { name_i18n?: Partial<Record<LanguageCode, string>> },
  lang: LanguageCode,
  t: TranslationDict
): string {
  return facility.name_i18n?.[lang] || t.places.facilities[facility.id] || facility.name;
}

export function localizeCorridorName(
  corridorName: string,
  t: TranslationDict,
  feeder_i18n?: Partial<Record<LanguageCode, string>>,
  lang?: LanguageCode
): string {
  if (lang && feeder_i18n?.[lang]) return feeder_i18n[lang]!;
  return t.places.corridors[corridorName] || corridorName;
}

export function localizeConfidence(level: ConfidenceLevel, t: TranslationDict): string {
  switch (level) {
    case 'HIGH CONFIDENCE':
      return t.ui.confidence.HIGH_CONFIDENCE;
    case 'LIMITED COVERAGE':
      return t.ui.confidence.LIMITED_COVERAGE;
    case 'LOW CONFIDENCE':
      return t.ui.confidence.LOW_CONFIDENCE;
    case 'REQUIRES GIS VERIFICATION':
      return t.ui.confidence.REQUIRES_GIS_VERIFICATION;
    case 'ILLUSTRATIVE DATA':
      return t.ui.confidence.ILLUSTRATIVE_DATA;
    default:
      return level;
  }
}

export function localizeExposure(
  status: ExposureStatus,
  kind: 'direct' | 'route',
  t: TranslationDict
): string {
  if (status === 'exposed') {
    return kind === 'direct'
      ? t.ui.exposure.directExposed
      : t.ui.exposure.routeIntersects;
  }
  if (status === 'potential') {
    return kind === 'direct'
      ? t.ui.exposure.directMargin
      : t.ui.exposure.routeMargin;
  }
  return t.ui.exposure.outside;
}

export function localizeBasin(basin: CycloneBasin | string, t: TranslationDict): string {
  if (basin === 'Bay of Bengal') return t.ui.cycloneMeta.basins.bayOfBengal;
  if (basin === 'Arabian Sea') return t.ui.cycloneMeta.basins.arabianSea;
  if (basin === 'North Indian Ocean') return t.ui.cycloneMeta.basins.northIndianOcean;
  return basin;
}

export function localizeAlertLevel(level: string, t: TranslationDict): string {
  const m = t.ui.cycloneMeta.alertLevels;
  if (level === 'Red') return m.Red;
  if (level === 'Orange') return m.Orange;
  if (level === 'Green') return m.Green;
  if (level === 'Watch') return m.Watch;
  return level;
}

export function localizeCycloneCategory(category: string, t: TranslationDict): string {
  const c = t.ui.cycloneMeta.categories;
  switch (category) {
    case 'Super Cyclonic Storm':
      return c.superCyclonic;
    case 'Extremely Severe Cyclonic Storm':
      return c.extremelySevere;
    case 'Very Severe Cyclonic Storm':
      return c.verySevere;
    case 'Severe Cyclonic Storm':
      return c.severe;
    case 'Cyclonic Storm':
      return c.cyclonicStorm;
    case 'Cyclonic Storm (Sample)':
      return c.cyclonicStormSample;
    case 'Deep Depression':
      return c.deepDepression;
    case 'Depression / Low Pressure':
      return c.depressionLow;
    case 'Tropical Disturbance':
      return c.tropicalDisturbance;
    case 'Potential Formation / Disturbance':
      return c.potentialFormationSample;
    default:
      return category;
  }
}

export function localizeSampleSystem(
  event: Pick<CycloneEvent, 'id' | 'name' | 'summary' | 'timestamp'>,
  t: TranslationDict
): { name: string; summary: string; timestamp: string } {
  const s = t.ui.cycloneMeta.samples;
  if (event.id === 'sample-bob-track-01') {
    return { name: s.bobName, summary: s.bobSummary, timestamp: s.bobTimestamp };
  }
  if (event.id === 'sample-arb-watch-02') {
    return { name: s.arbName, summary: s.arbSummary, timestamp: s.arbTimestamp };
  }
  return { name: event.name, summary: event.summary, timestamp: event.timestamp };
}

export function localizeTimeframe(tf: string, t: TranslationDict): string {
  const m = t.ui.prepUi.timeframes;
  if (tf === 'Pre-season') return m.preSeason;
  if (tf === 'Routine inspection') return m.routine;
  if (tf === 'Active advisory') return m.activeAdvisory;
  if (tf === 'Coordination') return m.coordination;
  return tf;
}

export function localizePriority(p: string, t: TranslationDict): string {
  const m = t.ui.prepUi.priorities;
  if (p === 'Essential') return m.essential;
  if (p === 'Recommended') return m.recommended;
  if (p === 'Coordination') return m.coordination;
  return p;
}
