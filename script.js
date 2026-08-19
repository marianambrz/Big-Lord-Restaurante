function responder(mensagem) {
    const texto = mensagem.toLowerCase().trim();

    if (
        texto.includes("oi") ||
        texto.includes("olá") ||
        texto.includes("ola") ||
        texto.includes("bom dia") ||
        texto.includes("boa tarde") ||
        texto.includes("boa noite")
    ) {
        return "Olá! 👋 Sou o assistente do Big Lord Restaurante. Posso ajudar com o nosso cardápio e preços.";
    }

    if (texto.includes("prato") || texto.includes("comida")) {
        return "🍽️ Temos: Frango à parmegiana, Lasanha, Risoto e Bacalhau à Gomes de Sá.";
    }

    if (texto.includes("xis")) {
        return "🍔 Temos: Xis frango, Xis carne, Xis 5 queijos, Xis estrogonofe e Xis coração.";
    }

    if (texto.includes("churrasquinho") || texto.includes("churrasco")) {
        return "🔥 Temos: Churrasquinho de frango, Churrasquinho de carne e Churrasquinho misto.";
    }

    if (texto.includes("bebida") || texto.includes("bebidas")) {
        return "🥤 Temos Coca-Cola R$ 7,00, Coca-Cola Zero R$ 7,00, Guaraná R$ 7,00, Água R$ 5,00, Suco R$ 10,00 e Cerveja R$ 14,00.";
    }

    if (texto.includes("coca")) {
        return "🥤 Coca-Cola: R$ 7,00. Coca-Cola Zero: R$ 7,00.";
    }

    if (texto.includes("guaraná") || texto.includes("guarana")) {
        return "🥤 Guaraná: R$ 7,00.";
    }

    if (texto.includes("água") || texto.includes("agua")) {
        return "💧 Água: R$ 5,00.";
    }

    if (texto.includes("suco")) {
        return "🧃 Suco: R$ 10,00.";
    }

    if (texto.includes("cerveja")) {
        return "🍺 Cerveja: R$ 14,00.";
    }

    if (
        texto.includes("pedido") ||
        texto.includes("pedir") ||
        texto.includes("whatsapp")
    ) {
        return "📱 Para fazer um pedido, podemos adicionar um botão de WhatsApp ao catálogo.";
    }

    if (texto.includes("cardápio") || texto.includes("cardapio")) {
        return "📋 Temos pratos, churrasquinhos, xis e bebidas.";
    }

    return "🤖 Não encontrei essa informação. Pergunte sobre pratos, xis, churrasquinhos ou bebidas.";
}

function adicionarMensagem(texto, classe) {
    const messages = document.getElementById("chat-messages");

    const div = document.createElement("div");
    div.className = classe;
    div.textContent = texto;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;
}

function enviarMensagem() {
    const input = document.getElementById("chat-input");

    const mensagem = input.value.trim();

    if (mensagem === "") {
        return;
    }

    adicionarMensagem(mensagem, "user-message");

    const resposta = responder(mensagem);

    adicionarMensagem(resposta, "bot-message");

    input.value = "";
}

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("chat-input");

    input.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            enviarMensagem();
        }
    });
