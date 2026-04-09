import { generateEmbedding } from "../services/embeddingService.js";
import { findRelevantProducts } from "../services/searchService.js";
import { generateAIResponse } from "../services/aiService.js";

export async function searchProducts(req, res, next) {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "O campo 'prompt' é obrigatório." });
  }

  try {
    // 1. Gera embedding para a pergunta do usuário
    const embedding = await generateEmbedding(prompt);

    // 2. Busca produtos similares no MongoDB
    const products = await findRelevantProducts(embedding);

    if (products.length === 0) {
      return res.status(404).json({ message: "Nenhum produto relevante encontrado." });
    }

    // 3. Gera resposta inteligente com Gemini Contextualizado
    const aiResponse = await generateAIResponse(prompt, products);

    // 4. Retorna a resposta JSON
    res.json(aiResponse);

  } catch (error) {
    next(error); // Passa para o middleware de erro
  }
}
