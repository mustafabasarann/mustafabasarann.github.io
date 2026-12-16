export type Lang = 'en' | 'tr';
export type ThemeMode = 'classic' | 'amber' | 'green';

export type ProjectCategory =
  | 'all'
  | 'ai-agents'
  | 'cv-embedded'
  | 'systems-c'
  | 'full-stack'
  | 'coursework';

export interface ExperienceItem {
  id: string;
  role: Record<Lang, string>;
  company: string;
  location: Record<Lang, string>;
  period: Record<Lang, string>;
  summary: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
  stack: string[];
  link?: { label: string; url: string };
}

export interface ProjectDossier {
  slug: string;
  code: string;
  spineLabel: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  year: string;
  category: ProjectCategory;
  categoryLabel: Record<Lang, string>;
  featuredOnSpine: boolean;
  spineTiltDeg?: number;
  summary: Record<Lang, string>;
  architecture: Record<Lang, string[]>;
  highlights: Record<Lang, string[]>;
  metrics: { label: Record<Lang, string>; value: string }[];
  stack: string[];
  asciiMode:
    | 'radar'
    | 'agents'
    | 'rover'
    | 'steelpipe'
    | 'ast'
    | 'orderbook'
    | 'bert'
    | 'biochar';
  repoUrl?: string;
  visibility: 'PUBLIC' | 'PRIVATE' | 'RESEARCH';
}

export interface ArchiveItem {
  id: string;
  date: string;
  course: string;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  category: ProjectCategory;
  tags: string[];
  url: string;
  dossierSlug?: string;
}

export interface SkillGroup {
  id: string;
  label: Record<Lang, string>;
  items: string[];
}

export const PROFILE = {
  name: 'Mustafa Başaran',
  handle: 'mustafabasarann',
  university: {
    en: 'Gebze Technical University',
    tr: 'Gebze Teknik Üniversitesi',
  },
  degree: {
    en: '4th Year Computer Engineering Student',
    tr: 'Bilgisayar Mühendisliği 4. Sınıf',
  },
  gpa: '2.88 / 4.0',
  location: {
    en: 'Kocaeli / Istanbul, Türkiye',
    tr: 'Kocaeli / İstanbul, Türkiye',
  },
  period: '2022 – PRESENT',
  languages: {
    en: 'Turkish (Native) · English (YÖKDİL 80/100)',
    tr: 'Türkçe (Anadil) · İngilizce (YÖKDİL 80/100)',
  },
  email: 'mustafabasaran329@gmail.com',
  phone: '+90 530 711 35 23',
  github: 'https://github.com/mustafabasarann',
  linkedin: 'https://www.linkedin.com/in/mustafa-başaran-827b0117b',
  headline: {
    en: 'Building multi-agent AI systems, real-time computer vision pipelines, embedded turret controllers, and low-level C/Linux architectures.',
    tr: 'Çoklu ajan yapay zeka sistemleri, gerçek zamanlı bilgisayarlı görü hatları, gömülü kontrol mimarileri ve C/Linux sistem yazılımları geliştiriyorum.',
  },
  bio: {
    en: '4th-year Computer Engineering student at Gebze Technical University. I engineer end-to-end systems where software meets real-world constraints — from LangGraph/RAG financial advisors at Intertech and RLHF code auditing for xAI Grok, to TensorRT YOLO air-defense tracking and single-threaded POSIX network servers.',
    tr: 'Gebze Teknik Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Intertech’te LangGraph/RAG tabanlı çoklu ajan finans asistanı ve xAI Grok için RLHF kod denetiminden, TensorRT YOLO hava savunma takibi ve POSIX C ağ sunucularına kadar gerçek dünya kısıtları altında uçtan uca sistemler geliştiriyorum.',
  },
  focusTag: {
    en: 'Multi-Agent AI / Computer Vision / Systems',
    tr: 'Çoklu Ajan AI / Bilgisayarlı Görü / Sistem',
  },
};

export const UI_COPY: Record<
  Lang,
  {
    nav: {
      about: string;
      experience: string;
      projects: string;
      archive: string;
      contact: string;
    };
    hero: {
      subtitle: string;
      telemetryHint: string;
      inspectCta: string;
    };
    about: {
      sectionTitle: string;
      typeHeader: string;
      portraitModes: { dither: string; ascii: string; halftone: string };
      skillsHeading: string;
      skillsHint: string;
      clearFilter: string;
      gpaLabel: string;
      langLabel: string;
    };
    experience: {
      sectionTitle: string;
      typeHeader: string;
      expand: string;
      collapse: string;
      matchingFilter: string;
    };
    projects: {
      backdropWord: string;
      typeHeader: string;
      subtitle: string;
      openDossier: string;
      privateTag: string;
    };
    archive: {
      typeHeader: string;
      viewAll: string;
      filterAll: string;
    };
    dossier: {
      back: string;
      overview: string;
      architecture: string;
      highlights: string;
      metrics: string;
      stack: string;
      sourceCode: string;
      privateNotice: string;
      prev: string;
      next: string;
    };
    footer: {
      top: string;
      cli: string;
      rights: string;
      builtWith: string;
    };
  }
> = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      archive: 'Archive',
      contact: 'Contact',
    },
    hero: {
      subtitle: 'GEBZE TECHNICAL UNIVERSITY // COMPUTER ENGINEERING',
      telemetryHint: 'HOVER OR CLICK SPINE TO INSPECT PROJECT DOSSIER',
      inspectCta: 'CLICK TO INSPECT',
    },
    about: {
      sectionTitle: 'About',
      typeHeader: '>> Mustafa Başaran',
      portraitModes: {
        dither: 'DITHER',
        ascii: 'ASCII',
        halftone: 'HALFTONE',
      },
      skillsHeading: '>> Interactive Skill Matrix',
      skillsHint: 'Click any skill to cross-filter Experience & Projects',
      clearFilter: 'CLEAR FILTER',
      gpaLabel: 'GPA',
      langLabel: 'LANGUAGES',
    },
    experience: {
      sectionTitle: 'Experience',
      typeHeader: '>> Field Logs & Roles...',
      expand: '[EXPAND +]',
      collapse: '[COLLAPSE -]',
      matchingFilter: 'MATCHING SKILL FILTER',
    },
    projects: {
      backdropWord: 'PROJECTS',
      typeHeader: '>> Flagship Systems...',
      subtitle: 'Select any project card to open full technical dossier & live ASCII schematic',
      openDossier: '[OPEN DOSSIER ↗]',
      privateTag: 'PRIVATE DATA / CASE STUDY',
    },
    archive: {
      typeHeader: '>> GTU CSE & Engineering Archive...',
      viewAll: '[View All on GitHub]',
      filterAll: 'ALL',
    },
    dossier: {
      back: '[← CLOSE DOSSIER / ESC]',
      overview: '// SYSTEM OVERVIEW',
      architecture: '// ARCHITECTURE & PIPELINE',
      highlights: '// ENGINEERING HIGHLIGHTS',
      metrics: '// VERIFIED METRICS',
      stack: '// TECH STACK',
      sourceCode: '[VIEW REPOSITORY ↗]',
      privateNotice: 'PRIVATE REPOSITORY — Industrial partner dataset protected',
      prev: '[← PREV]',
      next: '[NEXT →]',
    },
    footer: {
      top: 'TOP ↑',
      cli: '>_ CLI',
      rights: '///// Mustafa Başaran © 2026 — Gebze Technical University //',
      builtWith: 'ASCII/CRT TERMINAL EDITION [CTRL+K FOR CLI]',
    },
  },
  tr: {
    nav: {
      about: 'Hakkımda',
      experience: 'Deneyim',
      projects: 'Projeler',
      archive: 'Arşiv',
      contact: 'İletişim',
    },
    hero: {
      subtitle: 'GEBZE TEKNİK ÜNİVERSİTESİ // BİLGİSAYAR MÜHENDİSLİĞİ',
      telemetryHint: 'PROJE DOSYASINI İNCELEMEK İÇİN OMURGA ÜZERİNE GELİN VEYA TIKLAYIN',
      inspectCta: 'İNCELEMEK İÇİN TIKLA',
    },
    about: {
      sectionTitle: 'Hakkımda',
      typeHeader: '>> Mustafa Başaran',
      portraitModes: {
        dither: 'DITHER',
        ascii: 'ASCII',
        halftone: 'HALFTONE',
      },
      skillsHeading: '>> İnteraktif Yetkinlik Matrisi',
      skillsHint: 'Deneyim ve Projeleri filtrelemek için bir yetkinliğe tıklayın',
      clearFilter: 'FİLTREYİ TEMİZLE',
      gpaLabel: 'ORTALAMA',
      langLabel: 'DİLLER',
    },
    experience: {
      sectionTitle: 'Deneyim',
      typeHeader: '>> Saha Kayıtları & Roller...',
      expand: '[DETAY +]',
      collapse: '[KAPAT -]',
      matchingFilter: 'FİLTREYLE EŞLEŞİYOR',
    },
    projects: {
      backdropWord: 'PROJELER',
      typeHeader: '>> Öne Çıkan Sistemler...',
      subtitle: 'Teknik dosya ve canlı ASCII şeması için herhangi bir projeye tıklayın',
      openDossier: '[DOSYAYI AÇ ↗]',
      privateTag: 'ÖZEL VERİ / VAKA ANALİZİ',
    },
    archive: {
      typeHeader: '>> GTÜ CSE & Mühendislik Arşivi...',
      viewAll: '[GitHub’da Tümünü Gör]',
      filterAll: 'TÜMÜ',
    },
    dossier: {
      back: '[← DOSYAYI KAPAT / ESC]',
      overview: '// SİSTEM ÖZETİ',
      architecture: '// MİMARİ & VERİ AKIŞI',
      highlights: '// MÜHENDİSLİK DETAYLARI',
      metrics: '// DOĞRULANMIŞ METRİKLER',
      stack: '// TEKNOLOJİ YIĞINI',
      sourceCode: '[REPOYU GÖRÜNTÜLE ↗]',
      privateNotice: 'GİZLİ REPO — Kurumsal ham üretim verisi korunmaktadır',
      prev: '[← ÖNCEKİ]',
      next: '[SONRAKİ →]',
    },
    footer: {
      top: 'BAŞA ↑',
      cli: '>_ CLI',
      rights: '///// Mustafa Başaran © 2026 — Gebze Teknik Üniversitesi //',
      builtWith: 'ASCII/CRT TERMİNAL SÜRÜMÜ [CLI İÇİN CTRL+K]',
    },
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'langs',
    label: { en: 'Languages', tr: 'Diller' },
    items: ['Python', 'C', 'C++', 'Java', 'TypeScript', 'CSS'],
  },
  {
    id: 'agents',
    label: { en: 'AI Agents & LLM', tr: 'Ajan Sistemleri & LLM' },
    items: ['LangGraph', 'RAG', 'MCP', 'RLHF', 'Prompt Engineering'],
  },
  {
    id: 'cv',
    label: { en: 'Vision & ML', tr: 'Görü & Makine Öğrenmesi' },
    items: ['YOLO', 'TensorRT', 'ByteTrack', 'BoT-SORT', 'XGBoost', 'LightGBM', 'BERTurk'],
  },
  {
    id: 'embedded',
    label: { en: 'Embedded & Control', tr: 'Gömülü & Kontrol' },
    items: ['PID Control', 'Teensy 4.1', 'Arduino', 'Raspberry Pi 4', 'Serial/POSIX'],
  },
  {
    id: 'backend',
    label: { en: 'Backend & Data', tr: 'Backend & Veri' },
    items: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'REST API', 'Docker'],
  },
  {
    id: 'frontend',
    label: { en: 'Frontend & Testing', tr: 'Frontend & Test' },
    items: ['React', 'TailwindCSS', 'PySide6', 'Pytest', 'Vitest', 'Playwright'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'intertech',
    role: {
      en: 'Software Engineering Intern',
      tr: 'Yazılım Mühendisliği Stajyeri',
    },
    company: 'INTERTECH',
    location: { en: 'Istanbul, Türkiye', tr: 'İstanbul, Türkiye' },
    period: { en: 'Aug 2026 – Sep 2026', tr: 'Ağu 2026 – Eyl 2026' },
    summary: {
      en: 'End-to-end full-stack & AI engineering on MoneyFast, a multi-agent personal financial advisor platform.',
      tr: 'Çoklu ajan mimarisiyle çalışan kişisel finans danışmanı MoneyFast uygulamasında uçtan uca geliştirme.',
    },
    bullets: {
      en: [
        'Developed across FastAPI/PostgreSQL backend, React/TypeScript frontend, and LangGraph/RAG/MCP AI service layers.',
        'Extended multi-agent orchestration routing and tool contracts with live financial analytics & corporate disclosure ETL pipelines into RAG.',
        'Built portfolio risk evaluation, market benchmarking, stress testing, and end-to-end investor suitability risk profiling.',
        'Delivered multi-section financial reporting consistent across interactive dashboards, chat, and downloadable PDFs.',
        'Reinforced auth/RBAC security, authored backend Pytest suites, resolved responsive UI defects, and contributed to Docker dev infrastructure.',
      ],
      tr: [
        'FastAPI/PostgreSQL backend, React/TypeScript frontend ve LangGraph/RAG/MCP AI servis katmanlarında uçtan uca geliştirme yaptım.',
        'Çoklu ajan orkestrasyon akışını ve araç (tool) sözleşmelerini genişlettim; şirket haberleri/KAP bildirimlerini RAG bilgi tabanına işleyen ETL akışları kurdum.',
        'Portföy risk analizi, piyasa karşılaştırması, stres testi ve yatırımcı uygunluk anketini (API + UI + puanlama) geliştirdim.',
        'Ekran, sohbet ve PDF çıktılarında tutarlı çok bölümlü portföy raporlama altyapısını hayata geçirdim.',
        'Kimlik doğrulama/yetkilendirme güvenliğini güçlendirdim, Pytest testleri yazdım ve Docker tabanlı geliştirme ortamına katkı sağladım.',
      ],
    },
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'TailwindCSS',
      'Docker',
      'LangGraph',
      'RAG',
      'MCP',
      'Pytest',
      'Vitest',
      'Playwright',
    ],
    link: {
      label: 'InterFive-SW/MoneyFast',
      url: 'https://github.com/InterFive-SW/MoneyFast',
    },
  },
  {
    id: 'kiray',
    role: {
      en: 'Software Team Lead & Technical Mentor',
      tr: 'Yazılım Ekip Lideri & Teknik Mentör',
    },
    company: 'KIRAY AIR DEFENSE',
    location: { en: 'Kocaeli, Türkiye', tr: 'Kocaeli, Türkiye' },
    period: { en: 'Oct 2024 – Mar 2026', tr: 'Eki 2024 – Mar 2026' },
    summary: {
      en: 'Led software architecture, real-time YOLO/TensorRT vision, PID turret control, and PySide6 GCS for TEKNOFEST Çelikkubbe.',
      tr: 'TEKNOFEST Çelikkubbe için yazılım mimarisi, gerçek zamanlı YOLO/TensorRT görü, PID taret kontrolü ve PySide6 Yer Kontrol İstasyonu liderliği.',
    },
    bullets: {
      en: [
        'Coordinated GitHub feature-branch workflows, code reviews, and PDR/CDR design documentation aligned with competition milestones.',
        'Trained and optimized custom YOLO target detection models using NVIDIA TensorRT for maximum real-time FPS.',
        'Integrated ByteTrack & BoT-SORT multi-object tracking with autonomous Identification Friend or Foe (IFF) and range-gated firing decisions.',
        'Migrated embedded control from ESP8266 to Teensy 4.1 / Arduino high-speed serial with dual-axis PID stepper control.',
        'Re-architected the Ground Control Station from Tkinter to PySide6 + QWebEngineView with software No-Fire Zones (NFZ) and emergency cutoff.',
      ],
      tr: [
        'GitHub feature-branch iş akışlarını, kod incelemelerini ve Ön/Kritik Tasarım Raporu (PDR/CDR) isterlerini koordine ettim.',
        'Özel eğitilmiş YOLO hedef tespit modellerini NVIDIA TensorRT ile optimize ederek gerçek zamanlı çıkarım hızını artırdım.',
        'ByteTrack ve BoT-SORT çoklu hedef takibi ile otonom dost/düşman ayrımı (IFF) ve menzil bazlı angajman algoritmalarını geliştirdim.',
        'Gömülü kontrol altyapısını ESP8266’dan Teensy 4.1’e geçirerek pan-tilt step motorlarda çift eksenli PID kontrolü uyguladım.',
        'Yer Kontrol İstasyonunu Tkinter’dan PySide6 + QWebEngineView yapısına taşıyıp yazılımsal Atışa Yasak Alan (NFZ) ve acil durdurma ekledim.',
      ],
    },
    stack: [
      'Python',
      'YOLO',
      'TensorRT',
      'ByteTrack',
      'BoT-SORT',
      'PySide6',
      'PID Control',
      'Teensy 4.1',
      'Arduino',
      'C++',
    ],
    link: {
      label: 'mustafabasarann/KIRAY2026',
      url: 'https://github.com/mustafabasarann/KIRAY2026',
    },
  },
  {
    id: 'xai',
    role: {
      en: 'AI Tutor (Freelance)',
      tr: 'AI Tutor (Freelance)',
    },
    company: 'xAI',
    location: { en: 'United States (Remote)', tr: 'ABD (Uzaktan)' },
    period: { en: 'Jan 2026 – Jul 2026', tr: 'Oca 2026 – Tem 2026' },
    summary: {
      en: 'Curated RLHF datasets and audited complex algorithmic code outputs to strengthen xAI Grok reasoning & reduce hallucinations.',
      tr: 'xAI Grok dil modelini geliştirmek için RLHF veri setleri oluşturma, karmaşık algoritma kodlarını denetleme ve halüsinasyon azaltma.',
    },
    bullets: {
      en: [
        'Created high-signal RLHF preference and correction datasets to improve Grok coding and reasoning accuracy.',
        'Audited model-generated solutions across algorithms, data structures, and systems programming for subtle logical defects.',
        'Evaluated alignment, edge-case rigor, and factual grounding to lower hallucination rates.',
      ],
      tr: [
        'xAI’ın Grok büyük dil modelinin kodlama ve muhakeme kalitesini artırmak için yüksek kaliteli RLHF veri setleri ürettim.',
        'Karmaşık algoritmalar ve veri yapıları üzerindeki model çıktılarının teknik doğruluğunu ve mantıksal hatalarını denetledim.',
        'İnsan değerleri ve teknik standartlarla uyum ile halüsinasyon oranını düşürmeye yönelik veri kuratörlüğü sağladım.',
      ],
    },
    stack: ['RLHF', 'Prompt Engineering', 'Python', 'C', 'C++', 'Java'],
  },
  {
    id: 'gturobotik',
    role: {
      en: 'Web Designer',
      tr: 'Web Tasarımcısı',
    },
    company: 'GTU ROBOTICS & AUTOMATION CLUB',
    location: { en: 'Kocaeli, Türkiye', tr: 'Kocaeli, Türkiye' },
    period: { en: 'Oct 2024 – Oct 2025', tr: 'Eki 2024 – Eki 2025' },
    summary: {
      en: 'Designed and maintained the official Robotics & Automation Club portal with custom CSS and security/performance tuning.',
      tr: 'GTÜ Robotik ve Otomasyon Kulübü resmi web sitesinin WordPress + Custom CSS tasarımı ve performans/güvenlik optimizasyonu.',
    },
    bullets: {
      en: [
        'Designed the official club portal (gturobotik.com) using WordPress and bespoke CSS overrides.',
        'Configured caching, security hardening, and plugin integrations for reliable event & team publishing.',
      ],
      tr: [
        'Kulübün resmi web sitesini (gturobotik.com) WordPress ve özel CSS iyileştirmeleriyle tasarladım.',
        'Sitenin güvenli, hızlı ve kararlı çalışması için eklenti ve önbellek entegrasyonlarını yönettim.',
      ],
    },
    stack: ['CSS', 'WordPress'],
    link: {
      label: 'gturobotik.com',
      url: 'https://www.gturobotik.com/',
    },
  },
];

export const PROJECTS: ProjectDossier[] = [
  {
    slug: 'kiray-air-defense',
    code: 'PRJ-01',
    spineLabel: 'KIRAY Air Defense',
    title: {
      en: 'KIRAY Air Defense System',
      tr: 'KIRAY Otonom Hava Savunma Sistemi',
    },
    subtitle: {
      en: 'TEKNOFEST Çelikkubbe — YOLO + BoT-SORT Vision, PID Turret & PySide6 GCS',
      tr: 'TEKNOFEST Çelikkubbe — YOLO + BoT-SORT Görü, PID Taret & PySide6 GCS',
    },
    year: '2024–2026',
    category: 'cv-embedded',
    categoryLabel: { en: 'CV / EMBEDDED', tr: 'GÖRÜ / GÖMÜLÜ' },
    featuredOnSpine: true,
    spineTiltDeg: -10,
    summary: {
      en: 'A cyber-physical autonomous pan-tilt air defense turret built for TEKNOFEST 2025–2026. Combines a PySide6 + QWebEngineView Ground Control Station, hardware-accelerated YOLO + BoT-SORT/ByteTrack tracking with occlusion coasting, autonomous IFF engagement logic, and 115200-baud Teensy/Arduino stepper firmware.',
      tr: 'TEKNOFEST 2025–2026 için geliştirilmiş siber-fiziksel otonom pan-tilt hava savunma tareti. PySide6 + QWebEngineView Yer Kontrol İstasyonu, oklüzyon dayanımlı YOLO + BoT-SORT/ByteTrack takibi, otonom IFF angajman mantığı ve 115200-baud Teensy/Arduino step motor gömülü yazılımını birleştirir.',
    },
    architecture: {
      en: [
        'Frontend GCS: PySide6 QWebEngineView HUD bridged via QWebChannel + low-latency MJPEG video stream (port 8767).',
        'Vision & Strategy Backend: Threaded VisionWorker running TensorRT/ONNX/PyTorch YOLO + BoT-SORT with physics-derived occlusion buffer.',
        'Safety & Engagement: TrackingStrategy (Stage 2) & ScanningStrategy (Stage 3) enforcing ARM/DISARM, No-Fire Zones, and ALLY_PLANE exclusion.',
        'Embedded Firmware: Non-blocking AccelStepper loop + HC-SR04 range telemetry (10 Hz STS frames) + firing relay.',
      ],
      tr: [
        'Yer Kontrol İstasyonu: QWebChannel ile bağlı PySide6 QWebEngineView arayüzü + düşük gecikmeli MJPEG akışı (port 8767).',
        'Görü & Strateji Katmanı: TensorRT/ONNX/PyTorch YOLO + BoT-SORT çalıştıran VisionWorker ve fiziksel parametrelerden türetilen oklüzyon tamponu.',
        'Güvenlik & Angajman: ARM/DISARM, Atışa Yasak Alan (NFZ) ve ALLY_PLANE dost koruması uygulayan TrackingStrategy / ScanningStrategy.',
        'Gömülü Yazılım: Bloklamasız AccelStepper döngüsü + HC-SR04 ultrasonik mesafe telemetrisi (10 Hz STS) + ateşleme rölesi.',
      ],
    },
    highlights: {
      en: [
        'Auto-selects fastest backend (.engine TensorRT > .onnx > .pt) across CUDA FP16, Apple MPS, and CPU.',
        'Computes tracker persistence & grace coasting duration directly from obstacle width and target speed.',
        'Interleaves AccelStepper::runSpeed() inside serial packet parsing to eliminate motor jitter.',
      ],
      tr: [
        'CUDA FP16, Apple MPS ve CPU arasında en hızlı çıkarım motorunu (.engine > .onnx > .pt) otomatik seçer.',
        'Engel genişliği ve hedef hızından BoT-SORT takip tamponunu ve güvenli süzülme (coast) süresini otomatik hesaplar.',
        'Seri paket okuma sırasında bile AccelStepper::runSpeed() çağırarak step motor titreşimini önler.',
      ],
    },
    metrics: [
      { label: { en: 'Serial Rate', tr: 'Seri Hız' }, value: '115200 baud / 10 Hz' },
      { label: { en: 'Camera Target', tr: 'Kamera Akışı' }, value: '960×600 @ 80 FPS' },
      { label: { en: 'Max Stepper Speed', tr: 'Maks Step Hızı' }, value: '±4000 steps/s' },
      { label: { en: 'Repository', tr: 'Repo Durumu' }, value: 'PUBLIC' },
    ],
    stack: ['Python', 'PySide6', 'YOLO', 'TensorRT', 'BoT-SORT', 'ByteTrack', 'PID Control', 'Teensy 4.1', 'Arduino', 'C++'],
    asciiMode: 'radar',
    repoUrl: 'https://github.com/mustafabasarann/KIRAY2026',
    visibility: 'PUBLIC',
  },
  {
    slug: 'moneyfast-ai',
    code: 'PRJ-02',
    spineLabel: 'MoneyFast AI Advisor',
    title: {
      en: 'MoneyFast — Multi-Agent Financial Advisor',
      tr: 'MoneyFast — Çoklu Ajan Finans Danışmanı',
    },
    subtitle: {
      en: 'Intertech 2026 — 7-Container FastAPI, React, LangGraph, RAG & MCP Architecture',
      tr: 'Intertech 2026 — 7 Konteynerli FastAPI, React, LangGraph, RAG & MCP Mimarisi',
    },
    year: '2026',
    category: 'ai-agents',
    categoryLabel: { en: 'AI / AGENTS', tr: 'AI / AJANLAR' },
    featuredOnSpine: true,
    spineTiltDeg: -3.5,
    summary: {
      en: 'AI-powered personal financial advisor developed during the Intertech Software Engineering Internship. Orchestrates specialized LangGraph sub-agents backed by a RAG knowledge base over corporate filings, MCP tool contracts, quantitative portfolio risk analytics, and consistent React/PDF reporting.',
      tr: 'Intertech Yazılım Mühendisliği Stajında geliştirilen yapay zeka destekli kişisel finans danışmanı. LangGraph uzman alt ajanları, şirket bildirimleri üzerinde RAG bilgi tabanı, MCP araç sözleşmeleri, kantitatif portföy risk analizi ve React/PDF raporlamayı bir araya getirir.',
    },
    architecture: {
      en: [
        'Orchestration Layer: LangGraph router dispatching user intent to specialized quantitative, news-RAG, and advisory agents via MCP tool contracts.',
        'Knowledge Pipeline: ETL ingestion normalizing corporate news & disclosure filings into vector retrieval.',
        'Core Backend: FastAPI + SQLAlchemy + PostgreSQL handling auth, risk profiling, stress testing, and live market feeds.',
        'Frontend & Reporting: React + TypeScript + TailwindCSS SPA with synchronized dashboard, chat, and downloadable PDF views.',
      ],
      tr: [
        'Orkestrasyon Katmanı: Kullanıcı sorgularını MCP araçlarıyla uzman kantitatif, haber-RAG ve danışman ajanlara yönlendiren LangGraph akışı.',
        'Bilgi Hattı: Şirket haberlerini ve resmi bildirimleri vektör aramasına aktaran ETL veri işleme hattı.',
        'Backend: Kimlik doğrulama, risk profili anketi, stres testi ve canlı piyasa verilerini yöneten FastAPI + PostgreSQL.',
        'Frontend & Raporlama: Dashboard, sohbet ve PDF çıktılarında tutarlı React + TypeScript + TailwindCSS arayüzü.',
      ],
    },
    highlights: {
      en: [
        'End-to-end investor suitability risk profiling across scoring engine, REST API, and interactive UI.',
        '7-container Docker Compose topology with automated Pytest, Vitest, and Playwright E2E coverage.',
        'Audited auth/RBAC security and refactored shared UI/API utilities across modules.',
      ],
      tr: [
        'Puanlama mantığı, REST API ve kullanıcı arayüzüyle baştan sona yatırımcı uygunluk testi.',
        'Pytest, Vitest ve Playwright testleriyle doğrulanan 7 konteynerli Docker geliştirme altyapısı.',
        'Kimlik doğrulama ve yetkilendirme güvenliğinin denetlenip ortak bileşenlerin modülerleştirilmesi.',
      ],
    },
    metrics: [
      { label: { en: 'Topology', tr: 'Mimari' }, value: '7 Docker Containers' },
      { label: { en: 'AI Stack', tr: 'AI Katmanı' }, value: 'LangGraph + RAG + MCP' },
      { label: { en: 'Test Suite', tr: 'Test Kapsamı' }, value: 'Pytest + Vitest + PW' },
      { label: { en: 'Visibility', tr: 'Durum' }, value: 'PUBLIC (InterFive-SW)' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'TypeScript', 'TailwindCSS', 'LangGraph', 'RAG', 'MCP', 'Docker', 'Pytest', 'Vitest', 'Playwright'],
    asciiMode: 'agents',
    repoUrl: 'https://github.com/InterFive-SW/MoneyFast',
    visibility: 'PUBLIC',
  },
  {
    slug: 'agroai-vlm',
    code: 'PRJ-03',
    spineLabel: 'AgroAI Edge VLM Robot',
    title: {
      en: 'AgroAI — Offline VLM Autonomous Robot',
      tr: 'AgroAI — Çevrimdışı VLM Otonom Tarım Robotu',
    },
    subtitle: {
      en: 'Edge Vision-Language Models running locally on Raspberry Pi 4 with zero cloud dependency',
      tr: 'Bulut bağımlılığı olmadan Raspberry Pi 4 üzerinde yerel çalışan Görü-Dil Modeli (VLM)',
    },
    year: '2026',
    category: 'cv-embedded',
    categoryLabel: { en: 'CV / EMBEDDED', tr: 'GÖRÜ / GÖMÜLÜ' },
    featuredOnSpine: true,
    summary: {
      en: 'An autonomous agricultural robot powered by quantized on-device Vision-Language Models (VLM) executing completely offline on Raspberry Pi 4 edge hardware—making perception and navigation decisions without any cloud API calls.',
      tr: 'Raspberry Pi 4 uç donanımı üzerinde tamamen çevrimdışı çalışan yerel Görü-Dil Modelleri (VLM) ile güçlendirilmiş, bulut API bağlantısı gerektirmeden karar üreten otonom tarım robotu.',
    },
    architecture: {
      en: [
        'On-Device VLM Inference: Local quantized multimodal pipeline running on ARM64 Raspberry Pi 4.',
        'Zero-Cloud Autonomy: Offline scene understanding, crop/obstacle reasoning, and action selection.',
        'Hardware Control Loop: Camera capture bridged directly to rover actuation commands.',
      ],
      tr: [
        'Cihaz İçi VLM Çıkarımı: ARM64 Raspberry Pi 4 üzerinde yerel nicemlenmiş çok-kipli model hattı.',
        'Bulutsuz Otonomi: İnternet bağlantısı olmadan sahne anlama, engel/bitki çıkarımı ve eylem seçimi.',
        'Donanım Kontrol Döngüsü: Kamera görüntüsünü doğrudan hareket komutlarına bağlayan kontrol hattı.',
      ],
    },
    highlights: {
      en: [
        'Eliminates rural connectivity dependency by running multimodal reasoning directly on edge compute.',
        'Open-source collaborative organization repository (AgroAI-Systems) with community stars & forks.',
      ],
      tr: [
        'Çok-kipli muhakemeyi doğrudan uç donanımda çalıştırarak kırsal bağlantı bağımlılığını ortadan kaldırır.',
        'Açık kaynaklı ortak organizasyon deposu (AgroAI-Systems).',
      ],
    },
    metrics: [
      { label: { en: 'Target Edge', tr: 'Hedef Donanım' }, value: 'Raspberry Pi 4' },
      { label: { en: 'Cloud Dependency', tr: 'Bulut Bağımlılığı' }, value: '0% (100% Offline)' },
      { label: { en: 'Organization', tr: 'Organizasyon' }, value: 'AgroAI-Systems' },
      { label: { en: 'Visibility', tr: 'Durum' }, value: 'PUBLIC' },
    ],
    stack: ['Python', 'Raspberry Pi 4', 'PID Control'],
    asciiMode: 'rover',
    repoUrl: 'https://github.com/AgroAI-Systems/agroai-vlm-based-autonomous-robot',
    visibility: 'PUBLIC',
  },
  {
    slug: 'steelpipe-capstone',
    code: 'PRJ-04',
    spineLabel: 'SteelPipe ML Capstone',
    title: {
      en: 'SteelPipe — Mechanical Property ML Predictor',
      tr: 'SteelPipe — Çelik Boru Mekanik Özellik Tahmini',
    },
    subtitle: {
      en: 'GTU Capstone CSE 495–496 — Leakage-Free Industrial ML & Streamlit Decision Support',
      tr: 'GTÜ Bitirme Projesi CSE 495–496 — Veri Sızıntısız Endüstriyel ML & Streamlit MVP',
    },
    year: '2026',
    category: 'full-stack',
    categoryLabel: { en: 'ML / CAPSTONE', tr: 'ML / BİTİRME' },
    featuredOnSpine: true,
    summary: {
      en: 'Senior Capstone engineering project predicting post-production tensile (Çekme MPa) and yield (Akma MPa) strengths of cold-drawn steel pipes from chemical composition and furnace parameters across 833 real industrial production records.',
      tr: 'Soğuk çekim çelik boru üretiminde 833 gerçek firma kaydı üzerinden kimyasal bileşim ve proses parametreleriyle Çekme (MPa) ve Akma (MPa) dayanımlarını tahmin eden veri sızıntısız bitirme projesi.',
    },
    architecture: {
      en: [
        'Leakage-Free Feature Pipeline: Computes IIW Carbon Equivalent (Ceq = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15) and fits ColumnTransformer strictly inside CV training folds.',
        'Dual Validation Protocol: Compares 5-Fold Random KFold vs. Order-grouped 5-Fold GroupKFold (zero order overlap across 142 unique orders).',
        'Model & Anomaly Suite: Evaluates Dummy, Ridge, RandomForest, XGBoost, and LightGBM + IsolationForest flagging (42/833 suspicious records retained without silent deletion).',
        'Read-Only Streamlit MVP: 4-tab decision-support UI loading pre-trained artifacts.',
      ],
      tr: [
        'Sızıntısız Özellik Hattı: IIW Karbon Eşdeğeri (Ceq) hesaplar ve ColumnTransformer ön işlemesini yalnızca eğitim katlamalarına fit eder.',
        'Çift Doğrulama Protokolü: 5-Fold Random KFold ile 142 Sipariş bazlı 5-Fold GroupKFold (zero_group_overlap = True) sonuçlarını kıyaslar.',
        'Model & Anomali: Dummy, Ridge, RandomForest, XGBoost, LightGBM + silmesiz IsolationForest bayraklama (42/833 kayıt).',
        'Streamlit MVP: Kayıtlı model ve metrik çıktılarını okuyan 4 sekmeli karar destek arayüzü.',
      ],
    },
    highlights: {
      en: [
        'Strict read-only raw Excel pipeline (1505 Raporu.xlsx) covering 25 steel grades.',
        'Full pytest verification suite asserting schema, IIW Ceq formula, zero group overlap, and artifact integrity.',
      ],
      tr: [
        '25 farklı sac kalitesini kapsayan salt-okunur ham veri akışı (1505 Raporu.xlsx).',
        'Şema, IIW Ceq, sızıntısızlık ve anomali testlerini doğrulayan kapsamlı pytest paketi.',
      ],
    },
    metrics: [
      { label: { en: 'Industrial Records', tr: 'Üretim Kaydı' }, value: '833 rows / 142 orders' },
      { label: { en: 'Input Features', tr: 'Model Girdisi' }, value: '12 num + 3 cat (IIW Ceq)' },
      { label: { en: 'Anomaly Flagged', tr: 'Anomali Bayrağı' }, value: '42 / 833 (Non-destructive)' },
      { label: { en: 'Repository', tr: 'Repo Durumu' }, value: 'PUBLIC' },
    ],
    stack: ['Python', 'XGBoost', 'LightGBM', 'Pytest', 'Docker'],
    asciiMode: 'steelpipe',
    repoUrl: 'https://github.com/mustafabasarann/steelpipe-capstone',
    visibility: 'PUBLIC',
  },
  {
    slug: 'recipelang-dsl',
    code: 'PRJ-05',
    spineLabel: 'RecipeLang Custom DSL',
    title: {
      en: 'RecipeLang — Custom DSL, Type Checker & Interpreter',
      tr: 'RecipeLang — Özgün DSL, Tip Denetleyici & Yorumlayıcı',
    },
    subtitle: {
      en: 'CSE 341 Programming Languages — Lexer, Recursive-Descent Parser, AST & Sebesta Spec',
      tr: 'CSE 341 Programlama Dilleri — Lexer, Recursive-Descent Parser, AST & Sebesta Tasarımı',
    },
    year: '2026',
    category: 'coursework',
    categoryLabel: { en: 'COMPILER / DSL', tr: 'DERLEYİCİ / DSL' },
    featuredOnSpine: true,
    summary: {
      en: 'A domain-specific programming language designed and implemented from scratch in Python based on Sebesta’s Language Design Criteria. Supports typed Ingredient records, first-class scale and substitute transformations, reusable procedures, if/then/else/endif branching, and repeat loops.',
      tr: 'Sebesta’nın Dil Tasarım Kriterleri temel alınarak Python ile sıfırdan tasarlanıp geliştirilmiş alana özgü programlama dili. Tipli Ingredient kayıtları, birinci sınıf scale/substitute komutları, yordamlar, koşullu dallanma ve repeat döngüleri içerir.',
    },
    architecture: {
      en: [
        'Lexical Analyzer (lexer.py): Tokenizes domain keywords, typed literals, and block delimiters with line/column tracking.',
        'Recursive-Descent Parser (parser.py) & ast_nodes.py: Builds a strongly typed AST for recipe programs and procedures.',
        'Static Type Checker (type_checker.py): Enforces Ingredient typing, quantity constraints, and scope safety before execution.',
        'Tree-Walking Interpreter (interpreter.py): Executes scaling, substitutions, and control flow deterministically.',
      ],
      tr: [
        'Sözcüksel Analiz (lexer.py): Anahtar kelimeleri, tipli sabitleri ve blok belirteçlerini satır/sütun takibiyle ayrıştırır.',
        'Recursive-Descent Parser (parser.py) & ast_nodes.py: Tarif programları ve yordamlar için tipli AST üretir.',
        'Statik Tip Denetleyici (type_checker.py): Çalıştırma öncesi Ingredient tiplerini ve kapsam kurallarını doğrular.',
        'Yorumlayıcı (interpreter.py): Ölçekleme, ikame ve kontrol akışını deterministik şekilde yürütür.',
      ],
    },
    highlights: {
      en: [
        'Includes formal 5-deliverable academic specification (lexical grammar, BNF, static/dynamic semantics).',
        'Verified with progressive .rl test programs (v1.rl–v3.rl) plus negative static type-error suite (type_error.rl).',
      ],
      tr: [
        'Sözcüksel dilbilgisi, BNF, statik/dinamik semantik içeren 5 bölümlü resmi tasarım dokümantasyonu.',
        'v1.rl–v3.rl programları ve type_error.rl hata yakalama senaryolarıyla doğrulanmıştır.',
      ],
    },
    metrics: [
      { label: { en: 'Pipeline Stages', tr: 'Derleyici Aşaması' }, value: 'Lexer→AST→Check→Eval' },
      { label: { en: 'Deliverables', tr: 'Teslimler' }, value: 'D1–D5 Spec + Code' },
      { label: { en: 'Language', tr: 'Geliştirme Dili' }, value: 'Python (Zero Deps)' },
      { label: { en: 'Archive', tr: 'Konum' }, value: 'gtu-cse/cse341' },
    ],
    stack: ['Python'],
    asciiMode: 'ast',
    repoUrl: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse341',
    visibility: 'PUBLIC',
  },
  {
    slug: 'stock-exchange-c',
    code: 'PRJ-06',
    spineLabel: 'Concurrent Stock Exchange',
    title: {
      en: 'Concurrent Stock Exchange & Parallel Systems (C)',
      tr: 'Eşzamanlı Borsa Simülatörü & Sistem Programları (C)',
    },
    subtitle: {
      en: 'CSE 344 Systems Programming — Single-Threaded select() TCP+UDP Server & POSIX IPC',
      tr: 'CSE 344 Sistem Programlama — Tek İş Parçacıklı select() TCP+UDP Sunucu & POSIX IPC',
    },
    year: '2026',
    category: 'systems-c',
    categoryLabel: { en: 'SYSTEMS / C', tr: 'SİSTEM / C' },
    featuredOnSpine: true,
    summary: {
      en: 'A low-level C11 systems programming suite featuring an event-driven TCP+UDP Stock Exchange (ServerTrd, trader, analyst, ticker) built strictly with single-threaded select() multiplexing, alongside a POSIX Shared-Memory Log Analyzer (HW4) and Multi-Process Synchronized Elevator (HW3).',
      tr: 'Tamamen tek iş parçacıklı select() çoklamasıyla yazılmış TCP+UDP Borsa Simülatörü (ServerTrd, trader, analyst, ticker) ile birlikte POSIX Paylaşımlı Bellek Log Analizörü (HW4) ve Çok Süreçli Asansör Senkronizasyonu (HW3) projeleri.',
    },
    architecture: {
      en: [
        'Exchange Server (ServerTrd.c): Non-blocking TCP client handling + UDP price broadcast via select() with zero threads.',
        'Partial I/O Framing: Per-client 512-byte line buffers guaranteeing safe split/coalesced TCP packet reconstruction.',
        'Clients: trader (BUY/SELL/PORTFOLIO), analyst (read-only PRICE/REPORT/LIST), and ticker (UDP broadcast receiver).',
        'HW4 Parallel Log Analyzer: Watchdog, dispatcher, readers, analyzers & aggregator communicating over POSIX shared memory + semaphores.',
      ],
      tr: [
        'Borsa Sunucusu (ServerTrd.c): Thread kullanmadan yalnızca select() ile eşzamanlı TCP istemci ve UDP fiyat yayını yönetimi.',
        'Parçalı G/Ç Tamponlama: İstemci başına 512 baytlık satır tamponları ile bölünmüş/birleşmiş TCP paketlerinin güvenli işlenmesi.',
        'İstemciler: trader (BUY/SELL/PORTFOLIO), analyst (salt-okunur PRICE/REPORT/LIST) ve ticker (UDP alıcısı).',
        'HW4 Paralel Log Analizörü: POSIX paylaşımlı bellek ve semaforlar üzerinden haberleşen watchdog, dispatcher, reader ve aggregator süreçleri.',
      ],
    },
    highlights: {
      en: [
        'Compiles cleanly under strict gcc -Wall -Wextra -std=c11 with zero warnings.',
        'Includes multi-process IPC, custom memory synchronization, and graceful signal handling.',
      ],
      tr: [
        'gcc -Wall -Wextra -std=c11 altında sıfır uyarı ile derlenir.',
        'Çok süreçli IPC, bellek senkronizasyonu ve güvenli sinyal yakalama içerir.',
      ],
    },
    metrics: [
      { label: { en: 'Concurrency Model', tr: 'Eşzamanlılık' }, value: 'select() + POSIX SHM' },
      { label: { en: 'TCP Buffer', tr: 'TCP Tamponu' }, value: '512B Per-Client Line' },
      { label: { en: 'Compiler Gate', tr: 'Derleyici' }, value: '-Wall -Wextra -std=c11' },
      { label: { en: 'Binaries', tr: 'Programlar' }, value: 'ServerTrd/trader/analyst/ticker' },
    ],
    stack: ['C', 'Serial/POSIX'],
    asciiMode: 'orderbook',
    repoUrl: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse344',
    visibility: 'PUBLIC',
  },
  {
    slug: 'nlptrio-berturk',
    code: 'PRJ-07',
    spineLabel: 'NLPTRIO BERTurk',
    title: {
      en: 'NLPTRIO — Turkish Euphemism Detection (BERTurk)',
      tr: 'NLPTRIO — Türkçe Örtmece (Euphemism) Tespiti',
    },
    subtitle: {
      en: 'CSE 484/654 NLP — PET-Grouped 5-Fold CV & Ambiguity-Aware Masked BERTurk',
      tr: 'CSE 484/654 Doğal Dil İşleme — PET Gruplu 5-Katlı Çapraz Doğrulama & BERTurk',
    },
    year: '2026',
    category: 'ai-agents',
    categoryLabel: { en: 'NLP / ML', tr: 'NLP / ML' },
    featuredOnSpine: false,
    summary: {
      en: 'Reproducible NLP research pipeline benchmarking TF-IDF baselines against BERTurk fine-tuning with ambiguity-aware target span masking for Turkish euphemism detection across potentially euphemistic terms (PETs).',
      tr: 'Türkçe örtmece (euphemism) tespiti için TF-IDF taban modelleri ile belirsizlik odaklı maskelemeli BERTurk ince ayarını PET-gruplu çapraz doğrulama altında kıyaslayan tekrar üretilebilir NLP araştırma projesi.',
    },
    architecture: {
      en: [
        'Leakage-Free Partitioning: Owned dataset audit, preprocessing, and frozen 5-fold PET-group splits.',
        'Baseline Benchmark: 5-fold out-of-fold TF-IDF (1–2-gram) + Logistic Regression (0.4087 pooled macro-F1; 95% PET-cluster bootstrap CI [0.3846, 0.4347]).',
        'BERTurk Masking Pilot (Fold 0): Compared Standard (0.6280) vs Uniform 30% Masking (0.6446) vs Ambiguity-Aware 30% Masking (0.6658 dev macro-F1).',
      ],
      tr: [
        'Sızıntısız Veri Bölümleme: Veri seti denetimi, ön işleme ve dondurulmuş 5-katlı PET-gruplu ayrım sahipliği.',
        'Taban Model: 5-katlı TF-IDF (1–2-gram) + Lojistik Regresyon (0.4087 macro-F1; %95 bootstrap CI [0.3846, 0.4347]).',
        'BERTurk Maskeleme Pilotu (Fold 0): Standart (0.6280), Uniform %30 Maskeleme (0.6446) ve Belirsizlik Odaklı %30 Maskeleme (0.6658 dev macro-F1).',
      ],
    },
    highlights: {
      en: [
        'One-command reproducible experiment runner exporting SHA-256 dataset provenance and error categorization.',
        'Demonstrated +3.78 F1 dev gain on Fold 0 using ambiguity-aware target span masking.',
      ],
      tr: [
        'SHA-256 veri doğrulaması ve hata sınıflandırması üreten tek komutluk tekrar üretilebilir deney hattı.',
        'Belirsizlik odaklı hedef maskeleme ile Fold 0 doğrulama setinde +3.78 macro-F1 artışı sağlandı.',
      ],
    },
    metrics: [
      { label: { en: 'Baseline Macro-F1', tr: 'Taban Macro-F1' }, value: '0.4087 (5-Fold OOF)' },
      { label: { en: 'BERTurk Pilot Dev', tr: 'BERTurk Pilot Dev' }, value: '0.6658 (+0.0378)' },
      { label: { en: 'My Role', tr: 'Rolüm' }, value: 'Data Audit & PET Splits' },
      { label: { en: 'Repository', tr: 'Repo' }, value: 'PUBLIC (Team 13)' },
    ],
    stack: ['Python', 'BERTurk'],
    asciiMode: 'bert',
    repoUrl: 'https://github.com/mustafabasarann/NLPTRIO',
    visibility: 'PUBLIC',
  },
  {
    slug: 'tubitak-2209a-biochar',
    code: 'PRJ-08',
    spineLabel: 'TÜBİTAK 2209-A Research',
    title: {
      en: 'TÜBİTAK 2209-A — Microalgae Biochar LCA Study',
      tr: 'TÜBİTAK 2209-A — Mikroalg Biyokömür & LCA Araştırması',
    },
    subtitle: {
      en: 'Funded University Student Research Project — Sustainable Materials, Carbon Sequestration & LCA',
      tr: 'TÜBİTAK 2209-A Destekli Araştırma Projesi — Karbon Tutumu, Çimento İkamesi & Yaşam Döngüsü Analizi',
    },
    year: '2025–2026',
    category: 'coursework',
    categoryLabel: { en: 'RESEARCH / 2209-A', tr: 'ARAŞTIRMA / 2209-A' },
    featuredOnSpine: false,
    summary: {
      en: 'Interdisciplinary TÜBİTAK 2209-A funded research project investigating microalgae-based biochar as a supplementary cementitious material (SCM), evaluating mechanical performance, carbon sequestration potential, and cradle-to-gate Life-Cycle Assessment (LCA).',
      tr: 'Mikroalg bazlı biyokömürün tamamlayıcı çimento malzemesi (SCM) olarak mekanik performansını, karbon tutma kapasitesini ve Yaşam Döngüsü Değerlendirmesini (LCA) inceleyen TÜBİTAK 2209-A destekli araştırma projesi.',
    },
    architecture: {
      en: [
        'Problem Scope: Addressing cement clinker CO2 intensity (~850 kg CO2/tonne) via bio-derived carbon-negative SCMs.',
        'Experimental & Analytical Workflow: Comparative strength evaluation, carbon accounting, and LCA impact modeling.',
        'Final Report Delivery: Completed full 2209-A final technical report under faculty advisory at GTU.',
      ],
      tr: [
        'Araştırma Kapsamı: Çimento klinkeri kaynaklı CO2 yoğunluğunu (~850 kg CO2/ton) azaltmaya yönelik karbon-negatif biyokömür ikamesi.',
        'Analiz Akışı: Mekanik dayanım kıyaslamaları, karbon tutum hesabı ve Yaşam Döngüsü (LCA) etki modellemesi.',
        'Sonuç Raporu: GTÜ akademik danışmanlığı altında TÜBİTAK 2209-A sonuç raporunun tamamlanması.',
      ],
    },
    highlights: {
      en: [
        'Co-led interdisciplinary engineering team of 4 under Dr. Ali Sercan Kesten.',
        'Bridges sustainability modeling with rigorous quantitative reporting.',
      ],
      tr: [
        'Dr. Öğr. Üyesi Ali Sercan Kesten danışmanlığında 4 kişilik disiplinlerarası araştırma ekibinde proje yürütücülüğü.',
        'Sürdürülebilirlik ve karbon tutumu analizlerini nicel mühendislik raporlamasıyla birleştirdi.',
      ],
    },
    metrics: [
      { label: { en: 'Grant Program', tr: 'Destek Programı' }, value: 'TÜBİTAK 2209-A' },
      { label: { en: 'Focus', tr: 'Odak' }, value: 'Carbon & LCA Modeling' },
      { label: { en: 'Status', tr: 'Durum' }, value: 'Final Report Complete' },
      { label: { en: 'Role', tr: 'Rol' }, value: 'Project Co-Lead' },
    ],
    stack: ['Python'],
    asciiMode: 'biochar',
    visibility: 'RESEARCH',
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: 'arch-cse344',
    date: 'SPR 2026',
    course: 'CSE 344',
    title: {
      en: 'Systems Programming: Stock Exchange & POSIX SHM',
      tr: 'Sistem Programlama: Borsa Simülatörü & POSIX SHM',
    },
    excerpt: {
      en: 'Single-threaded select() TCP+UDP exchange simulator, shared-memory parallel log analyzer (watchdog + worker pool), and synchronized multi-process elevator in strict C11.',
      tr: 'Tek thread select() TCP+UDP borsa sunucusu, POSIX paylaşımlı bellek paralel log analizörü ve çok süreçli asansör senkronizasyonu.',
    },
    category: 'systems-c',
    tags: ['C11', 'POSIX IPC', 'select()'],
    url: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse344',
    dossierSlug: 'stock-exchange-c',
  },
  {
    id: 'arch-cse341',
    date: 'SPR 2026',
    course: 'CSE 341',
    title: {
      en: 'RecipeLang: Custom DSL, Type Checker & Spec',
      tr: 'RecipeLang: Özgün DSL, Tip Denetleyici & Tasarım',
    },
    excerpt: {
      en: 'Full programming language pipeline (Lexer, Recursive-Descent Parser, AST, Static Type Checker, Tree Interpreter) backed by 5 formal Sebesta specification deliverables.',
      tr: 'Sıfırdan Lexer, Recursive-Descent Parser, AST, Statik Tip Denetleyici ve Yorumlayıcı + 5 bölümlük Sebesta tasarım dokümanı.',
    },
    category: 'coursework',
    tags: ['Python', 'Compilers', 'DSL'],
    url: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse341',
    dossierSlug: 'recipelang-dsl',
  },
  {
    id: 'arch-cse241',
    date: '2024–2025',
    course: 'CSE 241',
    title: {
      en: 'Object-Oriented Programming in C++ (PA1–PA6)',
      tr: 'C++ ile Nesne Yönelimli Programlama (PA1–PA6)',
    },
    excerpt: {
      en: 'Comprehensive C++ OOP assignments and problem sessions covering operator overloading, inheritance, polymorphism, templates, and dynamic memory management.',
      tr: 'Operatör aşırı yükleme, kalıtım, çok biçimlilik, şablonlar ve dinamik bellek yönetimini kapsayan C++ ödev ve lab serisi.',
    },
    category: 'systems-c',
    tags: ['C++', 'OOP', 'Templates'],
    url: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse241',
  },
  {
    id: 'arch-cse222',
    date: 'SPR 2026',
    course: 'CSE 222',
    title: {
      en: 'Data Structures & OOP Patterns in Java',
      tr: 'Java ile Veri Yapıları & OOP Tasarım Kalıpları',
    },
    excerpt: {
      en: 'Custom single/double linked lists, stacks, iterators, interfaces, and polymorphic inheritance hierarchies implemented cleanly in Java.',
      tr: 'Tek/çift yönlü bağlı listeler, yığınlar, yineleyiciler (iterator), arayüzler ve polimorfik Java uygulamaları.',
    },
    category: 'coursework',
    tags: ['Java', 'Data Structures'],
    url: 'https://github.com/mustafabasarann/gtu-cse/tree/master/cse222',
  },
  {
    id: 'arch-cse331-mat214',
    date: '2025–2026',
    course: 'CSE 331 / MAT 214',
    title: {
      en: 'MIPS Assembly & Gauss-Seidel Numerical Solvers',
      tr: 'MIPS Assembly & Gauss-Seidel Sayısal Çözücüler',
    },
    excerpt: {
      en: 'Computer Organization assembly programming (assignment1.asm) paired with MAT 214 iterative Gauss-Seidel numerical analysis scripts and convergence reports in Python.',
      tr: 'Bilgisayar Organizasyonu MIPS assembly (assignment1.asm) ile MAT 214 Gauss-Seidel yakınsama analizleri ve Python çözücüleri.',
    },
    category: 'coursework',
    tags: ['MIPS', 'Python', 'Numerical'],
    url: 'https://github.com/mustafabasarann/gtu-cse/tree/master/mat214',
  },
  {
    id: 'arch-codeforces',
    date: '2025',
    course: 'ALGORITHMS',
    title: {
      en: 'Codeforces Competitive Solutions in C',
      tr: 'C Dilinde Codeforces Algoritma Çözümleri',
    },
    excerpt: {
      en: 'Minimal, fast algorithmic problem solutions written in pure C (1A, 4A, 50A, 71A, 158A, 231A, 263A, 282A, 2132B) focused on time and memory efficiency.',
      tr: 'Zaman ve bellek verimliliğine odaklanan saf C ile yazılmış Codeforces algoritma çözümleri.',
    },
    category: 'systems-c',
    tags: ['C', 'Algorithms'],
    url: 'https://github.com/mustafabasarann/codeforces-solutions',
  },
];
