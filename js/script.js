// Highlight the menu link for the section on screen
const links = document.querySelectorAll('nav a');
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    links.forEach(function (link) {
      link.classList.toggle('on', link.hash === '#' + entry.target.id);
    });
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('section').forEach(function (section) {
  observer.observe(section);
});
