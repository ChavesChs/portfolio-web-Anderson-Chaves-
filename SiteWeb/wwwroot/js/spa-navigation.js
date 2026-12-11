// ==========================================================================
// Navegação Single Page: alterna entre os módulos (<section data-module>)
// sem recarregar a página. Qualquer elemento com data-module-target="ID"
// (botão, link, o que for) dispara a troca para a section com esse id.
//
// Como adicionar um módulo novo: veja o comentário no topo do Index.cshtml.
// Este script não precisa ser tocado — ele já detecta qualquer elemento
// novo com [data-module] / [data-module-target] automaticamente.
// ==========================================================================
(function () {
    'use strict';

    var PAINEL_PADRAO = 'painel-central';

    function getModulos() {
        return Array.prototype.slice.call(document.querySelectorAll('[data-module]'));
    }

    function mostrarModulo(idAlvo) {
        var modulos = getModulos();
        var existeAlvo = modulos.some(function (m) { return m.id === idAlvo; });
        var idFinal = existeAlvo ? idAlvo : PAINEL_PADRAO;

        modulos.forEach(function (modulo) {
            if (modulo.id === idFinal) {
                modulo.style.display = '';
                modulo.setAttribute('aria-hidden', 'false');
            } else {
                modulo.style.display = 'none';
                modulo.setAttribute('aria-hidden', 'true');
            }
        });

        window.scrollTo({ top: 0, behavior: 'auto' });

        // Atualiza a URL (#id) sem navegar de verdade — permite recarregar
        // a página já no módulo certo e usar o botão voltar do navegador.
        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', '#' + idFinal);
        }
    }

    function aoClicar(evento) {
        var gatilho = evento.target.closest('[data-module-target]');
        if (!gatilho) return;
        evento.preventDefault();
        mostrarModulo(gatilho.getAttribute('data-module-target'));
    }

    function iniciar() {
        document.addEventListener('click', aoClicar);

        var hash = window.location.hash ? window.location.hash.substring(1) : '';
        mostrarModulo(hash || PAINEL_PADRAO);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();
