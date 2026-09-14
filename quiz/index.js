const perguntas = [

  {
    pergunta: "QUE MONSTER É ESSE?",
    imagem: "img/mango.png",

    correta: "MANGO LOCO",

    respostas: [
      "JUICE",
      "MONSTER",
      "MANGO LOCO",
      "ULTRA MANGO"
    ]
  },

  {
    pergunta: "QUE MONSTER É ESSE?",
    imagem: "img/branco.png",

    correta: "ZERO ULTRA",

    respostas: [
      "ULTRA",
      "MONSTER",
      "ZERO ULTRA",
      "ASSAULT"
    ]
  },

  {
    pergunta: "QUE MONSTER É ESSE?",
    imagem: "img/violet.png",

    correta: "ULTRA VIOLET",

    respostas: [
      "ULTRA VIOLET",
      "PURPLE PUNCH",
      "ULTRA",
      "JUICE"
    ]
  },

  {
    pergunta: "QUE MONSTER É ESSE?",
    imagem: "img/watermelon.png",

    correta: "WATERMELON",

    respostas: [
      "MANGO LOCO",
      "ULTRA WHITE",
      "WATERMELON",
      "ASSAULT"
    ]
  },

  {
    pergunta: "QUE MONSTER É ESSE?",
    imagem: "img/gold.png",

    correta: "ULTRA GOLD",

    respostas: [
      "ULTRA GOLD",
      "YELLOW PUNCH",
      "PIPELINE",
      "JUICE"
    ]
  }

];



let perguntaAtual = 0;

let pontos = 0;



const titulo = document.querySelector(".titulo");

const imagemMonster = document.querySelector(".monster");

const botoes = document.querySelectorAll(".botao");

const resultado = document.getElementById("resultado");



carregarPergunta();




function carregarPergunta(){

  const pergunta = perguntas[perguntaAtual];


  titulo.innerText = pergunta.pergunta;


  imagemMonster.src = pergunta.imagem;


  botoes[0].innerText = pergunta.respostas[0];

  botoes[1].innerText = pergunta.respostas[1];

  botoes[2].innerText = pergunta.respostas[2];

  botoes[3].innerText = pergunta.respostas[3];

}




function responder(botao){

  const respostaEscolhida = botao.innerText.trim();

  const respostaCorreta = perguntas[perguntaAtual].correta;


  if(respostaEscolhida === respostaCorreta){

    pontos++;

    resultado.innerHTML = "✅ CORRETO";

    resultado.style.color = "#00ff88";

  }

  else{

    resultado.innerHTML = "❌ ERRADO";

    resultado.style.color = "#ff3c3c";

  }


  resultado.classList.add("mostrar");



  setTimeout(() => {

    resultado.classList.remove("mostrar");


    perguntaAtual++;


    if(perguntaAtual < perguntas.length){

      carregarPergunta();

    }

    else{

      mostrarResultadoFinal();

    }

  }, 1200);

}




function mostrarResultadoFinal(){

  document.querySelector(".container").innerHTML = `

    <div class="final">

      <h1>QUIZ FINALIZADO</h1>

      <h2>Você acertou ${pontos} de ${perguntas.length}</h2>

      <button class="reiniciar" onclick="reiniciarQuiz()">
        JOGAR NOVAMENTE
      </button>

    </div>

  `;

}




function reiniciarQuiz(){

  location.reload();

}