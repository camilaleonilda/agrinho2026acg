 function mostrar(secao) {
    let secoes = document.querySelectorAll("section");
    secoes.forEach(s => s.classList.remove("ativo"));

    document.getElementById(secao).classList.add("ativo");
}

function corrigirQuiz() {
    let pontos = 0;

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');
    let q3 = document.querySelector('input[name="q3"]:checked');

    if (q1 && q1.value === "certo") pontos++;
    if (q2 && q2.value === "certo") pontos++;
    if (q3 && q3.value === "certo") pontos++;

    let msg = "";

    if (pontos === 3) msg = "Excelente! 🌟";
    else if (pontos === 2) msg = "Muito bem 👍";
    else msg = "Continue estudando 🌱";

    document.getElementById("resultado").innerText =
        `Você acertou ${pontos}/3. ${msg}`;
}