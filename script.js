// Active nav link + scroll reveal + contact handler

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav a');
  const sections = Array.from(document.querySelectorAll('main section'));

  function setActive() {
    const y = window.scrollY + 140;
    const current = sections.find(sec => sec.offsetTop <= y && sec.offsetTop + sec.offsetHeight > y);
    navLinks.forEach(a => a.classList.remove('active'));
    if (current && current.id) {
      const link = document.querySelector(`nav a[href="#${current.id}"]`);
      if (link) link.classList.add('active');
    }
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Reveal animation
  const revealEls = document.querySelectorAll('.reveal-hidden');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('reveal-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => io.observe(el));

});