import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import Certificate from "../components/Certificate";
import { useLanguage } from "../context/LanguageContext";
import { BarChart3, Layout, Palette } from "lucide-react";

// DAFTAR SERTIFIKAT HELMEY (Diambil dari folder public)
const myCertificates = [
  { id: 1, Img: "/sertifikat1.png" },
  { id: 2, Img: "/sertifikat2.png" },
  { id: 3, Img: "/sertifikat3.png" },
  { id: 4, Img: "/sertifikat4.png" },
];

// DAFTAR 4 PROYEK SESUAI FILE PNG DI FOLDER PUBLIC
const myProjects = [
  {
    id: 1,
    title: "Sistem Prediksi Pengangguran Berbasis Website",
    role: "Data Analyst & Web Developer",
    company: "BPS Jakarta Barat",
    desc: "Mengembangkan model estimasi tingkat pengangguran tahun 2025 berbasis data historis BPS menggunakan Python & MySQL, serta mengimplementasikan hasil ke web interaktif didukung visualisasi Metabase.",
    image: "/fotoproyek1.png",
    tech: ["Python", "MySQL", "Metabase", "HTML/CSS", "Jupyter Notebook"],
  },
  {
    id: 2,
    title: "Analisis Data & Machine Learning Deteksi Hoaks",
    role: "Data & ML Analyst",
    company: "Komdigi",
    desc: "Menganalisis pola penyebaran berita hoaks di Indonesia menggunakan Python serta menguji performa klasifikasi algoritma Naïve Bayes dan Support Vector Machine (SVM) untuk mendeteksi disinformasi.",
    image: "/fotoproyek2.png",
    tech: ["Python", "Machine Learning", "Naïve Bayes", "SVM", "Google Colab"],
  },
  {
    id: 3,
    title: "Desain UI/UX Aplikasi Mobile 'Jelita'",
    role: "UI/UX Designer",
    company: "Mobile App Project",
    desc: "Merancang pengalaman pengguna (UX) dan antarmuka visual (UI) aplikasi mobile mulai dari penentuan user flow, wireframe, hingga menghasilkan prototipe interaktif beresolusi tinggi (high-fidelity).",
    image: "/fotoproyek3.png",
    tech: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    id: 4,
    title: "Desain UI/UX Aplikasi Mobile 'QuickTop'",
    role: "UI/UX Designer",
    company: "Mobile App Project",
    desc: "Merancang wireframe dan prototipe interaktif aplikasi mobile QuickTop yang mengedepankan prinsip User-Centered Design (UCD) demi kenyamanan, aksesibilitas, dan kemudahan pengguna.",
    image: "/fotoproyek4.png",
    tech: ["Figma", "User-Centered Design", "Wireframing", "Mobile UI"],
  },
];

// DAFTAR KATEGORI SKILL SESUAI CV
const skillCategories = [
  {
    title: "Data Analysis & Machine Learning",
    desc: "Mengolah, menganalisis, dan memodelkan data untuk menghasilkan insight terukur serta prediksi data yang akurat.",
    icon: <BarChart3 className="w-6 h-6 text-[#4682B4]" />,
    tools: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Metabase", icon: "https://cdn.simpleicons.org/metabase/509EE3" },
      { name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
      { name: "Google Colab", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg" },
    ],
  },
  {
    title: "Web & Programming Core",
    desc: "Membangun struktur web yang bersih, antarmuka responsif, dan logika pemrograman yang terstruktur.",
    icon: <Layout className="w-6 h-6 text-[#4682B4]" />,
    tools: [
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Python Core", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
  },
  {
    title: "UI/UX Design & Prototyping",
    desc: "Merancang user flow, wireframe, dan prototipe interaktif yang berorientasi pada kepuasan pengguna (User-Centered).",
    icon: <Palette className="w-6 h-6 text-[#4682B4]" />,
    tools: [
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Prototyping", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Wireframing", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
    ],
  },
];

export default function Portofolio() {
  const { t } = useLanguage();
  const [projects, setProjects] = useState(myProjects);
  const [certificates, setCertificates] = useState(myCertificates);
  const [activeTab, setActiveTab] = useState("projects");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          supabase.from("projects").select("*").order("id", { ascending: false }),
          supabase.from("certificates").select("*").order("id", { ascending: false }),
        ]);
        
        if (pRes.data && pRes.data.length > 0) {
          setProjects(pRes.data);
        }

        if (cRes.data && cRes.data.length > 0) {
          setCertificates(cRes.data);
        }
      } catch (err) {
        console.log("Fetch data error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="py-24 px-6 lg:px-16 bg-[#0A0D10] text-white" id="Portofolio">
      
      {/* Header Skills & Technologies */}
      <div className="text-center space-y-3 mb-16">
        <p className="text-xs font-mono tracking-widest text-[#4682B4] uppercase">
          KEAHLIAN
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Keahlian & <span className="text-[#4682B4]">Teknologi</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#4682B4] to-transparent rounded-full mx-auto" />
      </div>

      {/* Grid Skills Berkelompok */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
        {skillCategories.map((cat) => (
          <div 
            key={cat.title}
            className="flex flex-col justify-between p-6 rounded-2xl bg-[#12161D] border border-white/5 hover:border-[#4682B4]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4682B4]/5 group"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-[#4682B4]/10 border border-[#4682B4]/20 flex items-center justify-center shrink-0 group-hover:bg-[#4682B4]/20 transition-colors">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-[#4682B4] transition-colors">
                  {cat.title}
                </h3>
              </div>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                {cat.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
              {cat.tools.map((tool) => (
                <div 
                  key={tool.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 hover:border-[#4682B4]/30 hover:bg-black/60 transition-all"
                >
                  <img src={tool.icon} alt={tool.name} className="w-4 h-4 object-contain" />
                  <span className="text-xs font-medium text-gray-300">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Showcase Proyek & Sertifikat */}
      <div className="max-w-7xl mx-auto">
        
        {/* Tab Tombol Filter */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === "projects" 
                ? "bg-[#4682B4] text-white shadow-lg shadow-[#4682B4]/25" 
                : "bg-[#12161D] text-gray-400 hover:text-white"
            }`}
          >
            Semua Proyek ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeTab === "certificates" 
                ? "bg-[#4682B4] text-white shadow-lg shadow-[#4682B4]/25" 
                : "bg-[#12161D] text-gray-400 hover:text-white"
            }`}
          >
            Sertifikat ({certificates.length})
          </button>
        </div>

        {/* Tampilan Konten Tab Proyek (Ukuran Gambar Lebih Kecil & Rapi) */}
        {activeTab === "projects" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-[#12161D] border border-white/5 overflow-hidden hover:border-[#4682B4]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Container Foto Proyek (Tinggi Diperkecil menjadi h-44 / h-48) */}
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-black/50 flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600";
                      }}
                    />
                  </div>

                  {/* Konten Teks Proyek */}
                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                      {p.title}
                    </h3>
                    
                    <p className="text-xs font-mono text-[#4682B4] tracking-wide">
                      {p.role} • <span className="text-gray-300">{p.company}</span>
                    </p>

                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed pt-1 line-clamp-3">
                      {p.desc}
                    </p>
                  </div>
                </div>

                {/* Tech Pills */}
                <div className="px-5 pb-5 pt-1">
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                    {p.tech && p.tech.map((tItem) => (
                      <span key={tItem} className="text-[10px] px-2.5 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5">
                        {tItem}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Tampilan Konten Tab Sertifikat */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((c) => (
              <Certificate key={c.id} ImgSertif={c.Img} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}