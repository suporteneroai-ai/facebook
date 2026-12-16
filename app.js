/* ============================================================
   META FOR BUSINESS — LANDING PAGE
   ============================================================ */

(function () {
  'use strict';

  if (!document.body.classList.contains('landing-page')) return;

  /* ---------- Mega menus da navegação principal ---------- */
  const nav = document.querySelector('.gbm-nav');
  const menu = document.querySelector('.gbm-mega-menu');
  const menuContent = menu?.querySelector('.gbm-mega-menu-inner');
  const menuButtons = [...document.querySelectorAll('.gbm-nav-links [data-menu]')];
  let menuCloseTimer;
  let ignoreFocusOpen = false;
  const menuGroups = {
    comecar: [
      ['Alcançar suas metas', 'Gerar reconhecimento', 'Alcançar novos clientes', 'Aumentar as vendas', 'Monetizar seu conteúdo', 'Mensagens para empresas'],
      ['Começar com ferramentas comerciais', 'Página do Facebook', 'Meta Business Suite', 'Lojas', 'Gerenciador de Anúncios', 'Meta One', 'Muse for Small Business'],
      ['Explorar apps', 'Facebook', 'Instagram', 'Messenger', 'WhatsApp']
    ],
    anunciar: [
      ['Explorar os anúncios da Meta', 'Introdução à publicidade', 'Desempenho do anúncio', 'Anúncios do Facebook', 'Anúncios do Instagram', 'Especificações para anúncios', 'Inspiração'],
      ['Soluções', 'Central de Insights para o Fim de Ano', 'Pontuação de oportunidade', 'Meta Advantage+', 'Central de Sucesso para Agências', 'Ferramentas de IA para empresas', 'Fazer uma parceria com criadores de conteúdo'],
      ['Criar um anúncio', 'Acessar o Gerenciador de Anúncios']
    ],
    aprender: [
      ['Começar um curso', 'Aulas grátis', 'Certificação da Meta'],
      ['Descobrir mais insights', 'Notícias de negócios', 'Estudos de caso', 'Recursos de marketing'],
      []
    ],
    suporte: [
      ['Pesquisar soluções', 'Central de Ajuda para Empresas', 'Obter suporte'],
      ['Ver tópicos de ajuda populares', 'Gerenciar contas', 'Publicar conteúdo', 'Publicidade', 'Vender produtos', 'Monetizar conteúdo'],
      ['Trabalhar com especialistas', 'Parceiros de Negócios da Meta']
    ]
  };

  function closeMenu({ restoreFocus = false } = {}) {
    if (!menu || menu.hidden) return;
    window.clearTimeout(menuCloseTimer);
    menu.classList.remove('is-open');
    menuButtons.forEach((button) => button.setAttribute('aria-expanded', 'false'));
    if (restoreFocus) {
      ignoreFocusOpen = true;
      menuButtons.find((button) => button.dataset.menu === menu.dataset.active)?.focus();
      window.setTimeout(() => { ignoreFocusOpen = false; }, 0);
    }
    menuCloseTimer = window.setTimeout(() => { menu.hidden = true; }, 340);
  }

  function openMenu(button) {
    if (!menu || !menuContent) return;
    window.clearTimeout(menuCloseTimer);
    const groups = menuGroups[button.dataset.menu];
    if (!groups) return;
    menu.dataset.active = button.dataset.menu;
    menuContent.replaceChildren(...groups.map(([heading, ...links]) => {
      const column = document.createElement('section');
      column.className = 'gbm-mega-column';
      const title = document.createElement('h2');
      title.className = 'gbm-mega-heading';
      title.textContent = heading;
      column.append(title);
      links.forEach((label) => {
        const link = document.createElement('a');
        link.className = 'gbm-mega-link';
        link.href = '#';
        link.textContent = label;
        column.append(link);
      });
      return column;
    }));
    const wasHidden = menu.hidden;
    menu.hidden = false;
    menuButtons.forEach((item) => item.setAttribute('aria-expanded', String(item === button)));
    if (wasHidden) {
      menu.classList.remove('is-open');
      window.requestAnimationFrame(() => menu.classList.add('is-open'));
    } else {
      menu.classList.add('is-open');
    }
  }

  menuButtons.forEach((button) => {
    button.addEventListener('pointerenter', () => openMenu(button));
    button.addEventListener('focus', () => { if (!ignoreFocusOpen) openMenu(button); });
    button.addEventListener('click', () => openMenu(button));
  });
  menu?.addEventListener('pointerleave', (event) => {
    if (!nav?.contains(event.relatedTarget)) closeMenu();
  });
  nav?.addEventListener('pointerleave', () => closeMenu());
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu({ restoreFocus: true });
  });

  /* ---------- Alternar o menu de idiomas / país (visual) ---------- */
  const combobox = document.querySelector('.gbm-combobox');
  if (combobox) {
    combobox.addEventListener('click', () => {
      const expanded = combobox.getAttribute('aria-expanded') === 'true';
      combobox.setAttribute('aria-expanded', String(!expanded));
    });
  }

  /* ---------- Newsletter (evita envio real) ---------- */
  const form = document.querySelector('.gbm-newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => e.preventDefault());
  }
})();
