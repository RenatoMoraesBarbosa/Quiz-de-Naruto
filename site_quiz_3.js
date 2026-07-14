const perguntas = [
    {
        pergunta: "Kakashi treinou qual time?",
        alternativas: [
            "Time 10",
            "Time 7",
            "Time 8",
            "Kakashi morreu na infância"
        ],
        correta: 1
    },

    {
        pergunta: "Obito também pode ser chamado de:",
        alternativas: [
            "Tobi",
            "Itachi",
            "Fúria da Névoa",
            "Gai"
        ],
        correta: 0
    },

    {
        pergunta: "Naruto também é um:",
        alternativas: [
            "Hatake",
            "Membro da Akatsuki",
            "Jinchuriki",
            "Uchiha"
        ],
        correta: 2
    }
];

const botao = document.getElementById("botao");
let contador = 0;

botao.addEventListener("click", function () {

    botao.disabled = true;

    perguntas.forEach((item, indice) => {
        document.getElementById(`pergunta_${indice+1}`).innerText = item.pergunta;

        
    })
})