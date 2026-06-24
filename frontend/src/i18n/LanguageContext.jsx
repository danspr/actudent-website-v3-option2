import React, { createContext, useContext, useMemo, useState } from "react";

const translations = {
  en: {
    nav: {
      methodology: "Methodology",
      flow: "How It Works",
      features: "Features",
      benefits: "Benefits",
      cta: "Get Started",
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
        {
          num: "01",
          title: "Data isn't stored. It flows.",
          body: "Every update — a grade, a library check-out, a teacher's note — is a signal moving across the bridge to the parent.",
        },
        {
          num: "02",
          title: "Student as the central CI.",
          body: "Teachers, classrooms, textbooks, and bus routes only exist in relation to one child. The ecosystem is mapped around them.",
        },
        {
          num: "03",
          title: "Real-time dependency map.",
          body: "Parents stop waiting for report cards. They see the dependencies of their child's success as they happen.",
        },
        {
          num: "04",
          title: "Broken-link detection.",
          body: "The system flags missing lab kits, attendance drops, and overdue tasks before a minor issue becomes a major failure.",
        },
      ],
    },
    features: {
      label: "What's inside",
      title: "Connectivity, made transparent.",
      items: [
        {
          tag: "Transparency",
          title: "Real-time bridge",
          body: "From classroom to kitchen table — every signal arrives instantly, no waiting on physical reports.",
        },
        {
          tag: "Proactivity",
          title: "Broken-link alerts",
          body: "Lab kit missing? Three absences in a row? Stakeholders are notified before failure compounds.",
        },
        {
          tag: "Student-centric",
          title: "One map per child",
          body: "Every academic, logistical, and social touchpoint mapped around a single Configuration Item — your student.",
        },
        {
          tag: "Stakeholders",
          title: "Two-way visibility",
          body: "Teachers and parents share one truth. Less paperwork. More partnership.",
        },
      ],
    },
    benefits: {
      label: "Why Actudent",
      title: "Transparency you can feel. Proactivity you can trust.",
      transparency: {
        title: "Transparency",
        body: "Parents see their child's dependencies in real-time — attendance, grades, library, transport, and teacher notes. No more waiting for the end of term.",
      },
      proactivity: {
        title: "Proactivity",
        body: "The system identifies broken links before they become failures. Stakeholders act early, together, on signals that matter.",
      },
    },
    cta: {
      label: "Bridge the gap",
      title: "Ready to connect school and home?",
      subtitle:
        "Actudent makes the relationship between parents and schools transparent, proactive, and student-first.",
      primary: "Get Started",
      secondary: "Read the SMDB paper",
    },
    footer: {
      tagline: "The Living Ecosystem of Student Data.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      links: {
        methodology: "Methodology",
        features: "Features",
        flow: "Data Flow",
        about: "About",
        contact: "Contact",
        careers: "Careers",
        privacy: "Privacy",
        terms: "Terms",
      },
      copy: "© 2025 Actudent. All rights reserved.",
    },
  },
  id: {
    nav: {
      methodology: "Metodologi",
      flow: "Cara Kerja",
      features: "Fitur",
      benefits: "Manfaat",
      cta: "Mulai",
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
        {
          num: "01",
          title: "Data tidak disimpan. Data mengalir.",
          body: "Setiap pembaruan — nilai, peminjaman buku, catatan guru — adalah sinyal yang bergerak melintasi jembatan menuju orang tua.",
        },
        {
          num: "02",
          title: "Siswa sebagai CI utama.",
          body: "Guru, kelas, buku, dan rute bus hanya bermakna dalam relasinya dengan satu anak. Ekosistem dipetakan mengelilinginya.",
        },
        {
          num: "03",
          title: "Peta dependensi real-time.",
          body: "Orang tua tidak lagi menunggu rapor. Mereka melihat dependensi kesuksesan anak saat itu terjadi.",
        },
        {
          num: "04",
          title: "Deteksi broken link.",
          body: "Sistem menandai lab kit yang hilang, penurunan kehadiran, atau tugas terlambat sebelum menjadi masalah besar.",
        },
      ],
    },
    features: {
      label: "Apa yang ada di dalam",
      title: "Konektivitas, dibuat transparan.",
      items: [
        {
          tag: "Transparansi",
          title: "Jembatan real-time",
          body: "Dari ruang kelas ke meja makan — setiap sinyal sampai seketika, tanpa menunggu laporan fisik.",
        },
        {
          tag: "Proaktif",
          title: "Peringatan broken-link",
          body: "Lab kit hilang? Tiga kali absen berturut-turut? Stakeholder diberitahu sebelum masalah membesar.",
        },
        {
          tag: "Berpusat pada Siswa",
          title: "Satu peta per anak",
          body: "Setiap titik akademik, logistik, dan sosial dipetakan mengelilingi satu Configuration Item — siswa Anda.",
        },
        {
          tag: "Stakeholder",
          title: "Visibilitas dua arah",
          body: "Guru dan orang tua berbagi satu kebenaran. Lebih sedikit kertas. Lebih banyak kemitraan.",
        },
      ],
    },
    benefits: {
      label: "Kenapa Actudent",
      title: "Transparansi yang terasa. Proaktivitas yang dipercaya.",
      transparency: {
        title: "Transparansi",
        body: "Orang tua melihat dependensi anak secara real-time — kehadiran, nilai, perpustakaan, transportasi, dan catatan guru. Tidak perlu menunggu akhir semester.",
      },
      proactivity: {
        title: "Proaktivitas",
        body: "Sistem mengenali broken link sebelum menjadi kegagalan. Stakeholder bertindak lebih awal, bersama, pada sinyal yang penting.",
      },
    },
    cta: {
      label: "Hubungkan kesenjangan",
      title: "Siap menghubungkan sekolah dan rumah?",
      subtitle:
        "Actudent menjadikan hubungan orang tua dan sekolah transparan, proaktif, dan berpusat pada siswa.",
      primary: "Mulai Sekarang",
      secondary: "Baca paper SMDB",
    },
    footer: {
      tagline: "Ekosistem Hidup Data Siswa.",
      product: "Produk",
      company: "Perusahaan",
      legal: "Legal",
      links: {
        methodology: "Metodologi",
        features: "Fitur",
        flow: "Aliran Data",
        about: "Tentang",
        contact: "Kontak",
        careers: "Karier",
        privacy: "Privasi",
        terms: "Ketentuan",
      },
      copy: "© 2025 Actudent. Hak cipta dilindungi.",
    },
  },
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("id");
  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang],
    }),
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
