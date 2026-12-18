export type SupportedLanguage = "uz" | "ru" | "es" | "ko" | "fr" | "en";

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  flag: string;
}

export interface AudioDubTrack {
  id: string;
  name: string;
  nativeName: string;
  lang: SupportedLanguage;
  badge: string;
  flag: string;
  quality: string;
  streamUrl: string;
}

export const supportedLanguages: LanguageOption[] = [
  { code: "uz", label: "Uzbek", nativeLabel: "O'zbekcha", flag: "🇺🇿" },
  { code: "ru", label: "Russian", nativeLabel: "Русский", flag: "🇷🇺" },
  { code: "es", label: "Spanish", nativeLabel: "Español", flag: "🇪🇸" },
  { code: "ko", label: "Korean", nativeLabel: "한국어", flag: "🇰🇷" },
  { code: "fr", label: "French", nativeLabel: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", nativeLabel: "English", flag: "🇺🇸" },
];

export const audioDubTracks: AudioDubTrack[] = [
  {
    id: "en-atmos",
    name: "English",
    nativeName: "Original English",
    lang: "en",
    badge: "Dolby Atmos",
    flag: "🇺🇸",
    quality: "4K • Atmos 7.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: "uz-dub",
    name: "Uzbek Dub",
    nativeName: "O'zbekcha Professional Dublyaj",
    lang: "uz",
    badge: "Dublyaj",
    flag: "🇺🇿",
    quality: "Dolby 5.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
  {
    id: "ru-dub",
    name: "Russian Dub",
    nativeName: "Русский Дубляж",
    lang: "ru",
    badge: "Дубляж",
    flag: "🇷🇺",
    quality: "Dolby 5.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  },
  {
    id: "es-dub",
    name: "Spanish Dub",
    nativeName: "Español Castellano",
    lang: "es",
    badge: "Doblaje",
    flag: "🇪🇸",
    quality: "Dolby 5.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: "fr-dub",
    name: "French Dub",
    nativeName: "Français Doublage",
    lang: "fr",
    badge: "Doublé",
    flag: "🇫🇷",
    quality: "Atmos 5.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: "ko-dub",
    name: "Korean Dub",
    nativeName: "한국어 더빙",
    lang: "ko",
    badge: "더빙",
    flag: "🇰🇷",
    quality: "Dolby 5.1",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
];

export interface SubtitleCue {
  id: number;
  startTime: number; // in seconds
  endTime: number;   // in seconds
  textEn: string;
  translations: Record<SupportedLanguage, string>;
}

export interface VocabularyWord {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  translations: Record<SupportedLanguage, string>;
  example: string;
}

export const sampleSubtitles: Record<number, SubtitleCue[]> = {
  1: [
    {
      id: 1,
      startTime: 0,
      endTime: 4.5,
      textEn: "Please sit down. Do you know who you are?",
      translations: {
        uz: "Iltimos, o'tiring. Siz kimsiz, bilasizmi?",
        ru: "Пожалуйста, присаживайтесь. Вы знаете, кто вы?",
        es: "Por favor, tome asiento. ¿Sabe quién es usted?",
        ko: "자리에 앉으세요. 당신이 누구인지 아십니까?",
        fr: "Veuillez vous asseoir. Savez-vous qui vous êtes?",
        en: "Please sit down. Do you know who you are?",
      },
    },
    {
      id: 2,
      startTime: 4.5,
      endTime: 9.8,
      textEn: "I am Mark Scout. I work on the Macrodata Refinement floor.",
      translations: {
        uz: "Men Mark Skautman. Makroma'lumotlarni qayta ishlash bo'limida ishlayman.",
        ru: "Я Марк Скаут. Я работаю в отделе обработки макроданных.",
        es: "Soy Mark Scout. Trabajo en la planta de refinamiento de macrodatos.",
        ko: "저는 마크 스카우트입니다. 거시데이터 정제 부서에서 일합니다.",
        fr: "Je m'appelle Mark Scout. Je travaille au raffinage des macrodonnées.",
        en: "I am Mark Scout. I work on the Macrodata Refinement floor.",
      },
    },
    {
      id: 3,
      startTime: 9.8,
      endTime: 15.5,
      textEn: "A severed employee's conscious memories are surgically bifurcated.",
      translations: {
        uz: "Ajratilgan xodimning ongli xotiralari jarrohlik yo'li bilan ikkiga bo'lingan.",
        ru: "Сознательные воспоминания разделённого сотрудника хирургически раздвоены.",
        es: "Los recuerdos conscientes de un empleado dividido se bifurcan quirúrgicamente.",
        ko: "단절된 직원의 의식적인 기억은 수술을 통해 둘로 분기됩니다.",
        fr: "Les souvenirs conscients d'un employé dissocié sont chirurgicalement bifurqués.",
        en: "A severed employee's conscious memories are surgically bifurcated.",
      },
    },
    {
      id: 4,
      startTime: 15.5,
      endTime: 22.0,
      textEn: "The severance procedure cleanly divides work and personal life.",
      translations: {
        uz: "Ajratish jarayoni ish va shaxsiy hayotni toza tarzda ajratadi.",
        ru: "Процедура разделения чётко разграничивает работу и личную жизнь.",
        es: "El procedimiento de separación divide limpiamente el trabajo y la vida personal.",
        ko: "단절 절차는 업무와 개인 생활을 깔끔하게 분리합니다.",
        fr: "La procédure de rupture sépare nettement travail et vie privée.",
        en: "The severance procedure cleanly divides work and personal life.",
      },
    },
    {
      id: 5,
      startTime: 22.0,
      endTime: 28.5,
      textEn: "Every morning in the elevator, your personal identity disappears.",
      translations: {
        uz: "Har kuni ertalab liftda shaxsiy o'zligingiz butunlay yo'qoladi.",
        ru: "Каждое утро в лифте ваша личная идентичность растворяется.",
        es: "Cada mañana en el ascensor, tu identidad personal desaparece.",
        ko: "매일 아침 엘리베이터에 타면 당신의 개인적인 정체성이 사라집니다.",
        fr: "Chaque matin dans l'ascenseur, votre identité personnelle disparaît.",
        en: "Every morning in the elevator, your personal identity disappears.",
      },
    },
    {
      id: 6,
      startTime: 28.5,
      endTime: 35.0,
      textEn: "We must discover the truth hidden inside Lumon Industries.",
      translations: {
        uz: "Biz Lumon Industries ichida yashiringan haqiqatni ochishimiz kerak.",
        ru: "Мы должны раскрыть правду, скрытую внутри Lumon Industries.",
        es: "Debemos descubrir la verdad oculta dentro de Lumon Industries.",
        ko: "우리는 루몬 인더스트리 안에 숨겨진 진실을 밝혀내야 합니다.",
        fr: "Nous devons découvrir la vérité cachée au sein des Industries Lumon.",
        en: "We must discover the truth hidden inside Lumon Industries.",
      },
    },
    {
      id: 7,
      startTime: 35.0,
      endTime: 42.5,
      textEn: "It is an extraordinary breakthrough in human corporate psychology.",
      translations: {
        uz: "Bu insoniy korporativ psixologiyada favqulodda ulkan yutuqdir.",
        ru: "Это выдающийся прорыв в корпоративной психологии человека.",
        es: "Es un avance extraordinario en la psicología corporativa humana.",
        ko: "이것은 인간 기업 심리학의 혁신적인 돌파구입니다.",
        fr: "C'est une avancée extraordinaire dans la psychologie d'entreprise humaine.",
        en: "It is an extraordinary breakthrough in human corporate psychology.",
      },
    },
    {
      id: 8,
      startTime: 42.5,
      endTime: 51.0,
      textEn: "Nothing inside this subterranean facility is what it seems.",
      translations: {
        uz: "Bu yer osti binosidagi hech narsa ko'ringanidek emas.",
        ru: "Ничто внутри этого подземного комплекса не является тем, чем кажется.",
        es: "Nada dentro de esta instalación subterránea es lo que parece.",
        ko: "이 지하 시설 안의 그 어떤 것도 겉보기와 같지 않습니다.",
        fr: "Rien dans cette installation souterraine n'est ce qu'il paraît.",
        en: "Nothing inside this subterranean facility is what it seems.",
      },
    },
    {
      id: 9,
      startTime: 51.0,
      endTime: 60.0,
      textEn: "You have to trust me, we must plan our escape together.",
      translations: {
        uz: "Menga ishonishingiz kerak, biz qochish rejasini birga tuzishimiz lozim.",
        ru: "Ты должен мне поверить, мы должны спланировать наш побег вместе.",
        es: "Tienes que confiar en mí, debemos planear nuestro escape juntos.",
        ko: "나를 믿어야 합니다, 우리는 함께 탈출을 계획해야 합니다.",
        fr: "Vous devez me faire confiance, nous devons planifier notre évasion ensemble.",
        en: "You have to trust me, we must plan our escape together.",
      },
    },
    {
      id: 10,
      startTime: 60.0,
      endTime: 75.0,
      textEn: "The outside world remains completely oblivious to our reality.",
      translations: {
        uz: "Tashqi dunyo bizning haqiqatimizdan butunlay bexabar qolmoqda.",
        ru: "Внешний мир остаётся в полном неведении о нашей реальности.",
        es: "El mundo exterior permanece completamente ajeno a nuestra realidad.",
        ko: "외부 세상은 우리의 현실에 대해 전혀 알지 못합니다.",
        fr: "Le monde extérieur reste totalement inconscient de notre réalité.",
        en: "The outside world remains completely oblivious to our reality.",
      },
    },
  ],
};

export const vocabularyDictionary: Record<string, VocabularyWord> = {
  severed: {
    word: "severed",
    phonetic: "/ˈsev.ɚd/",
    partOfSpeech: "adjective",
    translations: {
      uz: "uzilgan, ajratilgan",
      ru: "разделённый, отсечённый",
      es: "separado, escindido",
      ko: "단절된, 분리된",
      fr: "séparé, dissocié",
      en: "severed, detached",
    },
    example: "A severed employee cannot recall work memories at home.",
  },
  severance: {
    word: "severance",
    phonetic: "/ˈsev.ɚ.əns/",
    partOfSpeech: "noun",
    translations: {
      uz: "ajratish, uzilish jarayoni",
      ru: "разделение, разрыв",
      es: "separación, indemnización",
      ko: "단절 절차, 분리",
      fr: "dissociation, séparation",
      en: "the state of being severed",
    },
    example: "The severance procedure alters the brain's hippocampus.",
  },
  conscious: {
    word: "conscious",
    phonetic: "/ˈkɑːn.ʃəs/",
    partOfSpeech: "adjective",
    translations: {
      uz: "ongli, hushyor",
      ru: "сознательный, осознанный",
      es: "consciente, despierto",
      ko: "의식적인, 자각하는",
      fr: "conscient",
      en: "aware and responsive",
    },
    example: "He made a conscious decision to separate his career.",
  },
  memories: {
    word: "memories",
    phonetic: "/ˈmem.ər.iz/",
    partOfSpeech: "noun (pl.)",
    translations: {
      uz: "xotiralar",
      ru: "воспоминания, память",
      es: "recuerdos, memorias",
      ko: "기억들, 추억",
      fr: "souvenirs, mémoires",
      en: "things remembered from the past",
    },
    example: "Her childhood memories remained intact.",
  },
  bifurcated: {
    word: "bifurcated",
    phonetic: "/ˈbaɪ.fɚ.keɪ.tɪd/",
    partOfSpeech: "adjective",
    translations: {
      uz: "ikkiga bo'lingan, shoxlangan",
      ru: "раздвоенный, разветвлённый",
      es: "bifurcado, dividido en dos",
      ko: "두 갈래로 갈라진, 양분된",
      fr: "bifurqué, divisé en deux",
      en: "divided into two branches",
    },
    example: "The company enforces bifurcated mental states.",
  },
  procedure: {
    word: "procedure",
    phonetic: "/prəˈsiː.dʒɚ/",
    partOfSpeech: "noun",
    translations: {
      uz: "jarayon, operatsiya tartibi",
      ru: "процедура, порядок действий",
      es: "procedimiento, protocolo",
      ko: "절차, 수술 과정",
      fr: "procédure, protocole",
      en: "an established way of doing something",
    },
    example: "The medical procedure takes less than twenty minutes.",
  },
  identity: {
    word: "identity",
    phonetic: "/aɪˈden.t̬ə.t̬i/",
    partOfSpeech: "noun",
    translations: {
      uz: "shaxsiyat, o'zlik",
      ru: "идентичность, личность",
      es: "identidad, personalidad",
      ko: "정체성, 신원",
      fr: "identité, personnalité",
      en: "the qualities and beliefs that make a person",
    },
    example: "Losing one's identity can lead to disorientation.",
  },
  elevator: {
    word: "elevator",
    phonetic: "/ˈel.ə.veɪ.t̬ɚ/",
    partOfSpeech: "noun",
    translations: {
      uz: "lift",
      ru: "лифт, подъемник",
      es: "ascensor, elevador",
      ko: "엘리베이터, 승강기",
      fr: "ascenseur",
      en: "a machine that carries people between floors",
    },
    example: "The transition occurs inside the secured elevator.",
  },
  subterranean: {
    word: "subterranean",
    phonetic: "/ˌsʌb.təˈreɪ.ni.ən/",
    partOfSpeech: "adjective",
    translations: {
      uz: "yer osti, yer ostidagi",
      ru: "подземный, скрытый под землей",
      es: "subterráneo",
      ko: "지하의, 숨겨진",
      fr: "souterrain",
      en: "existing or occurring under the earth's surface",
    },
    example: "They work in a subterranean labyrinth with no windows.",
  },
  breakthrough: {
    word: "breakthrough",
    phonetic: "/ˈbreɪk.θruː/",
    partOfSpeech: "noun",
    translations: {
      uz: "ulkan yutuq, yangi bosqich",
      ru: "прорыв, крупное достижение",
      es: "gran avance, descubrimiento clave",
      ko: "획기적인 돌파구, 대발견",
      fr: "percée, découverte majeure",
      en: "a sudden, dramatic advance",
    },
    example: "Scientists hailed the neural implant as a breakthrough.",
  },
  oblivious: {
    word: "oblivious",
    phonetic: "/əˈblɪv.i.əs/",
    partOfSpeech: "adjective",
    translations: {
      uz: "bexabar, parvosiz",
      ru: "не замечающий, не осведомленный",
      es: "inconsciente, ajeno",
      ko: "알아채지 못하는, 둔감한",
      fr: "inconscient, ignorant",
      en: "not aware of what is happening",
    },
    example: "The public remains oblivious to the experimental trials.",
  },
  refinement: {
    word: "refinement",
    phonetic: "/rɪˈfaɪn.mənt/",
    partOfSpeech: "noun",
    translations: {
      uz: "sayqallash, qayta ishlash",
      ru: "очищение, усовершенствование",
      es: "refinamiento, depuración",
      ko: "정제, 다듬기",
      fr: "raffinage, perfectionnement",
      en: "the process of removing impurities",
    },
    example: "Macrodata refinement requires sorting mysterious numbers.",
  },
  facility: {
    word: "facility",
    phonetic: "/fəˈsɪl.ə.t̬i/",
    partOfSpeech: "noun",
    translations: {
      uz: "bino, majmua, muassasa",
      ru: "объект, комплекс, учреждение",
      es: "instalación, complejo",
      ko: "시설, 기관",
      fr: "installation, complexe",
      en: "a place provided for a particular purpose",
    },
    example: "Security guards patrol the entire facility around the clock.",
  },
};

export function lookupWord(rawWord: string, targetLang: SupportedLanguage = "uz"): VocabularyWord {
  const clean = rawWord.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (vocabularyDictionary[clean]) {
    return vocabularyDictionary[clean];
  }

  const fallbackTranslations: Record<SupportedLanguage, string> = {
    uz: `"${clean}" so'zining kontekstual ma'nosi`,
    ru: `Значение слова "${clean}" в контексте`,
    es: `Significado contextual de "${clean}"`,
    ko: `"${clean}"의 문맥적 의미`,
    fr: `Signification contextuelle de "${clean}"`,
    en: `Contextual meaning of "${clean}"`,
  };

  return {
    word: clean,
    phonetic: `/${clean}/`,
    partOfSpeech: "word",
    translations: fallbackTranslations,
    example: `A key vocabulary item from the scene: "${clean}".`,
  };
}
