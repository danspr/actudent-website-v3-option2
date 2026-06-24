import React, { createContext, useContext, useMemo, useState } from "react";

const translations = {
  en: {
    nav: {
      methodology: "Methodology",
      flow: "How It Works",
      features: "Features",
      benefits: "Benefits",
      pricing: "Pricing",
      faq: "FAQ",
      cta: "Get a Demo",
    },
    hero: {
      label: "SMDB Methodology · v3",
      title_a: "The Living Ecosystem",
      title_b: "of Student Data.",
      subtitle:
        "Actudent is the bridge between school and parents. Every grade, note, and signal flows in real-time — turning your child's day into a transparent, proactive map.",
      primary: "Explore the SMDB",
      secondary: "See how data flows",
      stats: [
        { k: "Real-time", v: "Signal latency under 1s" },
        { k: "Student-centric", v: "Every node maps to one child" },
        { k: "Proactive", v: "Broken-link alerts before failure" },
      ],
    },
    logos: {
      label: "Trusted by schools across the archipelago",
      schools: [
        "SDN Harapan 03",
        "SMP Cendekia",
        "SMA Bina Nusantara",
        "Sekolah Pelita",
        "Yayasan Tunas Bangsa",
        "SMK Karya Mandiri",
      ],
    },
    flow: {
      label: "How It Works",
      title: "One student. Infinite signals.",
      subtitle:
        "Every entity in school — teachers, classrooms, libraries, buses — exists in relation to the student. Watch the data flow across the bridge.",
      legend_signal: "Signal in transit",
      legend_node: "School entity",
      legend_alert: "Broken link",
      caption: "Live simulation · data updates every few seconds",
    },
    smdb: {
      label: "SMDB Methodology",
      title: "Inspired by CMDB. Built for childhood.",
      intro:
        "Like a Configuration Management Database treats infrastructure, SMDB treats the school as a living landscape — where the student is the central Configuration Item.",
      steps: [
        { num: "01", title: "Data isn't stored. It flows.", body: "Every update — a grade, a library check-out, a teacher's note — is a signal moving across the bridge to the parent." },
        { num: "02", title: "Student as the central CI.", body: "Teachers, classrooms, textbooks, and bus routes only exist in relation to one child. The ecosystem is mapped around them." },
        { num: "03", title: "Real-time dependency map.", body: "Parents stop waiting for report cards. They see the dependencies of their child's success as they happen." },
        { num: "04", title: "Broken-link detection.", body: "The system flags missing lab kits, attendance drops, and overdue tasks before a minor issue becomes a major failure." },
      ],
    },
    showcase: {
      label: "Inside the app",
      title: "A calm dashboard for parents. A clear console for teachers.",
      subtitle:
        "Two roles, one source of truth. Designed for glanceability — every signal arrives where it matters.",
      tabs: [
        { id: "parent", label: "Parent App" },
        { id: "teacher", label: "Teacher Console" },
      ],
      parent: {
        title: "Today, at a glance",
        sub: "All of your child's signals — sorted by relevance, not chronology.",
        items: [
          { title: "Math Quiz", meta: "Period 1 · 09:14", value: "92 / 100", tone: "emerald" },
          { title: "Marked present", meta: "All periods", value: "On time", tone: "blue" },
          { title: "Lab kit reminder", meta: "Science · tomorrow", value: "Bring kit", tone: "amber" },
          { title: "Teacher note", meta: "Ms. Rina", value: "Great work!", tone: "emerald" },
        ],
      },
      teacher: {
        title: "Class 5B · Live console",
        sub: "Every student in your class, every dependency at a glance.",
        cols: ["Student", "Att.", "Avg.", "Signal"],
        rows: [
          ["Aldo R.", "98%", "88", "broken"],
          ["Bian S.", "100%", "92", "ok"],
          ["Cindy M.", "94%", "85", "ok"],
          ["Dimas P.", "89%", "79", "watch"],
        ],
      },
    },
    features: {
      label: "What's inside",
      title: "Connectivity, made transparent.",
      items: [
        { tag: "Transparency", title: "Real-time bridge", body: "From classroom to kitchen table — every signal arrives instantly, no waiting on physical reports." },
        { tag: "Proactivity", title: "Broken-link alerts", body: "Lab kit missing? Three absences in a row? Stakeholders are notified before failure compounds." },
        { tag: "Student-centric", title: "One map per child", body: "Every academic, logistical, and social touchpoint mapped around a single Configuration Item — your student." },
        { tag: "Stakeholders", title: "Two-way visibility", body: "Teachers and parents share one truth. Less paperwork. More partnership." },
      ],
    },
    benefits: {
      label: "Why Actudent",
      title: "Transparency you can feel. Proactivity you can trust.",
      transparency: { title: "Transparency", body: "Parents see their child's dependencies in real-time — attendance, grades, library, transport, and teacher notes. No more waiting for the end of term." },
      proactivity: { title: "Proactivity", body: "The system identifies broken links before they become failures. Stakeholders act early, together, on signals that matter." },
    },
    testimonials: {
      label: "What stakeholders say",
      title: "Real signals. Real partnership.",
      items: [
        { quote: "I used to learn about issues at parent-teacher night. Now I see them the moment they happen — and resolve them the same day.", name: "Ratna K.", role: "Parent, Class 5B" },
        { quote: "The broken-link alerts changed how we run our science labs. No more last-minute kit chaos.", name: "Ms. Rina", role: "Science Teacher" },
        { quote: "Actudent feels less like an SIS and more like a heartbeat. The student really is the center.", name: "Pak Joko", role: "Principal, SMP Cendekia" },
      ],
    },
    pricing: {
      label: "Pricing",
      title: "Two ways to run Actudent.",
      subtitle: "Pick the hosting model that fits your school. Switch later — your data stays yours.",
      modes: [
        { id: "self", label: "Self Hosting", desc: "Deploy Actudent on your own infrastructure." },
        { id: "cloud", label: "Cloud Hosting", desc: "Hosted and managed by the Actudent team." },
      ],
      self: {
        tiers: [
          {
            name: "Community",
            price: "Free",
            priceNote: "No time limit",
            desc: "For schools running Actudent themselves, up to 500 students.",
            features: [
              "Up to 500 students",
              "Parent app + teacher console",
              "Real-time signal feed",
              "Self-hosted on your servers",
              "Community support",
            ],
            cta: "Get Community",
            ctaHref: "#demo",
            featured: false,
          },
          {
            name: "Enterprise",
            price: "Call sales",
            priceNote: "Upgrade when you outgrow Community",
            desc: "For 500+ students with advanced features and dedicated support.",
            features: [
              "Unlimited students",
              "All Community features",
              "Broken-link alerts & SLA",
              "SSO & advanced security",
              "Custom integrations",
              "Dedicated success manager",
            ],
            cta: "Contact sales",
            ctaHref: "#demo",
            featured: true,
            badge: "Advanced",
          },
        ],
      },
      cloud: {
        tiers: [
          {
            name: "Free Trial",
            price: "30 days",
            priceNote: "All advanced features included",
            desc: "Try the full Actudent cloud — no student limit during the trial.",
            features: [
              "No student limit",
              "All advanced features unlocked",
              "Hosted & managed by Actudent",
              "Full onboarding support",
              "Convert to Subscription anytime",
            ],
            cta: "Start 30-day trial",
            ctaHref: "#demo",
            featured: false,
          },
          {
            name: "Subscription",
            price: "Call sales",
            priceNote: "Tailored to your school",
            desc: "Production cloud with everything from the trial, sized for your school.",
            features: [
              "Everything in Free Trial",
              "Unlimited scale & seats",
              "99.9% uptime SLA",
              "Priority support & success manager",
              "Custom contract & invoicing",
            ],
            cta: "Contact sales",
            ctaHref: "#demo",
            featured: true,
            badge: "Most popular",
          },
        ],
      },
    },
    faq: {
      label: "FAQ",
      title: "Questions, asked across the bridge.",
      items: [
        { q: "How is Actudent different from a traditional SIS?", a: "Traditional SIS systems store data. Actudent treats data as signals that flow — every event the school logs is delivered to the right stakeholder in real-time, with broken-link detection on top." },
        { q: "What is SMDB?", a: "Student-centric Management Database. Inspired by CMDB used in IT infrastructure, it treats the student as the central Configuration Item and maps every school entity (teachers, classrooms, bus, library) around them." },
        { q: "What's the difference between Self Hosting and Cloud Hosting?", a: "Self Hosting means you deploy Actudent on your own infrastructure — the Community license is free up to 500 students, and Enterprise unlocks advanced features above that. Cloud Hosting is fully managed by the Actudent team; you can start with a 30-day free trial with all advanced features, then move to a Subscription plan sized for your school." },
        { q: "Can we import our existing roster and grade data?", a: "Yes — both Self Hosting Enterprise and Cloud Hosting Subscription include CSV roster import and custom integrations with your current SIS or LMS." },
        { q: "How do parents receive signals?", a: "Through the parent app (iOS & Android), push notifications, optional SMS and email. Each parent can choose which signals matter most." },
        { q: "Is student data private and secure?", a: "All data is encrypted in transit and at rest. Schools own their data, and parents only see signals tied to their own child. Enterprise and Cloud Subscription add SSO and advanced audit logs." },
        { q: "Can we start with a pilot?", a: "Absolutely. Self Hosting Community is free forever up to 500 students — perfect for a pilot. On Cloud, the 30-day free trial covers the full feature set with no student limit." },
      ],
    },
    demo: {
      label: "Request a Demo",
      title: "See your school as a living ecosystem.",
      subtitle: "Tell us about your school and we'll walk you through Actudent — tailored to your size and stack.",
      name: "Full name",
      email: "Work email",
      school: "School / Institution",
      role: "Your role",
      role_placeholder: "e.g. Principal, IT Lead, Teacher",
      students: "Approx. students",
      students_options: ["< 200", "200 – 500", "500 – 1,500", "1,500 – 5,000", "> 5,000"],
      message: "Anything we should know? (optional)",
      submit: "Request demo",
      submitting: "Sending…",
      success_title: "Signal received.",
      success_body: "Thanks — a member of our team will reach out within one business day.",
      error: "Something went wrong. Please try again.",
      privacy: "We never share your data. By submitting you agree to be contacted about Actudent.",
    },
    cta: {
      label: "Bridge the gap",
      title: "Ready to connect school and home?",
      subtitle: "Actudent makes the relationship between parents and schools transparent, proactive, and student-first.",
      primary: "Request a Demo",
      secondary: "Read the SMDB paper",
    },
    footer: {
      tagline: "The Living Ecosystem of Student Data.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      links: { methodology: "Methodology", features: "Features", flow: "Data Flow", pricing: "Pricing", about: "About", contact: "Contact", careers: "Careers", privacy: "Privacy", terms: "Terms" },
      copy: "© 2025 Actudent. All rights reserved.",
    },
  },
  id: {
    nav: {
      methodology: "Metodologi",
      flow: "Cara Kerja",
      features: "Fitur",
      benefits: "Manfaat",
      pricing: "Harga",
      faq: "FAQ",
      cta: "Minta Demo",
    },
    hero: {
      label: "Metodologi SMDB · v3",
      title_a: "Ekosistem Hidup",
      title_b: "Data Siswa.",
      subtitle:
        "Actudent adalah jembatan antara sekolah dan orang tua. Setiap nilai, catatan, dan sinyal mengalir secara real-time — mengubah hari anak Anda menjadi peta yang transparan dan proaktif.",
      primary: "Jelajahi SMDB",
      secondary: "Lihat aliran data",
      stats: [
        { k: "Real-time", v: "Latensi sinyal di bawah 1 detik" },
        { k: "Berpusat pada Siswa", v: "Setiap node terhubung ke satu anak" },
        { k: "Proaktif", v: "Peringatan broken-link sebelum gagal" },
      ],
    },
    logos: {
      label: "Dipercaya sekolah di seluruh Nusantara",
      schools: [
        "SDN Harapan 03",
        "SMP Cendekia",
        "SMA Bina Nusantara",
        "Sekolah Pelita",
        "Yayasan Tunas Bangsa",
        "SMK Karya Mandiri",
      ],
    },
    flow: {
      label: "Cara Kerja",
      title: "Satu siswa. Sinyal tak terbatas.",
      subtitle:
        "Setiap entitas di sekolah — guru, kelas, perpustakaan, bus — terhubung dengan siswa. Lihat data mengalir melintasi jembatan.",
      legend_signal: "Sinyal berjalan",
      legend_node: "Entitas sekolah",
      legend_alert: "Broken link",
      caption: "Simulasi langsung · data diperbarui beberapa detik sekali",
    },
    smdb: {
      label: "Metodologi SMDB",
      title: "Terinspirasi CMDB. Dibangun untuk masa kecil.",
      intro:
        "Seperti Configuration Management Database mengelola infrastruktur, SMDB memperlakukan sekolah sebagai lanskap hidup — di mana siswa adalah Configuration Item utama.",
      steps: [
        { num: "01", title: "Data tidak disimpan. Data mengalir.", body: "Setiap pembaruan — nilai, peminjaman buku, catatan guru — adalah sinyal yang bergerak melintasi jembatan menuju orang tua." },
        { num: "02", title: "Siswa sebagai CI utama.", body: "Guru, kelas, buku, dan rute bus hanya bermakna dalam relasinya dengan satu anak. Ekosistem dipetakan mengelilinginya." },
        { num: "03", title: "Peta dependensi real-time.", body: "Orang tua tidak lagi menunggu rapor. Mereka melihat dependensi kesuksesan anak saat itu terjadi." },
        { num: "04", title: "Deteksi broken link.", body: "Sistem menandai lab kit yang hilang, penurunan kehadiran, atau tugas terlambat sebelum menjadi masalah besar." },
      ],
    },
    showcase: {
      label: "Di dalam aplikasi",
      title: "Dasbor tenang untuk orang tua. Konsol jelas untuk guru.",
      subtitle:
        "Dua peran, satu sumber kebenaran. Dirancang untuk dilihat sekilas — setiap sinyal sampai di tempat yang tepat.",
      tabs: [
        { id: "parent", label: "Aplikasi Orang Tua" },
        { id: "teacher", label: "Konsol Guru" },
      ],
      parent: {
        title: "Hari ini, dalam sekejap",
        sub: "Semua sinyal anak Anda — diurutkan berdasarkan relevansi, bukan waktu.",
        items: [
          { title: "Kuis Matematika", meta: "Periode 1 · 09:14", value: "92 / 100", tone: "emerald" },
          { title: "Hadir di kelas", meta: "Semua periode", value: "Tepat waktu", tone: "blue" },
          { title: "Pengingat Lab Kit", meta: "Sains · besok", value: "Bawa kit", tone: "amber" },
          { title: "Catatan Guru", meta: "Bu Rina", value: "Hebat!", tone: "emerald" },
        ],
      },
      teacher: {
        title: "Kelas 5B · Konsol Live",
        sub: "Setiap siswa di kelas, setiap dependensi dalam satu pandang.",
        cols: ["Siswa", "Hadir", "Rata2", "Sinyal"],
        rows: [
          ["Aldo R.", "98%", "88", "broken"],
          ["Bian S.", "100%", "92", "ok"],
          ["Cindy M.", "94%", "85", "ok"],
          ["Dimas P.", "89%", "79", "watch"],
        ],
      },
    },
    features: {
      label: "Apa yang ada di dalam",
      title: "Konektivitas, dibuat transparan.",
      items: [
        { tag: "Transparansi", title: "Jembatan real-time", body: "Dari ruang kelas ke meja makan — setiap sinyal sampai seketika, tanpa menunggu laporan fisik." },
        { tag: "Proaktif", title: "Peringatan broken-link", body: "Lab kit hilang? Tiga kali absen berturut-turut? Stakeholder diberitahu sebelum masalah membesar." },
        { tag: "Berpusat pada Siswa", title: "Satu peta per anak", body: "Setiap titik akademik, logistik, dan sosial dipetakan mengelilingi satu Configuration Item — siswa Anda." },
        { tag: "Stakeholder", title: "Visibilitas dua arah", body: "Guru dan orang tua berbagi satu kebenaran. Lebih sedikit kertas. Lebih banyak kemitraan." },
      ],
    },
    benefits: {
      label: "Kenapa Actudent",
      title: "Transparansi yang terasa. Proaktivitas yang dipercaya.",
      transparency: { title: "Transparansi", body: "Orang tua melihat dependensi anak secara real-time — kehadiran, nilai, perpustakaan, transportasi, dan catatan guru. Tidak perlu menunggu akhir semester." },
      proactivity: { title: "Proaktivitas", body: "Sistem mengenali broken link sebelum menjadi kegagalan. Stakeholder bertindak lebih awal, bersama, pada sinyal yang penting." },
    },
    testimonials: {
      label: "Kata para stakeholder",
      title: "Sinyal nyata. Kemitraan nyata.",
      items: [
        { quote: "Dulu saya baru tahu masalah di malam pertemuan orang tua. Sekarang saya tahu saat itu terjadi — dan menyelesaikannya hari itu juga.", name: "Ratna K.", role: "Orang tua, Kelas 5B" },
        { quote: "Peringatan broken-link mengubah cara kami menjalankan praktikum sains. Tidak ada lagi kekacauan kit di menit terakhir.", name: "Bu Rina", role: "Guru Sains" },
        { quote: "Actudent bukan SIS biasa — rasanya seperti detak jantung sekolah. Siswa benar-benar di pusatnya.", name: "Pak Joko", role: "Kepala Sekolah, SMP Cendekia" },
      ],
    },
    pricing: {
      label: "Harga",
      title: "Dua cara menjalankan Actudent.",
      subtitle: "Pilih mode hosting yang sesuai untuk sekolah Anda. Bisa pindah nanti — data tetap milik Anda.",
      modes: [
        { id: "self", label: "Self Hosting", desc: "Pasang Actudent di infrastruktur sekolah Anda sendiri." },
        { id: "cloud", label: "Cloud Hosting", desc: "Di-hosting dan dikelola sepenuhnya oleh tim Actudent." },
      ],
      self: {
        tiers: [
          {
            name: "Community",
            price: "Gratis",
            priceNote: "Tanpa batas waktu",
            desc: "Untuk sekolah yang menjalankan Actudent sendiri, hingga 500 siswa.",
            features: [
              "Hingga 500 siswa",
              "Aplikasi orang tua + konsol guru",
              "Feed sinyal real-time",
              "Self-hosted di server Anda",
              "Dukungan komunitas",
            ],
            cta: "Mulai Community",
            ctaHref: "#demo",
            featured: false,
          },
          {
            name: "Enterprise",
            price: "Hubungi sales",
            priceNote: "Upgrade saat melebihi Community",
            desc: "Untuk 500+ siswa dengan fitur lanjutan dan dukungan khusus.",
            features: [
              "Siswa tak terbatas",
              "Semua fitur Community",
              "Peringatan broken-link & SLA",
              "SSO & keamanan lanjutan",
              "Integrasi kustom",
              "Manajer keberhasilan khusus",
            ],
            cta: "Hubungi sales",
            ctaHref: "#demo",
            featured: true,
            badge: "Lanjutan",
          },
        ],
      },
      cloud: {
        tiers: [
          {
            name: "Free Trial",
            price: "30 hari",
            priceNote: "Semua fitur lanjutan termasuk",
            desc: "Coba Actudent Cloud penuh — tanpa batas siswa selama masa trial.",
            features: [
              "Tanpa batas siswa",
              "Semua fitur lanjutan terbuka",
              "Di-hosting & dikelola Actudent",
              "Dukungan onboarding penuh",
              "Bisa langsung berlanjut ke Subscription",
            ],
            cta: "Mulai trial 30 hari",
            ctaHref: "#demo",
            featured: false,
          },
          {
            name: "Subscription",
            price: "Hubungi sales",
            priceNote: "Disesuaikan untuk sekolah Anda",
            desc: "Cloud produksi dengan semua fitur trial, disesuaikan dengan kebutuhan sekolah.",
            features: [
              "Semua yang ada di Free Trial",
              "Skala & kursi tak terbatas",
              "SLA uptime 99,9%",
              "Dukungan prioritas & success manager",
              "Kontrak & penagihan kustom",
            ],
            cta: "Hubungi sales",
            ctaHref: "#demo",
            featured: true,
            badge: "Paling populer",
          },
        ],
      },
    },
    faq: {
      label: "FAQ",
      title: "Pertanyaan, ditanyakan melintasi jembatan.",
      items: [
        { q: "Apa beda Actudent dengan SIS tradisional?", a: "SIS tradisional menyimpan data. Actudent memperlakukan data sebagai sinyal yang mengalir — setiap kejadian yang dicatat sekolah dikirim ke stakeholder yang tepat secara real-time, dengan deteksi broken-link di atasnya." },
        { q: "Apa itu SMDB?", a: "Student-centric Management Database. Terinspirasi dari CMDB pada infrastruktur IT, SMDB memperlakukan siswa sebagai Configuration Item utama dan memetakan setiap entitas sekolah (guru, kelas, bus, perpustakaan) mengelilinginya." },
        { q: "Apa beda Self Hosting dan Cloud Hosting?", a: "Self Hosting berarti Anda memasang Actudent di infrastruktur sendiri — lisensi Community gratis untuk hingga 500 siswa, dan Enterprise membuka fitur lanjutan jika lebih dari itu. Cloud Hosting sepenuhnya dikelola oleh tim Actudent; Anda bisa mulai dengan free trial 30 hari berisi semua fitur lanjutan, lalu beralih ke paket Subscription yang disesuaikan untuk sekolah Anda." },
        { q: "Bisakah kami mengimpor roster dan data nilai yang sudah ada?", a: "Tentu — baik Self Hosting Enterprise maupun Cloud Subscription mendukung impor roster via CSV serta integrasi kustom dengan SIS atau LMS Anda saat ini." },
        { q: "Bagaimana orang tua menerima sinyal?", a: "Melalui aplikasi orang tua (iOS & Android), notifikasi push, opsional SMS dan email. Setiap orang tua bisa memilih sinyal mana yang paling penting." },
        { q: "Apakah data siswa aman dan privat?", a: "Semua data dienkripsi saat transit maupun saat disimpan. Sekolah memiliki datanya, dan orang tua hanya melihat sinyal anak mereka sendiri. Enterprise dan Cloud Subscription menambahkan SSO dan audit log lanjutan." },
        { q: "Bisakah kami mulai dengan pilot?", a: "Sangat bisa. Self Hosting Community gratis selamanya hingga 500 siswa — sempurna untuk pilot. Di Cloud, free trial 30 hari mencakup seluruh fitur tanpa batas siswa." },
      ],
    },
    demo: {
      label: "Minta Demo",
      title: "Lihat sekolah Anda sebagai ekosistem hidup.",
      subtitle: "Ceritakan tentang sekolah Anda, dan kami akan memandu Anda menyusuri Actudent — disesuaikan dengan ukuran dan sistem Anda.",
      name: "Nama lengkap",
      email: "Email kerja",
      school: "Sekolah / Institusi",
      role: "Peran Anda",
      role_placeholder: "mis. Kepala Sekolah, IT, Guru",
      students: "Perkiraan siswa",
      students_options: ["< 200", "200 – 500", "500 – 1.500", "1.500 – 5.000", "> 5.000"],
      message: "Ada yang perlu kami ketahui? (opsional)",
      submit: "Kirim permintaan demo",
      submitting: "Mengirim…",
      success_title: "Sinyal diterima.",
      success_body: "Terima kasih — tim kami akan menghubungi Anda dalam satu hari kerja.",
      error: "Terjadi kesalahan. Silakan coba lagi.",
      privacy: "Kami tidak pernah membagikan data Anda. Dengan mengirim, Anda setuju untuk dihubungi tentang Actudent.",
    },
    cta: {
      label: "Hubungkan kesenjangan",
      title: "Siap menghubungkan sekolah dan rumah?",
      subtitle:
        "Actudent menjadikan hubungan orang tua dan sekolah transparan, proaktif, dan berpusat pada siswa.",
      primary: "Minta Demo",
      secondary: "Baca paper SMDB",
    },
    footer: {
      tagline: "Ekosistem Hidup Data Siswa.",
      product: "Produk",
      company: "Perusahaan",
      legal: "Legal",
      links: { methodology: "Metodologi", features: "Fitur", flow: "Aliran Data", pricing: "Harga", about: "Tentang", contact: "Kontak", careers: "Karier", privacy: "Privasi", terms: "Ketentuan" },
      copy: "© 2025 Actudent. Hak cipta dilindungi.",
    },
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("id");
  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang] }),
    [lang]
  );
  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
};
