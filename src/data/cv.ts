// Tek doğruluk kaynağı: whoami/cv/genel/Taha_Yunus_Demir_CV_{TR,EN}.yaml (04.12.2026, LinkedIn denetimi sonrası).
// Buradaki her olgu whoami/.claude/skills/cv-hazirla/references/profil-gercekleri.md ile doğrulandı.
// Telefon numarası bilerek sitede yok.
import type { Lang } from "@/consts";

type L = Record<Lang, string>;
type LList = Record<Lang, string[]>;

export interface Experience {
  id: string; // #experience-<id> bağlantısı
  company: string;
  url?: string;
  icon: string;
  position: L;
  type?: L; // Staj vb.; TR CV ile uyumlu olarak TR'de "Zorunlu staj"
  location: L;
  start: string; // YYYY-MM
  end: string | null; // null = devam ediyor
  highlights: LList;
  stack: string[];
  project?: string; // ilgili proje sayfasının slug'ı
}

export interface CvProject {
  name: L;
  slug: string;
  url?: string;
  summary: L;
  start: string;
  end: string;
  highlights: LList;
}

export const summary: L = {
  tr: "Kotlin ve Jetpack Compose ile Android, Next.js ve TypeScript ile full stack web uygulamaları geliştiren bilgisayar mühendisi. İki staj, TÜBİTAK 2209-A projesi (Proje Yürütücüsü), Portekiz'de Erasmus+.",
  en: "Computer Engineering graduate building Android apps with Kotlin and Jetpack Compose and full stack web apps with Next.js, TypeScript and PostgreSQL. Two internships, a TÜBİTAK 2209-A project as Project Leader, Erasmus+ in Portugal.",
};

export const experience: Experience[] = [
  {
    id: "cinemention",
    company: "CineMention",
    url: "https://cinemention.com",
    icon: "lucide:clapperboard",
    project: "cinemention",
    position: { tr: "Kurucu ve Yazılım Geliştirici", en: "Founder and Software Developer" },
    location: { tr: "Uzaktan", en: "Remote" },
    start: "2026-08",
    end: null,
    highlights: {
      tr: [
        "Film keşfi odaklı sosyal platformu başlattım ve tek geliştiricisiyim. 30+ kullanıcıyla yayındaki Next.js web uygulaması ile kapalı testteki Kotlin Android uygulaması aynı Supabase (PostgreSQL) altyapısını kullanıyor.",
        "Kaydırmalı öneri, zevk eşleşmesi, kulüpler ve mesajlaşma gibi özellikleri Next.js, React ve TypeScript ile geliştiriyorum. Uygulama Türkçe ve İngilizce destekliyor ve PWA olarak kurulabiliyor.",
        "Android uygulamasını (Kotlin, Jetpack Compose, Hilt) özellik ve çekirdek modüllerine ayırdım, Google ile girişi ve Firebase bildirimlerini kurdum, ekranları Roborazzi ile test ediyorum.",
        "Veritabanı şemasını sürümlü SQL migration'larla tutuyorum ve her pull request'te lint, Vitest, Playwright ve Docker derlemesi çalıştıran GitHub Actions hattını yapılandırdım.",
      ],
      en: [
        "Founded a film discovery social platform as its only developer. The Next.js web app, live with 30+ users, and the Kotlin Android app, now in closed testing, share one Supabase (PostgreSQL) backend.",
        "Ship features such as swipe recommendations, taste matching, clubs and messaging in Next.js, React and TypeScript, with Turkish and English localization and PWA support.",
        "Split the Android app (Kotlin, Jetpack Compose, Hilt) into feature and core modules, integrated Google sign-in and Firebase push notifications, and cover screens with Roborazzi screenshot tests.",
        "Manage the database schema through versioned SQL migrations and maintain a GitHub Actions pipeline that runs linting, Vitest, Playwright end-to-end tests and a Docker build on every pull request.",
      ],
    },
    stack: ["Kotlin", "Jetpack Compose", "Hilt", "Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    id: "demiray",
    company: "Demiray Software",
    icon: "lucide:calendar-check-2",
    project: "randevumonline",
    position: { tr: "Yazılım Stajyeri", en: "Software Intern" },
    type: { tr: "Zorunlu staj", en: "Internship" },
    location: { tr: "Kütahya Tasarım Teknokent", en: "Kütahya, Türkiye" },
    start: "2026-04",
    end: "2026-06",
    highlights: {
      tr: [
        "Şirketin randevu ürünü RandevumOnline'da canlıda kullanılan ve müşterilerin uçtan uca şifreli WhatsApp Flows formlarıyla randevu almasını sağlayan çok kiracılı mesajlaşma servisini Python, FastAPI ve MongoDB ile yazdım.",
        "Çalışma saati, izin, randevu ve oda durumuna göre yalnız boş saatleri gösteren müsaitlik modülünü tasarladım.",
        "İşletmenin kendi verisiyle yanıt veren, randevu oluşturup iptal edebilen ve çözemediği konuyu personele aktaran Instagram yapay zekâ asistanını Groq ve araç çağırma (tool calling) ile ekledim.",
        "Haritadan iş alanı tanımlanan Next.js paneli ve ön plan servisiyle konum gönderen Kotlin uygulamasından oluşan, canlıda kullanılan konumlu mesai takip sistemini oluşturdum.",
      ],
      en: [
        "Built a multi-tenant messaging service in Python, FastAPI and MongoDB, live in the booking product RandevumOnline, that lets customers book through end-to-end encrypted WhatsApp Flows forms.",
        "Wrote the availability engine (working hours, staff leave, bookings, rooms) so customers only see free slots.",
        "Added an Instagram DM assistant (Groq LLM, tool calling) that answers from the business's own data, books and cancels appointments, and hands off to staff when it cannot help.",
        "Created a geofenced attendance system, also live, made up of a Next.js map panel, a Kotlin and Jetpack Compose app that reports location from a foreground service, and push alerts.",
      ],
    },
    stack: ["Python", "FastAPI", "MongoDB", "Next.js", "Kotlin", "Jetpack Compose"],
  },
  {
    id: "bimser",
    company: "Bimser",
    icon: "lucide:building-2",
    position: { tr: "Android Geliştirici Stajyeri", en: "Android Developer Intern" },
    type: { tr: "Zorunlu staj", en: "Internship" },
    location: { tr: "Kocaeli Üniversitesi Teknopark", en: "Kocaeli University Technopark" },
    start: "2024-08",
    end: "2024-09",
    highlights: {
      tr: [
        "Şirket içi görev takip uygulamasını Kotlin, Jetpack Compose, MVVM ve Hilt ile kodladım. Görev, durum, sorumlu, mesajlaşma ve profil ekranlarını Retrofit ile şirketin REST servislerine bağladım.",
      ],
      en: [
        "Implemented an internal task-tracking Android app (Kotlin, Jetpack Compose, MVVM, Hilt) with task, status, assignee, messaging and profile screens, connected to the company's REST services via Retrofit.",
      ],
    },
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit"],
  },
];

export const cvProjects: CvProject[] = [
  {
    name: {
      tr: "AYİKA · Acil Yardım ve İhtiyaç Koordinasyon Ağı",
      en: "AYİKA · Emergency Aid and Needs Coordination Network",
    },
    slug: "ayika",
    url: "https://github.com/tahayunusdemir/ayika",
    summary: {
      tr: "Proje Yürütücüsü · TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı",
      en: "Project Leader · TÜBİTAK 2209-A Research Project Support Programme for Undergraduate Students",
    },
    start: "2024-03",
    end: "2025-06",
    highlights: {
      tr: [
        "TÜBİTAK destekli acil yardım sisteminde üç kişilik ekibi yönettim ve sonuç raporu kabul edildi.",
        "Django REST Framework ve PostgreSQL üzerinde çalışan React ve TypeScript yönetim panelini ve 81 ildeki yardım noktalarını haritada gösterip GPS ile en yakınını bulan Flutter uygulamasını hazırladım.",
      ],
      en: [
        "Led a three-student team on a TÜBİTAK-supported emergency aid system through to an accepted final report.",
        "Developed the React and TypeScript admin panel on a Django REST Framework and PostgreSQL API, and a Flutter app that maps aid points in all 81 provinces and finds the nearest one by GPS.",
      ],
    },
  },
  {
    name: { tr: "Montanha Viva Yönetim Paneli", en: "Montanha Viva Dashboard" },
    slug: "montanha-viva",
    url: "https://github.com/tahayunusdemir/montanha-viva-dashboard",
    summary: {
      tr: "Full Stack Geliştirici · Universidade da Beira Interior, Erasmus+ dönem projesi",
      en: "Full Stack Developer · Universidade da Beira Interior, Erasmus+ semester project",
    },
    start: "2025-02",
    end: "2025-07",
    highlights: {
      tr: [
        "React ve Django REST Framework ile IoT grafikleri, QR ödülleri ve JWT girişi olan platformu hayata geçirdim.",
        "Bitki tanıma için YOLO (Ultralytics) modeli eğittim ve güven skorlarıyla Django REST uç noktasından sundum.",
      ],
      en: [
        "Built a React, TypeScript and Django REST Framework platform for a university sustainability project with IoT sensor charts, CSV export, QR code rewards and a flora and trail encyclopedia.",
        "Trained a YOLO (Ultralytics) plant identification model and served ranked predictions with confidence scores from a Django REST endpoint.",
      ],
    },
  },
];

export interface Education {
  institution: L;
  degree: L;
  field: L;
  location: L;
  start: string;
  end: string;
  note?: L;
  courses?: LList;
  project?: string;
}

export const education: Education[] = [
  {
    institution: { tr: "Kütahya Dumlupınar Üniversitesi", en: "Kütahya Dumlupınar University" },
    degree: { tr: "Lisans", en: "B.Sc." },
    field: { tr: "Bilgisayar Mühendisliği", en: "Computer Engineering" },
    location: { tr: "Kütahya", en: "Kütahya, Türkiye" },
    start: "2022-09",
    end: "2026-07",
  },
  {
    institution: { tr: "Universidade da Beira Interior", en: "Universidade da Beira Interior" },
    degree: { tr: "Erasmus+", en: "Erasmus+ Exchange" },
    field: { tr: "Bilgisayar Mühendisliği", en: "Informatics Engineering" },
    location: { tr: "Covilhã, Portekiz", en: "Covilhã, Portugal" },
    start: "2025-02",
    end: "2025-07",
    note: {
      tr: "Portekiz'de 5 ders ve 30 ECTS'lik bir dönem. Proje dersi kapsamında Montanha Viva panelini geliştirdim, teknik rapor yazıp jüri önünde savundum.",
      en: "One semester in Portugal, 5 courses and 30 ECTS. In the Project course I built the Montanha Viva dashboard, wrote a technical report and defended it before a jury.",
    },
    courses: {
      tr: ["Web Programlama", "İnsan Bilgisayar Etkileşimi", "Bilgi Güvenliği", "Dağıtık Sistemler", "Proje"],
      en: ["Web Programming", "Human-Computer Interaction", "Information Security", "Distributed Systems", "Project"],
    },
    project: "montanha-viva",
  },
];

// Modül adları ve tarihleri sertifika belgelerindeki gibidir.
export const certifications = [
  {
    title: "TÜBİTAK BİLGEM YTE Bootcamp 2023",
    issuer: "TÜBİTAK BİLGEM",
    format: { tr: "Çevrim içi", en: "Online" },
    date: "2023-10",
    modules: [
      { name: { tr: "Kullanıcı Deneyimi ve Kullanılabilirlik", en: "User Experience and Usability" }, date: "2023-10-03" },
      { name: { tr: "Figma ile Mock-Up", en: "Mock-Up Design with Figma" }, date: "2023-10-09" },
      { name: { tr: "Mikroservis Mimarileri", en: "Microservice Architectures" }, date: "2023-10-10" },
      { name: { tr: "Java", en: "Java" }, date: "2023-10-14" },
      { name: { tr: "Spring", en: "Spring" }, date: "2023-10-15" },
    ],
  },
];

export interface StackItem {
  name: string;
  icon?: string;
}

// Yalnız profil-gercekleri §6'da kanıtı olan teknolojiler.
export const stack: { label: L; items: StackItem[] }[] = [
  {
    label: { tr: "Diller", en: "Languages" },
    items: [
      { name: "Kotlin", icon: "si:kotlin" },
      { name: "TypeScript", icon: "si:typescript" },
      { name: "Python", icon: "si:python" },
      { name: "Java", icon: "si:openjdk" },
      { name: "Dart", icon: "si:dart" },
      { name: "SQL", icon: "lucide:database" },
    ],
  },
  {
    label: { tr: "Mobil", en: "Mobile" },
    items: [
      { name: "Android", icon: "si:android" },
      { name: "Jetpack Compose", icon: "si:jetpackcompose" },
      { name: "Material 3", icon: "si:materialdesign" },
      { name: "Hilt" },
      { name: "Retrofit" },
      { name: "Coroutines" },
      { name: "MVVM" },
      { name: "Firebase Cloud Messaging", icon: "si:firebase" },
      { name: "Flutter", icon: "si:flutter" },
    ],
  },
  {
    label: { tr: "Web", en: "Web" },
    items: [
      { name: "Next.js", icon: "si:nextdotjs" },
      { name: "React", icon: "si:react" },
      { name: "Tailwind CSS", icon: "si:tailwindcss" },
      { name: "Material UI", icon: "si:mui" },
    ],
  },
  {
    label: { tr: "Backend ve veri", en: "Backend and data" },
    items: [
      { name: "FastAPI", icon: "si:fastapi" },
      { name: "Django REST Framework", icon: "si:django" },
      { name: "Supabase", icon: "si:supabase" },
      { name: "REST API" },
      { name: "PostgreSQL", icon: "si:postgresql" },
      { name: "MongoDB", icon: "si:mongodb" },
      { name: "Redis", icon: "si:redis" },
    ],
  },
  {
    label: { tr: "Test ve araçlar", en: "Testing and tools" },
    items: [
      { name: "Vitest", icon: "si:vitest" },
      { name: "Playwright", icon: "si:playwright" },
      { name: "pytest", icon: "si:pytest" },
      { name: "Docker", icon: "si:docker" },
      { name: "GitHub Actions", icon: "si:githubactions" },
      { name: "Git", icon: "si:git" },
      { name: "Figma", icon: "si:figma" },
      { name: "YOLO", icon: "si:ultralytics" },
      { name: "Claude Code", icon: "si:claude" },
    ],
  },
];

export const spokenLanguages: L = {
  tr: "Türkçe (anadil), İngilizce (B2)",
  en: "Turkish (native), English (B2)",
};

export const projectIcons: Record<string, string> = {
  cinemention: "lucide:clapperboard",
  randevumonline: "lucide:messages-square",
  ayika: "lucide:hand-heart",
  "montanha-viva": "lucide:mountain-snow",
};

export const cvPdf: Record<Lang, string> = {
  tr: "/cv/Taha_Yunus_Demir_CV_TR.pdf",
  en: "/cv/Taha_Yunus_Demir_CV_EN.pdf",
};
