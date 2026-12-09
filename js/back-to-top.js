// Back to top button
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () =>
    backTop.classList.toggle('visible', window.scrollY > 500)
);
backTop.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
);
if (window.lucide) lucide.createIcons();
