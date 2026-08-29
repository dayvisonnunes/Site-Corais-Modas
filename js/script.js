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

/*about1*/
// =========================================================================
// Validação de Login e Cadastro
// =========================================================================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;

        if (email && pass) {
            alert(`Login realizado com sucesso!\nBem-vindo(a), ${email}`);
            // Exemplo de redirecionamento após o login:
            // window.location.href = '../index.html';
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pass = document.getElementById('regPassword').value;
        const confirmPass = document.getElementById('regConfirmPassword').value;

        if (pass !== confirmPass) {
            alert('As senhas não coincidem. Por favor, tente novamente.');
            return;
        }

        const nome = document.getElementById('regNome').value;
        alert(`Cadastro realizado com sucesso!\nSeja bem-vindo(a), ${nome}!`);
        // Exemplo de redirecionamento após o cadastro:
        // window.location.href = 'login.html';
    });
}

// Insira aqui a URL da sua implantação do Apps Script (terminada em /exec)
const API_URL = "https://script.google.com/macros/s/AKfycbybcLXMnXkbJvAEklR5olz3BQUyF8HGyIqSjUnbd3lGB7GDxBHR2iD-o6eRbJ2-YhZU/exec";

// Função para gerar o Hash SHA-256 com Salt
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + "CoraisModasSalt2026");
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. Cadastro Seguro
    // =========================================================================
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nome = document.getElementById('regNome').value;
            const sobrenome = document.getElementById('regSobrenome').value;
            const email = document.getElementById('regEmail').value;
            const senha = document.getElementById('regPassword').value;
            const confirmSenha = document.getElementById('regConfirmPassword').value;
            const submitBtn = registerForm.querySelector('button[type="submit"]');

            if (senha !== confirmSenha) {
                alert('As senhas não coincidem. Por favor, tente novamente.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerText = "Cadastrando...";

            try {
                const passwordHash = await hashPassword(senha);

                const payload = {
                    action: 'register',
                    nome: nome,
                    sobrenome: sobrenome,
                    email: email,
                    passwordHash: passwordHash
                };

                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });

                const textData = await response.text();
                const result = JSON.parse(textData);

                if (result.status === 'success') {
                    alert(result.message);
                    window.location.href = 'login.html';
                } else {
                    alert(result.message);
                }
            } catch (error) {
                console.error('Erro no cadastro:', error);
                alert('Ocorreu um erro ao conectar com o servidor. Tente novamente.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = "Cadastrar";
            }
        });
    }

    // =========================================================================
    // 2. Login Seguro
    // =========================================================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value;
            const senha = document.getElementById('loginPassword').value;
            const submitBtn = loginForm.querySelector('button[type="submit"]');

            submitBtn.disabled = true;
            submitBtn.innerText = "Verificando...";

            try {
                const passwordHash = await hashPassword(senha);

                const payload = {
                    action: 'login',
                    email: email,
                    passwordHash: passwordHash
                };

                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });

                // Converte a resposta primeiro para texto para evitar a falha do JSON
                const textData = await response.text();
                const result = JSON.parse(textData);

                if (result.status === 'success') {
                    alert(`Bem-vindo(a) de volta, ${result.nome}!`);
                    window.location.href = '../index.html';
                } else {
                    alert(result.message);
                }
            } catch (error) {
                console.error('Erro no login:', error);
                alert('Ocorreu um erro ao validar o login. Tente novamente.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = "Entrar";
            }
        });
    }

});
/*lgre*/