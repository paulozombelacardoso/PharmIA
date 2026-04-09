import { GoogleGenAI } from "@google/genai";
import dotenv from  'dotenv'
dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export default async function clientGimini(prompt) {
  const systemPrompt = `Você é um assistente especializado em recomendações de produtos.
Gere EXATAMENTE 2 produtos relevantes com base no tema fornecido.
Retorne APENAS JSON válido e parseável, sem explicações ou texto adicional.
Formato obrigatório:
[
  {
    "produto": "nome do produto",
    "descricao": "descrição clara e objetiva"
  },
  {
    "produto": "nome do produto",
    "descricao": "descrição clara e objetiva"
  }
]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        role: "user",
        parts: [
          {
            text: systemPrompt + "\n\nTema do cliente: " + prompt
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json",
      maxOutputTokens: 500,
      temperature: 0.3,
    },
  });
  
  return response;
}
