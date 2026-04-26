"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { BookOpen, CheckCircle2, XCircle, Loader2 } from "lucide-react";

function LearningContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const title = searchParams.get("title");
  
  const [data, setData] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    async function fetchContent() {
      const res = await fetch("/api/material", {
        method: "POST",
        body: JSON.stringify({ title }),
      });
      const json = await res.json();
      setData(json);
    }
    if (title) fetchContent();
  }, [title]);

  const handleFinish = () => {
    let correct = 0;
    data.questions.forEach((q: any, i: number) => {
      if (userAnswers[i] === q.answer) correct++;
    });
    setScore(correct);
    setShowResult(true);
  };

  if (!data) return <div className="min-h-screen flex items-center justify-center bg-orange-50"><Loader2 className="animate-spin text-orange-500" size={48} /></div>;

  return (
    <main className="min-h-screen bg-orange-50 p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-3xl font-bold mb-6 text-slate-900 border-b pb-4">{title}</h1>
        
        {/* Konten Materi */}
        <div className="prose prose-slate max-w-none mb-12 text-slate-700 leading-relaxed" 
             dangerouslySetInnerHTML={{ __html: data.content }} />

        {/* Bagian Kuis */}
        <div className="bg-slate-50 p-8 rounded-2xl border-2 border-slate-100">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <BookOpen className="mr-2 text-orange-500" /> Uji Pemahamanmu (Kuis)
          </h2>
          
          {data.questions.map((q: any, i: number) => (
            <div key={i} className="mb-8">
              <p className="font-semibold text-slate-800 mb-4">{i + 1}. {q.q}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {q.options.map((opt: string, optIdx: number) => (
                  <button 
                    key={optIdx}
                    onClick={() => {
                      const newAns = [...userAnswers];
                      newAns[i] = optIdx;
                      setUserAnswers(newAns);
                    }}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${userAnswers[i] === optIdx ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {!showResult ? (
            <button 
              onClick={handleFinish}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl mt-4"
            >
              Kirim Jawaban
            </button>
          ) : (
            <div className="mt-8 p-6 rounded-2xl text-center border-4 animate-bounce-in" 
                 style={{ borderColor: score >= 3 ? '#22c55e' : '#f97316' }}>
              <h3 className="text-2xl font-bold mb-2">Skor Kamu: {score} / 5</h3>
              <p className="mb-6">{score >= 3 ? "Meong! Kamu lulus modul ini. Lanjut!" : "Aduh, sepertinya kamu harus baca ulang materinya."}</p>
              
              <button 
                onClick={() => score >= 3 ? router.push("/roadmap") : window.location.reload()}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold"
              >
                {score >= 3 ? "Lanjut ke Modul Berikutnya" : "Ulangi Materi"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function LearningPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LearningContent />
    </Suspense>
  );
}