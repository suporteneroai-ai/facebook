(function () {
  'use strict';

  const layer = document.querySelector('[data-portfolio-modal]');
  const form = document.querySelector('[data-portfolio-form]');
  const success = document.querySelector('[data-portfolio-success]');
  const error = document.querySelector('[data-form-error]');
  if (!layer || !form || !success) return;

  const search = new URLSearchParams(window.location.search);
  const shouldOpen = search.get('create_business_portfolio_for_bm') === '1';
  const closeModal = () => {
    layer.hidden = true;
    document.body.classList.remove('portfolio-modal-open');
    window.history.replaceState({ ...window.history.state, portfolioModalDismissed: true }, document.title);
  };

  if (shouldOpen && !window.history.state?.portfolioModalDismissed) {
    layer.hidden = false;
    document.body.classList.add('portfolio-modal-open');
    layer.querySelector('.portfolio-modal').focus();
  }

  document.querySelector('.portfolio-modal-close')?.addEventListener('click', closeModal);
  document.querySelector('[data-close-success]')?.addEventListener('click', closeModal);
  layer.addEventListener('click', (event) => {
    if (event.target === layer) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !layer.hidden) closeModal();
    if (event.key === 'Tab' && !layer.hidden) {
      const controls = [...layer.querySelectorAll('button:not([disabled]), input:not([disabled])')];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === layer.querySelector('.portfolio-modal'))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.hidden = true;
    const fields = new FormData(form);
    const company = String(fields.get('company') || '').trim();
    const contact = String(fields.get('contact') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const allowedName = /^[\p{L}\p{N} '&.,()\-]+$/u;

    if (!allowedName.test(company)) {
      error.textContent = 'Use o nome público da empresa e remova caracteres especiais.';
      error.hidden = false;
      form.elements.company.focus();
      return;
    }
    if (!contact || !email) {
      error.textContent = 'Preencha seu nome e email comercial para continuar.';
      error.hidden = false;
      return;
    }

    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      const portfolio = await window.LocalPortfolios.create(company, contact, email);
      window.location.href = '/latest/settings/business_info?business_id=' + encodeURIComponent(portfolio.id);
    } catch (failure) {
      error.textContent = 'Não foi possível salvar o portfólio neste navegador. Verifique o armazenamento local e tente novamente.';
      error.hidden = false;
      submit.disabled = false;
    }
  });

  document.querySelectorAll('[data-login-option]').forEach((button) => {
    button.addEventListener('click', () => {
      let message = 'O login externo não está conectado nesta demonstração local.';
      if (button.dataset.loginOption === 'create-account') message = 'A criação de conta Meta não está conectada nesta demonstração local.';
      if (button.dataset.loginOption === 'managed-account') message = 'O login com Conta Meta gerenciada não está conectado nesta demonstração local.';
      showLoginMessage(message);
    });
  });

  document.querySelectorAll('.business-footer a').forEach((link) => {
    link.addEventListener('click', (event) => event.preventDefault());
  });

  let messageTimer;
  function showLoginMessage(message) {
    let toast = document.querySelector('.login-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'login-toast';
      toast.setAttribute('role', 'status');
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(messageTimer);
    messageTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }
})();
