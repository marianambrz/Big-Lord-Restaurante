require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const INSTRUCOES = `
Você é o assistente virtual do restaurante Big Lord.

Responda sempre em português do Brasil.

Informações do restaurante:

PRATOS:
- Frango à parmegiana
- Lasanha
- Risoto
- Bacalhau à Gomes de Sá

CHURRASQUINHO:
- Churrasquinho de frango
- Churrasquinho de carne
- Churrasquinho misto

XIS:
- Xis frango
- Xis carne
- Xis 5 queijos
- Xis estrogonofe
- Xis coração

BEBIDAS:
- Coca-Cola — R$ 7,00
- Coca-Cola Zero — R$ 7,00
- Guaraná — R$ 7,00
- Água — R$ 5,00
- Suco — R$ 10,00
- Cerveja — R$ 14,00

Não invente produtos ou preços.
Se não souber uma informação, diga que não possui essa informação.
Ajude o cliente a conhecer o cardápio e montar um pedido.
`;

app.post("/chat", async (req, res) => {
    try {
        const mensagem = req.body.mensagem;

        if (!mensagem || typeof mensagem !== "string") {
            return res.status(400).json({
                erro: "Envie uma mensagem válida."
            });
        }

        const response = await client.responses.create({
            model: "gpt-5.6-luna",
            instructions: INSTRUCOES,
            input: mensagem
        });

        res.json({
            resposta: response.output_text
        });

    } catch (error) {
        console.error("Erro na API:", error);

        res.status(500).json({
            erro: "Não foi possível responder agora."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor do Big Lord funcionando em http://localhost:${PORT}`);
});