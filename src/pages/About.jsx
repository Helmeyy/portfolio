import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="About" className="py-24 bg-[#0A0D10] text-white relative px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Judul Bagian */}
        <div className="mb-12">
          <p className="text-xs font-mono tracking-widest text-[#4682B4] uppercase mb-2">
            PROFIL & PENDIDIKAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t.about.title}
          </h2>
          <div className="w-16 h-1 bg-[#4682B4] mt-2 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Kolom Kiri: Riwayat Pendidikan (Pengganti Kotak Terminal) */}
          <div className="space-y-4">
            
            {/* Kartu Pendidikan 1: Universitas */}
            <div className="p-6 rounded-2xl bg-[#12161D] border border-white/5 hover:border-[#4682B4]/40 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#4682B4]/10 border border-[#4682B4]/20 flex items-center justify-center text-[#4682B4] group-hover:bg-[#4682B4]/20 transition-colors">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                  <Calendar className="w-3.5 h-3.5 text-[#4682B4]" />
                  2022 — 2026
                </span>
              </div>

              <h4 className="font-bold text-lg text-white group-hover:text-[#4682B4] transition-colors">
                S1 Teknik Informatika
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                Universitas Esa Unggul
              </p>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs px-3 py-1 rounded-full bg-[#4682B4]/10 text-[#4682B4] border border-[#4682B4]/20 font-semibold">
                  IPK: 3,75 / 4,00
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-mono">
                  <MapPin className="w-3 h-3" /> Jakarta Barat
                </span>
              </div>
            </div>

            {/* Kartu Pendidikan 2: SMA */}
            <div className="p-6 rounded-2xl bg-[#12161D] border border-white/5 hover:border-[#4682B4]/40 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#4682B4]/10 border border-[#4682B4]/20 flex items-center justify-center text-[#4682B4] group-hover:bg-[#4682B4]/20 transition-colors">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                  <Calendar className="w-3.5 h-3.5 text-[#4682B4]" />
                  2019 — 2022
                </span>
              </div>

              <h4 className="font-bold text-lg text-white group-hover:text-[#4682B4] transition-colors">
                MIPA (Matematika & IPA)
              </h4>
              <p className="text-sm text-gray-300 mt-1">
                SMA Angkasa 2
              </p>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5 font-medium">
                  Sekolah Menengah Atas
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-mono">
                  <MapPin className="w-3 h-3" /> Jakarta Timur
                </span>
              </div>
            </div>

          </div>

          {/* Kolom Kanan: Teks Deskripsi Diri */}
          <div className="space-y-6 text-gray-300 text-base sm:text-lg leading-relaxed bg-[#12161D]/50 border border-white/5 p-8 rounded-2xl">
            <p>
              {t.about.p1_1}
              <strong className="text-white font-bold">{t.about.p1_name}</strong>
              {t.about.p1_2}
            </p>

            <p className="text-gray-400 text-sm sm:text-base">
              {t.about.p2}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;