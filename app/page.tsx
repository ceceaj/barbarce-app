import { Bot } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-8 text-slate-800">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-10 flex flex-col items-center text-center">
        
        {/* Area Maskot Sementara */}
        <div className="w-32 h-32 bg-orange-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <Bot size={64} className="text-orange-500" />
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
          Halo! Aku <span className="text-orange-500">Cece</span> 🐈
        </h1>
        
        <p className="text-lg text-slate-600 mb-8">
          Siap belajar coding dengan roadmap yang dibuat khusus buat kamu? Nggak ada lagi kata bingung mulai dari mana.
        </p>

        {/* Ini yang kita ubah jadi Link */}
        <Link 
          href="/assessment" 
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-all hover:scale-105 shadow-lg"
        >
          Mulai Assessment Skill
        </Link>
        
      </div>
    </main>
  );
}