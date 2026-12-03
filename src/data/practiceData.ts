export type Language = 'mn' | 'ja' | 'en';

export type ServiceCategory = 'all' | 'integrated' | 'psychology' | 'bodywork';

export interface PracticeService {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  indexLabel: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  durationMinutes: number;
  formatLabel: Record<Language, string>;
  priceJpy: number;
  mntPriceLabel?: Record<Language, string>;
  description: Record<Language, string>;
  outcomes: Record<Language, string[]>;
  image?: string;
  imageAlt?: Record<Language, string>;
  featured?: boolean;
}

export interface MindBodySignal {
  id: string;
  bodyZone: Record<Language, string>;
  sensation: Record<Language, string>;
  psychologicalLink: Record<Language, string>;
  bodyworkApproach: Record<Language, string>;
  recommendedServiceId: string;
  sessionNote: Record<Language, string>;
}

export interface ClientOutcome {
  id: string;
  name: Record<Language, string>;
  context: Record<Language, string>;
  serviceUsed: Record<Language, string>;
  beforeState: Record<Language, string>;
  changeProcess: Record<Language, string>;
  outcomeResult: Record<Language, string>;
}

export interface TimeSlotDay {
  id: string;
  isoDate: string;
  dateLabel: Record<Language, string>;
  weekdayLabel: Record<Language, string>;
  slots: string[];
}

export const PRACTITIONER_CONTACT = {
  mongolianAccount: 'MN60 0005 00 5561237264',
  japanAccountNumber: '11360-15681401',
  japanBankName: {
    mn: 'ゆうちょ銀行',
    ja: 'ゆうちょ銀行',
    en: 'Japan Post Bank (ゆうちょ銀行)',
  },
  japanAccountHolder: {
    mn: 'ウヌルジャルガル　アマガランバヤル',
    ja: 'ウヌルジャルガル　アマガランバヤル',
    en: 'ウヌルジャルガル　アマガランバヤル (Unurjargal Amgalanbayar)',
  },
  phone: '+81 80-5784-8886',
  phoneHref: '+818057848886',
  email: 'Unuruu.a88@gmail.com',
  facebookPageUrl: 'https://www.facebook.com/search/top?q=eternal%20knowledge',
  facebookPageLabel: 'Eternal Knowledge (Facebook)',
  workingHours: {
    title: {
      mn: 'Ажиллах цагийн хуваарь',
      ja: '営業時間',
      en: 'Working Hours',
    },
    days: {
      mn: 'Даваа–Баасан',
      ja: '月曜〜金曜',
      en: 'Monday – Friday',
    },
    summer: {
      mn: 'Өглөө 10:00 – Орой 17:00 (Зуны цагийн хуваарь · 2 сараас 10 сар хүртэл)',
      ja: '10:00〜17:00（夏季営業時間・2月〜10月）',
      en: '10:00 – 17:00 (Summer schedule · Feb – Oct)',
    },
    autumn: {
      mn: 'Өглөө 09:00 – Орой 16:00 (Намрын цагийн хуваарь)',
      ja: '09:00〜16:00（秋季営業時間）',
      en: '09:00 – 16:00 (Autumn schedule)',
    },
  },
};

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_mind_body_studio_1796218145605.jpg',
  bodywork: '/src/assets/images/therapy_bodywork_refined_1796293496562.jpg',
  counseling: '/src/assets/images/psychology_counseling_space_1796218147155.jpg',
  portrait: '/src/assets/images/practitioner_portrait_refined_1796293492371.jpg',
  diploma: '/src/assets/images/yumeiho_diploma_cabinet_1796293495805.jpg',
  qrCode: '/assets/aistudio/IMG_9494_b240ae40.jpg',
};

export const UI_COPY = {
  brandWordmark: {
    mn: 'Өнөр · Бие Сэтгэл',
    ja: 'オノル · 心身調和室',
    en: 'Unur · Mind & Body',
  },
  nav: {
    approach: {
      mn: 'Арга зүй',
      ja: '統合アプローチ',
      en: 'Approach',
    },
    services: {
      mn: 'Үйлчилгээ',
      ja: '施術・相談',
      en: 'Services',
    },
    selfCheck: {
      mn: 'Сорил',
      ja: '心身チェック',
      en: 'Self-Check',
    },
    practitioner: {
      mn: 'Өнөржаргал',
      ja: 'プロフィール',
      en: 'Practitioner',
    },
    bookCta: {
      mn: 'Цаг захиалах',
      ja: '予約する',
      en: 'Book Session',
    },
  },
  hero: {
    regionNote: {
      mn: 'Япон улс · Сэтгэлзүй ба бариа заслын ганцаарчилсан урлан',
      ja: '日本国内 · 心理カウンセリングと手技療法のプライベート空間',
      en: 'Japan · Private Mind-Body Counseling & Bodywork Studio',
    },
    headline: {
      mn: 'Сэтгэлийн ачааллыг сонсож, биеийн чангарлыг суллах нэгдмэл орон зай',
      ja: '心の声に耳を澄まし、身体のこわばりを解きほぐす統合ケア',
      en: 'A quiet space to listen to the mind and release tension held in the body',
    },
    lead: {
      mn: 'Японд ажиллаж, амьдарч буй хурдтай хэмнэл дунд дутуу яригдсан сэтгэлийн дарамт биед хөшилт, ядаргаа болон хадгалагддаг. Сэтгэлзүйн нарийн ярилцлага болон мэдрэмжтэй бариа заслыг нэг дор хослуулан таныг дотоод тэнцвэрт тань буцаана.',
      ja: '日々の忙しさの中で言葉にできなかった心の負担は、肩や背中、呼吸の浅さとなって身体に現れます。丁寧な心理対話と東洋の手技療法をひとつに結び、本来の穏やかな調和を取り戻します。',
      en: 'In the fast pace of daily life in Japan, unspoken emotional strain often settles into the shoulders, back, and shallow breathing. By weaving together attentive psychological counseling and restorative bodywork, we guide your nervous system back to balance.',
    },
    primaryCta: {
      mn: 'Анхны уулзалт захиалах',
      ja: '初回セッションを予約',
      en: 'Book Initial Session',
    },
    secondaryCta: {
      mn: 'Үйлчилгээтэй танилцах',
      ja: 'プログラムを見る',
      en: 'Explore Programs',
    },
    imageAlt: {
      mn: 'Япон дахь сэтгэлзүй болон бариа заслын нам гүм урлангийн орчин',
      ja: '静かな光が差し込む日本式カウンセリング・施術スタジオ',
      en: 'Serene Japanese cedar and shoji studio for counseling and bodywork',
    },
  },
  heroMetrics: [
    {
      value: { mn: '90 минут', ja: '90分', en: '90 min' },
      label: {
        mn: 'Сэтгэлзүй ба бариа заслын нэгдсэн үндсэн уулзалт',
        ja: '心理対話とボディワークを組み合わせた基本コース',
        en: 'Signature integrated counseling and bodywork session',
      },
    },
    {
      value: { mn: '2 үе шат', ja: '2段階構成', en: '2-Phase Flow' },
      label: {
        mn: 'Сэтгэлийн тайлал ба мэдрэлийн системийг амраах бариа',
        ja: '思考の整理と神経系を鎮める手技ケアの両輪',
        en: 'Reflective psychological dialogue paired with restorative touch',
      },
    },
    {
      value: { mn: 'Япон · Биечлэн', ja: '対面セッション', en: 'In-Person · Japan' },
      label: {
        mn: 'Хэн ч саад болохгүй ганцаарчилсан нам гүм урлан',
        ja: '完全予約制の静謐なプライベート空間',
        en: 'By-appointment private sanctuary with complete confidentiality',
      },
    },
    {
      value: { mn: 'Онлайн', ja: 'オンライン対応', en: 'Online Available' },
      label: {
        mn: 'Японы аль ч хот болон Монголоос холбогдох боломж',
        ja: '日本全国および海外からのビデオ相談に対応',
        en: 'Video counseling across Japan, Mongolia, and worldwide',
      },
    },
  ],
  methodology: {
    kicker: {
      mn: 'Нэгдсэн арга зүй',
      ja: '心身統合メソッド',
      en: 'Integrated Methodology',
    },
    title: {
      mn: 'Яагаад сэтгэлзүй болон бариа заслыг хамтад нь хийдэг вэ?',
      ja: 'なぜ「心理対話」と「手技療法」を同時に行うのか',
      en: 'Why pair psychological counseling with hands-on bodywork?',
    },
    intro: {
      mn: 'Хүний ухамсар асуудлыг мартах гэж хичээсэн ч бие махбод бүх стресс, түгшүүрийг булчингийн зангилаа, өнгөц амьсгал хэлбэрээр санаж байдаг. Зөвхөн ярилцах эсвэл зөвхөн бариа хийхээс илүү хоёуланг нь уялдуулснаар өөрчлөлт гүн бөгөөд тогтвортой үлддэг.',
      ja: '頭では「大丈夫」と思っていても、身体は緊張や未消化の感情を筋膜の張りや浅い呼吸として記憶しています。言葉による整理と穏やかな触れ合いを繋ぐことで、深い回復が定着します。',
      en: 'Even when the mind tries to move past stress, the body remembers—storing worry as tight shoulders, guarded posture, and shallow breath. Bringing talk and touch into one continuous session creates deeper, lasting relief.',
    },
    pillars: [
      {
        index: '01.',
        title: {
          mn: 'Сэтгэл зүйн аюулгүй сонсолт',
          ja: '安心感のある心理的対話',
          en: 'Grounded Psychological Listening',
        },
        body: {
          mn: 'Шүүмжлэлгүй, яаруу дүгнэлтгүй орчинд таны дотор хуримтлагдсан бодол, харийн оронд амьдрахын ганцаардал, гэр бүл болон ажлын ачааллыг цэгцлэн ярилцана.',
          ja: '異文化での生活ストレスや人間関係、言葉にしづらい疲労感を、評価のない静かな対話の中で丁寧に紐解いていきます。',
          en: 'Unpack cross-cultural stress, work pressure, family responsibilities, and unspoken emotions in an unhurried, judgment-free conversation.',
        },
      },
      {
        index: '02.',
        title: {
          mn: 'Мэдрэлийн системийг тайвшруулах бариа',
          ja: '自律神経を整える手技療法',
          en: 'Nervous-System Bodywork',
        },
        body: {
          mn: 'Ярилцлагын дараа илэрсэн биеийн чангарлын бүсэд зөөлөн гэхдээ гүн хүрэх бариа засал, амьсгалын чиглүүлэг хийснээр бие "аюулгүй байна" гэсэн дохио авч сулардаг.',
          ja: '対話で見えてきた身体の緊張ポイントに対し、深い圧と呼吸のリズムに合わせた手技を施し、神経系を休息モードへ導きます。',
          en: 'Slow, attentive manual therapy and breath pacing target the exact areas of holding uncovered during dialogue, signaling safety to the nervous system.',
        },
      },
    ],
  },
  explorer: {
    kicker: {
      mn: 'Бие сэтгэлийн холбоос',
      ja: '心と身体のセルフチェック',
      en: 'Mind-Body Self-Check',
    },
    title: {
      mn: 'Таны бие яг одоо юу өгүүлж байна вэ?',
      ja: 'いま、身体はどのようなサインを出していますか？',
      en: 'What is your body trying to tell you right now?',
    },
    subtitle: {
      mn: 'Доорх мэдрэмжүүдээс өөрт ойр байгааг сонгон сэтгэлзүй ба бариа заслын уялдааг харна уу.',
      ja: '気になる身体の状態を選ぶと、心理的背景と推奨ケアの流れをご確認いただけます。',
      en: 'Select the physical sensation closest to how you feel today to explore its emotional link and tailored care.',
    },
    psychLabel: {
      mn: 'Сэтгэлзүйн холбоо',
      ja: '心理的な背景',
      en: 'Psychological Link',
    },
    bodyLabel: {
      mn: 'Бариа заслын чиглэл',
      ja: '手技アプローチ',
      en: 'Bodywork Approach',
    },
    recommendLabel: {
      mn: 'Тохирох хөтөлбөр',
      ja: 'おすすめのコース',
      en: 'Recommended Program',
    },
    actionCta: {
      mn: 'Энэ чиглэлээр цаг товлох',
      ja: 'このテーマで予約へ進む',
      en: 'Book for This Focus',
    },
  },
  servicesSection: {
    kicker: {
      mn: 'Үйлчилгээний хөтөлбөр',
      ja: 'メニュー・料金',
      en: 'Programs & Fees',
    },
    title: {
      mn: 'Таны хэрэгцээнд нийцсэн ганцаарчилсан уулзалтууд',
      ja: '今の状態に合わせて選べるプライベート・セッション',
      en: 'Individual sessions tailored to what you carry today',
    },
    filters: [
      { id: 'all' as ServiceCategory, label: { mn: 'Бүгд', ja: 'すべて', en: 'All' } },
      {
        id: 'integrated' as ServiceCategory,
        label: { mn: 'Нэгдсэн хөтөлбөр', ja: '心身統合', en: 'Integrated' },
      },
      {
        id: 'psychology' as ServiceCategory,
        label: { mn: 'Сэтгэлзүй', ja: '心理相談', en: 'Counseling' },
      },
      {
        id: 'bodywork' as ServiceCategory,
        label: { mn: 'Бариа засал', ja: '手技療法', en: 'Bodywork' },
      },
    ],
    selectCta: {
      mn: 'Энэ үйлчилгээг сонгох',
      ja: 'このコースを選択',
      en: 'Select This Session',
    },
  },
  practitionerSection: {
    kicker: {
      mn: 'Удирдагч ба мэргэжилтэн',
      ja: 'セラピストについて',
      en: 'Meet Your Practitioner',
    },
    name: {
      mn: 'Өнөржаргал',
      ja: 'オノルジャルガル（Unurjargal）',
      en: 'Unurjargal',
    },
    role: {
      mn: 'Сэтгэлзүйч · Бариа засалч · Япон улсад суугаа бие-сэтгэлийн урланг үүсгэн байгуулагч',
      ja: '心理カウンセラー・手技療法セラピスト · 日本在住',
      en: 'Psychological Counselor · Therapeutic Bodywork Practitioner · Based in Japan',
    },
    bioParagraphs: {
      mn: [
        'Сайн байна уу. Намайг Өнөржаргал гэдэг. Би Япон улсад амьдарч, хүний сэтгэл зүйн нарийн мэдрэмж болон уламжлалт бариа заслын эрдмийг нэгтгэн ганцаарчилсан тусламж үзүүлдэг.',
        'Харийн оронд хичээж амьдрах явцад хүн сэтгэлээ чанга барьсаар нэг мэдэхэд бие нь хөшиж, нойр нь хулжиж, дотоод баяр баясгалан нь бүдгэрэх тохиолдол олон. Миний зорилго бол таны үгийг анхааралтай сонсохын зэрэгцээ гарын дулаан хүрэлтээр биед хуримтлагдсан ядаргааг тайлж, бие сэтгэлийг тань дахин нэгтгэх юм.',
      ],
      ja: [
        'こんにちは。オノルジャルガルと申します。日本を拠点に、心理学の知見と伝統的な手技療法を掛け合わせた心身統合ケアを行っています。',
        '異国での生活や日々の責任の中で、知らず知らずのうちに心と身体を切り離して頑張り続けてしまう方が多くいらっしゃいます。言葉に耳を傾け、手のぬくもりで身体の緊張を解くことで、本来の自分らしさへ戻るお手伝いをしています。',
      ],
      en: [
        'Hello, I am Unurjargal. Living and practicing in Japan, I offer private sessions that unite psychological counseling with traditional and somatic bodywork.',
        'When we push through demanding days or life in a new country, we often hold everything together mentally until our body signals exhaustion through stiffness, shallow sleep, and quiet fatigue. My work combines attentive listening with warm, restorative touch so mind and body can settle together.',
      ],
    },
    credentials: {
      mn: [
        'Сэтгэлзүйн зөвлөгөө ба соматик (биед суурилсан) арга зүй',
        'Толгой, хүзүү, мөр, нурууны гүн суллах бариа засал',
        'Японд буй монголчууд болон япон үйлчлүүлэгчдэд зориулсан орчин',
      ],
      ja: [
        '心理カウンセリングおよびソマティック（身体志向）アプローチ',
        '頭・首・肩・背中の深層筋リリースマッサージ',
        '日本語・モンゴル語でのきめ細やかな個別対応',
      ],
      en: [
        'Psychological counseling & somatic awareness integration',
        'Deep-release therapeutic bodywork for head, neck, shoulders, and back',
        'Trilingual individual care in Mongolian, Japanese, and English',
      ],
    },
    portraitAlt: {
      mn: 'Япон дахь урландаа сууж буй сэтгэлзүйч, бариа засалч Өнөржаргал',
      ja: 'スタジオで穏やかに微笑むセラピストのオノルジャルガル',
      en: 'Practitioner Unurjargal seated calmly in her Japanese studio',
    },
    proofTitle: {
      mn: 'Уулзалтын дараах бодит өөрчлөлтүүд',
      ja: 'セッションを受けられた方の変化',
      en: 'Client Experiences & Shifts',
    },
    certification: {
      kicker: {
        mn: 'Олон улсад баталгаажсан мэргэжлийн эрх',
        ja: '国際認定資格・公式認証',
        en: 'Internationally Certified Qualification',
      },
      title: {
        mn: 'Yumeiho Therapy 2-р зэргийн диплом ба QR баталгаажуулалт',
        ja: 'Yumeiho Therapy 認定証（中級・2段）＆ QR認証',
        en: 'Yumeiho Therapy Grade 2 Diploma & QR Verification',
      },
      description: {
        mn: 'Япон улсын Олон улсын урьдчилан сэргийлэх анагаах ухааны хүрээлэн (International Institute of Preventive Medicine Practice) болон "Увдист Мутар" сургалтын төвөөс олгосон гүнзгийрүүлсэн шатны диплом. Олон улсад бие даан үзлэг оношлогоо хийж, бариа засал хийх эрхтэйг доорх QR кодоор шууд баталгаажуулан шалгах боломжтой.',
        ja: '国際予防医学実践研究所（代表・北見俊治）および認定研修機関より授与された、湧命法（Yumeiho Therapy）中級・2段の公式認定証です。国際的に検査・診断および手技施術を行う資格を保有していることは、下記のQRコードよりご確認いただけます。',
        en: 'Official Grade 2 Yumeiho Therapy diploma issued by the International Institute of Preventive Medicine Practice (Director: Kitami Toshiharu) and the Uvdist Mutar Training Center (Oct 27, 2021). Scan the QR code to verify authorization to perform examination, diagnostics, and Yumeiho bodywork internationally.',
      },
      diplomaAlt: {
        mn: 'Шилэн хоргонд байрлуулсан Yumeiho Therapy 2-р зэргийн олон улсын диплом',
        ja: 'ガラスケースに収められたYumeiho Therapy 2段の認定証',
        en: 'Yumeiho Therapy Grade 2 international diploma displayed in a cedar glass cabinet',
      },
      qrAlt: {
        mn: 'Олон улсад бариа засал, үзлэг оношлогоо хийх эрхийг баталгаажуулах QR код',
        ja: '国際認定資格・施術および診断権限を確認するQRコード',
        en: 'Verification QR code confirming international Yumeiho Therapy & diagnostic authorization',
      },
      qrCaptionTitle: {
        mn: 'QR код уншуулж эрхийг шалгах',
        ja: 'QRコードで資格・認定を確認',
        en: 'Scan QR Code to Verify License',
      },
      qrDetails: {
        mn: 'Регистр №: II88080800 · Огноо: 2021.10.27 · Олон улсад үзлэг оношлогоо, бариа засал хийх эрх',
        ja: '登録番号：II88080800 · 認定日：2021年10月27日 · 国際施術・診断資格',
        en: 'Reg. No: II88080800 · Issued: 2021-10-27 · International Practice & Diagnostic Authorization',
      },
    },
  },
  booking: {
    kicker: {
      mn: 'Уулзалт товлох',
      ja: 'ご予約・お問い合わせ',
      en: 'Book & Connect',
    },
    title: {
      mn: 'Өөртөө нам гүм цаг гаргаарай',
      ja: 'ご自身のための静かな時間を予約する',
      en: 'Reserve a quiet hour for yourself',
    },
    subtitle: {
      mn: 'Доорх хүснэгтээс боломжит өдөр, цагаа сонгон хүсэлтээ илгээнэ үү. Би 24 цагийн дотор танд хариу илгээж баталгаажуулна.',
      ja: 'ご希望の日時とメニューを選んで送信してください。24時間以内に詳細と場所のご案内をお送りします。',
      en: 'Choose your preferred date, time, and session below. I will confirm your appointment and share studio or video details within 24 hours.',
    },
    formatLabel: { mn: 'Уулзалтын хэлбэр', ja: '受講形式', en: 'Session Format' },
    formatInPerson: {
      mn: 'Урлан · Биечлэн (Япон)',
      ja: '対面スタジオ（日本）',
      en: 'In-Person Studio (Japan)',
    },
    formatOnline: {
      mn: 'Онлайн видео уулзалт',
      ja: 'オンライン通話',
      en: 'Online Video Call',
    },
    dayLabel: {
      mn: 'Боломжит өдрүүд (JST · Японы цагаар)',
      ja: 'ご希望日（日本時間 JST）',
      en: 'Available Dates (JST)',
    },
    timeLabel: {
      mn: 'Цагийн сонголт',
      ja: 'ご希望時間帯',
      en: 'Time Slot',
    },
    serviceField: {
      mn: 'Сонгосон үйлчилгээ',
      ja: 'ご希望のコース',
      en: 'Selected Program',
    },
    nameField: { mn: 'Таны нэр', ja: 'お名前', en: 'Your Name' },
    namePlaceholder: {
      mn: 'Жишээ: Бат-Эрдэнэ Саран',
      ja: '例：山田 花子 / Saran',
      en: 'e.g. Saran Bat-Erdene',
    },
    contactField: {
      mn: 'Имэйл эсвэл LINE / Утас',
      ja: 'メールアドレス または LINE ID',
      en: 'Email, LINE ID, or Phone',
    },
    contactPlaceholder: {
      mn: 'name@example.com эсвэл LINE ID',
      ja: 'name@example.com / LINE ID',
      en: 'name@example.com or LINE ID',
    },
    notesField: {
      mn: 'Одоогийн бие, сэтгэлийн байдал (заавал биш)',
      ja: '現在気になっている心身の状態（任意）',
      en: 'Current physical or emotional focus (optional)',
    },
    notesPlaceholder: {
      mn: 'Жишээ: Сүүлийн үед мөр хүзүү хөшиж, шөнө бодол эргэлдээд унтахад хэцүү байна...',
      ja: '例：最近肩の張りが強く、夜なかなか寝付けない日が続いています。',
      en: 'e.g. Tight neck and shoulders lately, and my mind races before sleep...',
    },
    submitBtn: {
      mn: 'Уулзалтын хүсэлт илгээх',
      ja: '予約リクエストを送信',
      en: 'Send Booking Request',
    },
    confirmedHeading: {
      mn: 'Таны хүсэлтийг хүлээн авлаа',
      ja: '予約リクエストを受け付けました',
      en: 'Your booking request has been received',
    },
    confirmedBody: {
      mn: 'Өнөржаргал таны сонгосон цаг болон бичсэн мэдээлэлтэй танилцаад 24 цагийн дотор урлангийн хаяг эсвэл холбогдох линк илгээнэ.',
      ja: '内容を確認のうえ、24時間以内にスタジオ住所またはオンライン接続先をお送りいたします。',
      en: 'Unurjargal will review your preferred slot and notes and send confirmation details within 24 hours.',
    },
    newRequestBtn: {
      mn: 'Өөр цаг захиалах',
      ja: '別の予約リクエストを送る',
      en: 'Book Another Session',
    },
    savedRequestsTitle: {
      mn: 'Таны илгээсэн хүсэлтүүд',
      ja: '送信済みの予約リクエスト',
      en: 'Saved Requests',
    },
    clearHistoryBtn: {
      mn: 'Түүх цэвэрлэх',
      ja: '履歴を消去',
      en: 'Clear History',
    },
    errors: {
      nameRequired: {
        mn: 'Та нэрээ оруулна уу.',
        ja: 'お名前を入力してください。',
        en: 'Please enter your name.',
      },
      contactRequired: {
        mn: 'Холбоо барих имэйл эсвэл LINE ID оруулна уу.',
        ja: '連絡先（メールまたはLINE ID）を入力してください。',
        en: 'Please enter an email address, LINE ID, or phone number.',
      },
      contactInvalid: {
        mn: 'Хүчинтэй имэйл хаяг эсвэл дор хаяж 4 тэмдэгттэй LINE ID/утас оруулна уу.',
        ja: '有効なメールアドレスまたは4文字以上のIDを入力してください。',
        en: 'Please enter a valid email or a contact ID/phone of at least 4 characters.',
      },
      slotRequired: {
        mn: 'Уулзалтын цагаа сонгоно уу.',
        ja: 'ご希望の時間帯を選択してください。',
        en: 'Please choose a preferred time slot.',
      },
    },
  },
  footer: {
    locationLine: {
      mn: 'Япон улс · Сэтгэлзүй ба бариа заслын нэгдсэн урлан',
      ja: '日本国内 · 心と身体の統合カウンセリング＆手技療法',
      en: 'Japan · Integrated Mind-Body Counseling & Bodywork Studio',
    },
    languageLabel: { mn: 'Хэл:', ja: '言語:', en: 'Language:' },
    copyright: {
      mn: '© 2026 Өнөр · Бие Сэтгэлийн Орон Зай. Бүх эрх хуулиар хамгаалагдсан.',
      ja: '© 2026 オノル 心身調和室. All rights reserved.',
      en: '© 2026 Unur · Mind & Body Studio. All rights reserved.',
    },
  },
};

export const SERVICES: PracticeService[] = [
  {
    id: 'integrated-90',
    category: 'integrated',
    indexLabel: '01.',
    featured: true,
    title: {
      mn: 'Бие ба Сэтгэлийг Нэгтгэх Үндсэн Уулзалт',
      ja: '心身統合・トータルケアセッション',
      en: 'Signature Mind-Body Integration Session',
    },
    subtitle: {
      mn: 'Сэтгэлзүйн ярилцлага (40 мин) + Гүн тайвшруулах бариа засал (50 мин)',
      ja: '心理対話（40分）＋ 深層リリースマッサージ（50分）',
      en: 'Psychological counseling (40 min) + Deep-release bodywork (50 min)',
    },
    durationMinutes: 90,
    formatLabel: {
      mn: 'Япон дахь урлан',
      ja: '対面スタジオ',
      en: 'In-Person Studio',
    },
    priceJpy: 14000,
    description: {
      mn: 'Эхний 40 минутад таны сэтгэлийг чилээж буй асуудал, түгшүүр, ядаргааны уг шалтгааныг хамтдаа цэгцлэн ярилцана. Дараагийн 50 минутад ярилцлагын явцад мэдрэгдсэн биеийн чангарлыг толгой, хүзүү, мөр, нуруу болон өрцний амьсгалын цэгүүдээр суллаж бие сэтгэлийг нэгэн зэрэг амраана.',
      ja: '最初の40分で現在の心の重荷やストレスの背景を整理し、続く50分で対話中に見えた身体のこわばり（首・肩・背中・横隔膜周辺）を穏やかな手技で解きほぐす看板プログラムです。',
      en: 'We begin with 40 minutes of grounded psychological dialogue to clarify what feels heavy, followed by 50 minutes of targeted bodywork along the head, neck, shoulders, back, and diaphragm to release the physical imprint of stress.',
    },
    outcomes: {
      mn: [
        'Тархины хэт ачаалал намжиж, бодол цэгцрэх',
        'Хүзүү, мөр, нурууны архаг хөшилт зөөлрөх',
        'Гүн нойр ба тайван амьсгал сэргэх',
      ],
      ja: [
        '思考の堂々巡りが落ち着き、頭が軽くなる',
        '慢性的な首・肩・背中の緊張が緩む',
        '深い呼吸と穏やかな睡眠リズムを取り戻す',
      ],
      en: [
        'Mental overload settles and thoughts feel clearer',
        'Chronic stiffness across neck, shoulders, and upper back softens',
        'Deeper breathing and steadier night sleep return',
      ],
    },
    image: STUDIO_IMAGES.bodywork,
    imageAlt: {
      mn: 'Тайвшруулах бариа засал болон сэргээх хүрэлт',
      ja: '穏やかな自然光の中で行う手技療法セッション',
      en: 'Practitioner Unurjargal performing calm shoulder bodywork in natural daylight',
    },
  },
  {
    id: 'psychology-60',
    category: 'psychology',
    indexLabel: '02.',
    title: {
      mn: 'Сэтгэлзүйн Ганцаарчилсан Зөвлөгөө',
      ja: '個別心理カウンセリング',
      en: 'Individual Psychological Counseling',
    },
    subtitle: {
      mn: 'Соматик мэдрэмж ба амьсгалын чиглүүлэгтэй ярилцлага',
      ja: '身体感覚と呼吸を大切にする対話セッション',
      en: 'Somatic awareness & breath-guided talk therapy',
    },
    durationMinutes: 60,
    formatLabel: {
      mn: 'Урлан эсвэл Онлайн',
      ja: '対面・オンライン',
      en: 'In-Person or Online',
    },
    priceJpy: 8500,
    mntPriceLabel: {
      mn: '100,000₮ (1 цаг + 30 мин үнэгүй)',
      ja: '100,000 MNT（1時間＋30分無料延長）',
      en: '100,000 MNT (1 hr + 30 min free)',
    },
    description: {
      mn: 'Гадаад оронд амьдрах сэтгэл зүйн дасан зохицолт, гэр бүлийн харилцаа, ажлын шаталт, эсвэл дотоод түгшүүрийг эх хэлээрээ ойлгуулж ярилцах аюулгүй орон зай. Биеийн мэдрэмжийг анзаарч, гэртээ хийх амьсгалын дасгалтай хослуулна.',
      ja: '異文化での暮らしによる孤立感、仕事のプレッシャー、人間関係や不安感について安心して話せる60分。身体感覚への気づきと日常で使える呼吸法もお伝えします。',
      en: 'A dedicated 60-minute space to work through cultural transition, burnout, family dynamics, or anxiety. Includes gentle somatic check-ins and practical breath resets you can use at home.',
    },
    outcomes: {
      mn: [
        'Сэтгэл хөдлөлийг дарах бус эрүүлээр илэрхийлэх',
        'Шийдвэр гаргах дотоод тодорхой байдал',
        'Өдөр тутмын стресс тайлах хувийн аргачлал',
      ],
      ja: [
        '感情を溜め込まず、安全に言葉にできる',
        '迷いや不安に対する自分なりの軸が整う',
        '日常で実践できるセルフケア呼吸法の習得',
      ],
      en: [
        'Express bottled-up feelings safely without overwhelm',
        'Regain clarity around personal boundaries and decisions',
        'Leave with personalized everyday regulation tools',
      ],
    },
    image: STUDIO_IMAGES.counseling,
    imageAlt: {
      mn: 'Хоёр суудалтай нам гүм сэтгэлзүйн ярилцлагын булан',
      ja: '静かな茶器と木製テーブルがあるカウンセリング空間',
      en: 'Warm counseling room with linen armchairs and wooden tea table',
    },
  },
  {
    id: 'bodywork-60',
    category: 'bodywork',
    indexLabel: '03.',
    title: {
      mn: 'Мэдрэл Амраах Гүн Бариа Засал',
      ja: '自律神経リカバリー手技療法',
      en: 'Nervous-System Recovery Bodywork',
    },
    subtitle: {
      mn: 'Толгой, хүзүү, нуруу болон цээжний булчин суллах засал',
      ja: '頭部・首肩・背部の深層リリースケア',
      en: 'Deep myofascial & pressure release for head, neck, chest, and back',
    },
    durationMinutes: 60,
    formatLabel: {
      mn: 'Япон дахь урлан',
      ja: '対面スタジオ',
      en: 'In-Person Studio',
    },
    priceJpy: 9500,
    description: {
      mn: 'Нойргүйдэл, архаг ядаргаа, толгой өвдөлт болон мөр нурууны чангарлыг бууруулахад чиглэсэн уламжлалт бариа ба зөөлөн цэгэн даралт. Хүчтэй өвтгөх бус биеийн эсэргүүцлийг аажмаар суллах хэмнэлээр хийнэ.',
      ja: '不眠、慢性疲労、頭痛、首肩の強い張りに対応する手技療法。強い痛みを与えるのではなく、身体が自然と力を抜けるペースで深部のこわばりを解放します。',
      en: 'Focused manual therapy for insomnia, tension headaches, chronic fatigue, and stubborn shoulder tightness. Performed at a calm, unhurried pace that invites deep muscular release without harsh pain.',
    },
    outcomes: {
      mn: [
        'Цусны эргэлт сайжирч бие хөнгөрөх',
        'Өрц ба цээжний давчуу мэдрэмж арилах',
        'Шөнийн нойрны чанар мэдэгдэхүйц дээшлэх',
      ],
      ja: [
        '血流とリンパの巡りが促され、身体が軽くなる',
        '胸の圧迫感が抜け、自然に深い息が吸える',
        '施術当日の夜から睡眠の質が高まる',
      ],
      en: [
        'Improved circulation and an immediate sense of physical lightness',
        'Opening across the chest and ribs for fuller breathing',
        'Noticeably deeper rest beginning the very same night',
      ],
    },
  },
  {
    id: 'continuity-program',
    category: 'integrated',
    indexLabel: '04.',
    title: {
      mn: '4 Удаагийн Сэргээх Цогц Хөтөлбөр',
      ja: '4週間・心身リズム再構築プログラム',
      en: '4-Session Mind-Body Reset Program',
    },
    subtitle: {
      mn: 'Долоо хоног тутмын 90 минутын нэгдсэн уулзалт × 4',
      ja: '90分 心身統合セッション × 4回パッケージ',
      en: 'Weekly 90-minute integrated sessions × 4',
    },
    durationMinutes: 360,
    formatLabel: {
      mn: 'Хувьчилсан төлөвлөгөө',
      ja: '継続サポート',
      en: 'Continuity Plan',
    },
    priceJpy: 52000,
    description: {
      mn: 'Удаан хугацаанд хуримтлагдсан ядаргаа, архаг стресс болон сэтгэлзүйн гацааг тогтвортойгоор арилгах 1 сарын хөтөлбөр. Уулзалт бүрийн дараа бие сэтгэлийн өөрчлөлтийг тэмдэглэж, дараагийн алхмыг нарийвчилна.',
      ja: '長期間積み重なった疲労や心の停滞感を根本から整える1ヶ月間の集中ケア。各回の身体反応と心理的変化を記録しながら、無理のない回復曲線を描きます。',
      en: 'A one-month continuity track designed to unwind deeply rooted exhaustion and emotional stagnation. Each session builds on the last with gentle progress tracking and customized home practices.',
    },
    outcomes: {
      mn: [
        'Тогтмол хяналттай сэргэлтийн явц',
        'Уулзалт хоорондын бие даасан дасгал',
        'Эхний үзлэгтэй харьцуулахад бие сэтгэлийн тогтвортой тэнцвэр',
      ],
      ja: [
        '4回を通じた段階的かつ持続的な変化',
        'ご自宅用の個別セルフケア指導付き',
        'ストレスへの回復力（レジリエンス）の向上',
      ],
      en: [
        'Steady, guided recovery across four consecutive weeks',
        'Tailored breath and posture practices between appointments',
        'Lasting resilience against recurring workplace and life stress',
      ],
    },
  },
];

export const MIND_BODY_SIGNALS: MindBodySignal[] = [
  {
    id: 'neck-shoulders',
    bodyZone: {
      mn: 'Хүзүү ба мөр',
      ja: '首・肩の重い張り',
      en: 'Neck & Shoulders',
    },
    sensation: {
      mn: 'Мөр чулуу мэт хатуурч, толгой манарах',
      ja: '肩が石のように固まり、頭が重い感覚',
      en: 'Shoulders feel stone-hard with a heavy, foggy head',
    },
    psychologicalLink: {
      mn: 'Хэт их хариуцлага үүрэх, бүх зүйлийг ганцаараа тэвчиж даах гэсэн сэтгэлийн ачаалал мөрний булчинд байнгын "бэлэн байдал" үүсгэдэг.',
      ja: '「自分が頑張らなければ」という過剰な責任感や我慢が、無意識のうちに肩を引き上げ、防御姿勢を固定させています。',
      en: 'Carrying too much responsibility alone keeps the upper trapezius and neck muscles locked in a silent protective brace.',
    },
    bodyworkApproach: {
      mn: 'Трапециус, гавал суурийн булчинг зөөлөн суллаж, гарын дулаанаар мөр доош буух мэдрэмжийг сэргээнэ.',
      ja: '後頭下筋群と僧帽筋を呼吸に合わせて緩め、肩が自然に下がる安心感を身体に思い出させます。',
      en: 'Slow suboccipital and trapezius release paced with exhalations lets the shoulders drop naturally into rest.',
    },
    recommendedServiceId: 'integrated-90',
    sessionNote: {
      mn: 'Хариуцлагын хил хязгаараа ярилцаж + мөр хүзүүний гүн бариа хийнэ.',
      ja: '心理的な抱え込みを整理した上で、首・肩の深層リリースを行います。',
      en: 'Boundary & workload dialogue + deep neck and shoulder bodywork.',
    },
  },
  {
    id: 'chest-breath',
    bodyZone: {
      mn: 'Цээж ба амьсгал',
      ja: '胸の詰まり・浅い呼吸',
      en: 'Chest & Breathing',
    },
    sensation: {
      mn: 'Гүн амьсгал авч чадахгүй, цээж давчдах',
      ja: '深く息が吸えず、胸のあたりがそわそわする',
      en: 'Tightness across the chest and inability to take a full breath',
    },
    psychologicalLink: {
      mn: 'Хэлж чадаагүй гомдол, ирээдүйн тухай чимээгүй түгшүүр өрцний булчинг чангалж амьсгалыг өнгөц болгодог.',
      ja: '言葉に飲み込んだ感情や将来への漠然とした不安が、横隔膜と肋間筋の動きを制限しています。',
      en: 'Swallowed emotions and quiet anxiety restrict the diaphragm and intercostal muscles, keeping breathing shallow.',
    },
    bodyworkApproach: {
      mn: 'Хавирга, өрц болон цээжний урд хэсгийг зөөлөн нээх бариа хийж, гүн амьсгалыг чөлөөлнө.',
      ja: '肋骨まわりと大胸筋・横隔膜周囲を丁寧に緩め、肺が大きく広がるスペースを取り戻します。',
      en: 'Gentle rib-cage, pectoral, and diaphragm release restores natural lung expansion and ease.',
    },
    recommendedServiceId: 'integrated-90',
    sessionNote: {
      mn: 'Хэлэгдээгүй мэдрэмжээ аюулгүй ярьж + цээжний амьсгал чөлөөлнө.',
      ja: '抑えていた感情を安全に言語化し、胸郭と呼吸を解放します。',
      en: 'Safe emotional expression + rib-cage and breath release.',
    },
  },
  {
    id: 'sleep-mind',
    bodyZone: {
      mn: 'Нойр ба бодол',
      ja: '不眠・思考の停止不能',
      en: 'Sleep & Racing Mind',
    },
    sensation: {
      mn: 'Шөнө бодол зогсохгүй, өглөө ядарч сэрэх',
      ja: '夜も思考が止まらず、朝起きても疲れが抜けない',
      en: 'Thoughts spin at night and mornings still feel unrefreshed',
    },
    psychologicalLink: {
      mn: 'Өдрийн турш боловсруулж амжаагүй сэтгэл хөдлөл шөнө "бодлын эргүүлэг" болж, симпатик мэдрэлийг унтраадаггүй.',
      ja: '日中に処理しきれなかった緊張が夜の反芻思考となり、交感神経が優位なまま休めなくなっています。',
      en: 'Unprocessed daytime stress turns into nighttime rumination, keeping the sympathetic nervous system switched on.',
    },
    bodyworkApproach: {
      mn: 'Толгой, чамархай, нүд орчим болон шилний мэдрэлийг тайвшруулах удаан хэмнэлтэй толгойн бариа.',
      ja: '頭部・こめかみ・頸部の副交感神経ポイントを極めてゆっくりと刺激し、深い鎮静へ導きます。',
      en: 'Ultra-slow cranial, temple, and cervical soothing invites parasympathetic down-regulation.',
    },
    recommendedServiceId: 'bodywork-60',
    sessionNote: {
      mn: 'Тархины ачааллыг намдаах толгойн бариа болон нойрны сэтгэлзүй.',
      ja: '脳の緊張を鎮めるヘッド＆ネックケアと睡眠リズムの相談。',
      en: 'Cranial-neck nervous system care + sleep rhythm consultation.',
    },
  },
  {
    id: 'lower-back',
    bodyZone: {
      mn: 'Нуруу ба хөлийн ядаргаа',
      ja: '腰の重だるさ・グラウンディング不足',
      en: 'Lower Back & Grounding',
    },
    sensation: {
      mn: 'Ууц нуруу чилж, хөл хүйтэн эсвэл тогтворгүй санагдах',
      ja: '腰が重く、足元が冷えて地に足がつかない感覚',
      en: 'Aching lower back, cold feet, and a sense of feeling ungrounded',
    },
    psychologicalLink: {
      mn: 'Байнга орчин солих, харь нутагт түшиг тулгуур дутагдах мэдрэмж нь биеийн суурь буюу аарцаг, нуруунд чилээ болж илэрдэг.',
      ja: '環境の変化や「安心できる居場所」への渇望が、身体の土台である骨盤・腰部のこわばりとして現れます。',
      en: 'Frequent transitions and longing for steady support abroad often register as heaviness across the pelvis and lower back.',
    },
    bodyworkApproach: {
      mn: 'Ууц нуруу, аарцаг болон тавхайн цэгүүдийг дулаацуулан барьж, биед газардах мэдрэмжийг өгнө.',
      ja: '腰部・仙骨・足裏を温めながらじっくりほぐし、身体の軸と安心感を安定させます。',
      en: 'Warming sacral, lumbar, and foot bodywork restores physical steadiness and a sense of belonging.',
    },
    recommendedServiceId: 'continuity-program',
    sessionNote: {
      mn: 'Суурь итгэлцлийг сэргээх яриа + нуруу аарцагны тогтворжуулах бариа.',
      ja: '安心感の土台を育む対話と、腰部・足元を整える施術。',
      en: 'Grounding dialogue + stabilizing lumbar and foot bodywork.',
    },
  },
];

export const CLIENT_OUTCOMES: ClientOutcome[] = [
  {
    id: 'outcome-1',
    name: {
      mn: 'Д. Номин-Эрдэнэ',
      ja: 'D. ノミンエルデネ',
      en: 'Nomin-Erdene D.',
    },
    context: {
      mn: 'Токио хот · Мэдээллийн технологийн инженер (4 дэх жилдээ Япон улсад)',
      ja: '東京都 · ITエンジニア（在日4年目）',
      en: 'Tokyo · Software Engineer (4 years in Japan)',
    },
    serviceUsed: {
      mn: '90 минутын нэгдсэн уулзалт (3 удаа)',
      ja: '90分 心身統合セッション（3回継続）',
      en: '90-min Integrated Session (3 visits)',
    },
    beforeState: {
      mn: 'Шөнө дунд олон удаа сэрж, хоёр мөр байнга хөшдөг, ажлын стрессээ хэнд ч хэлэхгүй ганцаараа тэвчдэг байсан.',
      ja: '夜中に何度も目が覚め、両肩の強い張りを抱えたまま一人で仕事を抱え込んでいました。',
      en: 'Waking repeatedly at night with locked shoulders while silently absorbing work pressure alone.',
    },
    changeProcess: {
      mn: 'Эхний уулзалтын ярилцлагаар "бүгдийг төгс хийх ёстой" гэсэн дарамтаа анзаарч, дараагийн бариа заслаар цээж болон мөрний амьсгал нээгдсэн.',
      ja: '初回の対話で完璧主義のプレッシャーに気づき、続く手技療法で胸郭と肩のこわばりが自然に緩みました。',
      en: 'Named her perfectionism pressure during the first conversation, then felt her rib cage and shoulders unwind during bodywork.',
    },
    outcomeResult: {
      mn: '3 дахь уулзалтаас хойш 7 цаг тасралтгүй унтдаг болж, ажлын хажуугаар өөртөө амрах хил хязгаар тогтоож чадсан.',
      ja: '3回目以降は朝までぐっすり眠れるようになり、仕事と休息の境界線を保てるようになりました。',
      en: 'Began sleeping 7 uninterrupted hours after the third session and set healthier work-rest boundaries.',
    },
  },
  {
    id: 'outcome-2',
    name: {
      mn: 'Танака Кэйко',
      ja: '田中 恵子',
      en: 'Keiko Tanaka',
    },
    context: {
      mn: 'Канагава муж · Архитектор',
      ja: '神奈川県 · 建築設計士',
      en: 'Kanagawa · Architectural Designer',
    },
    serviceUsed: {
      mn: '4 удаагийн сэргээх цогц хөтөлбөр',
      ja: '4週間 心身リズム再構築プログラム',
      en: '4-Session Mind-Body Reset Program',
    },
    beforeState: {
      mn: 'Олон сар үргэлжилсэн толгой өвдөлт болон шалтгаангүй түгшүүрээс болж амралтын өдөр ч амарч чадахгүй байв.',
      ja: '数ヶ月続く緊張型頭痛と理由のない焦燥感で、休日も心が休まりませんでした。',
      en: 'Months of tension headaches and restless anxiety left her unable to truly rest even on weekends.',
    },
    changeProcess: {
      mn: 'Ярилцлагын аядуу уур амьсгалд айдсаа илэрхийлсний дараа хүзүү, толгойн бариаг тайван хэмнэлээр хийлгэсэн.',
      ja: '穏やかな対話の中で不安を言葉にした直後のヘッド＆ネックケアが、驚くほど深く身体に響きました。',
      en: 'Voicing her unspoken fears in a calm space before slow head and neck bodywork allowed deep muscular letting go.',
    },
    outcomeResult: {
      mn: '1 сарын дотор толгой өвдөлт эрс багасаж, өглөө босоход цээж хөнгөн, амьсгал гүн болсон.',
      ja: '1ヶ月で頭痛の頻度が激減し、朝の目覚めとともに胸の軽さを感じられるようになりました。',
      en: 'Headache frequency dropped sharply within a month, replaced by easier morning breathing.',
    },
  },
  {
    id: 'outcome-3',
    name: {
      mn: 'Б. Тэмүүлэн',
      ja: 'B. テムーレン',
      en: 'Temuulen B.',
    },
    context: {
      mn: 'Осака хот · Магистрант оюутан',
      ja: '大阪府 · 大学院生',
      en: 'Osaka · Graduate Student',
    },
    serviceUsed: {
      mn: 'Сэтгэлзүйн онлайн зөвлөгөө (60 мин)',
      ja: 'オンライン心理カウンセリング（60分）',
      en: 'Online Psychological Counseling (60 min)',
    },
    beforeState: {
      mn: 'Эрдмийн ажлын дарамт болон гэрээсээ хол байх ганцаардлаас болж урам зориг алдарч, цээж давчдах болсон.',
      ja: '研究のプレッシャーとホームシックから無気力感と息苦しさが続いていました。',
      en: 'Academic pressure and homesickness led to low motivation and persistent chest tightness.',
    },
    changeProcess: {
      mn: 'Эх хэлээрээ шүүмжлэлгүй ярилцаж, уулзалтын төгсгөлд хийдэг мөр суллах, өрцний амьсгалын дасгалыг өдөр бүр хийж эхэлсэн.',
      ja: '母国語で安心して話せたことに加え、セッション終盤に教わった呼吸と肩のケアを毎日実践しました。',
      en: 'Spoke openly without fear of judgment and practiced the guided shoulder-release and breathing drills daily.',
    },
    outcomeResult: {
      mn: 'Сэтгэл тогтворжиж, судалгааны ажлаа тайван хэмнэлээр үргэлжлүүлэх эрч хүчтэй болсон.',
      ja: '心の波が穏やかになり、自分のペースで研究に向き合える力を取り戻しました。',
      en: 'Emotional waves steadied, restoring calm momentum to continue thesis research at his own pace.',
    },
  },
];

export const UPCOMING_DAYS: TimeSlotDay[] = [
  {
    id: 'day-1',
    isoDate: '2026-12-04',
    dateLabel: { mn: '12 сарын 4', ja: '12月4日', en: 'Dec 4' },
    weekdayLabel: { mn: 'Баасан', ja: '金', en: 'Friday' },
    slots: ['09:30', '12:30', '15:00'],
  },
  {
    id: 'day-2',
    isoDate: '2026-12-07',
    dateLabel: { mn: '12 сарын 7', ja: '12月7日', en: 'Dec 7' },
    weekdayLabel: { mn: 'Даваа', ja: '月', en: 'Monday' },
    slots: ['10:00', '13:00', '15:00'],
  },
  {
    id: 'day-3',
    isoDate: '2026-12-08',
    dateLabel: { mn: '12 сарын 8', ja: '12月8日', en: 'Dec 8' },
    weekdayLabel: { mn: 'Мягмар', ja: '火', en: 'Tuesday' },
    slots: ['09:30', '12:00', '14:30'],
  },
  {
    id: 'day-4',
    isoDate: '2026-12-09',
    dateLabel: { mn: '12 сарын 9', ja: '12月9日', en: 'Dec 9' },
    weekdayLabel: { mn: 'Лхагва', ja: '水', en: 'Wednesday' },
    slots: ['10:00', '13:30', '15:30'],
  },
];
