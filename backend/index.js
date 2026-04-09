import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import productRoutes from "./src/routes/productRoutes.js";
import errorHandler from "./src/middlewares/errorHandler.js";

dotenv.config();

// Conectar ao Banco de Dados
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api", productRoutes);

// Rota de teste
app.get("/", (req, res) => {
  res.send("API do Sistema de Busca Inteligente de Produtos está rodando...");
});

// Middleware de tratamento de erro
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});