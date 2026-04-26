"use client";

import { signIn } from "next-auth/react";
import { Bot } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-8 text-slate-800">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center text-center">
        
        {/* Area Maskot */}
        <div className="w-32 h-32 bg-orange-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <Bot size={64} className="text-orange-500" />
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
          Halo! Aku <span className="text-orange-500">Cece</span> 🐈
        </h1>
        
        <p className="text-lg text-slate-600 mb-8">
          Siap belajar coding dengan roadmap yang dibuat khusus buat kamu? Nggak ada lagi kata bingung mulai dari mana.
        </p>

        {/* Area Tombol */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
          
          <Link 
            href="/assessment" 
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105 shadow-md flex items-center justify-center"
          >
            Mulai Assessment Skill
          </Link>

          <button 
            onClick={() => signIn("azure-ad")}
            className="bg-[#00a1f1] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#0081c2] transition-all hover:scale-105 shadow-md"
          >
            <img src="https://authjs.dev/img/providers/azure.svg" className="w-5 h-5 bg-white rounded-full p-0.5" alt="MS Logo" />
            Login with Microsoft
          </button>

        </div>
        
      </div>
    </main>
  );
}