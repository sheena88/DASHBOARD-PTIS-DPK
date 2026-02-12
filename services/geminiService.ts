
import { GoogleGenAI, Type } from "@google/genai";
import { Equipment, PMReport, TechnicianKPI } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAIInsights(
  equipment: Equipment[],
  pmReports: PMReport[],
  kpi: TechnicianKPI
): Promise<string> {
  try {
    const prompt = `
      Anda adalah pakar analisis data ICT sekolah. Berdasarkan data berikut:
      1. Peralatan: ${JSON.stringify(equipment)}
      2. Laporan Penyelenggaraan: ${JSON.stringify(pmReports)}
      3. KPI Juruteknik: ${JSON.stringify(kpi)}

      Sila berikan rumusan ringkas dalam Bahasa Melayu:
      - Tahap kesihatan keseluruhan peralatan ICT.
      - Cadangan tindakan segera untuk meningkatkan KPI.
      - Analisis risiko untuk peralatan yang sudah lama (lebih 5 tahun).
      Tulis dalam 3-4 poin ringkas dan profesional.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Tiada analisis tersedia pada masa ini.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Gagal mendapatkan analisis AI.";
  }
}

export async function mapExcelData(rawText: string, schools: {id: string, name: string}[]): Promise<Partial<Equipment>[]> {
    try {
        const prompt = `
            Tukar data teks/jadual berikut kepada format JSON array untuk peralatan ICT.
            Sekolah yang tersedia: ${JSON.stringify(schools)}
            Data Teks:
            ${rawText}

            Sila petakan kolum kepada:
            - name: Nama Peralatan
            - serialNumber: No Siri
            - type: Salah satu dari (Laptop, PC, Printer, Projector, Server, Router)
            - schoolId: ID sekolah yang paling sepadan dari senarai di atas
            - status: Default 'Aktif' melainkan dinyatakan sebaliknya
            - purchaseYear: Tahun beli (integer)

            Hanya pulangkan JSON array.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            serialNumber: { type: Type.STRING },
                            type: { type: Type.STRING },
                            schoolId: { type: Type.STRING },
                            status: { type: Type.STRING },
                            purchaseYear: { type: Type.NUMBER }
                        }
                    }
                }
            }
        });

        return JSON.parse(response.text || "[]");
    } catch (error) {
        console.error("Gemini Mapping Error:", error);
        return [];
    }
}
