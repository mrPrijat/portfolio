const header = document.querySelector('header');
const menu = document.getElementById('menu');
const links = menu.querySelectorAll('a');
document.getElementById('tog').onclick = () => menu.classList.toggle('open');
links.forEach(a => a.onclick = () => menu.classList.remove('open'));
function onScroll() {
  header.classList.toggle('s', scrollY > 30);
  let current = 'home';
  document.querySelectorAll('section').forEach(s => {
    if (s.getBoundingClientRect().top <= 140) current = s.id;
  });
  links.forEach(a => a.classList.toggle('on', a.hash === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('in');
}));
document.querySelectorAll('.box, .proj, .info').forEach(el => {
  el.classList.add('fade');
  observer.observe(el);
});
