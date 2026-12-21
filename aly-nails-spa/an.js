(() => {
  const WA = '258845535392';
  const MSG_END = 'Olá! Fiz o quiz das unhas no site da Aly Nails Spa e quero marcar.';

  const Q = [
    {
      q: 'Cortar e empurrar a cutícula com força, todos os dias, é uma boa rotina?',
      opts: ['Sim, quanto mais se corta mais limpo fica', 'Não, a cutícula protege a unha e deve ser tratada com cuidado', 'Só devemos cortar no verão'],
      right: 1,
      exp: 'A cutícula é uma barreira natural. Mexer nela com força e com frequência abre caminho a infecções e deixa a base da unha mais fraca.'
    },
    {
      q: 'Depois de várias aplicações seguidas de gelish, a unha precisa de uma pausa?',
      opts: ['Não, pode-se aplicar sempre sem parar', 'Sim, dar um intervalo e hidratar ajuda a unha natural a recuperar', 'Só se a cor for escura'],
      right: 1,
      exp: 'Alternar aplicações com um período de descanso e hidratação mantém a unha natural mais forte e saudável a longo prazo.'
    },
    {
      q: 'Hidratar mãos, pés e cutículas no dia a dia é dispensável se já se faz manicure?',
      opts: ['É dispensável, a manicure já chega', 'É essencial, a hidratação diária protege o trabalho feito na manicure', 'Só é preciso hidratar antes de sair de casa'],
      right: 1,
      exp: 'A hidratação diária prolonga o efeito da manicure e evita que a pele e a cutícula fiquem ressequidas, sobretudo no tempo frio.'
    }
  ];

  let i = 0, score = 0;
  const card = document.getElementById('qcard');
  const go = document.getElementById('go');
  const bt = document.getElementById('bt');
  const heroQuizBtn = document.getElementById('heroQuizBtn');

  if (heroQuizBtn) heroQuizBtn.addEventListener('click', () => {
    const q = document.getElementById('quiz');
    if (q) q.scrollIntoView({ behavior: 'smooth' });
  });

  if (!card || !go || !bt) return;

  function waLink(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function render() {
    if (i >= Q.length) {
      card.innerHTML = '<h3>Pontuação: ' + score + '/' + Q.length + '</h3>' +
        '<p>Agora já sabes o que evitar. Reserva a tua sessão na Aly Nails Spa e deixa as tuas unhas em mãos profissionais.</p>';
      bt.textContent = 'Quiz completo';
      go.href = waLink(MSG_END);
      return;
    }
    const q = Q[i];
    card.innerHTML = '<h3>' + q.q + '</h3><div class="qopts">' +
      q.opts.map((o, k) => '<button class="qopt" data-k="' + k + '">' + o + '</button>').join('') +
      '</div><p class="qexp" id="qexp"></p>';
    card.querySelectorAll('.qopt').forEach(b => b.addEventListener('click', () => {
      const k = +b.dataset.k;
      card.querySelectorAll('.qopt').forEach(x => x.classList.add(+x.dataset.k === q.right ? 'right' : 'wrong'));
      const exp = document.getElementById('qexp');
      exp.textContent = q.exp;
      exp.classList.add('on');
      if (k === q.right) score++;
      setTimeout(() => { i++; render(); }, 1600);
    }));
  }
  render();
})();
