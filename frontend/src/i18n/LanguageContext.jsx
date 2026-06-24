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
      title: "Simple plans. Scales with your school.",
      subtitle: "Per-student pricing, billed annually. Volume discounts kick in automatically.",
      monthly: "/student / mo",
      tiers: [
        {
          name: "Starter",
          price: "Rp 8.000",
          desc: "Small schools getting started with real-time visibility.",
          features: ["Up to 200 students", "Parent app + teacher console", "Email signal delivery", "Standard support"],
          cta: "Start with Starter",
          featured: false,
        },
        {
          name: "Growth",
          price: "Rp 6.500",
          desc: "Growing schools that need the full SMDB ecosystem.",
          features: ["Up to 1,500 students", "Broken-link alerts", "SMS + push delivery", "Custom roles & roster import", "Priority support"],
          cta: "Choose Growth",
          featured: true,
          badge: "Most popular",
        },
        {
          name: "Enterprise",
          price: "Custom",
          desc: "Foundations and districts running multiple campuses.",
          features: ["Unlimited students", "Multi-campus dashboards", "SSO & advanced security", "Dedicated SMDB success manager", "Custom integrations"],
          cta: "Contact sales",
          featured: false,
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Questions, asked across the bridge.",
      items: [
        { q: "How is Actudent different from a traditional SIS?", a: "Traditional SIS systems store data. Actudent treats data as signals that flow — every event the school logs is delivered to the right stakeholder in real-time, with broken-link detection on top." },
        { q: "What is SMDB?", a: "Student-centric Management Database. Inspired by CMDB used in IT infrastructure, it treats the student as the central Configuration Item and maps every school entity (teachers, classrooms, bus, library) around them." },
        { q: "Can we import our existing roster and grade data?", a: "Yes — Growth and Enterprise tiers include CSV roster import. Enterprise supports custom integrations with your current SIS or LMS." },
        { q: "How do parents receive signals?", a: "Through the parent app (iOS & Android), push notifications, optional SMS (Growth+) and email. Each parent can choose which signals matter most." },
        { q: "Is student data private and secure?", a: "All data is encrypted in transit and at rest. Schools own their data, and parents only see signals tied to their own child. Enterprise adds SSO and advanced audit logs." },
        { q: "Can we start with a pilot?", a: "Absolutely. We onboard pilots class-by-class — typically one grade level for a semester before full school rollout." },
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
      title: "Paket sederhana. Tumbuh bersama sekolah Anda.",
      subtitle: "Harga per siswa, dibayar tahunan. Diskon volume otomatis berlaku.",
      monthly: "/siswa / bulan",
      tiers: [
        {
          name: "Starter",
          price: "Rp 8.000",
          desc: "Sekolah kecil yang mulai dengan visibilitas real-time.",
          features: ["Hingga 200 siswa", "Aplikasi orang tua + konsol guru", "Pengiriman sinyal via email", "Dukungan standar"],
          cta: "Mulai dengan Starter",
          featured: false,
        },
        {
          name: "Growth",
          price: "Rp 6.500",
          desc: "Sekolah berkembang yang butuh ekosistem SMDB lengkap.",
          features: ["Hingga 1.500 siswa", "Peringatan broken-link", "Pengiriman SMS + push", "Peran kustom & impor roster", "Dukungan prioritas"],
          cta: "Pilih Growth",
          featured: true,
          badge: "Paling populer",
        },
        {
          name: "Enterprise",
          price: "Khusus",
          desc: "Yayasan dan distrik dengan beberapa kampus.",
          features: ["Siswa tak terbatas", "Dasbor multi-kampus", "SSO & keamanan lanjutan", "Manajer keberhasilan SMDB khusus", "Integrasi kustom"],
          cta: "Hubungi sales",
          featured: false,
        },
      ],
    },
    faq: {
      label: "FAQ",
      title: "Pertanyaan, ditanyakan melintasi jembatan.",
      items: [
        { q: "Apa beda Actudent dengan SIS tradisional?", a: "SIS tradisional menyimpan data. Actudent memperlakukan data sebagai sinyal yang mengalir — setiap kejadian yang dicatat sekolah dikirim ke stakeholder yang tepat secara real-time, dengan deteksi broken-link di atasnya." },
        { q: "Apa itu SMDB?", a: "Student-centric Management Database. Terinspirasi dari CMDB pada infrastruktur IT, SMDB memperlakukan siswa sebagai Configuration Item utama dan memetakan setiap entitas sekolah (guru, kelas, bus, perpustakaan) mengelilinginya." },
        { q: "Bisakah kami mengimpor roster dan data nilai yang sudah ada?", a: "Tentu — paket Growth dan Enterprise mendukung impor roster via CSV. Enterprise mendukung integrasi kustom dengan SIS atau LMS Anda saat ini." },
        { q: "Bagaimana orang tua menerima sinyal?", a: "Melalui aplikasi orang tua (iOS & Android), notifikasi push, opsional SMS (Growth+) dan email. Setiap orang tua bisa memilih sinyal mana yang paling penting." },
        { q: "Apakah data siswa aman dan privat?", a: "Semua data dienkripsi saat transit maupun saat disimpan. Sekolah memiliki datanya, dan orang tua hanya melihat sinyal anak mereka sendiri. Enterprise menambahkan SSO dan audit log lanjutan." },
        { q: "Bisakah kami mulai dengan pilot?", a: "Sangat bisa. Kami memulai pilot kelas demi kelas — biasanya satu tingkat selama satu semester sebelum rollout ke seluruh sekolah." },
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
