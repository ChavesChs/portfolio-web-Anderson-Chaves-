// ==========================================================================
// Scroll Reveal: adiciona a classe .show-element aos elementos marcados
// com .hidden-element assim que eles entram na viewport, usando a API
// nativa IntersectionObserver (Vanilla JS, sem dependências externas).
// ==========================================================================
(function () {
    'use strict';

    var elementos = document.querySelectorAll('.hidden-element');
    if (!elementos.length) return;

    // Navegador muito antigo sem suporte: mostra tudo direto, sem animação.
    if (!('IntersectionObserver' in window)) {
        elementos.forEach(function (el) { el.classList.add('show-element'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('show-element');
            obs.unobserve(entry.target); // anima uma vez só, não repete ao rolar de volta
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    elementos.forEach(function (el) { observer.observe(el); });
})();
