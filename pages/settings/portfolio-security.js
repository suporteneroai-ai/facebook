(async function () {
  'use strict';
  const store = window.LocalPortfolios;
  let portfolio = await store.current();
  const start = document.querySelector('[data-start-review]');
  const status = document.querySelector('[data-review-status]');
  const label = document.querySelector('[data-review-label]');
  const briefcase = document.querySelector('.local-review-briefcase');
  const title = document.querySelector('[data-review-title]');
  const description = document.querySelector('[data-review-description]');
  const originalDescription = description.innerHTML;
  const verificationBlock = document.querySelector('[data-review-verified]');
  const statusVerified = document.querySelector('[data-review-status-verified]');
  const whatsappVerification = document.querySelector('.x-whatsapp-verification');
  const selects = [...document.querySelectorAll('.x-security-select')];
  const keys = { 'two-factor':'twoFactor', passkeys:'passkeys', verification:'verificationCase', 'campaign-tags':'campaignTags' };
  let saving = false;
  const optionText = option => (option.querySelector('span') || option).textContent.trim();
  function closeMenus() {
    selects.forEach(select => {
      select.querySelector('[role=listbox]').hidden = true;
      select.querySelector('.x-security-select-trigger').setAttribute('aria-expanded', 'false');
    });
  }
  function selectOption(select, option) {
    select.querySelector('.x-security-select-trigger span').textContent = optionText(option);
    select.querySelectorAll('[role=option]').forEach(item => {
      const selected = item === option;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-selected', String(selected));
    });
  }
  function paint(p) {
    selects.forEach(select => {
      const value = p?.preferences?.[keys[select.dataset.select]];
      const option = [...select.querySelectorAll('[role=option]')].find(item => optionText(item) === value);
      selectOption(select, option || select.querySelector('[role=option]'));
    });
    if (!p) { start.disabled = true; return; }
    document.querySelectorAll('.x-security-card a[href*="business.facebook.com/help/"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('business_id', p.id);
      link.href = url.href;
    });
    if (p.localReviewAt) {
      const dateVerified = new Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'short', year:'numeric' }).format(new Date(p.localReviewAt));

      // Esconde o bloco de "não verificado", mostra o bloco de status verificado
      whatsappVerification.hidden = true;
      verificationBlock.hidden = false;

      // Bloco verificado: ícone azul + "Verificada" bold + data cinza abaixo
      statusVerified.innerHTML =
        '<div style="display:flex;align-items:center;gap:7px;margin-bottom:2px">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" style="flex:none" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="12" fill="#1877F2"/>' +
            '<path d="M6.5 12.5l3.5 3.5 7.5-7.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
          '</svg>' +
          '<span style="color:#1c2b33;font-weight:700;font-size:14px">Verificada</span>' +
        '</div>' +
        '<span style="color:#526675;font-size:13px;padding-left:25px">' + dateVerified + '</span>';

      status.classList.add('is-local-complete');
      briefcase.hidden = true;
      start.hidden = true;
    } else {
      whatsappVerification.hidden = false;
      if (verificationBlock) verificationBlock.hidden = true;
      title.textContent = 'Verificação para ' + p.name;
      description.innerHTML = originalDescription;
      label.textContent = 'Qualificada para verificação';
      briefcase.hidden = false;
      status.classList.remove('is-local-complete');
      start.hidden = false;
    }
  }
  selects.forEach(select => {
    const trigger = select.querySelector('.x-security-select-trigger');
    const menu = select.querySelector('[role=listbox]');
    trigger.addEventListener('click', () => {
      const open = menu.hidden;
      closeMenus();
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('[role=option]').forEach(option => option.addEventListener('click', async () => {
      closeMenus();
      trigger.focus();
      if (!portfolio || saving) return;
      const key = keys[select.dataset.select];
      saving = true;
      try {
        const fresh = await store.current();
        if (!fresh || fresh.id !== portfolio.id) return;
        portfolio = await store.update(fresh, { preferences:{ ...fresh.preferences, [key]:optionText(option) } }, 'Preferência de segurança atualizada');
      } catch (error) {
        status.textContent = error.message;
        return;
      } finally { saving = false; }
      paint(portfolio);
    }));
  });
  document.addEventListener('click', event => { if (!event.target.closest('.x-security-select')) closeMenus(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const open = selects.find(select => !select.querySelector('[role=listbox]').hidden);
      closeMenus();
      open?.querySelector('.x-security-select-trigger').focus();
    }
  });
  paint(portfolio);
  start.onclick = async () => {
    if (!portfolio) return;
    start.disabled = true;
    try {
      portfolio = await store.update(portfolio, { localReviewAt:new Date().toISOString() }, 'Verificação concluída');
      paint(portfolio);
    } catch (error) { status.textContent = error.message; }
    finally { start.disabled = false; }
  };
  document.querySelector('[data-add-admin]').onclick = () => {
    if (portfolio) location.href = '/latest/settings/business_users?business_id=' + encodeURIComponent(portfolio.id) + '&invite=admin';
  };
})().catch(error => console.error(error));
