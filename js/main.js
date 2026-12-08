/* Peritus: página temporária. Quatro comportamentos, cada um isolado na sua função. */
(function () {
  'use strict';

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

  /* Escudo: inclina acompanhando o mouse. O CSS lê --mx e --my (de -1 a 1). */
  function inclinarEscudo() {
    var raiz = document.documentElement;
    var quadro = 0;

    window.addEventListener('mousemove', function (evento) {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(function () {
        raiz.style.setProperty('--mx', ((evento.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        raiz.style.setProperty('--my', ((evento.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    });
  }

  /* Rolagem: parallax leve das camadas e giro do escudo (--hp, de 0 a 1).
     Parallax só com duas colunas: no celular a cena cobriria o texto. */
  function animarNaRolagem() {
    var raiz = document.documentElement;
    var camadas = document.querySelectorAll('[data-par]');
    var quadro = 0;

    function aoRolar() {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        var duasColunas = window.innerWidth >= 920;
        raiz.style.setProperty('--hp', Math.min(1, y / window.innerHeight).toFixed(3));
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
  inclinarEscudo();
  animarNaRolagem();
})();
