import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../src/models/Product.js";
import { generateEmbedding } from "../src/services/embeddingService.js";
import connectDB from "../src/config/db.js";

dotenv.config();

const productsData = [
  {
    name: "Paracetamol 500mg",
    description: "Indicado para o alívio de dores de cabeça, febre e dores no corpo."
  },
  {
    name: "Ibuprofeno 600mg",
    description: "Anti-inflamatório potente para dores musculares, articulares e inflamações."
  },
  {
    name: "Dipirona Monoidratada",
    description: "Analgésico e antitérmico eficaz para febre alta e dores intensas."
  },
  {
    name: "Loradatina 10mg",
    description: "Antialérgico para coriza, espirros e coceira no nariz ou olhos."
  },
  {
    name: "Omeprazol 20mg",
    description: "Protetor gástrico para azia, queimação e refluxo."
  },
  {
    name: "Vitamina C 1g",
    description: "Suplemento vitamínico para fortalecer o sistema imunológico."
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    console.log("Limpando banco de dados...");
    await Product.deleteMany();

    console.log("Gerando embeddings e inserindo produtos...");
    for (const item of productsData) {
      console.log(`Gerando embedding para: ${item.name}`);
      const embedding = await generateEmbedding(`${item.name} ${item.description}`);
      
      await Product.create({
        ...item,
        embedding
      });
    }

    console.log("Banco de dados populado com sucesso!");
    process.exit();
  } catch (error) {
    console.error("Erro ao popular o banco:", error);
    process.exit(1);
  }
};

seedProducts();
