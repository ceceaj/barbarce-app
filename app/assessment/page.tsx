"use client";

import { useState } from "react";
import { BrainCircuit, Code, ArrowRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Assessment() {
  const router = useRouter();
  const [skillLevel, setSkillLevel] = useState(50);
  const [target, setTarget] = useState("Fullstack Web Development");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      // Minta AI bikinin roadmap
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, skillLevel }),
      });
      
      const data = await response.json();
      
      // Simpan hasil JSON dari AI ke memori sementara browser
      localStorage.setItem("roadmapData", JSON.stringify(data.modules));
      
      // Pindah ke halaman roadmap
      router.push("/roadmap");
    } catch (error) {
      console.error(error);
      alert("Aduh, AI-nya gagal mikir nih. Coba klik lagi!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-8 text-slate-800">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center text-center">
        
        <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm transform rotate-3">
          <BrainCircuit size={40} className="text-orange-500" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Mari Ukur Kemampuanmu
        </h1>
        <p className="text-slate-500 mb-8">
          Jujur aja sama Cece, biar kurikulumnya pas dan nggak bikin pusing!
        </p>

        <div className="w-full text-left mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Target Belajar:</label>
          <div className="flex items-center border-2 border-orange-200 rounded-xl p-3 bg-orange-50/50">
            <Code className="text-orange-400 mr-3" size={24} />
            <select 
              className="bg-transparent w-full outline-none font-medium text-slate-700 cursor-pointer"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              <option value="Fullstack Web Development">Fullstack Web Development</option>
              <option value="Frontend (React/Next.js)">Frontend (React/Next.js)</option>
              <option value="Backend (Laravel/Node.js)">Backend (Laravel/Node.js)</option>
            </select>
          </div>
        </div>

        <div className="w-full text-left mb-10">
          <label className="block text-sm font-semibold text-slate-700 mb-4">
            Seberapa paham kamu tentang materi ini? ({skillLevel}%)
          </label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={skillLevel}
            onChange={(e) => setSkillLevel(Number(e.target.value))}
            className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
            <span>0% (Pemula Banget)</span>
            <span>100% (Udah Jago)</span>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center transition-all"
        >
          {isLoading ? (
            <>Mikir Dulu... <Loader2 className="ml-2 animate-spin" size={20} /></>
          ) : (
            <>Generate Roadmap AI <ArrowRight className="ml-2" size={20} /></>
          )}
        </button>

      </div>
    </main>
  );
}