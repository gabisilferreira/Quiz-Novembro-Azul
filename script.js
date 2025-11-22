let acertos = 0;

// Seleciona TODAS as perguntas
const perguntas = document.querySelectorAll(".pergunta");

let perguntaAtual = 0;

// Mostra somente a pergunta certa
function mostrarPergunta(index) {
    perguntas.forEach((p, i) => {
        p.classList.toggle("esconder", i !== index);
    });
}

mostrarPergunta(perguntaAtual);

// Para cada pergunta…
perguntas.forEach((pergunta) => {
    const alternativas = pergunta.querySelectorAll(".btn button");
    const botaoEnviar = pergunta.querySelector(".enviar");

    let alternativaSelecionada = null;

    // Quando clicar na alternativa
    alternativas.forEach((botao) => {
        botao.addEventListener("click", () => {

            // limpa seleção anterior
            alternativas.forEach((b) => {
                b.style.backgroundColor = "";
                b.style.color = "";
            });

            alternativaSelecionada = botao;

            // destacando
            botao.style.backgroundColor = "#4A70A9";
            botao.style.color = "white";
        });
    });

    // Quando clicar em responder
    botaoEnviar.addEventListener("click", () => {

        if (!alternativaSelecionada) {
            alert("Escolha uma alternativa!");
            return;
        }

        // conta acerto
        if (alternativaSelecionada.classList.contains("certo")) {
            acertos++;
        }

        perguntaAtual++;

        // terminou
        if (perguntaAtual >= perguntas.length) {
            document.querySelector(".quiz").classList.add("esconder");
            document.querySelector(".final").classList.remove("esconder");
            document.querySelector("#resposta").textContent = acertos + " acertos";
            return;
        }

        // próxima
        mostrarPergunta(perguntaAtual);
    });
});
