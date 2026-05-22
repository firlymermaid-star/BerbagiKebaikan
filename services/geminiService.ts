
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getZakatAdvice = async (userAssetDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Jelaskan perhitungan santunan (seperti zakat) berdasarkan aset berikut secara ringkas dan mudah dipahami: ${userAssetDescription}. Berikan rincian jika itu termasuk kategori santunan wajib atau jenis berbagi lainnya. Format jawaban dalam Markdown yang rapi.`,
      config: {
        systemInstruction: "Anda adalah pakar filantropi digital yang membantu pengguna memahami kewajiban berbagi dan pemberian santunan mereka berdasarkan nilai kemanusiaan dan standar sosial yang berlaku.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, sistem AI sedang sibuk. Silakan coba beberapa saat lagi untuk konsultasi santunan.";
  }
};
