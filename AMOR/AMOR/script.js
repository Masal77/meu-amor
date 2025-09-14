// =======================
// ANIMAÇÃO DOS CARDS AO ROLAR
// =======================
const cards = document.querySelectorAll('.card');

function verificarVisibilidade() {
  const alturaTela = window.innerHeight;
  
  cards.forEach(card => {
    const posicao = card.getBoundingClientRect().top;
    if (posicao < alturaTela - 50) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', verificarVisibilidade);
window.addEventListener('load', verificarVisibilidade);

// =======================
// MENSAGEM ESCONDIDA DO BOTÃO
// =======================
function mostrarMensagem(botao) {
  const mensagem = botao.nextElementSibling;
  mensagem.classList.add('show');
}

// =======================
// MÚSICA DE FUNDO
// =======================
const musica = document.getElementById("bg-music");
const botaoMusica = document.querySelector(".music-btn");
let musicaTocando = false;

// Tenta tocar automaticamente ao carregar a página
window.addEventListener('load', () => {
  musica.muted = true; // necessário em alguns navegadores para autoplay
  musica.play().then(() => {
    musica.muted = false; // remove o mute para tocar normalmente
    musicaTocando = true;
    botaoMusica.textContent = "⏸️ Pausar Música";
  }).catch(err => {
    console.log("O navegador bloqueou autoplay:", err);
  });
});

// Função para pausar/tocar música manualmente
function toggleMusic() {
  if (musicaTocando) {
    musica.pause();
    botaoMusica.textContent = "🎶 Tocar Música";
  } else {
    musica.play();
    botaoMusica.textContent = "⏸️ Pausar Música";
  }
  musicaTocando = !musicaTocando;
}