import express from "express";
import clientGimini from "./cliente.js";

import dotenv from 'dotenv'
dotenv.config();


const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.post('/api/gemini', async (req, res) =>
{
    const {prompt} = req.body;
    
    if (!prompt) {
        return res.status(400).json({ error: 'Prompt é obrigatório' });
    }
    
    try {
        const response = await clientGimini(prompt);
        
        // Extrai o texto da resposta
        const responseText = response.candidates[0]?.content?.parts[0]?.text;
        
        if (!responseText) {
            throw new Error('Resposta vazia do Gemini');
        }
        
        // Parse do JSON retornado
        const jsonResponse = JSON.parse(responseText);
        
        res.status(200).json(jsonResponse);
    } catch (error) {
        console.error('Erro ao chamar Gemini API:', error.message);
        res.status(500).json({ 
            error: 'Erro ao processar solicitação', 
            details: error.message 
        });
    }
});

app.listen(PORT, (error) =>
{
    if (error)
        console.log(`SomeTing get Wrong With Server`);
    else
        console.log(`Server is Running in Port ${PORT}`);
});