const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menu.classList.remove('open'); });

document.getElementById('year').textContent = new Date().getFullYear();

// დროებითი ფორმა: სერვერზე ჯერ არ იგზავნება
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  e.target.querySelector('.ok').hidden = false;
  e.target.reset();
});
