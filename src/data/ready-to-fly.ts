// Content for the "Ready to Fly" coach (src/components/tools/ReadyToFly.astro).
// Facts checked on 30 November 2026 against the sources linked beside them.
// An item with `confirm: true` is from a news or secondary source, or was not verified:
// the page shows a "To confirm" label on it. Check those before removing the label.

export interface Src { t: string; u: string }
export interface Fact { text: string; src?: Src }
export interface Item { text: string; src?: Src; confirm?: boolean }
export interface Gate { id: string; name: string; intro: string; facts?: Fact[]; flags?: string[]; items: Item[] }

const NAV: Src = { t: 'NAVTTC', u: 'https://navttc.gov.pk/takamol/' };
const DAWN: Src = { t: 'Dawn', u: 'https://www.dawn.com/news/1961725/over-50000-travellers-stopped-for-lacking-paperwork' };
const FIA: Src = { t: 'Express Tribune', u: 'https://tribune.com.pk/story/2576246/fia-probes-offloading-of-workers-at-airports' };
const RULES: Src = { t: 'Emigration Rules 1979', u: 'https://beoe.gov.pk/files/legal-framework/Emigration_Rules_1979_Updated_2023.pdf' };
const LAB: Src = { t: 'Saudi Labor Law', u: 'https://www.hrsd.gov.sa/sites/default/files/2023-02/Labor.pdf' };
const WPS: Src = { t: 'HRSD', u: 'https://hrsd.gov.sa/en/knowledge-centre/initiatives/national-transformation-initiatives-bank/108808' };
const SAMA: Src = { t: 'SAMA', u: 'https://www.sama.gov.sa/en-US/Supervision/pages/unlicensed_activities.aspx' };
const JED: Src = { t: 'MOFA Pakistan', u: 'https://www.mofa.gov.pk/jeddah-welfare' };

export const RTF_SOURCES = [
  { name: 'NAVTTC: Pakistan–Saudi Skill Verification Program', url: NAV.u },
  { name: 'BEOE: Emigration Rules 1979 (agent fees, Rule 15)', url: RULES.u },
  { name: 'HRSD: Saudi Labor Law', url: LAB.u },
  { name: 'HRSD: Wage Protection Program', url: WPS.u },
  { name: 'SAMA: Unlicensed financial activity', url: SAMA.u },
  { name: 'MOFA Pakistan: Consulate Jeddah welfare wing', url: JED.u },
  { name: 'Dawn: Over 50,000 travellers stopped for lacking paperwork (Dec 2025)', url: DAWN.u },
  { name: 'Express Tribune: FIA probes offloading of workers at airports (Oct 2025)', url: FIA.u },
];

export const RTF = {
  ur: {
    gates: [
      {
        id: 'test', name: 'سکل ٹیسٹ', intro: 'سعودی سکل ویریفیکیشن ٹیسٹ (SVP / تکامل) کی تیاری۔',
        facts: [
          { text: 'یہ ٹیسٹ پاکستان میں NAVTTC کے ساتھ ہوتا ہے، 108 ٹریڈز کے لیے۔ 9 ستمبر 2026 سے فیس 85 امریکی ڈالر ہے (تقریباً 24,000 روپے)، پہلے 50 ڈالر تھی۔ 62 سینٹر ہیں، جن میں 44 چالو ہیں۔ تقریباً 80 فیصد لوگ پاس ہو جاتے ہیں۔', src: NAV },
          { text: 'NAVTTC ہیلپ لائن: 0800-88866 (پیر سے جمعہ، صبح 8 سے شام 4)۔', src: NAV },
        ],
        items: [
          { text: 'ویزا پر لکھی ٹریڈ دیکھ لی، اور یہ وہی کام ہے جو میں کر سکتا ہوں', confirm: true },
          { text: 'پاسپورٹ، شناختی کارڈ اور اصل کاغذات ساتھ رکھے', src: NAV },
          { text: 'ٹیسٹ سینٹر اور تاریخ معلوم کر لی' },
          { text: 'اپنے ہاتھ سے اصل کام کی پریکٹس کی (صرف کتاب نہیں)', confirm: true },
          { text: 'فیل ہونے پر کیا کرنا ہے، سینٹر سے پوچھ لیا' },
        ],
      },
      {
        id: 'offer', name: 'نوکری اصلی؟', intro: 'نیچے کے سوالوں کا جواب دیں۔ ایک بھی "ہاں" ہو تو رک کر تصدیق کریں۔',
        flags: [
          'ایجنٹ کہتا ہے وزٹ یا عمرہ ویزا پر جاؤ، وہاں ورک ویزا بن جائے گا',
          'کم ہنر پر بہت زیادہ تنخواہ، اور کوئی انٹرویو نہیں',
          '"پکا ویزا"، مفت ٹکٹ، کھانا اور رہائش کا وعدہ',
          'بھرتی صرف واٹس ایپ، ٹیلی گرام یا سوشل میڈیا پر ہو رہی ہے',
          'شروع میں ہی اصل پاسپورٹ مانگ رہا ہے',
          'ایجنٹ 15,000 روپے سے زیادہ فیس مانگ رہا ہے، یا رسید نہیں دیتا',
          'پیسے موبائل والیٹ میں تھوڑے تھوڑے کر کے یا ذاتی اکاؤنٹ میں منگوا رہا ہے',
          'کہتا ہے اقامہ یا ورک پرمٹ کے پیسے آپ دیں گے',
          'جلدی کروا رہا ہے: "آج پیسے دو ورنہ سیٹ گئی"',
        ],
        facts: [
          { text: 'لائسنس یافتہ ایجنٹ زیادہ سے زیادہ 15,000 روپے سروس فیس لے سکتا ہے، اور اگر نوکری آپ نے خود ڈھونڈی ہو تو صرف 6,000 روپے۔ اس کے علاوہ کوئی فیس جائز نہیں۔', src: RULES },
          { text: 'سعودی قانون کے مطابق اقامہ، ورک پرمٹ، ایگزٹ ری انٹری اور واپسی کا ٹکٹ کمپنی کی ذمہ داری ہے۔', src: LAB },
        ],
        items: [
          { text: 'ایجنٹ کا لائسنس نمبر لیا اور بیورو آف امیگریشن (beoe.gov.pk) کی فہرست میں "active" دیکھا', confirm: true },
          { text: 'لکھا ہوا معاہدہ لیا جس میں کمپنی، کام اور تنخواہ ہے' },
          { text: 'ہر ادائیگی کی مہر والی رسید لی', src: RULES },
          { text: 'visa.mofa.gov.sa پر ویزا چیک کیا: یہ ورک ویزا ہے، وزٹ یا عمرہ نہیں', confirm: true },
        ],
      },
      {
        id: 'airport', name: 'ایئرپورٹ', intro: 'آف لوڈ ہونے سے بچنے کے لیے کاغذات۔',
        facts: [
          { text: '2025 میں تقریباً 66,000 مسافر آف لوڈ ہوئے، جن میں سے تقریباً 51,000 کاغذات پورے نہ ہونے پر روکے گئے۔', src: DAWN },
          { text: 'گریڈ 18 یا 19 افسر کا حلف نامہ: اکتوبر 2025 میں اخبار میں یہ خبر آئی تھی، لیکن ایک ہفتے بعد FIA نے کہا کہ ایسا کوئی قانون نہیں بنا۔ کوئی "حلف نامہ" بیچے تو نہ خریدیں۔', src: FIA },
        ],
        items: [
          { text: 'پاسپورٹ اور سعودی ورک ویزا' },
          { text: 'پاسپورٹ کی مدت کافی باقی ہے (کم از کم 6 ماہ)', confirm: true },
          { text: 'پروٹیکٹر آف امیگرنٹس کی مہر / سرٹیفکیٹ', confirm: true },
          { text: 'نوکری کا معاہدہ اور فارن سروس ایگریمنٹ (FSA)', confirm: true },
          { text: 'میڈیکل سرٹیفکیٹ', confirm: true },
          { text: 'SVP سرٹیفکیٹ (اگر ٹریڈ کے لیے ضروری ہو)', src: NAV },
          { text: 'شناختی کارڈ، ٹکٹ اور انشورنس پالیسی کی کاپی', confirm: true },
          { text: 'سب کاغذات کی فوٹو کاپی اور فون میں تصویریں' },
          { text: 'کمپنی کا نام، شہر، کام اور تنخواہ زبانی یاد ہے' },
        ],
      },
      {
        id: 'month', name: 'پہلا مہینہ', intro: 'سعودی پہنچ کر پہلے مہینے کی باتیں۔',
        facts: [
          { text: 'تنخواہ کم از کم مہینے میں ایک بار ملنی چاہیے، اور کمپنی عدالت کے حکم کے بغیر تنخواہ نہیں روک سکتی۔ پروبیشن زیادہ سے زیادہ 90 دن ہے۔', src: LAB },
          { text: 'مشکل میں (تنخواہ نہ ملے، پاسپورٹ لے لیا جائے، زیادتی ہو): پاکستان قونصل خانہ جدہ، ویلفیئر ونگ 012-6611661 (اتوار سے جمعرات، 9 سے 3)۔ ریاض میں پاکستانی سفارت خانے کے کمیونٹی ویلفیئر سیکشن سے رابطہ کریں۔ سب کاغذات کی کاپیاں رکھیں۔', src: JED },
        ],
        items: [
          { text: 'اقامہ کب بنے گا، کمپنی سے پوچھ لیا اور کاپی رکھی', confirm: true },
          { text: 'قوی (qiwa.sa) پر اپنا معاہدہ 10 دن کے اندر منظور کیا اور تنخواہ ملائی', confirm: true },
          { text: 'تنخواہ میرے اپنے نام کے بینک اکاؤنٹ یا سیلری کارڈ میں آتی ہے، اور کارڈ میرے پاس ہے', src: WPS },
          { text: 'پاسپورٹ اپنی مرضی کے بغیر کسی کو نہیں دیا', confirm: true },
          { text: 'اپنا اقامہ یا انگوٹھا کسی کو سم کارڈ کے لیے نہیں دیا', confirm: true },
          { text: 'ہر تنخواہ کی تاریخ اور رقم نوٹ کرتا ہوں' },
          { text: 'گھر پیسے صرف لائسنس یافتہ بینک، ایکسچینج یا ایپ سے بھیجتا ہوں، ہنڈی سے نہیں', src: SAMA },
        ],
      },
    ] as Gate[],
    chips: ['میرا ایجنٹ کہتا ہے وزٹ ویزا پر جاؤ، کیا یہ ٹھیک ہے؟', 'ایجنٹ زیادہ سے زیادہ کتنی فیس لے سکتا ہے؟', 'ایئرپورٹ پر کون سے کاغذات چاہییں؟', 'کیا اقامہ کے پیسے مجھے دینے ہوں گے؟', 'Mera test fail ho gaya, ab kya karun?'],
    ui: {
      ask: 'کوچ سے پوچھیں', ready: 'آپ کی تیاری', gate: 'گیٹ', confirm: 'تصدیق کریں', source: 'ذریعہ',
      hello: 'السلام علیکم! میں آپ کا "تیار ہو کر اڑیں" کوچ ہوں۔ سکل ٹیسٹ، نوکری اصلی ہے یا نہیں، ایئرپورٹ کے کاغذات، اور سعودی میں پہلا مہینہ، ان چار باتوں میں مدد کرتا ہوں۔ نیچے سے سوال چنیں یا اپنا سوال لکھیں۔',
      placeholder: 'اپنا سوال اردو یا رومن اردو میں لکھیں', send: 'بھیجیں', mic: 'بول کر پوچھیں', listen: 'سنیں',
      aiOn: 'جواب AI لکھتا ہے اور غلطی ہو سکتی ہے: اہم بات سرکاری دفتر سے تصدیق کریں۔',
      aiOff: 'جواب اس صفحے کی رہنمائی سے دیا جاتا ہے۔',
      busy: 'ابھی بہت سوال آ گئے ہیں، ایک منٹ بعد دوبارہ کوشش کریں۔',
      other: 'میں سکل ٹیسٹ، نوکری کی تصدیق، ایئرپورٹ کے کاغذات اور پہلے مہینے کے بارے میں مدد کرتا ہوں۔ اوپر کسی گیٹ پر کلک کریں۔',
      danger: 'خطرہ: ', next: 'اگلا قدم: اوپر "{g}" والا گیٹ کھولیں اور فہرست پوری کریں۔',
      flagsFound: 'خطرے کی {n} نشانیاں ملیں۔ ابھی کوئی پیسہ نہ دیں، پہلے ایجنٹ کا لائسنس اور ویزا چیک کریں۔',
      noFlags: 'اب تک کوئی خطرے کی نشانی نہیں۔ پھر بھی نیچے والے قدم پورے کریں۔',
      steps: 'تصدیق کے قدم', saved: 'نشان لگائیں تو بورڈنگ پاس پر آپ کی تیاری بڑھے گی۔ یہ صرف آپ کے فون میں محفوظ رہتا ہے۔',
      privacy: 'اپنا پاسپورٹ، شناختی کارڈ یا ویزا نمبر یہاں نہ لکھیں۔',
    },
  },
  en: {
    gates: [
      {
        id: 'test', name: 'Skills test', intro: 'Get ready for the Saudi Skill Verification Program (SVP / Takamol).',
        facts: [
          { text: 'In Pakistan the test is run with NAVTTC for 108 trades. From 9 September 2026 it costs USD 85 (about Rs 24,000), up from USD 50. There are 62 centres, 44 active, and about 80% of candidates pass.', src: NAV },
          { text: 'NAVTTC helpline: 0800-88866 (Monday to Friday, 8 am to 4 pm).', src: NAV },
        ],
        items: [
          { text: 'I checked the trade on my visa, and it is work I can really do', confirm: true },
          { text: 'I have my passport, CNIC and original documents ready', src: NAV },
          { text: 'I know my test centre and date' },
          { text: 'I practised the real work with my hands, not only theory', confirm: true },
          { text: 'I asked the centre what happens if I fail' },
        ],
      },
      {
        id: 'offer', name: 'Is the job real?', intro: 'Tick anything that is true. Even one tick means stop and check.',
        flags: [
          'The agent says go on a visit or Umrah visa and it will be changed to a work visa there',
          'Very high salary for little skill, and no interview',
          'A "guaranteed" visa, free ticket, food and housing',
          'Recruitment only through WhatsApp, Telegram or social media',
          'They want your original passport at the start',
          'The agent asks for more than Rs 15,000, or gives no receipt',
          'Payment in small mobile-wallet amounts or into a personal account',
          'They say you must pay for the iqama or work permit',
          'They rush you: "pay today or the seat is gone"',
        ],
        facts: [
          { text: 'A licensed agent may charge at most Rs 15,000, or Rs 6,000 if you found the job yourself. Any other fee is forbidden.', src: RULES },
          { text: 'Under Saudi law the employer pays for the iqama, work permit, exit re-entry visa and your return ticket.', src: LAB },
        ],
        items: [
          { text: 'I got the agent\'s licence number and checked it is "active" on the Bureau of Emigration list (beoe.gov.pk)', confirm: true },
          { text: 'I have a written contract with the employer, job and salary' },
          { text: 'I have a stamped receipt for every payment', src: RULES },
          { text: 'I checked the visa on visa.mofa.gov.sa: it is a work visa, not visit or Umrah', confirm: true },
        ],
      },
      {
        id: 'airport', name: 'Airport', intro: 'Papers to carry so you are not offloaded.',
        facts: [
          { text: 'About 66,000 passengers were offloaded in 2025, about 51,000 of them for missing or unverified documents.', src: DAWN },
          { text: 'Grade 18–19 officer affidavit: a newspaper reported this rule in October 2025, but a week later FIA said no such requirement had been introduced. Do not buy an "affidavit" from anyone.', src: FIA },
        ],
        items: [
          { text: 'Passport and Saudi work visa' },
          { text: 'Passport valid for long enough (at least 6 months)', confirm: true },
          { text: 'Protector of Emigrants stamp or certificate', confirm: true },
          { text: 'Employment contract and Foreign Service Agreement (FSA)', confirm: true },
          { text: 'Medical certificate', confirm: true },
          { text: 'SVP certificate, if your trade needs it', src: NAV },
          { text: 'CNIC, ticket and a copy of the insurance policy', confirm: true },
          { text: 'Photocopies of everything, and photos on my phone' },
          { text: 'I can say my employer\'s name, city, job and salary from memory' },
        ],
      },
      {
        id: 'month', name: 'First month', intro: 'What to check in your first month in Saudi Arabia.',
        facts: [
          { text: 'Wages must be paid at least once a month, and the employer cannot hold them back without a court order. Probation is at most 90 days.', src: LAB },
          { text: 'In trouble (no salary, passport taken, abuse): Pakistan Consulate Jeddah, Welfare Wing, 012-6611661 (Sunday to Thursday, 9 to 3). In Riyadh, contact the Community Welfare section of the Pakistan Embassy. Keep copies of all papers.', src: JED },
        ],
        items: [
          { text: 'I asked my employer when my iqama will be ready, and kept a copy', confirm: true },
          { text: 'I approved my contract on qiwa.sa within 10 days and checked the salary', confirm: true },
          { text: 'My salary goes into a bank account or salary card in my own name, and I keep the card', src: WPS },
          { text: 'I have not handed over my passport against my will', confirm: true },
          { text: 'I have not lent my iqama or fingerprint to anyone for a SIM card', confirm: true },
          { text: 'I write down the date and amount of every salary' },
          { text: 'I send money home only through a licensed bank, exchange house or app, never hundi', src: SAMA },
        ],
      },
    ] as Gate[],
    chips: ['My agent says go on a visit visa. Is that OK?', 'How much can an agent legally charge?', 'Which papers do I need at the airport?', 'Do I have to pay for my iqama?'],
    ui: {
      ask: 'Ask the coach', ready: 'Your readiness', gate: 'Gate', confirm: 'To confirm', source: 'Source',
      hello: 'Assalam o alaikum! I am your Ready to Fly coach. I help with four things: the skills test, whether a job is real, airport documents, and your first month in Saudi Arabia. Pick a question below or type your own.',
      placeholder: 'Type your question in English, Urdu or Roman Urdu', send: 'Send', mic: 'Speak your question', listen: 'Listen',
      aiOn: 'Answers are written by AI and can be wrong: confirm anything important with an official office.',
      aiOff: 'Answers come from the guidance on this page.',
      busy: 'Too many questions right now. Please try again in a minute.',
      other: 'I help with the skills test, checking a job offer, airport documents and the first month. Open one of the gates above.',
      danger: 'Warning sign: ', next: 'Next step: open the "{g}" gate above and complete the list.',
      flagsFound: 'Warning signs found: {n}. Do not pay anything yet: check the agent\'s licence and the visa first.',
      noFlags: 'No warning signs so far. Still complete the steps below.',
      steps: 'Steps to check', saved: 'Each tick fills your boarding pass. Your ticks stay only on your phone.',
      privacy: 'Do not type your passport, CNIC or visa number here.',
    },
  },
};
