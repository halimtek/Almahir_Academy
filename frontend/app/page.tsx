"use client";

import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  Globe2,
  Check,
  ArrowRight,
  Star,
  Users,
  Award,
  Clock3,
  Play,
  Heart,
  ShieldCheck,
  Sparkles,
  BookMarked,
  Brain,
  Languages,
} from "lucide-react";

type Language = "en" | "am" | "om" | "ar";

const languages = {
  en: {
    name: "English",
    native: "English",
    flag: "🇬🇧",
    dir: "ltr",
  },
  am: {
    name: "Amharic",
    native: "አማርኛ",
    flag: "🇪🇹",
    dir: "ltr",
  },
  om: {
    name: "Oromoo",
    native: "Afaan Oromoo",
    flag: "🇪🇹",
    dir: "ltr",
  },
  ar: {
    name: "Arabic",
    native: "العربية",
    flag: "🇸🇦",
    dir: "rtl",
  },
};

const translations = {
  en: {
    nav: {
      home: "Home",
      courses: "Courses",
      teachers: "Teachers",
      about: "About Us",
      contact: "Contact",
    },
    hero: {
      badge: "Learn • Recite • Understand • Live",
      title: "Your Journey With the Qur'an Starts Here.",
      description:
        "Discover a beautiful and structured way to learn the Qur'an, master Tajweed, memorize with confidence, and build a stronger connection with Allah.",
      primary: "Start Learning",
      secondary: "Explore Courses",
      students: "Students learning with Almahir",
    },
    stats: {
      students: "Students",
      teachers: "Qualified Teachers",
      courses: "Learning Programs",
      languages: "Languages",
    },
    about: {
      badge: "Why Almahir?",
      title: "More Than Learning. It's a Journey.",
      description:
        "Almahir Quran Academy provides a modern, accessible and engaging environment where students of every age can develop a lasting relationship with the Qur'an.",
      items: [
        {
          title: "Qualified Teachers",
          description:
            "Learn from experienced teachers dedicated to helping you improve.",
        },
        {
          title: "Structured Learning",
          description:
            "Follow a clear learning path designed for your level and goals.",
        },
        {
          title: "Learn Anywhere",
          description:
            "Access your learning journey from anywhere, anytime.",
        },
        {
          title: "For Everyone",
          description:
            "Programs designed for children, youth and adults.",
        },
      ],
    },
    courses: {
      badge: "Our Programs",
      title: "Learn at Your Own Pace",
      description:
        "Whether you're starting from the beginning or improving your recitation, we have a path for you.",
      button: "View Course",
      cards: [
        {
          title: "Qur'an Reading",
          description:
            "Build a strong foundation and improve your Qur'an reading step by step.",
          level: "Beginner",
        },
        {
          title: "Noorani Qaida",
          description:
            "Learn Arabic letters, pronunciation and the foundations of Qur'anic reading.",
          level: "Beginner",
        },
        {
          title: "Tajweed Essentials",
          description:
            "Master the rules of Tajweed and improve the beauty and accuracy of your recitation.",
          level: "Intermediate",
        },
        {
          title: "Qur'an Memorization",
          description:
            "A structured Hifz program with memorization, revision and consistent guidance.",
          level: "All Levels",
        },
        {
          title: "Islamic Studies",
          description:
            "Learn essential Islamic knowledge, manners, beliefs and everyday practices.",
          level: "All Levels",
        },
        {
          title: "Arabic for Qur'an",
          description:
            "Understand the language of the Qur'an and discover the meaning behind its words.",
          level: "Intermediate",
        },
      ],
    },
    quote: {
      title: "A Book That Transforms Hearts",
      text: "And say: My Lord, increase me in knowledge.",
      source: "Qur'an 20:114",
    },
    teachers: {
      badge: "Our Teachers",
      title: "Learn From People Who Care",
      description:
        "Our teachers combine knowledge, patience and compassion to create a meaningful learning experience.",
      teachers: [
        {
          name: "Ustadh Ibrahim",
          role: "Qur'an & Tajweed",
          languages: "Arabic · English · Amharic",
        },
        {
          name: "Ustadha Maryam",
          role: "Qur'an & Hifz",
          languages: "Arabic · Amharic · Oromoo",
        },
        {
          name: "Ustadh Abdullah",
          role: "Islamic Studies",
          languages: "Arabic · English",
        },
      ],
    },
    testimonials: {
      badge: "Student Experiences",
      title: "What Our Students Say",
      testimonials: [
        {
          text: "Almahir has completely changed the way I learn the Qur'an. The lessons are simple, organized and motivating.",
          name: "Ahmed",
          role: "Qur'an Student",
        },
        {
          text: "I love how easy it is to follow my learning path. My Tajweed has improved so much.",
          name: "Fatima",
          role: "Tajweed Student",
        },
        {
          text: "A wonderful environment for children. The teachers are patient and encouraging.",
          name: "Parent",
          role: "Parent of a Student",
        },
      ],
    },
    cta: {
      title: "Begin Your Journey With the Qur'an",
      description:
        "Learn. Recite. Memorize. Understand. Take your first step today.",
      button: "Join Almahir Academy",
    },
    footer: {
      description:
        "A modern Quran academy helping students build a lifelong connection with the Qur'an.",
      links: "Quick Links",
      contact: "Contact",
      rights: "All rights reserved.",
    },
  },

  am: {
    nav: {
      home: "መነሻ",
      courses: "ኮርሶች",
      teachers: "መምህራን",
      about: "ስለ እኛ",
      contact: "ያግኙን",
    },
    hero: {
      badge: "ተማር • ቅራ • ተረዳ • ኑር",
      title: "የቁርአን ጉዞዎ እዚህ ይጀምራል።",
      description:
        "ቁርአንን በቀላሉ ይማሩ፣ ተጅዊድን ይረዱ፣ በልበ ሙሉነት ያስታውሱ እና ከአላህ ጋር ያለዎትን ግንኙነት ያጠናክሩ።",
      primary: "መማር ይጀምሩ",
      secondary: "ኮርሶችን ይመልከቱ",
      students: "ከአልማሂር ጋር የሚማሩ ተማሪዎች",
    },
    stats: {
      students: "ተማሪዎች",
      teachers: "ብቁ መምህራን",
      courses: "የትምህርት ፕሮግራሞች",
      languages: "ቋንቋዎች",
    },
    about: {
      badge: "ለምን አልማሂር?",
      title: "ከመማር በላይ። ጉዞ ነው።",
      description:
        "አልማሂር የቁርአን አካዳሚ ለሁሉም ዕድሜ ተማሪዎች ቁርአንን በጥልቀት እንዲማሩ ዘመናዊና ምቹ የመማሪያ አካባቢ ያቀርባል።",
      items: [
        {
          title: "ብቁ መምህራን",
          description: "ከልምድ ያላቸው መምህራን ጋር ይማሩ።",
        },
        {
          title: "የተደራጀ ትምህርት",
          description: "ለደረጃዎ እና ለግብዎ የተዘጋጀ የመማሪያ መንገድ።",
        },
        {
          title: "በማንኛውም ቦታ",
          description: "በማንኛውም ጊዜና ቦታ ይማሩ።",
        },
        {
          title: "ለሁሉም",
          description: "ለልጆች፣ ወጣቶች እና አዋቂዎች የተዘጋጀ።",
        },
      ],
    },
    courses: {
      badge: "ፕሮግራሞቻችን",
      title: "በራስዎ ፍጥነት ይማሩ",
      description:
        "ከመጀመሪያ ጀምረው ቢሆንም ወይም ንባብዎን ማሻሻል ቢፈልጉም ለእርስዎ የሚሆን መንገድ አለን።",
      button: "ኮርሱን ይመልከቱ",
      cards: [
        {
          title: "የቁርአን ንባብ",
          description: "የቁርአን ንባብዎን ከመሠረቱ ያሻሽሉ።",
          level: "ጀማሪ",
        },
        {
          title: "ኑራኒ ቃዒዳ",
          description: "የአረብኛ ፊደላትን እና የቁርአን ንባብ መሠረቶችን ይማሩ።",
          level: "ጀማሪ",
        },
        {
          title: "ተጅዊድ",
          description: "የተጅዊድ ህጎችን በመማር ንባብዎን ያሳምሩ።",
          level: "መካከለኛ",
        },
        {
          title: "ሂፍዝ",
          description: "የቁርአን ማስታወሻ እና የክለሳ ፕሮግራም።",
          level: "ሁሉም ደረጃ",
        },
        {
          title: "ኢስላማዊ ትምህርት",
          description: "መሠረታዊ የእስልምና እውቀትን ይማሩ።",
          level: "ሁሉም ደረጃ",
        },
        {
          title: "አረብኛ ለቁርአን",
          description: "የቁርአንን ቋንቋ በመማር ትርጉሙን ይረዱ።",
          level: "መካከለኛ",
        },
      ],
    },
    quote: {
      title: "ልብን የሚለውጥ መጽሐፍ",
      text: "እና በል፦ ጌታዬ ሆይ፣ እውቀቴን ጨምርልኝ።",
      source: "ቁርአን 20:114",
    },
    teachers: {
      badge: "መምህራኖቻችን",
      title: "የሚያስቡልዎትን መምህራን ይማሩ",
      description: "እውቀት፣ ትዕግስት እና ርህራሄን የሚያጣምሩ መምህራን።",
      teachers: [
        {
          name: "ኡስታዝ ኢብራሂም",
          role: "ቁርአን እና ተጅዊድ",
          languages: "አረብኛ · እንግሊዝኛ · አማርኛ",
        },
        {
          name: "ኡስታዛ መርየም",
          role: "ቁርአን እና ሂፍዝ",
          languages: "አረብኛ · አማርኛ · ኦሮምኛ",
        },
        {
          name: "ኡስታዝ አብዱላህ",
          role: "ኢስላማዊ ትምህርት",
          languages: "አረብኛ · እንግሊዝኛ",
        },
      ],
    },
    testimonials: {
      badge: "የተማሪዎች ልምድ",
      title: "ተማሪዎቻችን ምን ይላሉ?",
      testimonials: [
        {
          text: "አልማሂር ቁርአንን የምማርበትን መንገድ ሙሉ በሙሉ ቀይሮታል።",
          name: "አህመድ",
          role: "የቁርአን ተማሪ",
        },
        {
          text: "የመማሪያ መንገዱ በጣም ቀላል ነው። ተጅዊዴ በጣም ተሻሽሏል።",
          name: "ፋጢማ",
          role: "የተጅዊድ ተማሪ",
        },
        {
          text: "ለልጆች በጣም ጥሩ የመማሪያ አካባቢ ነው።",
          name: "ወላጅ",
          role: "የተማሪ ወላጅ",
        },
      ],
    },
    cta: {
      title: "የቁርአን ጉዞዎን ዛሬ ይጀምሩ",
      description: "ይማሩ። ይቅሩ። ያስታውሱ። ይረዱ።",
      button: "ወደ አልማሂር ይቀላቀሉ",
    },
    footer: {
      description: "ተማሪዎች ከቁርአን ጋር ዘላቂ ግንኙነት እንዲፈጥሩ የሚረዳ ዘመናዊ የቁርአን አካዳሚ።",
      links: "ፈጣን አገናኞች",
      contact: "ያግኙን",
      rights: "መብቱ የተጠበቀ ነው።",
    },
  },

  om: {
    nav: {
      home: "Mana",
      courses: "Koorsota",
      teachers: "Barsiisota",
      about: "Waa'ee Keenya",
      contact: "Nu Qunnamaa",
    },
    hero: {
      badge: "Baradhu • Qara'i • Hubadhu • Jiraadhu",
      title: "Imalli Kee Qur'aana Waliin Asitti Eegala.",
      description:
        "Qur'aana haala salphaa fi sirna qabuun baradhu, Tajwiida sirriitti hubadhu, yaadadhu, akkasumas Rabbiin kee waliin hariiroo kee cimsadhu.",
      primary: "Barachuu Jalqabi",
      secondary: "Koorsota Ilaali",
      students: "Barattoota Almahir waliin baratan",
    },
    stats: {
      students: "Barattoota",
      teachers: "Barsiisota",
      courses: "Sagantaalee Barnootaa",
      languages: "Afaanota",
    },
    about: {
      badge: "Maaliif Almahir?",
      title: "Barachuu Qofa Miti. Imala.",
      description:
        "Almahir Quran Academy barattoonni umurii kamiyyuu Qur'aana waliin hariiroo cimaa akka qabaatan naannoo barnootaa ammayyaa fi mijataa ni kenna.",
      items: [
        {
          title: "Barsiisota Ga'umsa Qaban",
          description: "Barsiisota muuxannoo qaban irraa baradhu.",
        },
        {
          title: "Barnoota Sirna Qabu",
          description: "Sadarkaa fi galma keetiif karaa barnootaa ifa ta'e hordofi.",
        },
        {
          title: "Bakka Kamirraa Iyyuu",
          description: "Yeroo fi bakka kamirraa iyyuu baradhu.",
        },
        {
          title: "Nama Hundaaf",
          description: "Daa'imman, dargaggoota fi ga'eessotaaf qophaa'e.",
        },
      ],
    },
    courses: {
      badge: "Sagantaalee Keenya",
      title: "Saffisa Keetiin Baradhu",
      description:
        "Jalqabaa taatus ykn qara'uu kee fooyyeessuu barbaaddu taatus, karaa siif mijatu qabna.",
      button: "Koorsii Ilaali",
      cards: [
        {
          title: "Qara'uu Qur'aanaa",
          description: "Bu'uura cimaa ijaaruun Qur'aana qara'uu kee fooyyeessi.",
          level: "Jalqabaa",
        },
        {
          title: "Nooranii Qaa'idaa",
          description: "Qubee Arabaa fi bu'uura qara'uu Qur'aanaa baradhu.",
          level: "Jalqabaa",
        },
        {
          title: "Bu'uura Tajwiidaa",
          description: "Seera Tajwiidaa baradhu, qara'uu kee sirreessi fi bareechi.",
          level: "Giddugaleessa",
        },
        {
          title: "Hifzii Qur'aanaa",
          description: "Sagantaa sirrii yaadachuu fi irra deebi'anii qara'uu.",
          level: "Sadarkaa Hunda",
        },
        {
          title: "Barnoota Islaamaa",
          description: "Beekumsa Islaamaa bu'uuraa fi amala gaarii baradhu.",
          level: "Sadarkaa Hunda",
        },
        {
          title: "Afaan Arabaa Qur'aanaaf",
          description: "Afaan Qur'aanaa baradhu, hiika jechoota isaa hubadhu.",
          level: "Giddugaleessa",
        },
      ],
    },
    quote: {
      title: "Kitaaba Onnee Jijjiiru",
      text: "Gooftaa kiyya! Beekumsa naaf dabali jedhi.",
      source: "Qur'aana 20:114",
    },
    teachers: {
      badge: "Barsiisota Keenya",
      title: "Namoota Siif Yaadan Irraa Baradhu",
      description:
        "Barsiisonni keenya beekumsa, obsaa fi gara-laafina walitti fiduun barnoota gaarii uumu.",
      teachers: [
        {
          name: "Ustaaz Ibrahim",
          role: "Qur'aanaa fi Tajwiida",
          languages: "Arabiffaa · Ingiliffaa · Oromoo",
        },
        {
          name: "Ustaazaa Maryam",
          role: "Qur'aanaa fi Hifzii",
          languages: "Arabiffaa · Oromoo · Amaariffaa",
        },
        {
          name: "Ustaaz Abdullah",
          role: "Barnoota Islaamaa",
          languages: "Arabiffaa · Ingiliffaa",
        },
      ],
    },
    testimonials: {
      badge: "Muuxannoo Barattootaa",
      title: "Barattoonni Keenya Maal Jedhu?",
      testimonials: [
        {
          text: "Almahir akkaataa ani Qur'aana itti baradhu guutumaan guutuutti jijjiireera.",
          name: "Ahmed",
          role: "Barataa Qur'aanaa",
        },
        {
          text: "Karaan barnootaa isaa salphaa fi ifa dha. Tajwiida koo baay'ee fooyyeesseera.",
          name: "Fatima",
          role: "Barattuu Tajwiidaa",
        },
        {
          text: "Daa'immaniif naannoo barnootaa baay'ee gaarii dha. Barsiisonni obsaa qabu.",
          name: "Haadha/Abbaa",
          role: "Maatii Barataa",
        },
      ],
    },
    cta: {
      title: "Imala Qur'aana Waliin Har'a Jalqabi",
      description: "Baradhu. Qara'i. Yaadadhu. Hubadhu.",
      button: "Almahiritti Makami",
    },
    footer: {
      description:
        "Akka barattoonni Qur'aana waliin hariiroo yeroo dheeraa qabaatan kan gargaaru akademii Qur'aanaa ammayyaa.",
      links: "Hidhaa Saffisaa",
      contact: "Nu Qunnamaa",
      rights: "Mirgi hundi eegamaadha.",
    },
  },

  ar: {
    nav: {
      home: "الرئيسية",
      courses: "الدورات",
      teachers: "المعلمون",
      about: "من نحن",
      contact: "تواصل معنا",
    },
    hero: {
      badge: "تعلّم • اقرأ • افهم • اعمل",
      title: "رحلتك مع القرآن تبدأ من هنا.",
      description:
        "اكتشف طريقة حديثة ومنظمة لتعلم القرآن الكريم وإتقان التجويد وحفظ كتاب الله وبناء علاقة أقوى مع القرآن.",
      primary: "ابدأ التعلم",
      secondary: "استكشف الدورات",
      students: "طالب يتعلمون مع المهير",
    },
    stats: {
      students: "طالب",
      teachers: "معلمون مؤهلون",
      courses: "برامج تعليمية",
      languages: "لغات",
    },
    about: {
      badge: "لماذا المهير؟",
      title: "أكثر من تعلم... إنها رحلة.",
      description:
        "أكاديمية المهير للقرآن توفر بيئة تعليمية حديثة وميسرة تساعد الطلاب من جميع الأعمار على بناء علاقة دائمة مع القرآن الكريم.",
      items: [
        {
          title: "معلمون مؤهلون",
          description: "تعلم على يد معلمين ذوي خبرة واهتمام بالطلاب.",
        },
        {
          title: "تعلم منظم",
          description: "مسار تعليمي واضح يناسب مستواك وأهدافك.",
        },
        {
          title: "تعلم في أي مكان",
          description: "واصل رحلة التعلم في أي وقت ومن أي مكان.",
        },
        {
          title: "للجميع",
          description: "برامج للأطفال والشباب والكبار.",
        },
      ],
    },
    courses: {
      badge: "برامجنا",
      title: "تعلم بالسرعة التي تناسبك",
      description:
        "سواء كنت مبتدئًا أو ترغب في تحسين تلاوتك، لدينا المسار المناسب لك.",
      button: "عرض الدورة",
      cards: [
        {
          title: "قراءة القرآن",
          description: "ابنِ أساسًا قويًا وحسّن قراءتك للقرآن خطوة بخطوة.",
          level: "مبتدئ",
        },
        {
          title: "القاعدة النورانية",
          description: "تعلم الحروف العربية والنطق الصحيح وأساسيات القراءة.",
          level: "مبتدئ",
        },
        {
          title: "أساسيات التجويد",
          description: "تعلم أحكام التجويد وحسّن جمال ودقة تلاوتك.",
          level: "متوسط",
        },
        {
          title: "حفظ القرآن",
          description: "برنامج منظم للحفظ والمراجعة والمتابعة المستمرة.",
          level: "جميع المستويات",
        },
        {
          title: "الدراسات الإسلامية",
          description: "تعلم أساسيات العقيدة والعبادات والأخلاق الإسلامية.",
          level: "جميع المستويات",
        },
        {
          title: "العربية للقرآن",
          description: "تعلم لغة القرآن واكتشف معاني كلماته.",
          level: "متوسط",
        },
      ],
    },
    quote: {
      title: "كتاب يغير القلوب",
      text: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
      source: "القرآن الكريم 20:114",
    },
    teachers: {
      badge: "معلمونا",
      title: "تعلم على يد من يهتم بك",
      description:
        "يجمع معلمونا بين العلم والصبر والرحمة لتقديم تجربة تعليمية مميزة.",
      teachers: [
        {
          name: "الأستاذ إبراهيم",
          role: "القرآن والتجويد",
          languages: "العربية · الإنجليزية · الأمهرية",
        },
        {
          name: "الأستاذة مريم",
          role: "القرآن والحفظ",
          languages: "العربية · الأمهرية · الأورومية",
        },
        {
          name: "الأستاذ عبدالله",
          role: "الدراسات الإسلامية",
          languages: "العربية · الإنجليزية",
        },
      ],
    },
    testimonials: {
      badge: "تجارب الطلاب",
      title: "ماذا يقول طلابنا؟",
      testimonials: [
        {
          text: "أكاديمية المهير غيرت تمامًا الطريقة التي أتعلم بها القرآن. الدروس منظمة ومحفزة.",
          name: "أحمد",
          role: "طالب قرآن",
        },
        {
          text: "أحب سهولة متابعة مسار التعلم. تحسنت تلاوتي وأحكام التجويد بشكل كبير.",
          name: "فاطمة",
          role: "طالبة تجويد",
        },
        {
          text: "بيئة رائعة للأطفال والمعلمون صبورون ومشجعون جدًا.",
          name: "ولي أمر",
          role: "ولي أمر طالب",
        },
      ],
    },
    cta: {
      title: "ابدأ رحلتك مع القرآن اليوم",
      description: "تعلم. اقرأ. احفظ. افهم.",
      button: "انضم إلى أكاديمية المهير",
    },
    footer: {
      description:
        "أكاديمية قرآن حديثة تساعد الطلاب على بناء علاقة دائمة مع كتاب الله.",
      links: "روابط سريعة",
      contact: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};

const courseIcons = [
  <BookOpen key="1" />,
  <BookMarked key="2" />,
  <Sparkles key="3" />,
  <Brain key="4" />,
  <GraduationCap key="5" />,
  <Languages key="6" />,
];

const aboutIcons = [
  <Award key="1" />,
  <ShieldCheck key="2" />,
  <Clock3 key="3" />,
  <Users key="4" />,
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = translations[language];
  const currentLanguage = languages[language];

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    setLanguageOpen(false);
  };

  return (
    <main
      dir={currentLanguage.dir}
      className="min-h-screen overflow-hidden bg-[#f8faf7] text-slate-900"
    >
      {/* =====================================================
          NAVBAR
      ====================================================== */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#063b2c]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d7ae57] text-[#063b2c] shadow-lg">
              <BookOpen size={24} strokeWidth={2.5} />
            </div>

            <div>
              <div className="text-lg font-bold tracking-tight">
                Almahir
              </div>
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-200">
                Quran Academy
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            <a
              href="#home"
              className="text-sm font-medium text-white transition hover:text-[#d7ae57]"
            >
              {t.nav.home}
            </a>
            <a
              href="#courses"
              className="text-sm font-medium text-emerald-100 transition hover:text-[#d7ae57]"
            >
              {t.nav.courses}
            </a>
            <a
              href="#teachers"
              className="text-sm font-medium text-emerald-100 transition hover:text-[#d7ae57]"
            >
              {t.nav.teachers}
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-emerald-100 transition hover:text-[#d7ae57]"
            >
              {t.nav.about}
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-emerald-100 transition hover:text-[#d7ae57]"
            >
              {t.nav.contact}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLanguageOpen(!languageOpen)}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-white/15"
              >
                <Globe2 size={17} />
                <span>{currentLanguage.flag}</span>
                <span className="hidden sm:inline">
                  {currentLanguage.native}
                </span>
                <ChevronDown
                  size={15}
                  className={`transition ${
                    languageOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {languageOpen && (
                <div
                  className={`absolute top-14 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl ${
                    currentLanguage.dir === "rtl" ? "left-0" : "right-0"
                  }`}
                >
                  <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Language
                  </div>

                  {(Object.keys(languages) as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => changeLanguage(lang)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                        language === lang
                          ? "bg-emerald-50 font-semibold text-[#063b2c]"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-lg">
                          {languages[lang].flag}
                        </span>
                        <span>{languages[lang].native}</span>
                      </span>

                      {language === lang && (
                        <Check size={17} className="text-emerald-700" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-xl border border-white/10 bg-white/10 p-2.5 lg:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#063b2c] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-2">
              {[
                [t.nav.home, "#home"],
                [t.nav.courses, "#courses"],
                [t.nav.teachers, "#teachers"],
                [t.nav.about, "#about"],
                [t.nav.contact, "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium text-emerald-100 hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section
        id="home"
        className="relative min-h-[760px] overflow-hidden bg-[#063b2c] pt-20 text-white"
      >
        {/* Decorative circles */}
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#d7ae57]/20" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#d7ae57]/10" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-900/30 blur-3xl" />

        {/* Islamic pattern */}
        <div className="absolute inset-0 opacity-[0.035]">
          <svg
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="pattern"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M40 0L80 40L40 80L0 40Z"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="15"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern)" />
          </svg>
        </div>

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8">
          {/* Left */}
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7ae57]/30 bg-[#d7ae57]/10 px-4 py-2 text-sm font-medium text-[#f4d98d]">
              <Sparkles size={15} />
              {t.hero.badge}
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {t.hero.title}
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-emerald-100/80">
              {t.hero.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button className="group flex items-center justify-center gap-3 rounded-xl bg-[#d7ae57] px-6 py-3.5 font-bold text-[#063b2c] shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-[#e6c575]">
                {t.hero.primary}
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1 rtl:rotate-180"
                />
              </button>

              <button className="flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/15">
                <Play size={17} fill="currentColor" />
                {t.hero.secondary}
              </button>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3 rtl:space-x-reverse">
                {["A", "F", "M", "H", "S"].map((letter, i) => (
                  <div
                    key={i}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#063b2c] bg-emerald-700 text-sm font-bold"
                  >
                    {letter}
                  </div>
                ))}
              </div>

              <div>
                <div className="flex gap-1 text-[#d7ae57]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-emerald-100/70">
                  {t.hero.students}
                </p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-0 rounded-[40px] bg-[#d7ae57]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm">
              <div className="rounded-[30px] bg-gradient-to-br from-[#d7ae57]/20 to-emerald-900/30 p-8">
                {/* Quran visual */}
                <div className="mx-auto flex aspect-square max-w-[360px] items-center justify-center">
                  <div className="relative flex h-64 w-52 rotate-[-3deg] items-center justify-center rounded-r-3xl rounded-l-md border-4 border-[#d7ae57]/60 bg-gradient-to-br from-emerald-800 to-[#063b2c] shadow-2xl">
                    <div className="absolute inset-5 flex items-center justify-center rounded-xl border border-[#d7ae57]/50">
                      <div className="text-center">
                        <div className="mb-3 text-4xl text-[#d7ae57]">۞</div>
                        <div className="font-serif text-xl text-[#f4d98d]">
                          القرآن
                        </div>
                        <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-emerald-200">
                          Al-Qur'an
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute h-72 w-72 rounded-full border border-[#d7ae57]/20" />
                  <div className="absolute h-80 w-80 rounded-full border border-white/10" />
                </div>

                <div className="mt-2 rounded-2xl border border-white/10 bg-black/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-emerald-200">
                        Today's Learning
                      </p>
                      <p className="mt-1 font-semibold">Surah Al-Baqarah</p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d7ae57] text-[#063b2c]">
                      <BookOpen size={20} />
                    </div>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[72%] rounded-full bg-[#d7ae57]" />
                  </div>

                  <div className="mt-2 flex justify-between text-[11px] text-emerald-200/60">
                    <span>Progress</span>
                    <span>72%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -left-5 bottom-10 rounded-2xl border border-white/10 bg-white p-4 text-slate-900 shadow-2xl sm:-left-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Heart size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Learning with</p>
                  <p className="font-bold text-[#063b2c]">Purpose</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["500+", t.stats.students, Users],
            ["20+", t.stats.teachers, GraduationCap],
            ["10+", t.stats.courses, BookOpen],
            ["4", t.stats.languages, Globe2],
          ].map(([number, label, Icon], i) => {
            const IconComponent = Icon as any;

            return (
              <div
                key={i}
                className="flex items-center gap-4 border-b border-slate-100 p-6 last:border-b-0 sm:nth-[2]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-[#087451]">
                  <IconComponent size={22} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#063b2c]">
                    {number}
                  </div>
                  <div className="text-xs text-slate-500">{label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          ABOUT
      ====================================================== */}
      <section id="about" className="px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                {t.about.badge}
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#063b2c] sm:text-5xl">
                {t.about.title}
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                {t.about.description}
              </p>

              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                {t.about.items.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#063b2c] text-[#d7ae57] transition group-hover:scale-110">
                      {aboutIcons[i]}
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[40px] bg-emerald-100/60 blur-3xl" />

              <div className="relative overflow-hidden rounded-[32px] bg-[#063b2c] p-8 text-white">
                <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#d7ae57]/10 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-widest text-[#d7ae57]">
                        Almahir
                      </p>
                      <h3 className="mt-2 text-2xl font-bold">
                        Qur'an Learning
                      </h3>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d7ae57] text-[#063b2c]">
                      <BookOpen size={23} />
                    </div>
                  </div>

                  <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
                    <p className="font-serif text-2xl leading-relaxed text-[#f4d98d]">
                      إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ
                    </p>

                    <div className="mt-5 h-px bg-white/10" />

                    <p className="mt-4 text-sm leading-6 text-emerald-100/70">
                      The Qur'an guides to that which is most upright.
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/5 p-5">
                      <div className="text-3xl font-bold text-[#d7ae57]">
                        95%
                      </div>
                      <div className="mt-1 text-xs text-emerald-100/60">
                        Student satisfaction
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/5 p-5">
                      <div className="text-3xl font-bold text-[#d7ae57]">
                        4.9
                      </div>
                      <div className="mt-1 text-xs text-emerald-100/60">
                        Average rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          COURSES
      ====================================================== */}
      <section id="courses" className="bg-white px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              {t.courses.badge}
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#063b2c] sm:text-5xl">
              {t.courses.title}
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              {t.courses.description}
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.courses.cards.map((course, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f8faf7] p-7 transition duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-900/10"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#063b2c] text-[#d7ae57] transition group-hover:scale-110">
                    {courseIcons[i]}
                  </div>

                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm">
                    {course.level}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#063b2c]">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {course.description}
                </p>

                <button className="mt-6 flex items-center gap-2 text-sm font-bold text-emerald-700 transition group-hover:gap-3">
                  {t.courses.button}
                  <ArrowRight
                    size={16}
                    className="rtl:rotate-180"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          QURAN QUOTE
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#063b2c] px-5 py-24 text-center text-white lg:px-8">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d7ae57]/10" />
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d7ae57]/10" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7ae57] text-[#063b2c]">
            <BookMarked size={25} />
          </div>

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-[#d7ae57]">
            {t.quote.title}
          </p>

          <blockquote className="mt-8 font-serif text-3xl leading-relaxed text-[#f4d98d] sm:text-4xl">
            “{t.quote.text}”
          </blockquote>

          <p className="mt-6 text-sm text-emerald-100/60">
            — {t.quote.source}
          </p>
        </div>
      </section>

      {/* =====================================================
          TEACHERS
      ====================================================== */}
      <section id="teachers" className="px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              {t.teachers.badge}
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#063b2c] sm:text-5xl">
              {t.teachers.title}
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              {t.teachers.description}
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {t.teachers.teachers.map((teacher, i) => (
              <div
                key={i}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-emerald-700 to-[#063b2c] text-4xl font-bold text-[#d7ae57] ring-8 ring-emerald-50">
                  {teacher.name.charAt(teacher.name.length > 0 ? 0 : 0)}
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#063b2c]">
                  {teacher.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-emerald-700">
                  {teacher.role}
                </p>

                <p className="mt-3 text-xs text-slate-400">
                  {teacher.languages}
                </p>
                

                <button className="mt-6 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TESTIMONIALS
      ====================================================== */}
      <section className="bg-[#f0f6f2] px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
              {t.testimonials.badge}
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#063b2c] sm:text-5xl">
              {t.testimonials.title}
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {t.testimonials.testimonials.map((item, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white bg-white p-7 shadow-sm"
              >
                <div className="flex gap-1 text-[#d7ae57]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-6 text-[15px] leading-7 text-slate-600">
                  “{item.text}”
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section id="contact" className="px-5 py-24 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[#063b2c] px-7 py-16 text-center text-white sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d7ae57]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7ae57] text-[#063b2c]">
              <BookOpen size={25} />
            </div>

            <h2 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.cta.title}
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-emerald-100/70">
              {t.cta.description}
            </p>

            <button className="mt-8 rounded-xl bg-[#d7ae57] px-7 py-4 font-bold text-[#063b2c] shadow-xl transition hover:-translate-y-1 hover:bg-[#e6c575]">
              {t.cta.button}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}
      <footer className="bg-[#042b21] px-5 py-14 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#d7ae57] text-[#063b2c]">
                  <BookOpen size={23} />
                </div>

                <div>
                  <div className="font-bold">Almahir</div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-emerald-300">
                    Quran Academy
                  </div>
                </div>
              </div>

              <p className="mt-6 max-w-md text-sm leading-7 text-emerald-100/50">
                {t.footer.description}
              </p>
            </div>

            <div>
              <h3 className="font-bold">{t.footer.links}</h3>

              <div className="mt-5 flex flex-col gap-3 text-sm text-emerald-100/50">
                <a href="#home" className="hover:text-white">
                  {t.nav.home}
                </a>
                <a href="#courses" className="hover:text-white">
                  {t.nav.courses}
                </a>
                <a href="#teachers" className="hover:text-white">
                  {t.nav.teachers}
                </a>
                <a href="#about" className="hover:text-white">
                  {t.nav.about}
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold">{t.footer.contact}</h3>

              <div className="mt-5 space-y-3 text-sm text-emerald-100/50">
                <p>info@almahiracademy.com</p>
                <p>+251 900 000 000</p>
                <p>Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-7 text-center text-xs text-emerald-100/40">
            © {new Date().getFullYear()} Almahir Quran Academy.{" "}
            {t.footer.rights}
          </div>
        </div>
      </footer>
    </main>
  );
}