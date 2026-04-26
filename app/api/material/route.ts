import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY as string);

export async function POST(request: Request) {
  try {
    const { title } = await request.json();
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `Kamu adalah Cece, asisten AI kucing oren.
    Buatkan materi belajar singkat (3-5 paragraf) tentang "${title}".
    Sertakan 1 contoh kode praktis. 
    Setelah materi, buatkan 5 soal pilihan ganda (A, B, C, D) beserta kunci jawabannya.
    
    Output WAJIB JSON mentah:
    {
      "content": "Isi materi dalam format string (boleh pakai tag <p> atau <pre>)",
      "questions": [
        { "q": "Pertanyaan", "options": ["A", "B", "C", "D"], "answer": 0 }
      ]
    }`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    return NextResponse.json({ error: "Gagal ambil materi" }, { status: 500 });
  }
}