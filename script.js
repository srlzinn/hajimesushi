document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOBILE MENU
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    const overlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    mobileBtn.addEventListener('click', () => overlay.classList.add('active'));
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => overlay.classList.remove('active'));
    });

    // 2. MENU DATA (Simulação do JSON extraído do PDF)
    // Em um projeto real, isso viria de um fetch('menu.json')
    const menuData = [
        { id: 1, category: 'sushis', name: 'Sashimi de Salmão', desc: 'Fatias generosas de salmão fresco.', price: 'R$ 45,00', qty: '8 fatias', highlight: true },
        { id: 2, category: 'sushis', name: 'Niguiri de Atum', desc: 'Atum fresco sobre arroz temperado.', price: 'R$ 18,00', qty: '2 unid.', highlight: false },
        { id: 3, category: 'sushis', name: 'Uramaki Filadélfia', desc: 'Salmão, cream cheese e cebolinha.', price: 'R$ 32,00', qty: '8 unid.', highlight: false },
        { id: 4, category: 'combinados', name: 'Combinado Hajime', desc: 'Seleção especial do chef com 20 peças variadas.', price: 'R$ 120,00', qty: '20 peças', highlight: true },
        { id: 5, category: 'combinados', name: 'Combinado Salmão', desc: 'Variedade de sushis e sashimis de salmão.', price: 'R$ 85,00', qty: '15 peças', highlight: false },
        { id: 6, category: 'pratos-especiais', name: 'Hot Roll Especial', desc: 'Sushi empanado e frito com molho tarê.', price: 'R$ 38,00', qty: '8 unid.', highlight: false },
        { id: 7, category: 'pratos-especiais', name: 'Temaki de Salmão Grelhado', desc: 'Cone de alga com salmão grelhado e molho especial.', price: 'R$ 28,00', qty: '1 unid.', highlight: true },
        { id: 8, category: 'sushis', name: 'Hossomaki de Pepino', desc: 'Rolinho fino de alga com pepino.', price: 'R$ 22,00', qty: '6 unid.', highlight: false }
    ];

    const menuGrid = document.getElementById('menuGrid');
    const filterContainer = document.getElementById('menuFilters');
    const searchInput = document.getElementById('menuSearch');

    // Extrair categorias únicas
    const categories = ['todos', ...new Set(menuData.map(item => item.category))];

    // Renderizar botões de filtro
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat === 'todos' ? 'active' : ''}`;
        btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ');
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
            renderMenu(e.target.dataset.filter, searchInput.value);
        }
    });

    // Event Listener para Busca
    searchInput.addEventListener('input', (e) => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderMenu(activeFilter, e.target.value);
    });

    // Renderização Inicial
    renderMenu();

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
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.85)';
            header.style.boxShadow = 'none';
        }
    });
});