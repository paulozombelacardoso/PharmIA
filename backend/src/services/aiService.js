import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function generateAIResponse(userPrompt, products) {
  try {
    const model = genAI.getGenerativeModel({ model: "models/gemini-flash-latest" });

    const context = products.map(p => `- ${p.name}: ${p.description}`).join("\n");

    const systemPrompt = `Você é um assistente farmacêutico inteligente. 
Baseado nos produtos abaixo, responda ao pedido do cliente de forma estruturada em JSON.
Se o pedido não for relacionado aos produtos ou for algo perigoso, informe de maneira ética.

Produtos disponíveis:
${context}

Retorne APENAS um JSON no seguinte formato:
[
  {
    "produto": "nome",
    "descricao": "breve explicação de por que este produto ajuda"
  }
]`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: systemPrompt + "\n\nPedido do cliente: " + userPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const text = result.response.text();
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating AI response:", error.message);
    throw new Error(`Falha na resposta da IA: ${error.message}`);
  }
}
