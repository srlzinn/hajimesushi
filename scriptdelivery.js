/* =============================================================
   HAJIME DELIVERY — scriptdelivery.js
   Tudo o que o delivery precisa, num único arquivo.
   ============================================================= */
   (() => {
    "use strict";
  
    /* =============================================================
       1) CONFIG
       ============================================================= */
    const CONFIG = {
      nome: "Hajime Sushi Bar",
      whatsapp: "5586995692424", // DDI+DDD+número
      whatsappDisplay: "(86) 99569-2424",
      taxaServicoPct: 10,
      tempoEntregaMin: 40,
      tempoEntregaMax: 60,
  
      horarios: {
        0: { abre: "18:00", fecha: "23:00" }, // dom
        1: null,                              // seg fechado
        2: null,                              // ter fechado
        3: { abre: "18:00", fecha: "23:00" }, // qua
        4: { abre: "18:00", fecha: "23:00" }, // qui
        5: { abre: "18:00", fecha: "23:00" }, // sex
        6: { abre: "18:00", fecha: "23:00" }, // sáb
      },
  
      taxasBairro: {
        "Centro":            6.00,
        "São Benedito":      6.00,
        "Fátima":            7.00,
        "Pindorama":         8.00,
        "Bebedouro":         8.00,
        "Novo Horizonte":    9.00,
        "Ceará":             7.00,
        "Alto Santa Maria": 10.00,
      },
  
      cupons: {
        HAJIME10: { tipo: "pct",  valor: 10, minimo: 50 },
        BEMVINDO: { tipo: "fixo", valor: 10, minimo: 60 },
      },
  
      formasPagamento: [
        { id: "pix",      label: "PIX",                      icone: "fa-qrcode" },
        { id: "dinheiro", label: "Dinheiro",                 icone: "fa-money-bill-wave" },
        { id: "credito",  label: "Crédito (na entrega)",     icone: "fa-credit-card" },
        { id: "debito",   label: "Débito (na entrega)",      icone: "fa-credit-card" },
      ],
    };
  
    /* =============================================================
       2) MENU — fonte única de verdade
       ============================================================= */
    const MENU = [
      { id: "hossomaki", nome: "Hossomaki", itens: [
        { id: "hos-01", nome: "Salmão",           desc: "Salmão, arroz, nori e cream cheese.", preco: 18.50, qtd: "5 unid.", destaque: true },
        { id: "hos-02", nome: "Camarão",          desc: "Camarão, arroz, nori e cream cheese.", preco: 18.00, qtd: "5 unid." },
        { id: "hos-03", nome: "Camarão empanado", desc: "Camarão empanado, arroz, nori e cream cheese.", preco: 17.50, qtd: "5 unid." },
        { id: "hos-04", nome: "Califórnia",       desc: "Manga, pepino, kani, arroz, nori e cream cheese.", preco: 15.50, qtd: "5 unid." },
        { id: "hos-05", nome: "Kani",             desc: "Kani, arroz, nori e cream cheese.", preco: 15.50, qtd: "5 unid." },
        { id: "hos-06", nome: "Skin",             desc: "Skin grelhado, arroz, nori e cream cheese.", preco: 15.90, qtd: "5 unid." },
        { id: "hos-07", nome: "Patê de Salmão",   desc: "Patê de salmão, arroz, nori e cream cheese.", preco: 16.90, qtd: "5 unid." },
      ]},
      { id: "poke", nome: "Poke Havaiano", itens: [
        { id: "pok-01", nome: "Poke Havaiano Hajime", desc: "Arroz, salmão em cubos, camarão, kani, cenoura, manga, abacate, pepino marinado, cream cheese, castanha de caju, cebolinha, gergelim, finalizado com teriaky.", preco: 45.00, qtd: "500g", destaque: true },
      ]},
      { id: "uramaki", nome: "Uramaki", itens: [
        { id: "ura-01", nome: "Salmão",                 desc: "Salmão, arroz, nori, gergelim e cream cheese.", preco: 18.50, qtd: "5 unid." },
        { id: "ura-02", nome: "Camarão",                desc: "Camarão, arroz, nori, gergelim e cream cheese.", preco: 18.00, qtd: "5 unid." },
        { id: "ura-03", nome: "Kani",                   desc: "Kani, arroz, nori, gergelim e cream cheese.", preco: 15.50, qtd: "5 unid." },
        { id: "ura-04", nome: "Califórnia",             desc: "Manga, pepino, kani, arroz, nori e cream cheese.", preco: 13.90, qtd: "5 unid." },
        { id: "ura-05", nome: "Camarão empanado",       desc: "Camarão empanado na farinha panko, arroz, nori, gergelim e cream cheese.", preco: 17.50, qtd: "5 unid." },
        { id: "ura-06", nome: "Peixe branco empanado",  desc: "Peixe branco empanado na farinha panko, arroz, nori, gergelim e cream cheese.", preco: 17.00, qtd: "5 unid." },
        { id: "ura-07", nome: "Patê de salmão",         desc: "Patê de salmão, arroz, nori, gergelim e cream cheese.", preco: 17.90, qtd: "5 unid." },
        { id: "ura-08", nome: "Salmão (Especial)",      desc: "Salmão empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.", preco: 22.90, qtd: "5 unid.", destaque: true },
        { id: "ura-09", nome: "Peixe branco (Especial)",desc: "Peixe branco empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.", preco: 21.00, qtd: "5 unid." },
        { id: "ura-10", nome: "Mississipi de camarão",  desc: "Camarão, arroz, nori, gergelim, cebolinha, cream cheese, coberto com batidinho de camarão finalizado com teriaky e redução de cajuína.", preco: 24.90, qtd: "5 unid.", destaque: true },
        { id: "ura-11", nome: "Mississipi de salmão",   desc: "Salmão, arroz, nori, gergelim, cream cheese, coberto com batidinho de salmão finalizado com teriaky.", preco: 24.90, qtd: "5 unid." },
        { id: "ura-12", nome: "Hajime",                 desc: "Arroz, nori, gergelim, cream cheese, patê de salmão finalizando com camarão e tarê.", preco: 24.90, qtd: "5 unid.", destaque: true },
        { id: "ura-13", nome: "Camarão (Especial)",     desc: "Camarão empanado, arroz, nori, filé de salmão flambado por cima, cream cheese, crispy de batata doce, finalizado com teriaky.", preco: 21.90, qtd: "5 unid." },
      ]},
      { id: "hot-roll", nome: "Hot Roll", itens: [
        { id: "hot-01", nome: "Salmão",                                 desc: "Arroz envolto com alga nori empanado, cream cheese e salmão.", preco: 19.90, qtd: "5 unid." },
        { id: "hot-02", nome: "Camarão",                                desc: "Arroz envolto com alga nori empanado, cream cheese e camarão.", preco: 18.90, qtd: "5 unid." },
        { id: "hot-03", nome: "Patê de Salmão",                         desc: "Arroz envolto com alga nori empanado, cream cheese e patê de salmão.", preco: 17.00, qtd: "5 unid." },
        { id: "hot-04", nome: "Philadelphia",                           desc: "Arroz envolto com alga nori empanado, cream cheese e batidinho de salmão.", preco: 19.90, qtd: "5 unid.", destaque: true },
        { id: "hot-05", nome: "Couve",                                  desc: "Arroz envolto com alga nori empanado, batidinho de salmão com cream cheese, tarê e cebolinha.", preco: 19.90, qtd: "5 unid." },
        { id: "hot-06", nome: "Kani",                                   desc: "Arroz envolto com alga nori empanado, cream cheese e kani.", preco: 16.00, qtd: "5 unid." },
        { id: "hot-07", nome: "Skin",                                   desc: "Arroz envolto com alga nori empanado, cream cheese e skin.", preco: 16.00, qtd: "5 unid." },
        { id: "hot-08", nome: "Patê peixe branco",                      desc: "Arroz envolto com alga nori empanado, cream cheese e peixe branco.", preco: 15.00, qtd: "5 unid." },
        { id: "hot-09", nome: "Patê de salmão (sem arroz)",             desc: "Filé de salmão, patê de salmão, cream cheese, nori, empanado em massa especial, crispy de batata, finalizado com molho teriaky.", preco: 24.90, qtd: "5 unid." },
        { id: "hot-10", nome: "Patê de salmão c/ camarão (sem arroz)",  desc: "Filé de salmão, camarão, cream cheese, cebolinha, nori, empanado em massa especial, crispy de couve, finalizado com molho teriaky.", preco: 24.90, qtd: "5 unid." },
        { id: "hot-11", nome: "Hot croc salmão",                        desc: "Salmão, massa harumaki, arroz, cream cheese, crispy de batata doce finalizado com teriaky.", preco: 19.90, qtd: "5 unid.", destaque: true },
        { id: "hot-12", nome: "Camarão (sem arroz)",                    desc: "Filé de salmão, camarão, cream cheese, cebolinha, nori, empanado em massa especial, crispy de couve, finalizado com molho teriaky.", preco: 24.90, qtd: "5 unid." },
        { id: "hot-13", nome: "Hot croc camarão",                       desc: "Camarão, massa harumaki, arroz, cream cheese, crispy de batata doce finalizado com teriaky.", preco: 19.00, qtd: "5 unid.", destaque: true },
      ]},
      { id: "niguiri", nome: "Niguiri", itens: [
        { id: "nig-01", nome: "Salmão",           desc: "Bolinho de arroz coberto com filé de salmão.", preco: 13.90, qtd: "2 unid." },
        { id: "nig-02", nome: "Camarão",          desc: "Bolinho de arroz coberto com filé de camarão.", preco: 13.00, qtd: "2 unid." },
        { id: "nig-03", nome: "Camarão empanado", desc: "Bolinho de arroz coberto com camarão empanado na farinha panko.", preco: 13.00, qtd: "2 unid." },
        { id: "nig-04", nome: "Hajime flambado",  desc: "Bolinho de arroz coberto com filé de salmão flambado, skin grelhado por cima, cream cheese, cebolinha, finalizado com redução de cajuína.", preco: 17.90, qtd: "2 unid.", destaque: true },
      ]},
      { id: "yakissoba", nome: "Yakissoba", itens: [
        { id: "yak-01", nome: "Salmão",  desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 32.00, qtd: "500g", destaque: true },
        { id: "yak-02", nome: "Camarão", desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 32.00, qtd: "500g" },
        { id: "yak-03", nome: "Frango",  desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 28.00, qtd: "500g" },
        { id: "yak-04", nome: "Carne",   desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 32.00, qtd: "500g" },
        { id: "yak-05", nome: "Misto",   desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 32.00, qtd: "500g" },
        { id: "yak-06", nome: "Kani",    desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 29.90, qtd: "500g" },
        { id: "yak-07", nome: "Skin",    desc: "Macarrão, cebola, cenoura, brócolis, pimentão vermelho, amarelo e verde, couve-flor, repolho, cebolinha, finalizado com molho shoyu.", preco: 29.90, qtd: "500g" },
      ]},
      { id: "joy", nome: "Joy", itens: [
        { id: "joy-01", nome: "Salmão",            desc: "Filé de salmão envolto no bolinho de arroz, batidinho de salmão, cream cheese e cebolinha.", preco: 13.90, qtd: "2 unid." },
        { id: "joy-02", nome: "Camarão",           desc: "Filé de salmão envolto no bolinho de arroz, batidinho de camarão, cream cheese e cebolinha.", preco: 13.00, qtd: "2 unid." },
        { id: "joy-03", nome: "Camarão empanado",  desc: "Filé de salmão envolto no bolinho de arroz, camarão empanado na farinha panko, cream cheese e cebolinha.", preco: 13.00, qtd: "2 unid." },
        { id: "joy-04", nome: "Salmão grelhado",   desc: "Filé de salmão envolto no bolinho de arroz, salmão grelhado, cream cheese e cebolinha.", preco: 13.90, qtd: "2 unid.", destaque: true },
        { id: "joy-05", nome: "Kani",              desc: "Filé de salmão envolto no bolinho de arroz, batidinho de kani, cream cheese e cebolinha.", preco: 11.00, qtd: "2 unid." },
        { id: "joy-06", nome: "Skin",              desc: "Filé de salmão envolto no bolinho de arroz, batidinho de skin, cream cheese e cebolinha.", preco: 11.00, qtd: "2 unid." },
        { id: "joy-07", nome: "Couve",             desc: "Fita de salmão com cream cheese e couve finalizada com tarê.", preco: 13.90, qtd: "2 unid." },
        { id: "joy-08", nome: "Geleia de Pimenta", desc: "Fita de salmão com cream cheese finalizado com geleia de pimenta.", preco: 12.00, qtd: "2 unid." },
      ]},
      { id: "sashimi", nome: "Sashimi", itens: [
        { id: "sas-01", nome: "Salmão",          desc: "Cortes finos de salmão.", preco: 13.00, qtd: "2 unid." },
        { id: "sas-02", nome: "Salmão flambado", desc: "Cortes finos de salmão flambado, finalizado com molho teriaky.", preco: 14.00, qtd: "2 unid.", destaque: true },
      ]},
      { id: "temaki", nome: "Temaki", itens: [
        { id: "tem-01", nome: "Salmão (com arroz)",           desc: "Salmão em cubos, arroz, nori, cream cheese e cebolinha.", preco: 36.90, qtd: "1 unid." },
        { id: "tem-02", nome: "Salmão (sem arroz)",           desc: "Salmão em cubos, nori, cream cheese e cebolinha.", preco: 46.50, qtd: "1 unid." },
        { id: "tem-03", nome: "Camarão (com arroz)",          desc: "Camarão, arroz, nori, cream cheese e cebolinha.", preco: 36.90, qtd: "1 unid." },
        { id: "tem-04", nome: "Salmão e Camarão (com arroz)", desc: "Salmão em cubos, camarão, arroz, nori, cream cheese e cebolinha.", preco: 36.90, qtd: "1 unid." },
        { id: "tem-05", nome: "Misto (com arroz)",            desc: "Salmão, camarão, kani, arroz, nori, cream cheese e cebolinha.", preco: 33.90, qtd: "1 unid." },
        { id: "tem-06", nome: "Salmão grelhado (com arroz)",  desc: "Salmão grelhado, patê de salmão, salmão empanado, cream cheese e cebolinha.", preco: 36.90, qtd: "1 unid." },
        { id: "tem-07", nome: "Salmão grill (com arroz)",     desc: "Salmão empanado na farinha panko, cream cheese e cebolinha.", preco: 36.90, qtd: "1 unid." },
        { id: "tem-08", nome: "Camarão empanado (com arroz)", desc: "Camarão empanado na farinha panko, cream cheese e cebolinha.", preco: 30.90, qtd: "1 unid." },
        { id: "tem-09", nome: "Califórnia (com arroz)",       desc: "Manga, abacate, cenoura, pepino, cream cheese e cebolinha.", preco: 25.00, qtd: "1 unid." },
        { id: "tem-10", nome: "Salmão flambado (com arroz)",  desc: "Envolto de salmão em formato de cone flambado, salmão em cubos, arroz, cream cheese, cebolinha, crispy de batata doce, finalizado com molho teriaky.", preco: 56.90, qtd: "1 unid.", destaque: true },
        { id: "tem-11", nome: "Camarão flambado (com arroz)", desc: "Envolto de salmão em formato de cone flambado, camarão, arroz, cream cheese, cebolinha, crispy de batata doce, finalizado com molho teriaky.", preco: 53.00, qtd: "1 unid." },
        { id: "tem-12", nome: "Kani (com arroz)",             desc: "Cone de alga crocante recheado com arroz, kani, cream cheese e cebolinha.", preco: 29.90, qtd: "1 unid." },
        { id: "tem-13", nome: "Big Temaki (tradicional)",     desc: "Arroz, salmão em cubos, camarão empanado, patê de salmão, skin, cenoura, cebolinha, batata crispy, cream cheese, finalizado com teriaky.", preco: 48.50, qtd: "1 unid.", destaque: true },
        { id: "tem-14", nome: "Big Temaki (empanado)",        desc: "Arroz, salmão em cubos, camarão empanado, patê de salmão, skin, cenoura, cebolinha, batata crispy, cream cheese, finalizado com teriaky.", preco: 67.50, qtd: "1 unid." },
        { id: "tem-15", nome: "Temaki Crock",                 desc: "Massa do harumaki empanado, salmão, cream cheese, arroz, finalizado com teriaky.", preco: 36.90, qtd: "1 unid." },
      ]},
      { id: "sushis-especiais", nome: "Sushis Especiais", itens: [
        { id: "spe-01", nome: "Camarão imperial",              desc: "Dois camarões recheados com cream cheese empanados na farinha panko, finalizados com filé de salmão envolto flambado, cebolinha, teriaky e gergelim.", preco: 19.90, qtd: "2 unid." },
        { id: "spe-02", nome: "Salmão Manhattan",              desc: "Filé de salmão flambado envolto de salmão empanado, cream cheese, finalizado com molho teriaky.", preco: 16.90, qtd: "2 unid." },
        { id: "spe-03", nome: "Camarão Manhattan",             desc: "Filé de salmão flambado envolto de camarão empanado, cream cheese, finalizado com molho teriaky.", preco: 16.90, qtd: "2 unid." },
        { id: "spe-04", nome: "Kani Manhattan",                desc: "Filé de salmão flambado envolto de kani, cream cheese, finalizado com molho teriaky.", preco: 12.90, qtd: "2 unid." },
        { id: "spe-05", nome: "New York",                      desc: "Filé de salmão flambado, envolto de kani, camarão, patê de salmão e cream cheese.", preco: 15.90, qtd: "2 unid." },
        { id: "spe-06", nome: "Trouxinha de Salmão",           desc: "Massa harumaki crocante, batidinho de salmão, cream cheese, cebolinha e teriaky.", preco: 22.00, qtd: "4 unid." },
        { id: "spe-07", nome: "Trouxinha de Camarão",          desc: "Massa harumaki crocante, batidinho de camarão, cream cheese, cebolinha e teriaky.", preco: 20.90, qtd: "4 unid." },
        { id: "spe-08", nome: "Harumaki Salmão",               desc: "Massa harumaki crocante, patê de salmão, cebolinha, cream cheese.", preco: 16.90, qtd: "1 unid." },
        { id: "spe-09", nome: "Harumaki Camarão",              desc: "Massa harumaki crocante, camarão refogado, cebolinha, cream cheese.", preco: 15.90, qtd: "1 unid." },
        { id: "spe-10", nome: "Harumaki Doce (Chocolate)",     desc: "Massa harumaki crocante e chocolate.", preco: 12.00, qtd: "1 unid." },
        { id: "spe-11", nome: "Harumaki Doce (Doce de Leite)", desc: "Massa harumaki crocante e doce de leite.", preco: 12.00, qtd: "1 unid." },
      ]},
    ];
  
    // Índice: id do item → item + categoria
    const MENU_INDEX = (() => {
      const idx = {};
      MENU.forEach(cat => cat.itens.forEach(it => {
        idx[it.id] = { ...it, categoriaId: cat.id, categoriaNome: cat.nome };
      }));
      return idx;
    })();
  
    /* =============================================================
       3) STORAGE — localStorage com prefixo e proteção
       ============================================================= */
    const PREFIX = "hajime:";
    const Store = {
      get(k, fb = null) { try { const r = localStorage.getItem(PREFIX + k); return r ? JSON.parse(r) : fb; } catch { return fb; } },
      set(k, v)         { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch { return false; } },
      remove(k)         { try { localStorage.removeItem(PREFIX + k); } catch {} },
    };
  
    /* =============================================================
       4) FORMATAÇÃO
       ============================================================= */
    const brl = v => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const telFmt = v => {
      const d = String(v).replace(/\D/g, "");
      if (d.length === 11) return d.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
      if (d.length === 10) return d.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
      return v;
    };
  
    /* =============================================================
       5) TOAST — feedback visual
       ============================================================= */
    const toastStack = document.getElementById("toastStack");
    function toast(msg, tipo = "info") {
      const el = document.createElement("div");
      el.className = `toast toast-${tipo}`;
      const ico = tipo === "success" ? "check-circle" : tipo === "error" ? "exclamation-circle" : "info-circle";
      el.innerHTML = `<i class="fas fa-${ico}"></i><span>${msg}</span>`;
      toastStack.appendChild(el);
      requestAnimationFrame(() => el.classList.add("show"));
      setTimeout(() => {
        el.classList.remove("show");
        setTimeout(() => el.remove(), 300);
      }, 3200);
    }
  
    /* =============================================================
       6) CARRINHO — persistência em localStorage
       Item: { uid, id, nome, preco, qtd, obs }
       ============================================================= */
    const CART_KEY = "cart";
  
    const Cart = {
      all() {
        const raw = Store.get(CART_KEY, []);
        return raw.filter(i => MENU_INDEX[i.id]);
      },
      add(id, { qtd = 1, obs = "" } = {}) {
        const prod = MENU_INDEX[id];
        if (!prod) return false;
        const list = this.all();
        const idx = list.findIndex(i => i.id === id && (i.obs || "") === obs);
        if (idx >= 0) list[idx].qtd = Math.min(99, list[idx].qtd + qtd);
        else list.push({
          uid: `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          id, nome: prod.nome, preco: prod.preco, qtd: Math.min(99, qtd), obs
        });
        Store.set(CART_KEY, list);
        emitCart();
        return true;
      },
      setQtd(uid, qtd) {
        const list = this.all();
        const it = list.find(i => i.uid === uid);
        if (!it) return;
        if (qtd <= 0) return this.remove(uid);
        it.qtd = Math.min(99, Math.max(1, qtd));
        Store.set(CART_KEY, list);
        emitCart();
      },
      remove(uid) {
        Store.set(CART_KEY, this.all().filter(i => i.uid !== uid));
        emitCart();
      },
      clear() { Store.remove(CART_KEY); emitCart(); },
      count() { return this.all().reduce((s, i) => s + i.qtd, 0); },
      subtotal() { return this.all().reduce((s, i) => s + i.preco * i.qtd, 0); },
    };
  
    function emitCart() {
      updateCartBadge();
      renderCartDrawer();
      if (!document.getElementById("checkoutView").hidden) {
        renderSummary();
      }
    }
  
    /* =============================================================
       7) RENDER DO CARDÁPIO
       ============================================================= */
    const navList  = document.getElementById("deliveryNavList");
    const menuList = document.getElementById("deliveryMenuList");
    const emptyBox = document.getElementById("deliveryEmpty");
  
    function renderMenu(filtro = "") {
      const termo = filtro.trim().toLowerCase();
      navList.innerHTML = "";
      menuList.innerHTML = "";
      let totalVisivel = 0;
  
      MENU.forEach(cat => {
        const itensFiltrados = cat.itens.filter(it => {
          if (!termo) return true;
          return it.nome.toLowerCase().includes(termo) || it.desc.toLowerCase().includes(termo);
        });
        if (!itensFiltrados.length) return;
        totalVisivel += itensFiltrados.length;
  
        const catId = cat.id;
  
        // Link de navegação
        const li = document.createElement("li");
        li.innerHTML = `<a href="#${catId}" class="menu-nav-link" data-cat="${catId}">${cat.nome}</a>`;
        navList.appendChild(li);
  
        // Seção
        const section = document.createElement("section");
        section.id = catId;
        section.className = "menu-category-section";
  
        let html = `<h2 class="category-title">${cat.nome}</h2><div class="category-items">`;
        itensFiltrados.forEach(it => {
          html += `
            <div class="menu-item-card" data-item-id="${it.id}">
              <div class="menu-item-card-info">
                <div class="menu-item-name-line">
                  <span class="item-name">${it.nome}</span>
                  ${it.destaque ? '<span class="item-badge"><i class="fas fa-star"></i> Destaque</span>' : ""}
                  ${it.qtd ? `<span class="item-qty">(${it.qtd})</span>` : ""}
                </div>
                <p class="item-desc">${it.desc}</p>
              </div>
              <div class="menu-item-card-action">
                <span class="item-price">${brl(it.preco)}</span>
                <button type="button" class="btn-add-item" data-add="${it.id}" aria-label="Adicionar ${it.nome}">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
            </div>
          `;
        });
        html += "</div>";
        section.innerHTML = html;
        menuList.appendChild(section);
      });
  
      emptyBox.hidden = totalVisivel > 0;
      bindNavScroll();
    }
  
    function bindNavScroll() {
      const links = navList.querySelectorAll(".menu-nav-link");
      const sections = menuList.querySelectorAll(".menu-category-section");
      const sticky = document.querySelector(".delivery-nav-sticky");
  
      links.forEach(link => {
        link.addEventListener("click", e => {
          e.preventDefault();
          const target = document.querySelector(link.getAttribute("href"));
          if (!target) return;
          const offset = sticky.offsetHeight + 20;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: "smooth" });
        });
      });
  
      if (!window.__scrollSpyBound) {
        window.__scrollSpyBound = true;
        window.addEventListener("scroll", () => {
          const pos = window.scrollY + sticky.offsetHeight + 100;
          let current = "";
          sections.forEach(s => { if (pos >= s.offsetTop) current = s.id; });
          links.forEach(l => {
            l.classList.toggle("active", l.getAttribute("href") === `#${current}`);
          });
        }, { passive: true });
      }
    }
  
    /* =============================================================
       8) MODAL DE PRODUTO
       ============================================================= */
    const productModal = document.getElementById("productModal");
    const pmTitle   = document.getElementById("pmTitle");
    const pmCategory= document.getElementById("pmCategory");
    const pmDesc    = document.getElementById("pmDesc");
    const pmQty     = document.getElementById("pmQty");
    const pmObs     = document.getElementById("pmObs");
    const pmQtd     = document.getElementById("pmQtd");
    const pmTotal   = document.getElementById("pmTotal");
    let pmCurrent   = null;
  
    function openProductModal(id) {
      const prod = MENU_INDEX[id];
      if (!prod) return;
      pmCurrent = prod;
      pmTitle.textContent    = prod.nome;
      pmCategory.textContent = prod.categoriaNome;
      pmDesc.textContent     = prod.desc;
      pmQty.textContent      = prod.qtd ? `Porção: ${prod.qtd}` : "";
      pmObs.value            = "";
      pmQtd.value            = 1;
      updatePmTotal();
      productModal.setAttribute("aria-hidden", "false");
      productModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeProductModal() {
      productModal.classList.remove("open");
      productModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      pmCurrent = null;
    }
    function updatePmTotal() {
      if (!pmCurrent) return;
      const q = Math.max(1, parseInt(pmQtd.value) || 1);
      pmTotal.textContent = brl(pmCurrent.preco * q);
    }
  
    document.getElementById("pmClose").addEventListener("click", closeProductModal);
    document.getElementById("pmOverlay").addEventListener("click", closeProductModal);
    document.getElementById("pmMinus").addEventListener("click", () => {
      pmQtd.value = Math.max(1, (parseInt(pmQtd.value) || 1) - 1); updatePmTotal();
    });
    document.getElementById("pmPlus").addEventListener("click", () => {
      pmQtd.value = Math.min(99, (parseInt(pmQtd.value) || 1) + 1); updatePmTotal();
    });
    pmQtd.addEventListener("input", updatePmTotal);
    document.getElementById("pmAdd").addEventListener("click", () => {
      if (!pmCurrent) return;
      const qtd = Math.max(1, parseInt(pmQtd.value) || 1);
      const obs = pmObs.value.trim();
      Cart.add(pmCurrent.id, { qtd, obs });
      toast(`${pmCurrent.nome} adicionado ao carrinho`, "success");
      closeProductModal();
    });
  
    /* =============================================================
       9) DRAWER DO CARRINHO
       ============================================================= */
    const cartDrawer   = document.getElementById("cartDrawer");
    const cartOverlay  = document.getElementById("cartOverlay");
    const cartItemsEl  = document.getElementById("cartItems");
    const cartEmptyEl  = document.getElementById("cartEmpty");
    const cartFooterEl = document.getElementById("cartFooter");
    const cartBadge    = document.getElementById("cartBadge");
    const cartSubtotal = document.getElementById("cartSubtotal");
  
    function openCartDrawer() {
      cartDrawer.classList.add("open");
      cartDrawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderCartDrawer();
    }
    function closeCartDrawer() {
      cartDrawer.classList.remove("open");
      cartDrawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  
    function updateCartBadge() {
      const c = Cart.count();
      cartBadge.textContent = c;
      cartBadge.hidden = c === 0;
    }
  
    function renderCartDrawer() {
      const list = Cart.all();
      if (!list.length) {
        cartItemsEl.innerHTML = "";
        cartItemsEl.style.display = "none";
        cartEmptyEl.style.display = "flex";
        cartFooterEl.hidden = true;
        return;
      }
      cartItemsEl.style.display = "flex";
      cartEmptyEl.style.display = "none";
      cartFooterEl.hidden = false;
  
      cartItemsEl.innerHTML = list.map(it => `
        <div class="cart-item" data-uid="${it.uid}">
          <div class="cart-item-info">
            <div class="cart-item-name">${it.nome}</div>
            ${it.obs ? `<div class="cart-item-obs"><i class="fas fa-comment-dots"></i> ${escapeHtml(it.obs)}</div>` : ""}
            <div class="cart-item-price">${brl(it.preco)} <span>×</span> ${it.qtd} = <strong>${brl(it.preco * it.qtd)}</strong></div>
          </div>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button type="button" class="qty-btn" data-act="minus" data-uid="${it.uid}" aria-label="Diminuir">
                <i class="fas fa-minus"></i>
              </button>
              <span class="qty-value">${it.qtd}</span>
              <button type="button" class="qty-btn" data-act="plus" data-uid="${it.uid}" aria-label="Aumentar">
                <i class="fas fa-plus"></i>
              </button>
            </div>
            <button type="button" class="cart-remove" data-act="remove" data-uid="${it.uid}" aria-label="Remover">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      `).join("");
  
      cartSubtotal.textContent = brl(Cart.subtotal());
    }
  
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
    }
  
    // Delegação no carrinho
    cartItemsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const uid = btn.dataset.uid;
      const act = btn.dataset.act;
      const item = Cart.all().find(i => i.uid === uid);
      if (!item) return;
      if (act === "minus")  Cart.setQtd(uid, item.qtd - 1);
      if (act === "plus")   Cart.setQtd(uid, item.qtd + 1);
      if (act === "remove") Cart.remove(uid);
    });
  
    // Delegação na lista do cardápio — botão "+"
    menuList.addEventListener("click", e => {
      const btn = e.target.closest("[data-add]");
      if (btn) {
        openProductModal(btn.dataset.add);
      }
    });
  
    // Botões de UI
    document.getElementById("btnAbrirCarrinho").addEventListener("click", openCartDrawer);
    document.getElementById("btnFecharCarrinho").addEventListener("click", closeCartDrawer);
    cartOverlay.addEventListener("click", closeCartDrawer);
    document.getElementById("btnContinuarComprando").addEventListener("click", closeCartDrawer);
  
    /* =============================================================
       10) BUSCA
       ============================================================= */
    const inputBusca = document.getElementById("inputBusca");
    const btnLimparBusca = document.getElementById("btnLimparBusca");
    let buscaTimer;
  
    inputBusca.addEventListener("input", () => {
      clearTimeout(buscaTimer);
      btnLimparBusca.hidden = !inputBusca.value;
      buscaTimer = setTimeout(() => renderMenu(inputBusca.value), 180);
    });
    btnLimparBusca.addEventListener("click", () => {
      inputBusca.value = "";
      btnLimparBusca.hidden = true;
      renderMenu("");
      inputBusca.focus();
    });
  
    /* =============================================================
       11) CHECKOUT — navegação entre telas
       ============================================================= */
    const deliveryMain   = document.querySelector(".delivery-main");
    const checkoutView   = document.getElementById("checkoutView");
    const deliveryFooter = document.querySelector(".main-footer");
  
    function showCheckout() {
      if (!Cart.all().length) {
        toast("Adicione produtos antes de finalizar.", "error");
        return;
      }
      closeCartDrawer();
      deliveryMain.hidden = true;
      deliveryFooter.hidden = true;
      checkoutView.hidden = false;
      checkoutView.setAttribute("aria-hidden", "false");
      window.scrollTo({ top: 0, behavior: "instant" });
      renderSummary();
      preencherBairros();
    }
  
    function showCardapio() {
      checkoutView.hidden = true;
      checkoutView.setAttribute("aria-hidden", "true");
      deliveryMain.hidden = false;
      deliveryFooter.hidden = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  
    document.getElementById("btnIrCheckout").addEventListener("click", showCheckout);
    document.getElementById("btnVoltarCardapio").addEventListener("click", showCardapio);
  
    /* =============================================================
       12) PREENCHER SELECT DE BAIRROS
       ============================================================= */
    function preencherBairros() {
      const sel = document.getElementById("enderecoBairro");
      if (sel.dataset.filled) return;
      sel.dataset.filled = "1";
      Object.keys(CONFIG.taxasBairro).sort().forEach(b => {
        const opt = document.createElement("option");
        opt.value = b;
        opt.textContent = `${b} — ${brl(CONFIG.taxasBairro[b])}`;
        sel.appendChild(opt);
      });
    }
  
    /* =============================================================
       13) RESUMO DO CHECKOUT + CÁLCULO
       ============================================================= */
    let cupomAplicado = null;
  
    function getModalidade() {
      return document.querySelector('input[name="modalidade"]:checked').value;
    }
    function getBairro() {
      return document.getElementById("enderecoBairro").value;
    }
  
    function calcTotais() {
      const subtotal = Cart.subtotal();
      const modalidade = getModalidade();
      const bairro = getBairro();
      let taxaEntrega = 0;
      if (modalidade === "entrega" && bairro && CONFIG.taxasBairro[bairro] != null) {
        taxaEntrega = CONFIG.taxasBairro[bairro];
      }
      const servico = +(subtotal * CONFIG.taxaServicoPct / 100).toFixed(2);
  
      let desconto = 0;
      if (cupomAplicado) {
        if (cupomAplicado.tipo === "pct")  desconto = +(subtotal * cupomAplicado.valor / 100).toFixed(2);
        if (cupomAplicado.tipo === "fixo") desconto = Math.min(cupomAplicado.valor, subtotal);
      }
  
      const total = +(subtotal + taxaEntrega + servico - desconto).toFixed(2);
      return { subtotal, taxaEntrega, servico, desconto, total, modalidade };
    }
  
    function renderSummary() {
      const box = document.getElementById("summaryItems");
      const list = Cart.all();
      if (!list.length) {
        box.innerHTML = `<p class="summary-empty">Carrinho vazio.</p>`;
      } else {
        box.innerHTML = list.map(it => `
          <div class="summary-item">
            <span class="summary-item-qtd">${it.qtd}×</span>
            <span class="summary-item-nome">${escapeHtml(it.nome)}${it.obs ? `<small> — ${escapeHtml(it.obs)}</small>` : ""}</span>
            <strong>${brl(it.preco * it.qtd)}</strong>
          </div>
        `).join("");
      }
  
      const t = calcTotais();
      document.getElementById("sumSubtotal").textContent = brl(t.subtotal);
      document.getElementById("sumTaxa").textContent     = t.modalidade === "retirada" ? "Retirada" : (t.taxaEntrega ? brl(t.taxaEntrega) : "—");
      document.getElementById("sumServico").textContent  = brl(t.servico);
      document.getElementById("sumTotal").textContent    = brl(t.total);
  
      // Habilita o botão se houver itens no carrinho
      document.getElementById("btnFinalizar").disabled = !list.length;
    }
  
    /* =============================================================
       14) MODALIDADE + CUPOM + TROCO
       ============================================================= */
    document.querySelectorAll('input[name="modalidade"]').forEach(r => {
      r.addEventListener("change", () => {
        const entrega = getModalidade() === "entrega";
        document.getElementById("fsEndereco").style.display = entrega ? "" : "none";
        renderSummary();
      });
    });
  
    document.getElementById("enderecoBairro").addEventListener("change", renderSummary);
  
    document.getElementById("btnAplicarCupom").addEventListener("click", () => {
      const code = document.getElementById("cupomInput").value.trim().toUpperCase();
      const msg  = document.getElementById("cupomMsg");
      if (!code) { cupomAplicado = null; msg.textContent = ""; renderSummary(); return; }
      const cupom = CONFIG.cupons[code];
      if (!cupom) {
        cupomAplicado = null;
        msg.textContent = "Cupom inválido.";
        msg.className = "cupom-msg cupom-err";
      } else if (Cart.subtotal() < cupom.minimo) {
        cupomAplicado = null;
        msg.textContent = `Cupom válido para pedidos acima de ${brl(cupom.minimo)}.`;
        msg.className = "cupom-msg cupom-err";
      } else {
        cupomAplicado = cupom;
        msg.textContent = `Cupom ${code} aplicado!`;
        msg.className = "cupom-msg cupom-ok";
        toast(`Cupom ${code} aplicado`, "success");
      }
      renderSummary();
    });
  
    // Mostrar campo de troco se dinheiro selecionado
    function renderPagamento() {
      const grid = document.getElementById("pagamentoGrid");
      grid.innerHTML = CONFIG.formasPagamento.map((p, i) => `
        <label class="pagamento-card">
          <input type="radio" name="pagamento" value="${p.id}" ${i === 0 ? "checked" : ""}>
          <span class="pagamento-card-inner">
            <i class="fas ${p.icone}"></i>
            <span>${p.label}</span>
          </span>
        </label>
      `).join("");
      grid.addEventListener("change", e => {
        if (e.target.name === "pagamento") {
          document.getElementById("fsTroco").hidden = e.target.value !== "dinheiro";
        }
      });
    }
  
    /* =============================================================
       15) VALIDAÇÃO
       ============================================================= */
    function limparErros() {
      document.querySelectorAll(".field-error").forEach(e => e.textContent = "");
      document.querySelectorAll(".field input, .field select").forEach(e => e.classList.remove("input-error"));
    }
    function setErr(campo, msg) {
      const el = document.querySelector(`[data-err="${campo}"]`);
      if (el) el.textContent = msg;
    }
    function setErrInput(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add("input-error");
    }
  
    function validarFormulario() {
      limparErros();
      let ok = true;
  
      const nome = document.getElementById("clienteNome").value.trim();
      if (nome.length < 3) { setErr("nome", "Informe seu nome completo."); setErrInput("clienteNome"); ok = false; }
  
      const tel = document.getElementById("clienteTelefone").value.replace(/\D/g, "");
      if (tel.length < 10) { setErr("telefone", "Telefone inválido."); setErrInput("clienteTelefone"); ok = false; }
  
      if (getModalidade() === "entrega") {
        const rua = document.getElementById("enderecoRua").value.trim();
        if (!rua) { setErr("rua", "Informe a rua."); setErrInput("enderecoRua"); ok = false; }
  
        const num = document.getElementById("enderecoNumero").value.trim();
        if (!num) { setErr("numero", "Informe o número."); setErrInput("enderecoNumero"); ok = false; }
  
        const bairro = getBairro();
        if (!bairro) { setErr("bairro", "Selecione o bairro."); setErrInput("enderecoBairro"); ok = false; }
      }
  
      const pag = document.querySelector('input[name="pagamento"]:checked');
      if (!pag) { setErr("pagamento", "Escolha uma forma de pagamento."); ok = false; }
  
      return ok;
    }
  
    /* =============================================================
       16) GERAR ID DO PEDIDO + MENSAGEM WHATSAPP
       ============================================================= */
    function gerarId() {
      const d = new Date();
      const ymd = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;
      const rand = Math.floor(1000 + Math.random() * 9000);
      return `HJ-${ymd}-${rand}`;
    }
  
    function montarMensagem(pedido) {
      const L = [];
      L.push(`*NOVO PEDIDO — ${CONFIG.nome}*`);
      L.push(`Pedido: *${pedido.id}*`);
      L.push(`Data: ${new Date().toLocaleString("pt-BR")}`);
      L.push("");
      L.push(`*Cliente:* ${pedido.cliente.nome}`);
      L.push(`*Telefone:* ${telFmt(pedido.cliente.telefone)}`);
      L.push("");
      L.push(`*Modalidade:* ${pedido.modalidade === "entrega" ? "Entrega" : "Retirada"}`);
  
      if (pedido.modalidade === "entrega") {
        L.push(`*Endereço:* ${pedido.endereco.rua}, ${pedido.endereco.numero}${pedido.endereco.complemento ? " - " + pedido.endereco.complemento : ""}`);
        L.push(`*Bairro:* ${pedido.endereco.bairro}`);
        if (pedido.endereco.referencia) L.push(`*Referência:* ${pedido.endereco.referencia}`);
      }
      L.push("");
      L.push(`*ITENS:*`);
      pedido.itens.forEach(it => {
        L.push(`• ${it.qtd}× ${it.nome} — ${brl(it.preco * it.qtd)}`);
        if (it.obs) L.push(`   _Obs: ${it.obs}_`);
      });
      L.push("");
      L.push(`Subtotal: ${brl(pedido.subtotal)}`);
      if (pedido.taxaEntrega) L.push(`Taxa de entrega: ${brl(pedido.taxaEntrega)}`);
      L.push(`Taxa de serviço (${CONFIG.taxaServicoPct}%): ${brl(pedido.servico)}`);
      if (pedido.desconto) L.push(`Desconto: -${brl(pedido.desconto)}${pedido.cupom ? ` (${pedido.cupom})` : ""}`);
      L.push(`*TOTAL: ${brl(pedido.total)}*`);
      L.push("");
      L.push(`*Pagamento:* ${pedido.pagamentoLabel}`);
      if (pedido.trocoPara) L.push(`*Troco para:* ${brl(pedido.trocoPara)}`);
      if (pedido.obsGeral) { L.push(""); L.push(`*Observações:* ${pedido.obsGeral}`); }
  
      return L.join("\n");
    }
  
    function abrirWhatsApp(msg) {
      const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
    }
  
    /* =============================================================
       17) SUBMIT DO CHECKOUT
       ============================================================= */
    document.getElementById("formCheckout").addEventListener("submit", e => {
      e.preventDefault();
      if (!validarFormulario()) {
        toast("Verifique os campos destacados.", "error");
        return;
      }
      const t = calcTotais();
      const pagChecked = document.querySelector('input[name="pagamento"]:checked');
      const pagLabel = CONFIG.formasPagamento.find(p => p.id === pagChecked.value)?.label || pagChecked.value;
      const trocoRaw = document.getElementById("trocoPara").value.replace(/[^\d,.-]/g, "").replace(",", ".");
      const troco = pagChecked.value === "dinheiro" && trocoRaw ? parseFloat(trocoRaw) : 0;
  
      const pedido = {
        id: gerarId(),
        criadoEm: new Date().toISOString(),
        cliente: {
          nome: document.getElementById("clienteNome").value.trim(),
          telefone: document.getElementById("clienteTelefone").value.replace(/\D/g, ""),
        },
        modalidade: getModalidade(),
        endereco: {
          rua: document.getElementById("enderecoRua").value.trim(),
          numero: document.getElementById("enderecoNumero").value.trim(),
          complemento: document.getElementById("enderecoComplemento").value.trim(),
          bairro: getBairro(),
          referencia: document.getElementById("enderecoReferencia").value.trim(),
        },
        itens: Cart.all().map(i => ({ id: i.id, nome: i.nome, preco: i.preco, qtd: i.qtd, obs: i.obs })),
        subtotal: t.subtotal,
        taxaEntrega: t.taxaEntrega,
        servico: t.servico,
        desconto: t.desconto,
        cupom: cupomAplicado ? document.getElementById("cupomInput").value.trim().toUpperCase() : "",
        total: t.total,
        pagamento: pagChecked.value,
        pagamentoLabel: pagLabel,
        trocoPara: troco,
        obsGeral: document.getElementById("obsGeral").value.trim(),
        status: "aguardando",
      };
  
      const msg = montarMensagem(pedido);
      abrirWhatsApp(msg);
  
      // Guarda histórico local (último pedido)
      Store.set("ultimoPedido", pedido);
  
      // Limpa carrinho e cupom
      Cart.clear();
      cupomAplicado = null;
      
      // Limpa o formulário
      document.getElementById("formCheckout").reset();
      document.getElementById("cupomInput").value = "";
      document.getElementById("cupomMsg").textContent = "";
  
      // Volta para o cardápio e avisa o cliente
      showCardapio(); 
      toast("Pedido enviado! Finalize no WhatsApp.", "success");
    });
  
    /* =============================================================
       18) STATUS ABERTO/FECHADO
       ============================================================= */
    function atualizarStatus() {
      const el = document.getElementById("estabStatus");
      if (!el) return;
      const txt = el.querySelector(".status-text");
      const now = new Date();
      const dia = now.getDay();
      const h = CONFIG.horarios[dia];
      if (!h) {
        el.className = "estab-status fechado";
        txt.textContent = "Fechado hoje";
        return;
      }
      const [ah, am] = h.abre.split(":").map(Number);
      const [fh, fm] = h.fecha.split(":").map(Number);
      const minutos = now.getHours() * 60 + now.getMinutes();
      const abreMin = ah * 60 + am;
      const fechaMin = fh * 60 + fm;
      if (minutos >= abreMin && minutos < fechaMin) {
        el.className = "estab-status aberto";
        txt.textContent = `Aberto até ${h.fecha}`;
      } else if (minutos < abreMin) {
        el.className = "estab-status fechado";
        txt.textContent = `Abre às ${h.abre}`;
      } else {
        el.className = "estab-status fechado";
        txt.textContent = "Fechado";
      }
    }
  
    /* =============================================================
       19) BOOT
       ============================================================= */
    function init() {
      renderMenu("");
      renderCartDrawer();
      updateCartBadge();
      renderPagamento();
      preencherBairros();
      atualizarStatus();
      setInterval(atualizarStatus, 60000);
  
      document.getElementById("infoTempo").textContent =
        `${CONFIG.tempoEntregaMin}–${CONFIG.tempoEntregaMax} min`;
  
      // Máscara de telefone
      const tel = document.getElementById("clienteTelefone");
      tel.addEventListener("input", () => {
        let v = tel.value.replace(/\D/g, "").slice(0, 11);
        if (v.length > 6) v = v.replace(/(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
        else if (v.length > 2) v = v.replace(/(\d{2})(\d{0,5}).*/, "($1) $2");
        tel.value = v;
      });
  
      // Mostra toast se há pedido anterior
      const ultimo = Store.get("ultimoPedido");
      if (ultimo) {
        console.info("Último pedido:", ultimo.id);
      }
    }
  
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  
  })();