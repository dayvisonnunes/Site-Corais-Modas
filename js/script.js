document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // Função Auxiliar Genérica de Transição por Abas (Slider Manual)
    // =========================================================================
    const createTabSlider = (tabsSelector, dotsSelector, prevBtnId, nextBtnId) => {
        const tabs = document.querySelectorAll(tabsSelector);
        const dots = document.querySelectorAll(dotsSelector);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);

        let currentTab = 0;
        const totalTabs = tabs.length;
        let isAnimating = false;

        const switchTab = (targetTab) => {
            if (isAnimating || targetTab === currentTab) return;
            isAnimating = true;

            const currentElement = tabs[currentTab];
            let nextTab = targetTab;

            if (nextTab >= totalTabs) nextTab = 0;
            if (nextTab < 0) nextTab = totalTabs - 1;

            const nextElement = tabs[nextTab];
            const isNext = targetTab > currentTab || (currentTab === totalTabs - 1 && targetTab === 0);

            setTimeout(() => {
                currentElement.classList.add(isNext ? 'slide-out-right' : 'slide-out-left');

                setTimeout(() => {
                    currentElement.classList.remove('active', 'slide-out-right', 'slide-out-left');
                    nextElement.classList.add('active', isNext ? 'slide-in-right' : 'slide-in-left');

                    setTimeout(() => {
                        nextElement.classList.remove('slide-in-right', 'slide-in-left');
                        currentTab = nextTab;
                        updateDots();
                        isAnimating = false;
                    }, 300);
                }, 200);
            }, 150);
        };

        const updateDots = () => {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentTab);
            });
        };

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => switchTab(currentTab + 1));
            prevBtn.addEventListener('click', () => switchTab(currentTab - 1));
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => switchTab(index));
        });
    };

    // 1. Instância para "Destaques da Semana"
    createTabSlider(
        '#destaquesSection .destaques-tab-content',
        '#destaquesDots .dot',
        'destaquesPrevBtn',
        'destaquesNextBtn'
    );

    // 2. Instância para "Cabeçalho da Seção" (Grid de 2 Colunas / 6 Itens)
    createTabSlider(
        '#grid2Section .grid2-tab-content',
        '#grid2Dots .dot',
        'grid2PrevBtn',
        'grid2NextBtn'
    );

    // =========================================================================
    // 3. Lógica do Carrossel "Mais Vendidos" (3 Abas + Auto-Play a cada 5s)
    // =========================================================================
    const tabs = document.querySelectorAll('#maisVendidosSection .tab-content');
    const mvDots = document.querySelectorAll('#maisVendidosDots .dot');
    let currentTab = 0;
    const totalTabs = tabs.length;
    let isTabAnimating = false;
    let autoPlayInterval = null;

    const switchTab = (targetTab) => {
        if (isTabAnimating || targetTab === currentTab) return;
        isTabAnimating = true;

        const currentElement = tabs[currentTab];
        let nextTab = targetTab;

        if (nextTab >= totalTabs) nextTab = 0;
        if (nextTab < 0) nextTab = totalTabs - 1;

        const nextElement = tabs[nextTab];
        const isNext = targetTab > currentTab || (currentTab === totalTabs - 1 && targetTab === 0);

        setTimeout(() => {
            currentElement.classList.add(isNext ? 'slide-out-right' : 'slide-out-left');

            setTimeout(() => {
                currentElement.classList.remove('active', 'slide-out-right', 'slide-out-left');
                nextElement.classList.add('active', isNext ? 'slide-in-right' : 'slide-in-left');

                setTimeout(() => {
                    nextElement.classList.remove('slide-in-right', 'slide-in-left');
                    currentTab = nextTab;
                    updateMvDots();
                    isTabAnimating = false;
                }, 300);
            }, 200);
        }, 150);
    };

    const updateMvDots = () => {
        mvDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentTab);
        });
    };

    mvDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            resetAutoPlay();
            switchTab(index);
        });
    });

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(() => {
            switchTab(currentTab + 1);
        }, 5000);
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };

    if (tabs.length > 0) {
        startAutoPlay();
    }
});