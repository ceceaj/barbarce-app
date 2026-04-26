"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Bot, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function Roadmap() {
  const [modules, setModules] = useState<any[]>([]);

  useEffect(() => {
    const savedData = localStorage.getItem("roadmapData");
    
    // SISTEM IMUN: Cek kalau datanya ada DAN bukan tulisan "undefined"
    if (savedData && savedData !== "undefined") {
      try {
        setModules(JSON.parse(savedData));
      } catch (error) {
        console.error("Gagal memproses data AI:", error);
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-orange-50 flex flex-col items-center p-8 text-slate-800 font-sans">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-10 mt-10 border border-orange-100">
        
        <div className="flex items-center space-x-4 mb-8 border-b-2 border-orange-100 pb-6">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center shadow-inner">
            <Bot size={32} className="text-orange-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Roadmap Belajar Kamu</h1>
            <p className="text-slate-500">Cece udah racik kurikulum ini khusus buat levelmu!</p>
          </div>
        </div>

        {/* Di sini fungsi map-nya dipasang */}
        <div className="space-y-6">
          {modules.length > 0 ? (
            modules.map((modul, index) => (
              <div key={index} className="group p-5 rounded-2xl border-2 border-orange-100 hover:border-orange-500 transition-all cursor-pointer bg-white">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold flex items-center text-slate-800">
                      <div className="w-8 h-8 bg-orange-500 text-white rounded-lg flex items-center justify-center text-sm mr-3 shadow-md">
                        {index + 1}
                      </div>
                      {modul.title}
                    </h2>
                    <p className="text-slate-600 mt-3 leading-relaxed pl-11 mb-4">
                      {modul.description}
                    </p>
                    {/* Tombol Masuk Materi */}
                    <Link 
                      href={`/learning?title=${encodeURIComponent(modul.title)}`}
                      className="ml-11 inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-600"
                    >
                      Mulai Belajar Materi Ini <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-slate-500 italic mb-4">Waduh, AI-nya tadi gagal mikir atau belum dapet data nih.</p>
              <Link href="/assessment" className="text-orange-500 font-bold hover:underline">
                Balik Yuk, Coba Generate Ulang!
              </Link>
            </div>
          )}
        </div>

        {/* Tombol Bawah */}
        <div className="mt-12 pt-6 border-t border-slate-100 text-center flex justify-between items-center">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-orange-500 font-semibold">
            <ChevronLeft size={20} className="mr-1" /> Mulai Ulang
          </Link>
          <Link href="/evaluasi" className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
            Simulasi Kuis & Evaluasi 🚀
          </Link>
        </div>

      </div>
    </main>
  );
}