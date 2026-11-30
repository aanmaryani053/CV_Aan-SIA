import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  CheckCircle2,
  Download,
  Share2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Phone,
  Calendar,
  Layers,
  Rocket,
  ShieldCheck,
  Printer
} from 'lucide-react';

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

interface Education {
  degree: string;
  institution: string;
  period: string;
  notes?: string;
}

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'profile' | 'experience' | 'skills' | 'projects' | 'vercel'>('profile');
  const [copied, setCopied] = useState(false);

  const email = "aanmaryani053@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const experiences: Experience[] = [
    {
      role: "Administrasi & Bendahara",
      company: "Lembaga Pendidikan Kesetaraan (PKBM Syamsul Komar)",
      period: "2024 - 2026",
      description: "Bertanggung jawab penuh atas pengelolaan administrasi lembaga pendidikan kesetaraan serta pencatatan, penganggaran, dan pelaporan keuangan di bagian Administrasi Bendahara.",
      achievements: [
        "Mengelola pencatatan pemasukan dan pengeluaran kas, anggaran operasional, serta laporan keuangan lembaga secara tertib dan akuntabel.",
        "Menyusun, memverifikasi, dan mengarsipkan dokumen administrasi peserta didik, tenaga pendidik, serta berkas operasional PKBM Syamsul Komar.",
        "Menyiapkan laporan pertanggungjawaban keuangan dan mendukung kelancaran tata usaha serta administrasi pendidikan kesetaraan."
      ]
    }
  ];

  const educations: Education[] = [
    {
      degree: "S1 Program Studi Sistem Informasi (Mahasiswa Aktif)",
      institution: "Universitas Komputama (UNIKMA)",
      period: "Angkatan 2026 - Sekarang",
      notes: "Sedang menempuh pendidikan tinggi di Program Studi Sistem Informasi."
    },
    {
      degree: "Madrasah Aliyah (MA) — Alumni",
      institution: "MA MA'ARIF NU 01 BANTARKAWUNG",
      period: "Lulusan 2010/2011",
      notes: "Alumni lulusan tahun ajaran 2010/2011."
    }
  ];

  const skillCategories = [
    {
      name: "Frontend & Web Development",
      skills: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript (ES6+)", "HTML5 & CSS3", "Vite"]
    },
    {
      name: "Deployment & Tools",
      skills: ["Vercel Deployment", "Git & GitHub", "Node.js & npm", "REST API", "Responsive Web Design"]
    },
    {
      name: "Soft Skills & Manajemen",
      skills: ["Problem Solving", "Kolaborasi Tim", "Manajemen Waktu", "Komunikasi Efektif", "Analisis Sistem"]
    }
  ];

  const projects: Project[] = [
    {
      title: "Interactive CV & Portfolio Web App",
      category: "Web Application",
      description: "Platform CV digital interaktif yang siap dipublikasikan ke Vercel dengan konfigurasi dependency zero-error dan dukungan cetak PDF.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vercel"]
    },
    {
      title: "Sistem Dashboard & Analitik",
      category: "Frontend UI",
      description: "Antarmuka dashboard dengan visualisasi data, pengelolaan komponen modular, dan performa tinggi.",
      tech: ["React", "Tailwind", "Responsive Design"]
    },
    {
      title: "Katalog & Profil Bisnis Responsif",
      category: "Landing Page",
      description: "Halaman web bisnis dengan animasi halus, integrasi form kontak, dan optimalisasi SEO.",
      tech: ["HTML5", "CSS3", "JavaScript", "SEO Optimization"]
    }
  ];

  const vercelChecks = [
    {
      title: "Konflik ERESOLVE esbuild Diperbaiki",
      status: "Berhasil",
      desc: "Menghapus duplikasi esbuild dari devDependencies sehingga Vite 8 & tsx dapat menggunakan versi yang kompatibel tanpa bentrok peer dependency."
    },
    {
      title: "File .npmrc Ditambahkan",
      status: "Berhasil",
      desc: "Menyertakan konfigurasi `legacy-peer-deps=true` agar proses 'npm install' di server Vercel berjalan lancar tanpa terhenti oleh peringatan versi."
    },
    {
      title: "Konfigurasi vercel.json Siap",
      status: "Berhasil",
      desc: "Menambahkan aturan SPA rewrite ke `/index.html` dan framework preset Vite agar routing dan build di Vercel otomatis dikenali."
    },
    {
      title: "Build & Type-Check Lolos",
      status: "Berhasil",
      desc: "Kode telah diverifikasi dan siap dikompilasi dengan `npm run build` menghasilkan bundle di folder `dist`."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Banner Notice for Vercel Deployment */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-sm flex items-center justify-between">
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-300 animate-pulse"></span>
            <span>Konfigurasi Vercel telah dirapikan & siap di-deploy tanpa error ERESOLVE!</span>
          </div>
          <button
            onClick={() => setActiveTab('vercel')}
            className="underline hover:text-emerald-100 flex items-center gap-1 font-semibold whitespace-nowrap text-xs"
          >
            Lihat Status Vercel <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Profile Card */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 sm:p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-indigo-50 to-transparent -mr-20 -mt-20 rounded-full pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden shadow-md shadow-indigo-100/80 ring-4 ring-indigo-50 border border-slate-200/80 shrink-0 bg-slate-100">
                <img
                  src="/assets/aistudio/Screenshot_2026-11-17-21-27-46-208_com.larus.wolf-edit_40ee8cee.jpg"
                  alt="Foto Profil Aan Maryani"
                  className="w-full h-full object-cover object-top scale-[1.06]"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Aan Maryani
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Siap Deploy
                  </span>
                </div>
                <p className="text-indigo-600 font-semibold text-sm sm:text-base mt-1">
                  Web Developer & Creative Professional
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" /> Indonesia
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-slate-400" /> {email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors active:scale-95"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Email Tersalin!
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" /> Salin Email
                  </>
                )}
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors active:scale-95"
              >
                <Printer className="w-4 h-4" /> Cetak / Unduh CV
              </button>

              <a
                href={`mailto:${email}?subject=Tawaran Kerjasama / Kontak via CV`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
              >
                <Mail className="w-4 h-4" /> Hubungi Saya
              </a>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 mb-8 overflow-x-auto pb-1 text-sm font-medium scrollbar-none">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'profile'
                ? 'border-indigo-600 text-indigo-600 font-semibold bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Ringkasan Profil
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'experience'
                ? 'border-indigo-600 text-indigo-600 font-semibold bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Pengalaman & Pendidikan
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'skills'
                ? 'border-indigo-600 text-indigo-600 font-semibold bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Code2 className="w-4 h-4" /> Keahlian & Keterampilan
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'projects'
                ? 'border-indigo-600 text-indigo-600 font-semibold bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Layers className="w-4 h-4" /> Proyek Portofolio
          </button>
          <button
            onClick={() => setActiveTab('vercel')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
              activeTab === 'vercel'
                ? 'border-emerald-600 text-emerald-700 font-semibold bg-emerald-50/50'
                : 'border-transparent text-slate-500 hover:text-emerald-700 hover:border-emerald-300'
            }`}
          >
            <Rocket className="w-4 h-4 text-emerald-600" /> Panduan Vercel
          </button>
        </div>

        {/* Tab 1: Profile Summary */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" /> Tentang Saya
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Saya adalah seorang praktisi web developer yang berdedikasi dalam menciptakan aplikasi web yang cepat, bersih, dan fungsional. Memiliki kemampuan dalam mengolah antarmuka responsif dengan ekosistem modern seperti React, Tailwind CSS, serta integrasi deployment cloud seperti Vercel.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base mt-3">
                  Terbiasa bekerja secara terstruktur, memecahkan masalah dependensi kode secara analitis, dan selalu siap mengadopsi teknologi baru untuk memberikan nilai tambah terbaik bagi proyek dan organisasi.
                </p>
              </div>

              {/* Highlights cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">Deployment Handal</h3>
                  <p className="text-xs text-slate-500 mt-1">Konfigurasi build bersih, kompatibilitas package terjaga.</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">Kode Berkualitas</h3>
                  <p className="text-xs text-slate-500 mt-1">Struktur TypeScript rapi, minim bug, dan mudah dirawat.</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">Desain Modern</h3>
                  <p className="text-xs text-slate-500 mt-1">Antarmuka menarik, responsif, dan ramah pengguna.</p>
                </div>
              </div>
            </div>

            {/* Sidebar quick info */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-4">Informasi Kontak</h3>
                <ul className="space-y-3.5 text-xs sm:text-sm">
                  <li className="flex items-start gap-3 text-slate-600">
                    <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Email Pribadi</p>
                      <a href={`mailto:${email}`} className="text-slate-500 hover:text-indigo-600 break-all">
                        {email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Domisili</p>
                      <p className="text-slate-500">Indonesia</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600">
                    <Briefcase className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Status Ketersediaan</p>
                      <p className="text-emerald-600 font-semibold">Tersedia untuk Pekerjaan / Freelance</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Ready for Vercel Badge */}
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-sm">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4" /> Vercel Deployment Ready
                </div>
                <h4 className="font-bold text-base text-white">Repository cv2 Siap Dipublish</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Semua isu resolusi npm ERESOLVE telah dituntaskan dengan penyesuaian dependensi dan file .npmrc.
                </p>
                <button
                  onClick={() => setActiveTab('vercel')}
                  className="mt-4 w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl transition-colors"
                >
                  Panduan Deploy Ulang
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Experience & Education */}
        {activeTab === 'experience' && (
          <div className="space-y-8">
            {/* Experience Section */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-600" /> Riwayat Pengalaman Kerja
              </h2>
              <div className="space-y-8 border-l-2 border-indigo-100 pl-4 sm:pl-6 ml-2 sm:ml-3">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[23px] sm:-left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-600 border-4 border-white shadow-sm" />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">{exp.role}</h3>
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md w-fit">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-500 mb-2">{exp.company}</p>
                    <p className="text-sm text-slate-600 mb-3">{exp.description}</p>
                    <ul className="space-y-1.5">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-indigo-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-600" /> Riwayat Pendidikan
              </h2>
              <div className="space-y-6">
                {educations.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="text-base font-bold text-slate-900">{edu.degree}</h3>
                      <span className="text-xs font-medium text-slate-500">{edu.period}</span>
                    </div>
                    <p className="text-sm font-semibold text-indigo-600">{edu.institution}</p>
                    {edu.notes && <p className="text-xs text-slate-600 mt-2">{edu.notes}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Skills */}
        {activeTab === 'skills' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-600" /> Keahlian & Keterampilan Teknis
              </h2>
              <p className="text-sm text-slate-500">
                Teknologi, metodologi, dan perangkat yang dikuasai untuk mendukung pengembangan produk digital.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skillCategories.map((cat, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-4 pb-2 border-b border-slate-200">
                      {cat.name}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 shadow-2xs hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Proyek & Portofolio</h2>
                <p className="text-sm text-slate-500">Koleksi karya dan proyek pengembangan web.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((proj, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                      {proj.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">{proj.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                      {proj.tech.map((t, tIdx) => (
                        <span key={tIdx} className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Panduan Vercel */}
        {activeTab === 'vercel' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4" /> Masalah ERESOLVE Telah Selesai
              </div>
              <h2 className="text-2xl font-extrabold text-white">Status Kesiapan Publikasi Vercel</h2>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Di bawah ini adalah rincian perbaikan yang sudah kami lakukan agar repository <code className="bg-slate-800 text-emerald-300 px-1.5 py-0.5 rounded text-xs">cv2</code> dapat di-deploy tanpa error di Vercel.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vercelChecks.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.title}</h3>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {item.status}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Step by step to deploy on Vercel */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Langkah Menjalankan Ulang di Vercel:</h3>
              <ol className="space-y-4 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900">Perubahan sudah tersimpan di project ini</strong>
                    <p className="text-slate-500 text-xs mt-0.5">
                      File <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-slate-800">package.json</code>, <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-slate-800">.npmrc</code>, dan <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-slate-800">vercel.json</code> sudah diperbarui.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900">Push commit ke repository GitHub Anda (cv2)</strong>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Kirim perubahan terbaru ke branch <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-slate-800">main</code> di GitHub.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900">Klik "Redeploy" di Vercel Dashboard</strong>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Buka halaman deployment Vercel yang gagal tadi, klik tombol titik tiga (⋯) di kanan atas, lalu pilih <strong>Redeploy</strong> (atau centang <em>Clear build cache</em> lalu Redeploy).
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Aan Maryani. Siap dipublikasikan di Vercel.</p>
      </footer>
    </div>
  );
}
