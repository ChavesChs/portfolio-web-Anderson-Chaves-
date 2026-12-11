// ==========================================================================
// Scroll Spy: marca com a classe .active o link do menu correspondente
// à seção que está na tela, usando IntersectionObserver (sem libs).
//
// Dois detalhes que fazem diferença:
// 1) O observer só avisa quando uma seção ENTRA ou SAI da "faixa de
//    detecção". Por isso guardamos o estado (naFaixa) e recalculamos o
//    ativo a cada aviso, em vez de reagir só a quem entrou.
// 2) A última seção (Contato) é curta: no fim da página ela nunca sobe
//    até a faixa. Então, quando o scroll chega no fim, forçamos o último
//    link como ativo.
// ==========================================================================
(function () {
    'use strict';

    function initScrollSpy() {
        var links = document.querySelectorAll('.main-nav-links a[href^="#"]');
        if (!links.length) return;

        // Mapa id-da-seção -> link correspondente do menu
        var linkPorId = {};
        links.forEach(function (link) {
            linkPorId[link.getAttribute('href').substring(1)] = link;
        });

        // Seções na ordem em que aparecem na página (topo -> fim)
        var secoes = Object.keys(linkPorId)
            .map(function (id) { return document.getElementById(id); })
            .filter(Boolean)
            .sort(function (a, b) {
                return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
            });

        if (!secoes.length) return;

        var primeira = secoes[0];
        var ultima = secoes[secoes.length - 1];
        var naFaixa = {};      // ids das seções dentro da faixa de detecção agora
        var ativoAtual = null;

        function marcarAtivo(id) {
            if (id === ativoAtual) return;
            ativoAtual = id;
            links.forEach(function (link) { link.classList.remove('active'); });
            if (id && linkPorId[id]) {
                linkPorId[id].classList.add('active');
            }
        }

        function chegouNoFimDaPagina() {
            return window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 4;
        }

        function atualizar() {
            // Fim da página: a última seção vence, mesmo sem tocar a faixa.
            if (chegouNoFimDaPagina()) {
                marcarAtivo(ultima.id);
                return;
            }

            // Senão, a seção mais abaixo que está dentro da faixa.
            for (var i = secoes.length - 1; i >= 0; i--) {
                if (naFaixa[secoes[i].id]) {
                    marcarAtivo(secoes[i].id);
                    return;
                }
            }

            // Nenhuma na faixa e ainda acima da primeira (hero/menu): sem destaque.
            if (primeira.getBoundingClientRect().top > window.innerHeight * 0.45) {
                marcarAtivo(null);
            }
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    naFaixa[entry.target.id] = true;
                } else {
                    delete naFaixa[entry.target.id];
                }
            });
            atualizar();
        }, {
            // Faixa fina perto do meio da tela (-40% do topo, -55% do fundo):
            // evita trocar o destaque cedo ou tarde demais.
            rootMargin: '-40% 0px -55% 0px',
            threshold: 0
        });

        secoes.forEach(function (secao) { observer.observe(secao); });

        // O observer não avisa quando o scroll chega/sai do fim da página,
        // então este listener (limitado a 1x por frame) cuida só disso.
        var agendado = false;
        window.addEventListener('scroll', function () {
            if (agendado) return;
            agendado = true;
            window.requestAnimationFrame(function () {
                agendado = false;
                atualizar();
            });
        }, { passive: true });

        window.addEventListener('resize', atualizar);
        atualizar();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollSpy);
    } else {
        initScrollSpy();
    }
})();