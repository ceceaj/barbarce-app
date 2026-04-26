import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Panggil API Key dari file .env.local
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY as string);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { target, skillLevel } = body;

    // Kita pakai model Gemini 1.5 Flash yang super cepat
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    // Ini area Prompt Engineering!
    const prompt = `Kamu adalah Cece, asisten AI kucing oren yang asyik dan ahli coding. 
    User meminta dibuatkan roadmap belajar.
    Target Belajar: ${target}. 
    Level skill user saat ini: ${skillLevel} dari 100.
    
    Buatkan 3 modul belajar yang relevan.
    Output WAJIB dalam format JSON mentah tanpa markdown \`\`\`json. 
    Struktur JSON harus persis seperti ini:
    {
      "modules": [
        {
          "title": "Nama Modul (contoh: Fundamental React)",
          "description": "Deskripsi singkat ala asisten yang asyik"
        }
      ]
    }`;

    // Eksekusi prompt ke AI
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // Bersihkan format kalau AI bandel ngasih markdown
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return NextResponse.json(JSON.parse(text));
    
  } catch (error) {
    console.error("Error dari Gemini:", error);
    return NextResponse.json(
      { error: "Aduh, AI-nya lagi pusing. Coba lagi ya!" }, 
      { status: 500 }
    );
  }
}