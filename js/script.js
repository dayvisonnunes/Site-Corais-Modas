document.addEventListener('DOMContentLoaded', () => {
    // Lógica do Carrossel (Animação Invertida)
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('destaquesDots');

    if (track && prevBtn && nextBtn) {
        const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];
        let currentPage = 0;
        const totalPages = 3;
        let isAnimating = false;

        const goToPage = (targetPage) => {
            if (isAnimating) return;

            let newPage = targetPage;
            if (targetPage >= totalPages) newPage = 0;
            if (targetPage < 0) newPage = totalPages - 1;

            if (newPage === currentPage) return;

            isAnimating = true;

            // Direita (avançar): Anima deslizando para a DIREITA (slide-to-right)
            // Esquerda (voltar): Anima deslizando para a ESQUERDA (slide-to-left)
            const directionClass = targetPage > currentPage ? 'slide-to-right' : 'slide-to-left';

            setTimeout(() => {
                track.classList.add(directionClass);

                setTimeout(() => {
                    const containerWidth = track.clientWidth + 20;

                    track.style.scrollBehavior = 'auto';
                    track.scrollLeft = newPage * containerWidth;
                    track.style.scrollBehavior = 'smooth';

                    currentPage = newPage;
                    updateDots();

                    setTimeout(() => {
                        track.classList.remove(directionClass);
                        isAnimating = false;
                    }, 200);
                }, 200);
            }, 150); // Delay mantido em 150ms
        };

        const updateDots = () => {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentPage);
            });
        };

        // Cliques nas Setas
        nextBtn.addEventListener('click', () => {
            goToPage(currentPage + 1);
        });

        prevBtn.addEventListener('click', () => {
            goToPage(currentPage - 1);
        });

        // Cliques nos Dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                goToPage(index);
            });
        });

        // Arrastar com Mouse e Touch
        let isDown = false;
        let startX;
        let scrollStart;

        track.addEventListener('mousedown', (e) => {
            if (isAnimating) return;
            isDown = true;
            track.classList.add('grabbing');
            startX = e.pageX;
            scrollStart = track.scrollLeft;
        });

        track.addEventListener('mouseleave', () => {
            if (isDown) endDrag();
        });

        track.addEventListener('mouseup', () => {
            if (isDown) endDrag();
        });

        const endDrag = () => {
            isDown = false;
            track.classList.remove('grabbing');

            const containerWidth = track.clientWidth + 20;
            const nearestPage = Math.round(track.scrollLeft / containerWidth);

            if (nearestPage !== currentPage) {
                goToPage(nearestPage);
            }
        };

        track.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const walk = (e.pageX - startX) * 1.2;
            track.scrollLeft = scrollStart - walk;
        });
    }

    // Interatividade dos Dots nas outras seções
    const genericDotGroups = document.querySelectorAll('.carousel-dots:not(#destaquesDots)');
    genericDotGroups.forEach(group => {
        const dots = group.querySelectorAll('.dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });
    });
});