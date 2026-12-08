/* Peritus: página temporária. Três comportamentos, cada um isolado na sua função. */
(function () {
  'use strict';

  var movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Ano do rodapé sempre em dia. */
  function atualizarAno() {
    var ano = document.querySelector('[data-ano]');
    if (ano) { ano.textContent = new Date().getFullYear(); }
  }

  /* "Qual é a sua situação?": digita cada frase da lista como uma pessoa digitaria,
     pausa, apaga e passa para a próxima. Digita mesmo com movimento reduzido:
     é texto, não movimento. */
  function digitarSituacoes() {
    var campo = document.querySelector('[data-digitando]');
    var alvo = campo && campo.querySelector('[data-digitando-texto]');
    var frases = Array.prototype.map.call(
      document.querySelectorAll('[data-situacoes] li'),
      function (item) { return item.textContent.trim(); }
    );
    if (!alvo || !frases.length) { return; }

    var atual = 0;

    /* Cada tecla com um tempo diferente; espaço demora um pouco mais. */
    function tempoDaTecla(letra) {
      return (letra === ' ' ? 90 : 45) + Math.random() * 85 + (Math.random() < 0.06 ? 220 : 0);
    }

    function digitar() {
      var frase = frases[atual];
      var texto = alvo.textContent;
      campo.classList.add('ativo');
      if (texto.length < frase.length) {
        var letra = frase.charAt(texto.length);
        alvo.textContent = texto + letra;
        setTimeout(digitar, tempoDaTecla(letra));
        return;
      }
      campo.classList.remove('ativo');
      setTimeout(apagar, 1900);
    }

    function apagar() {
      var texto = alvo.textContent;
      campo.classList.add('ativo');
      if (texto.length) {
        alvo.textContent = texto.slice(0, -1);
        setTimeout(apagar, 22);
        return;
      }
      campo.classList.remove('ativo');
      atual = (atual + 1) % frases.length;
      setTimeout(digitar, 450);
    }

    setTimeout(digitar, 700);
  }

  /* Parallax leve na rolagem, só com duas colunas (no celular a cena cobriria o texto). */
  function ligarParallax() {
    var camadas = document.querySelectorAll('[data-par]');
    if (movimentoReduzido || !camadas.length) { return; }

    var quadro = 0;
    function aoRolar() {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        var duasColunas = window.innerWidth >= 920;
        camadas.forEach(function (camada) {
          var fator = parseFloat(camada.getAttribute('data-par')) || 0;
          camada.style.translate = duasColunas ? '0 ' + (y * fator).toFixed(1) + 'px' : '';
        });
      });
    }

    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRolar);
  }

  atualizarAno();
  digitarSituacoes();
  ligarParallax();
})();
