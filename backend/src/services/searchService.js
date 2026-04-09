import Product from "../models/Product.js";
import { cosineSimilarity } from "../utils/cosineSimilarity.js";

export async function findRelevantProducts(queryEmbedding) {
  try {
    const products = await Product.find();

    const scored = products.map(product => ({
      product,
      score: cosineSimilarity(queryEmbedding, product.embedding)
    }));

    // Ordena por score descendente (mais similar primeiro)
    scored.sort((a, b) => b.score - a.score);

    // Retorna os 5 melhores resultados
    return scored.slice(0, 5).map(item => item.product);
  } catch (error) {
    console.error("Error finding relevant products:", error.message);
    throw new Error(`Erro na busca de produtos: ${error.message}`);
  }
}
