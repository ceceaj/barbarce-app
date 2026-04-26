import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY as string);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { jawabanUser, materiSebelumnya } = body;

    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const prompt = `Kamu adalah Cece, AI asisten belajar. 
    User baru saja belajar materi: ${materiSebelumnya}.
    User ditanya: "Apa yang kamu pahami dari materi tadi, dan bagian mana yang masih bingung?"
    Jawaban User: "${jawabanUser}"
    
    Tugasmu: Evaluasi jawaban user. Apakah dia sudah paham atau harus ngulang? 
    Output WAJIB JSON mentah tanpa markdown \`\`\`json. Struktur:
    {
      "status": "LULUS" atau "NGULANG",
      "pesan_evaluasi": "Feedback asyik ala kucing oren (kasih tau apa yang kurang)",
      "silabus_baru": [
        {
          "title": "Nama Materi Lanjutan/Remedial",
          "description": "Deskripsi singkat"
        }
      ]
    }`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(text));
    
  } catch (error) {
    console.error("AI Evaluasi Error:", error);
    return NextResponse.json({ error: "Gagal evaluasi" }, { status: 500 });
  }
}