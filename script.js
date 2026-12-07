document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOBILE MENU (Com proteção contra erro caso os botões não existam na página)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    if (mobileBtn && closeBtn && overlay) {
        mobileBtn.addEventListener('click', () => overlay.classList.add('active'));
        closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => overlay.classList.remove('active'));
        });
    }

    // 2. MENU DATA (Dados extraídos do PDF real do Hajime)
    const menuData = [
        // HOSSOMAKI
        { id: 1, category: 'hossomaki', name: 'Salmão', desc: 'Salmão, arroz, nori e cream cheese.', price: 'R$ 18,50', qty: '5 unidades', highlight: true },
        { id: 2, category: 'hossomaki', name: 'Camarão', desc: 'Camarão, arroz, nori e cream cheese.', price: 'R$ 18,00', qty: '5 unidades', highlight: false },
        { id: 3, category: 'hossomaki', name: 'Camarão empanado', desc: 'Camarão empanado, arroz, nori e cream cheese.', price: 'R$ 17,50', qty: '5 unidades', highlight: false },
        { id: 4, category: 'hossomaki', name: 'Califórnia', desc: 'Manga, pepino, kani, arroz, nori e cream cheese.', price: 'R$ 15,50', qty: '5 unidades', highlight: false },
        { id: 5, category: 'hossomaki', name: 'Kani', desc: 'Kani, arroz, nori e cream cheese.', price: 'R$ 15,50', qty: '5 unidades', highlight: false },
        { id: 6, category: 'hossomaki', name: 'Skin', desc: 'Skin grelhado, arroz, nori e cream cheese.', price: 'R$ 15,90', qty: '5 unidades', highlight: false },
        { id: 7, category: 'hossomaki', name: 'Patê de Salmão', desc: 'Patê de salmão, arroz, nori e cream cheese.', price: 'R$ 16,90', qty: '5 unidades', highlight: false },

        // POKE
        { id: 8, category: 'poke', name: 'Poke Havaiano Hajime', desc: 'Arroz, salmão em cubos, camarão, kani, cenoura, manga, abacate, pepino marinado, cream cheese, castanha de caju, cebolinha, gergelim, finalizado com teriaky.', price: 'R$ 45,00', qty: '500g', highlight: true },

        // URAMAKI
        { id: 9, category: 'uramaki', name: 'Salmão', desc: 'Salmão, arroz, nori, gergelim e cream cheese.', price: 'R$ 18,50', qty: '5 unidades', highlight: false },
        { id: 10, category: 'uramaki', name: 'Camarão', desc: 'Camarão, arroz, nori, gergelim e cream cheese.', price: 'R$ 18,00', qty: '5 unidades', highlight: false },
        { id: 11, category: 'uramaki', name: 'Kani', desc: 'Kani, arroz, nori, gergelim e cream cheese.', price: 'R$ 15,50', qty: '5 unidades', highlight: false },
        { id: 12, category: 'uramaki', name: 'Califórnia', desc: 'Manga, pepino, kani, arroz, nori e cream cheese.', price: 'R$ 13,90', qty: '5 unidades', highlight: false },
        { id: 13, category: 'uramaki', name: 'Camarão empanado', desc: 'Camarão empanado na farinha panko, arroz, nori, gergelim e cream cheese.', price: 'R$ 17,50', qty: '5 unidades', highlight: false },
        { id: 14, category: 'uramaki', name: 'Peixe branco empanado', desc: 'Peixe branco empanado na farinha panko, arroz, nori, gergelim e cream cheese.', price: 'R$ 17,00', qty: '5 unidades', highlight: false },
        { id: 15, category: 'uramaki', name: 'Patê de salmão', desc: 'Patê de salmão, arroz, nori, gergelim e cream cheese.', price: 'R$ 17,90', qty: '5 unidades', highlight: false },
        
        // URAMAKI ESPECIAL
        { id: 16, category: 'uramaki', name: 'Salmão (Especial)', desc: 'Salmão empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.', price: 'R$ 22,90', qty: '5 unidades', highlight: true },
        { id: 17, category: 'uramaki', name: 'Peixe branco (Especial)', desc: 'Peixe branco empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.', price: 'R$ 21,00', qty: '5 unidades', highlight: false },
        { id: 18, category: 'uramaki', name: 'Mississipi de camarão', desc: 'Camarão, arroz, nori, gergelim, cebolinha, cream cheese, coberto com batidinho de camarão finalizado com teriaky e redução de cajuína.', price: 'R$ 24,90', qty: '5 unidades', highlight: true },
        { id: 19, category: 'uramaki', name: 'Mississipi de salmão', desc: 'Salmão, arroz, nori, gergelim, cream cheese, coberto com batidinho de salmão finalizado com teriaky.', price: 'R$ 24,90', qty: '5 unidades', highlight: false },
        { id: 20, category: 'uramaki', name: 'Hajime', desc: 'Arroz, nori, gergelim, cream cheese, patê de salmão finalizando com camarão e tarê.', price: 'R$ 24,90', qty: '5 unidades', highlight: true },
        { id: 21, category: 'uramaki', name: 'Camarão (Especial)', desc: 'Camarão empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.', price: 'R$ 21,90', qty: '5 unidades', highlight: false },

        // HOT ROLL
        { id: 22, category: 'hot-roll', name: 'Salmão', desc: 'Arroz envolto com alga nori empanado, cream cheese e salmão.', price: 'R$ 19,90', qty: '5 unidades', highlight: false },
        { id: 23, category: 'hot-roll', name: 'Camarão', desc: 'Arroz envolto com alga nori empanado, cream cheese e camarão.', price: 'R$ 18,90', qty: '5 unidades', highlight: false },
        { id: 24, category: 'hot-roll', name: 'Patê de Salmão', desc: 'Arroz envolto com alga nori empanado, cream cheese e patê de salmão.', price: 'R$ 17,00', qty: '5 unidades', highlight: false },
        { id: 25, category: 'hot-roll', name: 'Philadelphia', desc: 'Arroz envolto com alga nori empanado, cream cheese e batidinho de salmão.', price: 'R$ 19,90', qty: '5 unidades', highlight: true },
        { id: 26, category: 'hot-roll', name: 'Couve', desc: 'Arroz envolto com alga nori empanado, batidinho de salmão com cream cheese, tarê e cebolinha.', price: 'R$ 19,90', qty: '5 unidades', highlight: false },
        { id: 27, category: 'hot-roll', name: 'Kani', desc: 'Arroz envolto com alga nori empanado, cream cheese e kani.', price: 'R$ 16,00', qty: '5 unidades', highlight: false },
        { id: 28, category: 'hot-roll', name: 'Skin', desc: 'Arroz envolto com alga nori empanado, cream cheese e skin.', price: 'R$ 16,00', qty: '5 unidades', highlight: false },
        { id: 29, category: 'hot-roll', name: 'Patê peixe branco', desc: 'Arroz envolto com alga nori empanado, cream cheese e peixe branco.', price: 'R$ 15,00', qty: '5 unidades', highlight: false },

        // HOT ROLL ESPECIAIS
        { id: 30, category: 'hot-roll', name: 'Patê de salmão (sem arroz)', desc: 'Filé de salmão, patê de salmão, cream cheese, nori, empanado em massa especial, crispy de batata, finalizado com molho teriaky.', price: 'R$ 24,90', qty: '5 unidades', highlight: false },
        { id: 31, category: 'hot-roll', name: 'Patê de salmão c/ camarão (sem arroz)', desc: 'Filé de salmão, camarão, cream cheese, cebolinha, nori, empanado em massa especial, crispy de couve, finalizado com molho teriaky.', price: 'R$ 24,90', qty: '5 unidades', highlight: false },
        { id: 32, category: 'hot-roll', name: 'Hot croc salmão', desc: 'Salmão, massa harumaki, arroz, cream cheese, crispy de batata doce finalizado com teriaky.', price: 'R$ 19,90', qty: '5 unidades', highlight: true },
        { id: 33, category: 'hot-roll', name: 'Camarão (sem arroz)', desc: 'Filé de salmão, camarão, cream cheese, cebolinha, nori, empanado em massa especial, crispy de couve, finalizado com molho teriaky.', price: 'R$ 24,90', qty: '5 unidades', highlight: false },
        { id: 34, category: 'hot-roll', name: 'Hot croc camarão', desc: 'Camarão, massa harumaki, arroz, cream cheese, crispy de batata doce finalizado com teriaky.', price: 'R$ 19,00', qty: '5 unidades', highlight: true },

        // NIGUIRI
        { id: 35, category: 'niguiri', name: 'Salmão', desc: 'Bolinho de arroz coberto com filé de salmão.', price: 'R$ 13,90', qty: '2 unidades', highlight: false },
        { id: 36, category: 'niguiri', name: 'Camarão', desc: 'Bolinho de arroz coberto com filé de camarão.', price: 'R$ 13,00', qty: '2 unidades', highlight: false },
        { id: 37, category: 'niguiri', name: 'Camarão empanado', desc: 'Bolinho de arroz coberto com camarão empanado na farinha panko.', price: 'R$ 13,00', qty: '2 unidades', highlight: false },
        { id: 38, category: 'niguiri', name: 'Hajime flambado', desc: 'Bolinho de arroz coberto com filé de salmão flambado, skin grelhado por cima, cream cheese, cebolinha, finalizado com redução de cajuína.', price: 'R$ 17,90', qty: '2 unidades', highlight: true },

        // YAKISSOBA
        { id: 39, category: 'yakisseba', name: 'Salmão', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 32,00', qty: '500g', highlight: true },
        { id: 40, category: 'yakisseba', name: 'Camarão', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 32,00', qty: '500g', highlight: false },
        { id: 41, category: 'yakisseba', name: 'Frango', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 28,00', qty: '500g', highlight: false },
        { id: 42, category: 'yakisseba', name: 'Carne', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 32,00', qty: '500g', highlight: false },
        { id: 43, category: 'yakisseba', name: 'Misto', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 32,00', qty: '500g', highlight: false },
        { id: 44, category: 'yakisseba', name: 'Kani', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 29,90', qty: '500g', highlight: false },
        { id: 45, category: 'yakisseba', name: 'Skin', desc: 'Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.', price: 'R$ 29,90', qty: '500g', highlight: false },

        // JOY
        { id: 46, category: 'joy', name: 'Salmão', desc: 'Filé de salmão envolto no bolinho de arroz, batidinho de salmão, cream cheese e cebolinha.', price: 'R$ 13,90', qty: '2 unidades', highlight: false },
        { id: 47, category: 'joy', name: 'Camarão', desc: 'Filé de salmão envolto no bolinho de arroz, batidinho de camarão, cream cheese e cebolinha.', price: 'R$ 13,00', qty: '2 unidades', highlight: false },
        { id: 48, category: 'joy', name: 'Camarão empanado', desc: 'Filé de salmão envolto no bolinho de arroz, camarão empanado na farinha panko, cream cheese e cebolinha.', price: 'R$ 13,00', qty: '2 unidades', highlight: false },
        { id: 49, category: 'joy', name: 'Salmão grelhado', desc: 'Filé de salmão envolto no bolinho de arroz, salmão grelhado, cream cheese e cebolinha.', price: 'R$ 13,90', qty: '2 unidades', highlight: true },
        { id: 50, category: 'joy', name: 'Kani', desc: 'Filé de salmão envolto no bolinho de arroz, batidinho de kani, cream cheese e cebolinha.', price: 'R$ 11,00', qty: '2 unidades', highlight: false },
        { id: 51, category: 'joy', name: 'Skin', desc: 'Filé de salmão envolto no bolinho de arroz, batidinho de skin, cream cheese e cebolinha.', price: 'R$ 11,00', qty: '2 unidades', highlight: false },
        { id: 52, category: 'joy', name: 'Couve', desc: 'Fita de salmão com cream cheese e couve finalizada com tarê.', price: 'R$ 13,90', qty: '2 unidades', highlight: false },
        { id: 53, category: 'joy', name: 'Geleia de Pimenta', desc: 'Fita de salmão com cream cheese finalizado com geleia de pimenta.', price: 'R$ 12,00', qty: '2 unidades', highlight: false },

        // SASHIMI
        { id: 54, category: 'sashimi', name: 'Salmão', desc: 'Cortes finos de salmão.', price: 'R$ 13,00', qty: '2 unidades', highlight: false },
        { id: 55, category: 'sashimi', name: 'Salmão flambado', desc: 'Cortes finos de salmão flambado, finalizado com molho teriaky.', price: 'R$ 14,00', qty: '2 unidades', highlight: true },

        // TEMAKI
        { id: 56, category: 'temaki', name: 'Salmão (com arroz)', desc: 'Salmão em cubos, arroz, nori, cream cheese e cebolinha.', price: 'R$ 36,90', qty: '1 unidade', highlight: false },
        { id: 57, category: 'temaki', name: 'Salmão (sem arroz)', desc: 'Salmão em cubos, nori, cream cheese e cebolinha.', price: 'R$ 46,50', qty: '1 unidade', highlight: false },
        { id: 58, category: 'temaki', name: 'Camarão (com arroz)', desc: 'Camarão, arroz, nori, cream cheese e cebolinha.', price: 'R$ 36,90', qty: '1 unidade', highlight: false },
        { id: 59, category: 'temaki', name: 'Salmão e Camarão (com arroz)', desc: 'Salmão em cubos, camarão, arroz, nori, cream cheese e cebolinha.', price: 'R$ 36,90', qty: '1 unidade', highlight: true },
        { id: 60, category: 'temaki', name: 'Misto (com arroz)', desc: 'Salmão, camarão, kani, arroz, nori, cream cheese e cebolinha.', price: 'R$ 33,90', qty: '1 unidade', highlight: false },
        { id: 61, category: 'temaki', name: 'Salmão grelhado (com arroz)', desc: 'Salmão grelhado, patê de salmão, salmão empanado, cream cheese e cebolinha.', price: 'R$ 36,90', qty: '1 unidade', highlight: false },
        { id: 62, category: 'temaki', name: 'Salmão grill (com arroz)', desc: 'Salmão empanado na farinha panko, cream cheese e cebolinha.', price: 'R$ 36,90', qty: '1 unidade', highlight: false },
        { id: 63, category: 'temaki', name: 'Camarão empanado (com arroz)', desc: 'Camarão empanado na farinha panko, cream cheese e cebolinha.', price: 'R$ 30,90', qty: '1 unidade', highlight: false },
        { id: 64, category: 'temaki', name: 'Califórnia (com arroz)', desc: 'Manga, abacate, cenoura, pepino, cream cheese e cebolinha.', price: 'R$ 25,00', qty: '1 unidade', highlight: false },
        { id: 65, category: 'temaki', name: 'Salmão flambado (com arroz)', desc: 'Envolto de salmão em formato de cone flambado, salmão em cubos, arroz, cream cheese, cebolinha, crispy de batata doce, finalizado com molho teriaky.', price: 'R$ 56,90', qty: '1 unidade', highlight: true },
        { id: 66, category: 'temaki', name: 'Camarão flambado (com arroz)', desc: 'Envolto de salmão em formato de cone flambado, camarão, arroz, cream cheese, cebolinha, crispy de batata doce, finalizado com molho teriaky.', price: 'R$ 53,00', qty: '1 unidade', highlight: false },
        { id: 67, category: 'temaki', name: 'Kani (com arroz)', desc: 'Cone de alga crocante recheado com arroz, kani, cream cheese e cebolinha.', price: 'R$ 29,90', qty: '1 unidade', highlight: false },
        { id: 68, category: 'temaki', name: 'Big Temaki (tradicional)', desc: 'Arroz, salmão em cubos, camarão empanado, patê de salmão, skin, cenoura, cebolinha, batata crispy, cream cheese, finalizado com teriaky.', price: 'R$ 48,50', qty: '1 unidade', highlight: true },
        { id: 69, category: 'temaki', name: 'Big Temaki (empanado)', desc: 'Arroz, salmão em cubos, camarão empanado, patê de salmão, skin, cenoura, cebolinha, batata crispy, cream cheese, finalizado com teriaky.', price: 'R$ 67,50', qty: '1 unidade', highlight: false },
        { id: 70, category: 'temaki', name: 'Temaki Crock', desc: 'Massa do harumaki empanado, salmão, cream cheese, arroz, finalizado com teriaky.', price: 'R$ 36,90', qty: '1 unidade', highlight: false },

        // SUSHIS ESPECIAIS
        { id: 71, category: 'especiais', name: 'Camarão imperial', desc: 'Dois camarões recheados com cream cheese empanados na farinha panko, finalizados com filé de salmão envolto flambado, cebolinha, teriaky e gergelim.', price: 'R$ 19,90', qty: '2 unidades', highlight: true },
        { id: 72, category: 'especiais', name: 'Salmão Manhattan', desc: 'Filé de salmão flambado envolto de salmão empanado, cream cheese, finalizado com molho teriaky.', price: 'R$ 16,90', qty: '2 unidades', highlight: false },
        { id: 73, category: 'especiais', name: 'Camarão Manhattan', desc: 'Filé de salmão flambado envolto de camarão empanado, cream cheese, finalizado com molho teriaky.', price: 'R$ 16,90', qty: '2 unidades', highlight: false },
        { id: 74, category: 'especiais', name: 'Kani Manhattan', desc: 'Filé de salmão flambado envolto de kani, cream cheese, finalizado com molho teriaky.', price: 'R$ 12,90', qty: '2 unidades', highlight: false },
        { id: 75, category: 'especiais', name: 'New York', desc: 'Filé de salmão flambado, envolto de kani, camarão, patê de salmão e cream cheese.', price: 'R$ 15,90', qty: '2 unidades', highlight: true },
        { id: 76, category: 'especiais', name: 'Trouxinha de Salmão', desc: 'Massa harumaki crocante, batidinho de salmão, cream cheese, cebolinha e teriaky.', price: 'R$ 22,00', qty: '4 unidades', highlight: false },
        { id: 77, category: 'especiais', name: 'Trouxinha de Camarão', desc: 'Massa harumaki crocante, batidinho de camarão, cream cheese, cebolinha e teriaky.', price: 'R$ 20,90', qty: '4 unidades', highlight: false },
        { id: 78, category: 'especiais', name: 'Harumaki Salmão', desc: 'Massa harumaki crocante, patê de salmão, cebolinha, cream cheese.', price: 'R$ 16,90', qty: '1 unidade', highlight: false },
        { id: 79, category: 'especiais', name: 'Harumaki Camarão', desc: 'Massa harumaki crocante, camarão refogado, cebolinha, cream cheese.', price: 'R$ 15,90', qty: '1 unidade', highlight: false },
        { id: 80, category: 'especiais', name: 'Harumaki Doce (Chocolate)', desc: 'Massa harumaki crocante e chocolate.', price: 'R$ 12,00', qty: '1 unidade', highlight: false },
        { id: 81, category: 'especiais', name: 'Harumaki Doce (Doce de Leite)', desc: 'Massa harumaki crocante e doce de leite.', price: 'R$ 12,00', qty: '1 unidade', highlight: false }
    ];

    const menuGrid = document.getElementById('menuGrid');
    const filterContainer = document.getElementById('menuFilters');
    const searchInput = document.getElementById('menuSearch');

    // Verifica se os elementos do menu existem na página antes de renderizar
    if (menuGrid && filterContainer) {
        
        // Extrair categorias únicas
        const categories = ['todos', ...new Set(menuData.map(item => item.category))];

        // Renderizar botões de filtro
        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `filter-btn ${cat === 'todos' ? 'active' : ''}`;
            
            // Formata o nome da categoria (ex: hot-roll -> Hot Roll)
            let catName = cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
            if (cat === 'sashimi') catName = 'Sashimi';
            if (cat === 'yakisseba') catName = 'Yakissoba';
            
            btn.textContent = catName;
            btn.dataset.filter = cat;
            filterContainer.appendChild(btn);
        });

        // Função para renderizar o cardápio
        function renderMenu(filter = 'todos', searchTerm = '') {
            menuGrid.innerHTML = '';
            
            const filteredItems = menuData.filter(item => {
                const matchesCategory = filter === 'todos' || item.category === filter;
                const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                      item.desc.toLowerCase().includes(searchTerm.toLowerCase());
                return matchesCategory && matchesSearch;
            });

            if (filteredItems.length === 0) {
                menuGrid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; color: var(--text-muted);">Nenhum item encontrado.</p>';
                return;
            }

            filteredItems.forEach(item => {
                const card = document.createElement('div');
                card.className = `menu-item ${item.highlight ? 'highlight' : ''}`;
                card.innerHTML = `
                    <div class="menu-item-header">
                        <span class="menu-item-title">${item.name}</span>
                        <span class="menu-item-price">${item.price}</span>
                    </div>
                    <p class="menu-item-desc">${item.desc}</p>
                    ${item.qty ? `<span class="menu-item-qty"><i class="fas fa-utensils"></i> ${item.qty}</span>` : ''}
                `;
                menuGrid.appendChild(card);
            });
        }

        // Event Listeners para Filtros
        filterContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                renderMenu(e.target.dataset.filter, searchInput ? searchInput.value : '');
            }
        });

        // Event Listener para Busca
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
                renderMenu(activeFilter, e.target.value);
            });
        }

        // Renderização Inicial
        renderMenu();
    }

    // 3. ANIMAÇÕES DE SCROLL (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplicar animação inicial via CSS inline para os elementos que serão observados
    const sectionsToAnimate = document.querySelectorAll('.section-title, .category-card, .menu-item, .experience-content');
    sectionsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // 4. HEADER SCROLL EFFECT
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.85)';
                header.style.boxShadow = 'none';
            }
        });
    }
});