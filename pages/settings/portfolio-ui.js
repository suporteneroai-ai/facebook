(function () {
  'use strict';
  const store = window.LocalPortfolios;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const pencil = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.8 4.2 3 3M4 16l3.3-.7 9-9a1.4 1.4 0 0 0-2-2l-9 9L4 16Z"/></svg>';
  const editButton = action => `<button class="x-company-button x-company-edit" type="button" data-local-action="${action}">${pencil}Editar</button>`;
  const externalIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 4h5v5m0-5-7 7M12 10v5H4V7h5"/></svg>';
  const exportIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m-3-3 3 3 3-3M4 13v3h12v-3"/></svg>';
  const verifiedBadge = '<svg class="local-review-badge" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path d="M6.5 12.5l3.5 3.5 7.5-7.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const avatar = p => {
    return `<img src="${escape(store.logo(p))}" alt="">`;
  };
  function showError(error) {
    let note = document.querySelector('.local-portfolio-error');
    if (!note) { note = document.createElement('p'); note.className = 'local-portfolio-error'; note.setAttribute('role', 'alert'); document.body.append(note); }
    note.textContent = error?.message || 'Não foi possível acessar o banco local.';
    setTimeout(() => note.remove(), 6000);
  }
  function assetCount(id) {
    try {
      const accounts = JSON.parse(localStorage.getItem('backup.whatsappAccounts.' + id) || '[]');
      return Array.isArray(accounts) ? accounts.length : 0;
    } catch { return 0; }
  }
  let active;
  let showSharingSettings = false;
  function unavailable(id) {
    const url = new URL('/pages/settings/unavailable.html', location.origin);
    if (id) url.searchParams.set('business_id', id);
    location.replace(url.href);
  }
  function updateHeader(p) {
    document.querySelectorAll('[data-br-business-name]').forEach(el => { el.textContent = p?.name || 'Selecionar portfólio'; });
    document.querySelectorAll('.br-business-icon, .x-workspace-icon').forEach(el => {
      el.innerHTML = avatar(p || { name: '?', color: '#dce3e8' }); el.classList.add('local-avatar');
    });
    document.querySelectorAll('.x-workspace-header > div > strong').forEach(el => { el.textContent = p?.name || 'Nenhum portfólio local'; });
    document.querySelectorAll('a[href*="/latest/settings/"], a[href*="/latest/billing_hub/"]').forEach(link => {
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (p) url.searchParams.set('business_id', p.id);
      else url.searchParams.delete('business_id');
      link.href = url.pathname + url.search + url.hash;
    });
  }
  async function selector(popover) {
    closeSelector(popover);
    const rail = popover.closest('.br-rail');
    const trigger = rail.querySelector('[data-br-action="business"]');
    const controller = new AbortController();
    popover._selectorController = controller;
    const shade = document.createElement('div'); shade.className = 'local-selector-shade';
    rail.insertBefore(shade, popover);
    shade.onclick = () => trigger.click();
    trigger.setAttribute('aria-expanded', 'true');
    popover.classList.add('local-selector-open');
    function position() {
      const rect = trigger.getBoundingClientRect();
      const top = Math.min(rect.bottom + 4, Math.max(8, window.innerHeight - 220));
      popover.style.top = top + 'px';
      popover.style.maxHeight = Math.max(120, window.innerHeight - top - 8) + 'px';
    }
    position(); window.addEventListener('resize', position, { signal: controller.signal });
    const records = await store.list();
    if (controller.signal.aborted || popover.hidden) return;
    popover.replaceChildren();
    const search = document.createElement('input'); search.type = 'search'; search.placeholder = 'Procurar um portfólio empresarial'; search.setAttribute('aria-label', 'Pesquisar portfólio');
    const searchBox = document.createElement('label'); searchBox.className = 'local-selector-search';
    searchBox.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>'; searchBox.append(search);
    const title = document.createElement('p'); title.className = 'local-selector-title'; title.innerHTML = 'Portfólios empresariais <span class="local-selector-info" title="Portfólios disponíveis nesta conta">i</span>';
    const list = document.createElement('div'); list.className = 'local-selector-list';
    popover.append(searchBox, title, list);
    async function go(p) {
      try {
        await store.select(p.id);
        const url = new URL(location.href);
        url.searchParams.set('business_id', p.id);
        if (url.searchParams.has('global_scope_id')) url.searchParams.set('global_scope_id', p.id);
        location.href = url.href;
      } catch (e) { showError(e); }
    }
    function renderChoices() {
      document.querySelectorAll('.local-gear-tooltip').forEach(tip => tip.remove());
      const query = search.value.trim().toLocaleLowerCase('pt-BR'); list.replaceChildren();
      const filtered = records.filter(p => (p.name + ' ' + p.id).toLocaleLowerCase('pt-BR').includes(query));
      for (const p of filtered) {
        const row = document.createElement('div'); row.className = 'local-selector-row' + (active?.id === p.id ? ' is-selected' : '');
        const button = document.createElement('button'); button.type = 'button'; button.className = 'local-portfolio-choice'; button.setAttribute('aria-pressed', String(active?.id === p.id));
        const count = assetCount(p.id);
        button.innerHTML = `<span class="local-choice-radio"></span><span class="local-avatar">${avatar(p)}</span><span class="local-choice-name">${escape(p.name)}<small>${count} ${count === 1 ? 'ativo' : 'ativos'} de negócios</small></span>`;
        button.onclick = () => go(p);
        const gear = document.createElement('button'); gear.type = 'button'; gear.className = 'local-choice-settings'; gear.setAttribute('aria-label', 'Configurações de ' + p.name);
        gear.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="M19.4 15a8.5 8.5 0 0 0 .1-2l2-1.5-2-3.5-2.4.7a8 8 0 0 0-1.7-1l-.5-2.4h-4l-.5 2.4a8 8 0 0 0-1.7 1L6.3 8l-2 3.5 2 1.5a8.5 8.5 0 0 0 .1 2l-1.9 1.6 2.1 3.4 2.4-.8a8 8 0 0 0 1.7.9l.6 2.4h4l.5-2.4a8 8 0 0 0 1.7-1l2.4.7 2-3.5z" transform="translate(0 -2)"/></svg>';
        let tip;
        const hideTip = () => { tip?.remove(); tip = null; };
        const showTip = () => {
          hideTip(); const rect = gear.getBoundingClientRect();
          tip = document.createElement('div'); tip.className = 'local-gear-tooltip'; tip.setAttribute('role', 'tooltip'); tip.textContent = 'Configurações da empresa';
          document.body.append(tip);
          tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, rect.right - tip.offsetWidth + 12)) + 'px';
          tip.style.top = Math.max(8, rect.top - tip.offsetHeight - 6) + 'px';
        };
        gear.addEventListener('pointerenter', showTip); gear.addEventListener('pointerleave', hideTip);
        gear.addEventListener('focus', showTip); gear.addEventListener('blur', hideTip);
        controller.signal.addEventListener('abort', hideTip, { once:true });
        gear.onclick = () => { hideTip(); go(p); }; row.append(button, gear); list.append(row);
      }
      if (!filtered.length) { const empty = document.createElement('p'); empty.textContent = 'Nenhum portfólio encontrado.'; list.append(empty); }
    }
    records.sort((a,b) => a.createdAt.localeCompare(b.createdAt)); search.oninput = renderChoices; renderChoices();
    const create = document.createElement('a'); create.textContent = 'Criar portfólio empresarial'; create.href = '/business/loginpage/?login_options%5B0%5D=FB&login_options%5B1%5D=IG&login_options%5B2%5D=SSO&config_ref=biz_login_tool_flavor_mbs&create_business_portfolio_for_bm=1'; popover.append(create);
    search.focus();
  }
  function closeSelector(popover) {
    popover._selectorController?.abort();
    popover.closest('.br-rail')?.querySelector('.local-selector-shade')?.remove();
    popover.closest('.br-rail')?.querySelector('[data-br-action="business"]')?.setAttribute('aria-expanded', 'false');
    popover.classList.remove('local-selector-open'); popover.style.removeProperty('top'); popover.style.removeProperty('max-height');
  }
  window.LocalPortfolioUI = { selector, closeSelector };
  function field(label, name, value, options = {}) {
    const attrs = `${options.required ? ' required' : ''}${options.placeholder ? ` placeholder="${escape(options.placeholder)}"` : ''}`;
    const control = options.choices ? `<select name="${name}"${attrs}>${options.choices.map(v => `<option${v === value ? ' selected' : ''}>${escape(v)}</option>`).join('')}</select>` : `<input name="${name}" type="${options.type || 'text'}" value="${escape(value)}" maxlength="250"${attrs}>`;
    return `<label class="local-field">${escape(label)}${control}</label>`;
  }
  function openDialog(title, body, onSubmit) {
    const dialog = document.createElement('dialog'); dialog.className = 'local-portfolio-dialog';
    dialog.innerHTML = `<form><header><h2>${escape(title)}</h2><button type="button" class="local-close" aria-label="Fechar"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button></header><div class="local-dialog-body">${body}</div><p class="local-form-error" role="alert" hidden></p><footer><button type="button" data-cancel>Cancelar</button><button type="submit" class="local-primary">Guardar</button></footer></form>`;
    document.body.append(dialog);
    const close = () => dialog.close();
    dialog.querySelector('.local-close').onclick = close;
    dialog.querySelector('[data-cancel]').onclick = close;
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    dialog.querySelector('form').addEventListener('submit', async event => {
      event.preventDefault();
      const submit = dialog.querySelector('[type=submit]'); submit.disabled = true;
      try { await onSubmit(new FormData(event.currentTarget), dialog); close(); }
      catch (e) { const error = dialog.querySelector('.local-form-error'); error.textContent = e.message; error.hidden = false; }
      finally { submit.disabled = false; }
    });
    dialog.showModal();
    return dialog;
  }
  async function refresh(p) {
    active = p; updateHeader(p); render(p);
    if (p && location.pathname.startsWith('/latest/settings/')) {
      const url = new URL(location.href);
      if (url.searchParams.get('business_id') !== p.id) {
        url.searchParams.set('business_id', p.id);
        historyReplace(url);
      }
      try {
        const visits = JSON.parse(sessionStorage.getItem('portfolio-page-history') || '[]');
        const href = location.pathname + location.search + location.hash;
        sessionStorage.setItem('portfolio-page-history', JSON.stringify([...visits.filter(item => item !== href), href].slice(-20)));
      } catch {}
    }
  }
  function sharingDialog(p, onSaved) {
    if (document.querySelector('.local-sharing-dialog[open]')) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'local-sharing-dialog';
    dialog.setAttribute('aria-labelledby', 'sharing-title');
    dialog.innerHTML = `<div class="local-sharing-art"><img src="/assets/whatsapp-sharing.svg" alt=""><button type="button" data-sharing-close aria-label="Fechar">×</button></div>
      <div class="local-sharing-copy"><h2 id="sharing-title" tabindex="-1" autofocus>Melhore o desempenho das mensagens de marketing com otimizações</h2>
      <p>Os eventos de mensagens incluem informações sobre mensagens lidas, respostas e status de veiculação. Escolha sua preferência para as opções de otimização.</p>
      <p class="local-sharing-note">Esta preferência é registrada apenas neste painel. Nenhum evento é enviado à Meta.</p>
      <button class="local-sharing-link" type="button" data-sharing-settings>Configurações da empresa</button></div>
      <footer><button type="button" data-sharing-no>Agora não</button><button type="button" class="local-sharing-primary" data-sharing-yes>Ativar o compartilhamento de dados</button></footer>`;
    document.body.append(dialog);
    let saving = false;
    async function choose(enabled, settings = false) {
      if (saving) return;
      saving = true;
      dialog.querySelectorAll('button').forEach(button => { button.disabled = true; });
      try {
        const preferences = { ...p.preferences, sharingPromptSeen:true, cloudEvents:enabled };
        const updated = await store.update(p, { preferences }, 'Preferência de compartilhamento atualizada');
        if (settings) showSharingSettings = true;
        dialog.close(); await onSaved(updated);
        if (settings) document.getElementById('local-data-sharing')?.scrollIntoView({ block:'center' });
      } catch (error) {
        showError(error); saving = false;
        dialog.querySelectorAll('button').forEach(button => { button.disabled = false; });
      }
    }
    dialog.querySelector('[data-sharing-close]').onclick = () => choose(false);
    dialog.querySelector('[data-sharing-no]').onclick = () => choose(false);
    dialog.querySelector('[data-sharing-yes]').onclick = () => choose(true);
    dialog.querySelector('[data-sharing-settings]').onclick = () => choose(false, true);
    dialog.addEventListener('cancel', event => { event.preventDefault(); choose(false); });
    dialog.addEventListener('close', () => dialog.remove(), { once:true });
    dialog.showModal();
  }
  function editProfile(p) {
    let photo = p.photo || '';
    const dialog = openDialog('Editar informações do portfólio empresarial', `<div class="local-photo-edit"><strong>Foto do portfólio empresarial</strong><span class="local-avatar local-photo-preview">${avatar(p)}</span><button type="button" class="local-edit-photo">${pencil}Editar foto do portfólio</button><button type="button" class="local-remove-photo" ${photo ? '' : 'hidden'}>Usar logo padrão</button></div>${field('Nome da empresa', 'name', p.name, { required: true })}${field('Página principal', 'mainPage', p.mainPage, { placeholder: 'Nome ou URL da Página do Facebook' })}`, async data => {
      const name = String(data.get('name')).trim(); if (!name) throw new Error('Informe o nome do negócio.');
      await refresh(await store.update(p, { name, mainPage: String(data.get('mainPage')).trim(), photo }, 'Informações do portfólio editadas'));
    });
    dialog.classList.add('is-profile');
    const submit = dialog.querySelector('[type=submit]'); submit.textContent = 'Salvar';
    const preview = dialog.querySelector('.local-photo-preview');
    const reset = dialog.querySelector('.local-remove-photo');
    const changed = () => {
      const name = dialog.querySelector('[name=name]').value.trim();
      const page = dialog.querySelector('[name=mainPage]').value.trim();
      submit.disabled = !name || (name === p.name && page === (p.mainPage || '') && photo === (p.photo || ''));
    };
    const paint = () => { preview.innerHTML = avatar({ ...p, name: dialog.querySelector('[name=name]').value || p.name, photo }); reset.hidden = !photo; changed(); };
    dialog.querySelector('form').addEventListener('input', paint);
    changed();
    dialog.querySelector('.local-edit-photo').onclick = () => {
      let selectedPhoto = '';
      const photoDialog = openDialog('Alterar foto', '<p>Escolha uma imagem para armazenar neste navegador.</p><div class="local-dropzone"><strong>Arraste e solte uma imagem</strong><button type="button" class="local-file-button">Escolher arquivo</button><input type="file" accept="image/png,image/jpeg,image/webp" hidden><span>PNG, JPEG ou WebP, até 2 MB</span><img class="local-upload-preview" alt="Prévia da foto" hidden></div>', async () => {
        if (!selectedPhoto) throw new Error('Escolha uma imagem.');
        photo = selectedPhoto; paint();
      });
      const zone = photoDialog.querySelector('.local-dropzone');
      const submit = photoDialog.querySelector('[type=submit]'); submit.disabled = true;
      zone.querySelector('button').onclick = () => zone.querySelector('input').click();
      const read = file => {
        selectedPhoto = ''; submit.disabled = true;
        const error = photoDialog.querySelector('.local-form-error');
        if (!file || !['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
          error.textContent = 'Escolha uma imagem PNG, JPEG ou WebP de até 2 MB.'; error.hidden = false; return;
        }
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            selectedPhoto = await store.toWebp(String(reader.result));
            const preview = zone.querySelector('img'); preview.src = selectedPhoto; preview.hidden = false; error.hidden = true; submit.disabled = false;
          } catch (failure) { error.textContent = failure.message; error.hidden = false; }
        };
        reader.onerror = () => { error.textContent = 'Não foi possível ler a imagem.'; error.hidden = false; };
        reader.readAsDataURL(file);
      };
      zone.querySelector('input').onchange = event => read(event.target.files[0]);
      zone.ondragover = event => event.preventDefault();
      zone.ondrop = event => { event.preventDefault(); read(event.dataTransfer.files[0]); };
    };
    reset.onclick = () => { photo = ''; paint(); };
  }
  function countryNames(current) {
    const codes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
    const names = new Intl.DisplayNames(['pt-BR'], { type:'region' });
    const values = codes.map(code => names.of(code)).filter(Boolean);
    if (current && !values.includes(current)) values.push(current);
    return [...new Set(values)].sort((a,b) => a.localeCompare(b, 'pt-BR'));
  }
  function editDetails(p) {
    const hasDetails = (p.history || []).some(item => item.action === 'Detalhes da empresa editados') || !!p.legalName || !!p.address;
    const selectedCountry = p.country === 'Brasil' && !hasDetails ? '' : (p.country || '');
    const countries = countryNames(selectedCountry);
    const invalidIcon = '<svg class="local-invalid-icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m5 15 10-10"/></svg>';
    const detailField = (label, key, value, options = {}) => {
      const control = options.choices ? `<select id="detail-${key}" name="${key}">${options.choices.map(c => `<option${c === value ? ' selected' : ''}>${escape(c)}</option>`).join('')}</select>` : `<input id="detail-${key}" name="${key}" type="${options.type || 'text'}" value="${escape(value)}" maxlength="250" placeholder="${escape(options.placeholder || '')}">`;
      return `<div class="local-detail-field"><label for="detail-${key}">${escape(label)}${options.info ? '<span class="local-field-info" title="Informe o endereço comercial">i</span>' : ''}</label>${options.help ? `<small>${escape(options.help)}</small>` : ''}<div class="local-detail-control">${control}${invalidIcon}</div><small class="local-field-error" id="detail-error-${key}" hidden></small></div>`;
    };
    const countryField = `<div class="local-detail-field local-country-field"><label id="country-label" for="detail-country">País</label>
      <div class="local-detail-control"><input type="hidden" name="country" value="${escape(selectedCountry)}">
      <button type="button" id="detail-country" class="local-country-trigger" role="combobox" aria-labelledby="country-label" aria-haspopup="listbox" aria-expanded="false" aria-controls="country-options"><span>${escape(selectedCountry)}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 4h10L6 9z"/></svg></button>${invalidIcon}</div>
      <div class="local-country-panel" hidden><input type="search" class="local-country-search" aria-label="Pesquisar país" placeholder="Pesquisar país"><div id="country-options" role="listbox" aria-label="Países"></div></div>
      <small class="local-field-error" id="detail-error-country" hidden></small></div>`;
    const body = detailField('Razão social da empresa', 'legalName', p.legalName, { placeholder: 'Insira o nome conforme os documentos oficiais' }) +
      countryField +
      detailField('Endereço', 'address', p.address, { info: true }) + detailField('Endereço (continuação)', 'address2', p.address2 || p.city2) +
      `<div class="local-field-grid">${detailField('Cidade', 'city', p.city)}${detailField('Estado/província/região', 'region', p.region)}</div>` +
      `<div class="local-field-grid">${detailField('CEP/código postal', 'postal', p.postal)}${detailField('Telefone comercial', 'phone', p.phone, { type: 'tel' })}</div>` +
      detailField('Site da empresa', 'website', p.website, { type: 'url' }) + detailField('Identificação fiscal (CNPJ/EIN)', 'taxId', p.taxId, { help: 'Identificação fiscal da empresa.' });
    const dialog = openDialog('Editar detalhes da empresa', body, async data => {
      const values = Object.fromEntries(Array.from(data.entries(), ([key, value]) => [key, String(value).trim()]));
      values.city2 = '';
      if (!validate()) throw new Error('Revise os campos indicados.');
      await refresh(await store.update(p, values, 'Detalhes da empresa editados'));
    });
    dialog.classList.add('is-details');
    const form = dialog.querySelector('form');
    const countryRoot = dialog.querySelector('.local-country-field');
    const countryTrigger = countryRoot.querySelector('.local-country-trigger');
    const countryPanel = countryRoot.querySelector('.local-country-panel');
    const countrySearch = countryRoot.querySelector('.local-country-search');
    const countryList = countryRoot.querySelector('[role=listbox]');
    const countryValue = form.elements.country;
    let activeOption = -1;
    function closeCountries(focus = false) {
      countryPanel.hidden = true; countryTrigger.setAttribute('aria-expanded', 'false');
      countrySearch.removeAttribute('aria-activedescendant'); activeOption = -1;
      if (focus) countryTrigger.focus();
    }
    function selectCountry(name) {
      countryValue.value = name; countryTrigger.querySelector('span').textContent = name;
      closeCountries(true); validate();
    }
    function drawCountries() {
      const query = countrySearch.value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{M}/gu, '');
      countryList.replaceChildren(); activeOption = -1; countrySearch.removeAttribute('aria-activedescendant');
      countries.filter(name => name.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{M}/gu, '').includes(query)).forEach((name, index) => {
        const option = document.createElement('button'); option.type = 'button'; option.tabIndex = -1;
        option.id = 'country-option-' + index; option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', String(name === countryValue.value)); option.textContent = name;
        option.onclick = () => selectCountry(name); countryList.append(option);
      });
      if (!countryList.children.length) { const empty = document.createElement('p'); empty.textContent = 'Nenhum país encontrado.'; countryList.append(empty); }
    }
    countryTrigger.onclick = () => {
      if (!countryPanel.hidden) { closeCountries(); return; }
      countrySearch.value = ''; drawCountries(); countryPanel.hidden = false;
      countryTrigger.setAttribute('aria-expanded', 'true'); countrySearch.focus();
      countryList.querySelector('[aria-selected=true]')?.scrollIntoView({ block:'nearest' });
    };
    countrySearch.oninput = drawCountries;
    countryRoot.addEventListener('keydown', event => {
      if (countryPanel.hidden || !['ArrowDown','ArrowUp','Enter','Escape'].includes(event.key)) return;
      event.preventDefault(); event.stopPropagation();
      if (event.key === 'Escape') { closeCountries(true); return; }
      const options = [...countryList.querySelectorAll('[role=option]')];
      if (!options.length) return;
      if (event.key === 'Enter') { if (activeOption >= 0) options[activeOption].click(); return; }
      activeOption = (activeOption + (event.key === 'ArrowDown' ? 1 : activeOption < 0 ? 0 : -1) + options.length) % options.length;
      options.forEach((option, index) => option.classList.toggle('is-active', index === activeOption));
      countrySearch.setAttribute('aria-activedescendant', options[activeOption].id);
      options[activeOption].scrollIntoView({ block:'nearest' });
    });
    dialog.addEventListener('click', event => { if (!countryRoot.contains(event.target)) closeCountries(); });
    const errors = {
      legalName: ['Insira a razão social da empresa.', v => !!v],
      country: ['Selecione um país no menu suspenso.', v => countries.includes(v)],
      address: ['Insira um endereço válido.', v => !!v],
      city: ['Insira uma cidade válida.', v => !!v],
      region: ['Insira um estado, distrito ou região válido.', v => !!v],
      postal: ['Insira um código postal válido.', v => form.elements.country.value === 'Brasil' ? v.replace(/\D/g, '').length === 8 : v.length >= 3],
      phone: ['Insira um número de telefone válido.', v => { const n = v.replace(/\D/g, '').length; return n >= 7 && n <= 15; }],
      website: ['Insira uma URL válida para a empresa.', v => { try { const url = new URL(v); return ['http:', 'https:'].includes(url.protocol) && !!url.hostname; } catch { return false; } }]
    };
    function validate() {
      let valid = true;
      for (const [key, [message, check]] of Object.entries(errors)) {
        const control = form.elements[key];
        const bad = !check(control.value.trim());
        const error = dialog.querySelector('#detail-error-' + key);
        control.closest('.local-detail-control').classList.toggle('is-invalid', bad);
        control.setAttribute('aria-invalid', String(bad));
        if (key === 'country') {
          countryTrigger.setAttribute('aria-invalid', String(bad));
          if (bad) countryTrigger.setAttribute('aria-describedby', 'detail-error-country'); else countryTrigger.removeAttribute('aria-describedby');
        }
        if (bad) control.setAttribute('aria-describedby', error.id); else control.removeAttribute('aria-describedby');
        error.textContent = message; error.hidden = !bad;
        valid = valid && !bad;
      }
      dialog.querySelector('[type=submit]').disabled = !valid;
      return valid;
    }
    form.addEventListener('input', validate);
    form.addEventListener('change', validate);
    validate();
  }
  function editContact(p, key, label, type) {
    openDialog('Editar ' + label, field(label, key, p[key], { required: true, type }), async data => {
      const value = String(data.get(key)).trim();
      if (!value) throw new Error('Preencha o campo.');
      await refresh(await store.update(p, { [key]: value }, label + ' atualizado'));
    });
  }
  function render(p) {
    const root = document.querySelector('.x-company-scroll');
    if (!root) return;
    if (!p) { root.innerHTML = '<header class="x-company-pagebar"><h1>Informações do portfólio empresarial</h1></header><section class="x-company-section"><p>Nenhum portfólio local criado.</p><a href="/business/loginpage/?create_business_portfolio_for_bm=1">Criar portfólio</a></section>'; return; }
    const detail = (label, value) => `<div class="x-company-field"><strong>${escape(label)}</strong><span>${value}</span></div>`;
    const locality = [[p.city, p.region].filter(Boolean).join(', '), p.postal].filter(Boolean).join(' ');
    const address = [p.address, p.address2 || p.city2, locality, p.address || p.city ? p.country : ''].filter(Boolean).map(escape).join('<br>') || 'Sem endereço';
    const website = p.website && /^https?:\/\//i.test(p.website) ? `<a href="${escape(p.website)}" target="_blank" rel="noopener noreferrer">${escape(p.website)}</a>` : 'Site indisponível';
    const explicitPreference = key => ['cloudEvents', 'marketingEvents', 'contactBook'].includes(key);
    const preference = (key, label) => {
      const enabled = explicitPreference(key) ? p.preferences?.[key] === true : p.preferences?.[key] !== false;
      return `<button class="x-company-switch ${enabled ? 'is-on' : ''}" type="button" data-preference="${key}" aria-label="${label}" aria-pressed="${enabled}"><span></span></button>`;
    };
    const reviewDate = p.localReviewAt ? new Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'short', year:'numeric' }).format(new Date(p.localReviewAt)).replace('.', '') : '';
    root.innerHTML = `<header class="x-company-pagebar"><h1>Informações do portfólio empresarial</h1><button class="x-company-button" type="button" data-local-action="delete"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12m-10 0 .7 10h6.6L14 6M8 6V4h4v2m-3 3v4m2-4v4"/></svg>Excluir empresa permanentemente</button></header>
      <section class="x-company-profile"><span class="x-company-logo local-avatar">${avatar(p)}</span><div class="x-company-profile-copy"><strong>${escape(p.name)}</strong><span>Identificação do portfólio empresarial: ${escape(p.id)}</span><span>Página principal: ${escape(p.mainPage || 'nenhuma')}</span></div>${editButton('profile')}</section>
      <section class="x-company-section x-company-details"><h2>Detalhes da empresa</h2>${editButton('details')}<div class="x-company-fields">${detail('Razão social da empresa', escape(p.legalName || 'Sem nome'))}${detail('Endereço', address)}${detail('Telefone comercial', escape(p.phone || 'Sem telefone'))}${detail('Site', website)}${p.taxId ? detail('CNPJ/EIN', escape(p.taxId)) : ''}</div></section>
      <section class="x-company-section x-company-verification"><div class="x-company-section-heading"><div><h2>Status de verificação da empresa</h2><div class="x-company-verified ${reviewDate ? 'is-reviewed' : ''}">${reviewDate ? verifiedBadge : ''}<strong>${reviewDate ? 'Verificada' : 'Não verificada'}</strong></div><span class="x-company-muted">${reviewDate ? escape(reviewDate) : 'A Meta não verificou os detalhes dessa empresa. Lembre-se de participar apenas de portfólios empresariais que você conhece.'}</span></div><button class="x-company-button" type="button" data-local-action="verification">${externalIcon}Ver detalhes</button></div></section>
      ${p.localReviewAt || p.preferences?.cloudEvents || p.preferences?.marketingEvents || showSharingSettings ? `<section class="x-company-section local-data-sharing" id="local-data-sharing"><h2>Compartilhamento de dados</h2>
        <p>Compartilhe com a Meta a atividade de eventos, como quando as mensagens são lidas ou quando as pessoas clicam nelas, para melhorar o desempenho das suas mensagens de marketing com otimizações e anúncios da Meta.</p>
        <p>De acordo com os <a href="https://www.facebook.com/legal/terms/businesstools" target="_blank" rel="noopener noreferrer">Termos das Ferramentas da Meta para Empresas</a>, é necessário seguir as leis aplicáveis, o que inclui informar seus clientes e receber autorização para compartilhar dados com a Meta.</p>
        <div class="local-sharing-row"><div><strong>Eventos de mensagens do WhatsApp na API de Nuvem</strong><p>Compartilhe a atividade de eventos relacionada a mensagens do WhatsApp enviadas ou recebidas na API de Nuvem. Isso inclui eventos como quando uma mensagem é enviada, entregue ou lida. <a href="https://developers.facebook.com/docs/whatsapp/cloud-api/guides/analytics" target="_blank" rel="noopener noreferrer">Saiba mais sobre o compartilhamento de dados de eventos de mensagens da API de Nuvem</a>.</p></div>${preference('cloudEvents','Eventos de mensagens do WhatsApp na API de Nuvem')}</div>
        <div class="local-sharing-row"><div><strong>Eventos de mensagens de marketing do WhatsApp</strong><p>Compartilhe a atividade de eventos relacionada a mensagens de marketing do WhatsApp enviadas da API de Mensagens de Marketing para o WhatsApp, do Gerenciador de Anúncios e do Meta Business Suite. Isso inclui eventos como quando uma mensagem é entregue, lida ou clicada.</p></div>${preference('marketingEvents','Eventos de mensagens de marketing do WhatsApp')}</div>
      </section>` : ''}
      <section class="x-company-section x-company-history"><div class="x-company-section-heading"><h2>Histórico da empresa</h2><button class="x-company-button" type="button" data-local-action="export">${exportIcon}Exportar</button></div><strong>Ações de gerenciamento executadas pelas pessoas neste portfólio empresarial</strong></section>
      <section class="x-company-setting-row x-company-contact-book"><div><h2>Contact book for WhatsApp</h2><p>Store contact details like phone numbers and business-scoped user IDs automatically when you chat with people on WhatsApp. This helps your conversation stay seamless if they switch to usernames. <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/" target="_blank" rel="noopener noreferrer">Sobre a lista de contatos</a></p></div><button class="x-company-button" type="button" data-preference="contactBook">${p.preferences?.contactBook === true ? 'Desativar' : 'Ativar'}</button></section>
      <section class="x-company-setting-row x-company-ad-limit"><div><h2>Limite de criação de contas de anúncios</h2><span>${escape(p.adAccountLimit ?? '—')}</span></div></section>
      <section class="x-company-setting-row x-company-location"><div><h2>Localização principal da empresa <span class="x-company-info" title="Localização principal da empresa">i</span></h2><span>Nenhuma localização principal da empresa</span></div><button class="x-company-button" type="button" disabled>${pencil}Editar</button></section>
      <section class="x-company-options"><h2>Opções da empresa</h2>
      <div class="x-company-setting-row x-company-option-row"><div><h3>Autenticação de dois fatores</h3><p>Exigir um código de login para acessar este portfólio empresarial em navegadores desconhecidos.</p></div><select class="local-security-select" aria-label="Autenticação de dois fatores" data-security-choice>${['Ninguém','Somente administradores','Todos'].map(v => `<option${(p.preferences?.twoFactor || 'Ninguém') === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
      ${[['pagesNotifications','Páginas e notificações','Quando esta configuração está ativada, as pessoas neste portfólio empresarial podem ver notificações sobre as Páginas dele no Facebook, bem como em ferramentas corporativas, como o Meta Business Suite. Se esta configuração estiver desativada, elas só poderão ver essas notificações nas ferramentas corporativas.'],['accessRecommendations','Access recommendations','Essa configuração ajuda as pessoas que gerenciam permissões recomendando mais ativos para atribuir às pessoas do portfólio que gerenciam anúncios. Assim, elas terão o acesso necessário.'],['metaOne','Meta One','Permita que as pessoas neste portfólio empresarial comprem e gerenciem o Meta One, incluindo escolher um plano, adicionar uma forma de pagamento e enviar os dados da empresa para receber um selo de verificado. Elas também podem alterar ou cancelar a assinatura.']].map(([key,label,description]) => `<div class="x-company-setting-row x-company-option-row"><div><h3>${label}</h3><p>${description}</p></div>${preference(key,label)}</div>`).join('')}</section>
      <section class="x-company-profile-info"><div class="x-company-setting-row x-company-profile-info-heading"><div><h2>Informações de contato do perfil</h2><p>Enviaremos notificações importantes sobre este portfólio empresarial. Configure os tipos de notificações que deseja receber em <a href="/latest/settings/notifications?business_id=${encodeURIComponent(p.id)}">Configurações de notificação</a>.</p></div><button class="x-company-button" type="button" data-local-action="leave">Sair de ${escape(p.name)}</button></div>
      ${[['contact','Nome','text'],['email','Email','email'],['mobile','Número de celular','tel'],['whatsappContact','WhatsApp','tel']].filter(([key]) => key === 'contact' || key === 'email' || p.localReviewAt || p[key]).map(([key,label,type]) => `<div class="x-company-setting-row x-company-contact-field"><div><h3>${label}</h3><span>${escape(p[key] || 'Nenhum')}</span></div><button class="x-company-button" type="button" data-contact="${key}" data-label="${label}" data-type="${type}">${p[key] ? 'Editar' : 'Adicionar'}</button></div>`).join('')}
      <div class="x-company-setting-row x-company-option-row"><div><h3>Notificações da empresa no Facebook</h3><p>Quando esta configuração está ativada, você pode ver notificações sobre as Páginas neste portfólio empresarial, no Facebook, bem como em ferramentas corporativas, como o Meta Business Suite. Se esta configuração estiver desativada, você só poderá ver essas notificações nas ferramentas corporativas.</p></div>${preference('facebookNotifications','Notificações da empresa no Facebook')}</div></section>
      `;
    root.querySelectorAll('[data-contact]').forEach(button => button.onclick = () => editContact(p, button.dataset.contact, button.dataset.label, button.dataset.type));
    const securityChoice = root.querySelector('[data-security-choice]');
    securityChoice.onchange = async () => {
      securityChoice.disabled = true;
      try { await refresh(await store.update(p, { preferences:{ ...p.preferences, twoFactor:securityChoice.value } }, 'Preferência de autenticação atualizada')); }
      catch (error) { showError(error); securityChoice.disabled = false; }
    };
    root.querySelectorAll('[data-preference]').forEach(button => button.onclick = async () => {
      button.disabled = true;
      try {
        const key = button.dataset.preference;
        const preferences = { ...p.preferences, [key]: explicitPreference(key) ? p.preferences?.[key] !== true : p.preferences?.[key] === false };
        await refresh(await store.update(p, { preferences }, 'Preferência local atualizada'));
      } catch (e) { showError(e); button.disabled = false; }
    });
    root.querySelectorAll('[data-local-action]').forEach(button => button.onclick = () => {
      const action = button.dataset.localAction;
      if (action === 'profile') editProfile(p);
      if (action === 'details') editDetails(p);
      if (action === 'verification') location.href = '/latest/settings/security_center?business_id=' + encodeURIComponent(p.id);
      if (action === 'export') {
        const blob = new Blob([JSON.stringify({ portfolio: p.id, history: p.history }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `historico-${p.id}.json`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      if (action === 'delete') {
        const dialog = openDialog('Excluir portfólio local', `<p>Excluir permanentemente ${escape(p.name)} e seu histórico neste navegador?</p>`, async () => {
          await store.remove(p.id); unavailable(p.id);
        });
        dialog.querySelector('[type=submit]').textContent = 'Excluir';
      }
      if (action === 'leave') {
        const dialog = openDialog('Sair do portfólio', `<p>Você perderá o acesso a ${escape(p.name)} neste navegador.</p>`, async () => {
          await store.leave(p.id); unavailable(p.id);
        });
        dialog.querySelector('[type=submit]').textContent = 'Sair';
      }
    });
  }
  function historyReplace(url) { window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash); }
  async function checkAccess() {
    if (active && !(await store.canAccess(active.id))) {
      document.documentElement.classList.add('portfolio-checking');
      unavailable(active.id);
    }
  }
  window.addEventListener('storage', event => { if (event.key === 'portfolio-access-changed') checkAccess().catch(showError); });
  window.addEventListener('focus', () => checkAccess().catch(showError));
  window.addEventListener('pageshow', () => checkAccess().catch(showError));
  (async () => {
    await store.initialize();
    const requested = new URLSearchParams(location.search).get('business_id');
    let portfolio = await store.current();
    if (requested && !portfolio) { unavailable(requested); return; }
    if (portfolio && location.pathname.startsWith('/latest/settings/')) {
      portfolio = await store.touch(portfolio.id) || portfolio;
      let lastCheck = Date.now();
      const recordActivity = async () => {
        if (document.visibilityState === 'hidden' || Date.now() - lastCheck < 60000) return;
        lastCheck = Date.now();
        try {
          const updated = await store.touch(portfolio.id);
          if (updated) window.dispatchEvent(new CustomEvent('portfolio-activity', { detail:{ id:updated.id, at:updated.lastActiveAt } }));
        } catch (error) { showError(error); }
      };
      window.addEventListener('focus', recordActivity);
      document.addEventListener('visibilitychange', recordActivity);
      document.addEventListener('pointerdown', recordActivity);
      document.addEventListener('keydown', recordActivity);
    }
    await refresh(portfolio);
    if (portfolio && document.querySelector('.x-company-scroll') && !portfolio.preferences?.sharingPromptSeen) {
      sharingDialog(portfolio, refresh);
    }
    document.documentElement.classList.remove('portfolio-checking');
  })().catch(error => {
    document.documentElement.classList.remove('portfolio-checking');
    const root = document.querySelector('.x-company-scroll');
    if (root) root.innerHTML = '<p class="local-storage-note">Não foi possível acessar o banco local. Verifique se o armazenamento do navegador está habilitado e recarregue a página.</p>';
    showError(error);
  });
})();
