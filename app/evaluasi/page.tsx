"use client";

import { useState } from "react";
import { PenTool, Brain, ArrowRight, Loader2, RefreshCw } from "lucide-react";

export default function Evaluasi() {
  const [jawaban, setJawaban] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasil, setHasil] = useState<any>(null);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          jawabanUser: jawaban, 
          materiSebelumnya: "Materi Web Development Dasar" // Ini dummy sementara
        }),
      });
      const data = await response.json();
      setHasil(data);
    } catch (error) {
      alert("AI lagi ngantuk, coba lagi!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50 p-8 flex flex-col items-center justify-center font-sans">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-10">
        
        {!hasil ? (
          <>
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-4 bg-orange-100 rounded-2xl"><PenTool className="text-orange-500" /></div>
              <h1 className="text-2xl font-bold text-slate-800">Ujian Ketangkasan!</h1>
            </div>
            
            <p className="text-slate-600 mb-4">Anggap kamu udah nyelesaiin modul tadi. Sekarang ceritain pakai bahasamu sendiri: <b>Apa yang kamu pahami, dan mana yang masih nge-blank?</b></p>
            
            <textarea 
              className="w-full border-2 border-orange-200 rounded-xl p-4 min-h-[150px] focus:outline-none focus:border-orange-500 mb-6 bg-orange-50/50"
              placeholder="Jujur aja sama Cece, tadi belajarnya paham bagian..."
              value={jawaban}
              onChange={(e) => setJawaban(e.target.value)}
            />

            <button 
              onClick={handleSubmit} disabled={isLoading || jawaban.length < 10}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-all"
            >
              {isLoading ? <><Loader2 className="animate-spin mr-2"/> Cece Sedang Menilai...</> : "Kirim Jawaban ke AI"}
            </button>
          </>
        ) : (
          <div className="animate-fade-in text-center">
             <div className="inline-block p-4 rounded-full mb-4 bg-orange-100">
               {hasil.status === "LULUS" ? <Brain size={48} className="text-green-500"/> : <RefreshCw size={48} className="text-orange-500"/>}
             </div>
             <h2 className="text-2xl font-bold mb-2">Status: {hasil.status}</h2>
             <div className="bg-slate-100 p-4 rounded-xl mb-6 text-slate-700 italic">"{hasil.pesan_evaluasi}"</div>
             
             <div className="text-left bg-orange-50 p-6 rounded-2xl border border-orange-200">
               <h3 className="font-bold mb-4 text-slate-800">Silabus Lanjutan Kamu:</h3>
               {hasil.silabus_baru.map((modul: any, i: number) => (
                 <div key={i} className="mb-4 last:mb-0">
                   <div className="font-bold text-orange-600">{modul.title}</div>
                   <div className="text-slate-600 text-sm">{modul.description}</div>
                 </div>
               ))}
             </div>
          </div>
        )}

      </div>
    </main>
  );
}