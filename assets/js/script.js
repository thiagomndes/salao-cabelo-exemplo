// Menu mobile
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('aberto')));

// Tema claro/escuro (lembra a escolha)
const btnTema = document.getElementById('btn-tema');
const temaSalvo = localStorage.getItem('lume-tema');
if (temaSalvo) document.documentElement.dataset.theme = temaSalvo;
const atualizarIcone = () => btnTema.textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙';
atualizarIcone();
btnTema.addEventListener('click', () => {
  const novo = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = novo;
  localStorage.setItem('lume-tema', novo);
  atualizarIcone();
});

// Animação ao rolar
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visivel'); observador.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

// Botões "Agendar" dos serviços preenchem o formulário
const campoServico = document.getElementById('campo-servico');
document.querySelectorAll('.link-agendar').forEach(btn => {
  btn.addEventListener('click', () => {
    campoServico.value = btn.dataset.servico;
    document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('campo-nome').focus({ preventScroll: true });
  });
});

// Formulário monta a mensagem e abre o WhatsApp
document.getElementById('form-agendar').addEventListener('submit', ev => {
  ev.preventDefault();
  const nome = document.getElementById('campo-nome').value.trim();
  const servico = campoServico.value;
  const dia = document.getElementById('campo-dia').value;
  const hora = document.getElementById('campo-hora').value;
  const dataFormatada = dia ? new Date(dia + 'T12:00:00').toLocaleDateString('pt-BR') : '';
  const mensagem = `Olá! Sou ${nome}. Quero agendar *${servico}* no dia ${dataFormatada} às ${hora}. Podem confirmar, por favor?`;
  window.open('https://wa.me/5586999990000?text=' + encodeURIComponent(mensagem), '_blank');
});
