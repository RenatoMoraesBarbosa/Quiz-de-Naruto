const botao = document.getElementById("botao");
botao.addEventListener("click", function() {

    botao.disabled = true;
    
    let contador = 0;
    botao.disabled = true;

    const pergunta_1 = document.getElementById("pergunta_1");
    pergunta_1.innerText = "Kakashi treinou qual time?"


    const al_1_p1 = document.getElementById("al_1_p1");
    const al_2_p1 = document.getElementById("al_2_p1");
    const al_3_p1 = document.getElementById("al_3_p1");
    const al_4_p1 = document.getElementById("al_4_p1");

    al_1_p1.innerText = "Time 10";
    al_2_p1.innerText = "Time 7";
    al_3_p1.innerText = "Time 8";
    al_4_p1.innerText = "Kakashi morreu na infância e não treinou ninguém";

    al_1_p1.addEventListener("click", function () {
        al_1_p1.disabled = true;
        al_2_p1.disabled = true;
        al_3_p1.disabled = true;
        al_4_p1.disabled = true;
        document.getElementById("res_pergunta_1").innerText = "Você errou!!!";
    });

    al_2_p1.addEventListener("click", function() {
        contador++;
        al_1_p1.disabled = true;
        al_2_p1.disabled = true;
        al_3_p1.disabled = true;
        al_4_p1.disabled = true;
        document.getElementById("res_pergunta_1").innerText = `Você acertou ${contador}/3`;
    });

    al_3_p1.addEventListener("click", function() {
        al_1_p1.disabled = true;
        al_2_p1.disabled = true;
        al_3_p1.disabled = true;
        al_4_p1.disabled = true;
        document.getElementById("res_pergunta_1").innerText = "Você errou!!!";
    });

    al_4_p1.addEventListener("click", function() {
        al_1_p1.disabled = true;
        al_2_p1.disabled = true;
        al_3_p1.disabled = true;
        al_4_p1.disabled = true;
        document.getElementById("res_pergunta_1").innerText = "Você errou!!!";
    });

    const pergunta_2 = document.getElementById("pergunta_2");
    pergunta_2.innerText = "Obito também pode ser chamado de:";

    const al_1_p2 = document.getElementById("al_1_p2");
    const al_2_p2 = document.getElementById("al_2_p2");
    const al_3_p2 = document.getElementById("al_3_p2");
    const al_4_p2 = document.getElementById("al_4_p2");

    al_1_p2.innerText = "Tobi";
    al_2_p2.innerText = "Itachi";
    al_3_p2.innerText = "Fúria da Névoa";
    al_4_p2.innerText = "Gai";

    al_1_p2.addEventListener("click", function() {
        contador++;
        al_1_p2.disabled = true;
        al_2_p2.disabled = true;
        al_3_p2.disabled = true;
        al_4_p2.disabled = true;
        document.getElementById("res_pergunta_2").innerText = `Você acertou ${contador}/3`;
    });

    al_2_p2.addEventListener("click", function() {
        al_1_p2.disabled = true;
        al_2_p2.disabled = true;
        al_3_p2.disabled = true;
        al_4_p2.disabled = true;
        document.getElementById("res_pergunta_2").innerText = "Você errou!!!";
    });

    al_3_p2.addEventListener("click", function() {
        al_1_p2.disabled = true;
        al_2_p2.disabled = true;
        al_3_p2.disabled = true;
        al_4_p2.disabled = true;
        document.getElementById("res_pergunta_2").innerText = "Você errou!!!";
    });

    al_4_p2.addEventListener("click", function() {
        al_1_p2.disabled = true;
        al_2_p2.disabled = true;
        al_3_p2.disabled = true;
        al_4_p2.disabled = true;
        document.getElementById("res_pergunta_2").innerText = "Você errou!!!";
    });

    const pergunta_3 = document.getElementById("pergunta_3");
    pergunta_3.innerText = "Naruto também é um:";

    const al_1_p3 = document.getElementById("al_1_p3");
    const al_2_p3 = document.getElementById("al_2_p3");
    const al_3_p3 = document.getElementById("al_3_p3");
    const al_4_p3 = document.getElementById("al_4_p3");

    al_1_p3.innerText = "Hatake";
    al_2_p3.innerText = "Membro da Akatsuki";
    al_3_p3.innerText = "Jinchuriki";
    al_4_p3.innerText = "Uchiha";

    al_1_p3.addEventListener("click", function() {
        al_1_p3.disabled = true;
        al_2_p3.disabled = true;
        al_3_p3.disabled = true;
        al_4_p3.disabled = true;
        document.getElementById("res_pergunta_3").innerText = "Você errou!";
    });

    al_2_p3.addEventListener("click", function() {
        al_1_p3.disabled = true;
        al_2_p3.disabled = true;
        al_3_p3.disabled = true;
        al_4_p3.disabled = true;
        document.getElementById("res_pergunta_3").innerText = "Você errou!";
    });

    al_3_p3.addEventListener("click", function() {
        contador++;
        al_1_p3.disabled = true;
        al_2_p3.disabled = true;
        al_3_p3.disabled = true;
        al_4_p3.disabled = true;
        document.getElementById("res_pergunta_3").innerText = `Você acertou ${contador}/3`;
    });

    al_4_p3.addEventListener("click", function() {
        al_1_p3.disabled = true;
        al_2_p3.disabled = true;
        al_3_p3.disabled = true;
        al_4_p3.disabled = true;
        document.getElementById("res_pergunta_3").innerText = "Você errou!";
    });
    });