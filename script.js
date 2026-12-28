
const aboutElements = document.querySelectorAll(
  '.about-image, .about-content, .about-card, .about-footer'
);

const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('about-visible');
      aboutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

aboutElements.forEach((element) => {
  element.classList.add('about-hidden');
  aboutObserver.observe(element);
});
