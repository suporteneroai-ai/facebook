(async function () {
  'use strict';
  const root = document.getElementById('wa-screen');
  if (!root) return;
  const navLink = document.querySelector('.x-sidenav a[href^="/latest/settings/whatsapp_accounts"]');
  navLink?.classList.add('x-sidenav-active');
  document.querySelectorAll('.x-sidenav-group-toggle').forEach(b => {
    const items = document.getElementById('group-' + b.dataset.group);
    if (!items) return;
    const open = b.dataset.group === 'accounts';
    items.classList.toggle('x-sidenav-group-items-hidden', !open);
    b.classList.toggle('x-sidenav-group-open', open);
  });
  await window.LocalPortfolios.initialize();
  const portfolio = await window.LocalPortfolios.current();
  if (!portfolio) return;
  const business = portfolio.id;
  const key = 'backup.whatsappAccounts.' + business;
  const introKey = 'wa.intro.seen.' + business;
  const demo = () => [{
    id:'reference', number:'+1 711-588-3985', name:'Moyses Gabriel Gus Dos Santos',
    verificationStatus:'unverified', privacy:false, people:[], partners:[], linked:[], messages:[], routing:''
  }];
  let accounts;
  try {
    const saved = localStorage.getItem(key);
    accounts = saved ? JSON.parse(saved) : business === '970624562596286' ? demo() : [];
    if (!Array.isArray(accounts)) accounts = [];
  } catch { accounts = []; }
  let selected = accounts[0]?.id || null, tab = 'summary', query = '', menu = '';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    search:'<circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/>',
    plus:'<path d="M10 4v12M4 10h12"/>',
    close:'<path d="m5 5 10 10M15 5 5 15"/>',
    more:'<circle cx="5" cy="10" r="1" fill="currentColor"/><circle cx="10" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/>',
    person:'<circle cx="8" cy="5.5" r="2.6"/><path d="M2.5 15c.2-3 2-4.6 5.5-4.6 1.3 0 2.4.2 3.2.7M15 10v6m-3-3h6"/>',
  };
  const icon = name => '<svg class="wa-icon" viewBox="0 0 20 20" aria-hidden="true">' + paths[name] + '</svg>';
  const logo = (a = {}) => '<span class="wa-logo" aria-hidden="true">' +
    (/^data:image\/(png|jpeg|webp);base64,/i.test(a.photo || '') ? '<img src="' + esc(a.photo) + '" alt="">' : '<span class="wa-logo-mark"></span>') + '</span>';
  const tabs = [['summary','Summary'],['people','Pessoas'],['partners','Parceiros'],['linked','Linked WhatsApp accounts'],['messages','Contas de mensagens'],['routing','Encaminhamento de conversas']];
  const current = () => accounts.find(a => a.id === selected);
  function save() {
    try { localStorage.setItem(key, JSON.stringify(accounts)); }
    catch { dialog('Não foi possível salvar', '<p>O armazenamento do navegador está indisponível.</p>'); }
  }
  function button(label, action, extra = '') {
    return '<button type="button" class="wa-button ' + extra + '" data-action="' + action + '">' + label + '</button>';
  }
  function menuButton(where) {
    return '<div class="wa-menu-wrap"><button type="button" class="wa-button wa-square" aria-label="Mais opções" data-action="menu" data-menu="' + where + '">' + icon('more') + '</button>' +
      (menu === where ? '<div class="wa-menu">' + ['edit','remove'].map((a,i) => '<button type="button" data-action="' + a + '">' + ['Editar nome','Remover conta local'][i] + '</button>').join('') + '</div>' : '') + '</div>';
  }
  function list() {
    const el = root.querySelector('.wa-rows');
    const q = query.toLowerCase().trim();
    const filtered = accounts.filter(a => (a.number + ' ' + a.name).toLowerCase().includes(q));
    el.innerHTML = filtered.length ? filtered.map(a =>
      '<button type="button" class="wa-row ' + (a.id === selected ? 'is-selected' : '') + '" data-action="select" data-id="' + esc(a.id) + '" aria-pressed="' + (a.id === selected) + '">' +
      logo(a) + '<span class="wa-row-copy"><strong>' + esc(a.number) + '</strong><small>' + esc(a.name) + '</small></span></button>').join('') :
      '<div class="wa-empty">' + (q ? 'Nenhuma conta encontrada.' : 'Nenhuma conta do WhatsApp adicionada.') + '</div>';
  }
  function summary(a) {
    const verification = a.verificationStatus === 'unverified'
      ? '<span class="wa-verification"><i aria-hidden="true"></i>Não verificado <span aria-hidden="true">–</span> <button type="button" class="wa-text-button" data-action="verification">Iniciar verificação</button></span>'
      : '<span>Sem status oficial disponível</span>';
    const fields = [['Nome de apresentação',esc(a.name)],['Verificação da empresa',verification],['Status','<span class="wa-status">Pendente</span>'],
      ['Classificação de qualidade','Unavailable'],['Messaging limits','Indisponível']];
    return '<div class="wa-panel-head"><h2>Informações do número de telefone</h2>' + menuButton('summary') + '</div>' +
      '<dl class="wa-fields">' + fields.map(([label,value]) => '<div class="wa-field"><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('') + '</dl>' +
      '<section class="wa-privacy"><h3>Privacidade e partilha de dados</h3><p>As definições vão aplicar-se a todos os parceiros com acesso a esta conta do WhatsApp.</p>' +
      '<label class="wa-switch-label"><button type="button" class="wa-switch" role="switch" aria-checked="' + !!a.privacy + '" data-action="privacy" aria-label="Identificar eventos automaticamente"><i></i></button>' +
      '<span>Identificar eventos de encomendas, leads e outros eventos automaticamente a partir de conversas nesta conta</span></label></section>';
  }
  const sections = {people:'Pessoas',partners:'Parceiros',linked:'Linked WhatsApp accounts',messages:'Contas de mensagens',routing:'Encaminhamento de conversas'};
  function subview(a) {
    const title = sections[tab], rows = a[tab] || [];
    if (tab === 'routing') return '<section class="wa-subview"><h2>' + title + '</h2><p>' +
      (a.routing ? esc(a.routing) : 'Nenhum encaminhamento configurado localmente.') + '</p>' + button('Editar encaminhamento','routing') + '</section>';
    return '<section class="wa-subview"><div class="wa-panel-head"><h2>' + title + '</h2>' +
      button('Adicionar','assign-' + tab) + '</div>' + (rows.length ? rows.map((name,i) =>
        '<div class="wa-entry"><span>' + esc(name) + '</span>' + button('Remover','unassign-' + i) + '</div>').join('') :
        '<p>Nenhum item atribuído localmente.</p>') + '</section>';
  }
  function detail() {
    const el = root.querySelector('.wa-detail'), a = current();
    if (!a) { el.innerHTML = '<div class="wa-empty">Selecione uma conta para ver os detalhes.</div>'; return; }
    el.innerHTML = '<header class="wa-detail-head">' + logo(a) + '<div class="wa-detail-title"><strong>' + esc(a.number) +
      '</strong><small>· ' + esc(a.name) + '</small></div>' + menuButton('head') +
      '<button type="button" class="wa-close" data-action="close" aria-label="Fechar painel">' + icon('close') + '</button></header>' +
      '<div class="wa-actions">' + button('<span class="x-assign-mark x-assign-people" aria-hidden="true"></span> Atribuir pessoas','assign-people') +
      button('<span class="x-assign-mark x-assign-partner" aria-hidden="true"></span> Atribuir parceiro','assign-partners') + '</div>' +
      '<nav class="wa-tabs" aria-label="Seções da conta">' + tabs.map(([id,label]) =>
        '<button type="button" class="wa-tab ' + (tab === id ? 'is-active' : '') + '" data-action="tab" data-tab="' + id + '" aria-pressed="' + (tab === id) + '">' + label + '</button>').join('') +
      '</nav><div class="wa-panel">' + (tab === 'summary' ? summary(a) : subview(a)) + '</div>';
  }
  function refresh() {
    root.classList.toggle('is-empty', !accounts.length);
    list(); detail();
  }
  root.innerHTML = '<header class="wa-toolbar"><h1>Contas do WhatsApp <button type="button" class="wa-info" data-action="info" aria-label="Informações">i</button></h1>' +
    '<label class="wa-search">' + icon('search') + '<input type="search" placeholder="Search by phone number" aria-label="Search by phone number"></label>' +
    button(icon('plus') + ' Adicionar','add','wa-primary') + '</header><div class="wa-workspace"><aside class="wa-list">' +
    '<div class="wa-list-heading">Conta do WhatsApp</div><div class="wa-rows"></div></aside><section class="wa-detail" aria-label="Detalhes da conta"></section></div>' +
    '<section class="wa-empty-state"><img src="/assets/empty-settings-assets-transparent.png" alt=""><h2>Nenhuma conta do WhatsApp adicionada</h2><p>Adicione contas do WhatsApp a este portfólio empresarial para gerenciar seus ativos de negócios em um só local.</p>' + button(icon('plus') + ' Adicionar','add','wa-primary') + '</section>';
  root.querySelector('input[type=search]').addEventListener('input', e => { query = e.target.value; list(); });
  function dialog(title, body, submit) {
    const overlay = document.createElement('div'); overlay.className = 'wa-overlay';
    overlay.innerHTML = '<section class="wa-dialog" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header><strong>' + esc(title) +
      '</strong><button type="button" class="wa-close" data-dismiss aria-label="Fechar">' + icon('close') + '</button></header><form>' +
      body + '<footer><button type="button" class="wa-button" data-dismiss>Cancelar</button>' +
      (submit ? '<button type="submit" class="wa-button wa-primary">Salvar</button>' : '') + '</footer></form></section>';
    document.body.append(overlay);
    const close = () => overlay.remove();
    overlay.querySelectorAll('[data-dismiss]').forEach(b => b.onclick = close);
    overlay.onclick = e => { if (e.target === overlay) close(); };
    overlay.onkeydown = e => { if (e.key === 'Escape') close(); };
    overlay.querySelector('form').onsubmit = e => {
      e.preventDefault(); if (submit) submit(Object.fromEntries(new FormData(e.currentTarget))); close();
    };
    overlay.querySelector('input,button')?.focus();
  }
  function flow(content, onClose) {
    document.querySelector('.wa-flow-overlay')?.remove();
    const previous = document.activeElement;
    const overlay = document.createElement('div');
    overlay.className = 'wa-overlay wa-flow-overlay';
    overlay.innerHTML = '<section class="wa-flow" role="dialog" aria-modal="true" aria-label="Configuração do WhatsApp">' + content + '</section>';
    document.body.append(overlay);
    function close() { overlay.remove(); onClose?.(); previous?.focus(); }
    overlay.querySelectorAll('[data-flow-close]').forEach(b => b.onclick = close);
    overlay.onclick = e => { if (e.target === overlay) close(); };
    overlay.onkeydown = e => { if (e.key === 'Escape') close(); };
    overlay.querySelector('button, input, select')?.focus();
    return { overlay, close };
  }
  const closeButton = '<button type="button" class="wa-close" data-flow-close aria-label="Fechar">' + icon('close') + '</button>';
  function intro(step = 1) {
    const body = step === 1
      ? '<h2>Atualizações na sua conta</h2><p>We’ve updated the account structure for WhatsApp Business Platform to give you flexibility to use the same phone number for multiple solutions.</p><h3>How it works</h3><ul><li><b>Conta do WhatsApp</b> manages your phone number. You can use it with multiple solution providers and Meta solutions at the same time.</li><li><b>Messaging account</b> manages your templates and payment method. You can set one up for each solution provider so billing stays separate.</li></ul>'
      : '<h2>Get started</h2><ul><li>Go to <b>Contas do WhatsApp</b> to manage your phone number and view display name, quality rating and messaging limits.</li><li>Go to <b>Messaging accounts</b> to manage the payment method, templates and linked WhatsApp account.</li><li>Change account permissions at any time.</li></ul><a href="https://www.facebook.com/business/help/1082831781117070" target="_blank" rel="noopener noreferrer">Learn more</a>';
    const view = flow('<div class="wa-intro-art">' + closeButton + '</div><div class="wa-intro-body">' + body +
      '<footer>' + (step === 2 ? '<button type="button" class="wa-button" data-prev>Voltar</button>' : '<span></span>') + '<span>' + step + ' de 2</span><button type="button" class="wa-button ' + (step === 2 ? 'wa-primary' : '') + '" data-next>' + (step === 1 ? 'Avançar' : 'OK') + '</button></footer></div>', () => {
        try { localStorage.setItem(introKey, '1'); } catch {}
      });
    view.overlay.querySelector('[data-prev]')?.addEventListener('click', () => { view.overlay.remove(); intro(1); });
    view.overlay.querySelector('[data-next]').onclick = () => {
      if (step === 1) { view.overlay.remove(); intro(2); } else view.close();
    };
  }
  function setupChoice() {
    const view = flow('<header class="wa-flow-header"><strong>Choose an account setup option</strong>' + closeButton + '</header><div class="wa-choice-list">' +
      '<button type="button" data-setup="create">' + icon('plus') + '<span>Criar conta do WhatsApp<small>Create an account to connect to the WhatsApp Business Platform</small></span></button>' +
      '<button type="button" data-setup="existing">' + logo() + '<span>Link a WhatsApp Business account<small>Registrar uma conta existente neste navegador</small></span></button></div>');
    view.overlay.querySelectorAll('[data-setup]').forEach(b => b.onclick = () => { view.overlay.remove(); setupDetails(b.dataset.setup); });
  }
  const categories = ['Bebidas alcoólicas','Governo','Hotel e alojamento','Medicina e saúde','Medicamentos sem prescrição','Organização sem fins lucrativos','Serviços profissionais','Compras e varejo','Viagem e transporte','Restaurante','Outro'];
  function companyReady(p) {
    return ['legalName','address','city','region','postal','phone','website'].every(key => String(p[key] || '').trim());
  }
  function setupFrame(step, title, body) {
    return '<div class="wa-setup-layout"><aside class="wa-steps">' + ['Detalhes','Telefone'].map((label, i) =>
      '<div class="' + (i + 1 === step ? 'is-current' : '') + '"><i></i>' + label + '</div>').join('') +
      '</aside><div class="wa-setup-content"><header class="wa-flow-header"><strong>' + esc(title) + '</strong>' + closeButton + '</header>' + body + '</div></div>';
  }
  function setupDetails(mode, initial = {}) {
    const sourcePhoto = initial.photo || portfolio.photo;
    const avatar = sourcePhoto && /^data:image\/(png|jpeg|webp);base64,/i.test(sourcePhoto) ? '<img src="' + esc(sourcePhoto) + '" alt="">' :
      /^\s*\p{N}/u.test(portfolio.name) ? '<img src="/assets/business-portfolio.png" alt="">' : esc((portfolio.name.match(/\p{L}/u) || ['?'])[0].toUpperCase());
    const view = flow(setupFrame(1, 'Create your WhatsApp profile',
      '<form class="wa-setup-form"><div class="wa-avatar-edit"><div class="wa-setup-avatar">' + avatar + '</div><div><button type="button" class="wa-photo-picker">Mudar a imagem do perfil do WhatsApp</button><input type="file" accept="image/png,image/jpeg,image/webp" hidden><small>Seu perfil do Facebook e do Instagram não mudará.</small></div></div>' +
      '<label>Nome de exibição do WhatsApp Business<small>Use o nome comercial da empresa.</small><input name="name" maxlength="120" required value="' + esc(initial.name || portfolio.name) + '"></label>' +
      '<label>Categoria<small>Selecione a categoria que melhor descreve sua empresa.</small><select name="category" required><option value="">Selecione uma categoria</option>' + categories.map(c => '<option>' + esc(c) + '</option>').join('') + '</select></label>' +
      '<details><summary>Mostrar mais opções</summary><label>Descrição (opcional)<input name="description" maxlength="250" value="' + esc(initial.description) + '"></label></details>' +
      '<div class="wa-setup-error" role="alert" hidden>Preencha os dados de contato da empresa antes de continuar. <a href="/latest/settings/business_info?business_id=' + encodeURIComponent(business) + '">Atualizar dados da empresa</a></div>' +
      '<p>O cadastro será salvo neste navegador. A conexão com a plataforma exige configuração externa.</p>' +
      '<footer><button type="button" class="wa-button" data-back>Voltar</button><button type="submit" class="wa-button wa-primary">Continuar</button></footer></form>'));
    const form = view.overlay.querySelector('form');
    let photo = initial.photo || '';
    const picker = form.querySelector('input[type=file]');
    form.querySelector('.wa-photo-picker').onclick = () => picker.click();
    form.elements.category.value = initial.category || '';
    picker.onchange = () => {
      const file = picker.files[0];
      if (!file) return;
      if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 512 * 1024) {
        picker.value = ''; alert('Escolha uma imagem PNG, JPEG ou WebP de até 512 KB.'); return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        photo = String(reader.result);
        const img = document.createElement('img'); img.src = photo; img.alt = '';
        form.querySelector('.wa-setup-avatar').replaceChildren(img);
      };
      reader.readAsDataURL(file);
    };
    const next = form.querySelector('[type=submit]');
    const validate = () => { next.disabled = !form.elements.name.value.trim() || !form.elements.category.value; };
    form.oninput = validate; validate();
    form.querySelector('[data-back]').onclick = () => { view.overlay.remove(); setupChoice(); };
    form.onsubmit = event => {
      event.preventDefault();
      if (!companyReady(portfolio)) { form.querySelector('.wa-setup-error').hidden = false; return; }
      const data = { name: form.elements.name.value.trim(), category: form.elements.category.value, description: form.elements.description.value.trim(), photo, mode };
      view.overlay.remove(); setupPhone(data);
    };
  }
  function setupPhone(data) {
    const view = flow(setupFrame(2, 'Telefone',
      '<form class="wa-setup-form"><label>Número de telefone<input name="number" type="tel" required maxlength="30" placeholder="+55 11 99999-9999"></label>' +
      '<p>Este cadastro não verifica a titularidade do número.</p><footer><button type="button" class="wa-button" data-back>Voltar</button><button type="submit" class="wa-button wa-primary">Salvar cadastro</button></footer></form>'));
    const form = view.overlay.querySelector('form');
    form.querySelector('[data-back]').onclick = () => { view.overlay.remove(); setupDetails(data.mode, data); };
    form.onsubmit = event => {
      event.preventDefault();
      const number = form.elements.number.value.trim();
      const digits = number.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) { form.elements.number.setCustomValidity('Insira um número de telefone válido.'); form.elements.number.reportValidity(); return; }
      form.elements.number.oninput = () => form.elements.number.setCustomValidity('');
      if (accounts.some(a => a.number.replace(/\D/g, '') === digits)) { form.elements.number.setCustomValidity('Este número já está cadastrado.'); form.elements.number.reportValidity(); return; }
      const id = crypto.randomUUID();
      accounts.push({id, number, ...data, verificationStatus:'unverified', privacy:false, people:[],partners:[],linked:[],messages:[],routing:''});
      selected = id; tab = 'summary'; query = ''; root.querySelector('input[type=search]').value = ''; save(); refresh(); view.close();
    };
    form.elements.number.oninput = () => form.elements.number.setCustomValidity('');
  }
  const field = (label,name,value = '',type = 'text') => '<label>' + esc(label) + '<input required name="' + name + '" type="' + type + '" value="' + esc(value) + '" maxlength="120"></label>';
  function edit() {
    const a = current(); if (!a) return;
    dialog('Editar nome de apresentação',field('Nome de apresentação','name',a.name), data => { a.name = data.name.trim(); save(); refresh(); });
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-action]'); if (!b) return;
    const action = b.dataset.action, a = current();
    if (action === 'menu') { menu = menu === b.dataset.menu ? '' : b.dataset.menu; detail(); return; }
    menu = '';
    if (action === 'select') { selected = b.dataset.id; tab = 'summary'; refresh(); }
    else if (action === 'close') { selected = null; refresh(); }
    else if (action === 'tab') { tab = b.dataset.tab; detail(); }
    else if (action === 'info') { dialog('Contas do WhatsApp','<p>Gerencie os registros de contas do WhatsApp deste portfólio no navegador.</p>'); }
    else if (action === 'verification' && a) {
      dialog('Verificação da empresa','<p>Este registro ainda não tem verificação oficial. A verificação da empresa deve ser iniciada na Meta, quando disponível para o portfólio.</p><p><a href="https://en-gb.facebook.com/business/learn/lessons/introduction-meta-business-suite" target="_blank" rel="noopener noreferrer">Consultar orientações da Meta</a></p>');
    }
    else if (action === 'add') setupChoice();
    else if (action === 'edit') edit();
    else if (action === 'remove' && a) dialog('Remover conta local','<p>Remover este registro do navegador?</p>', () => {
      accounts = accounts.filter(x => x.id !== a.id); selected = accounts[0]?.id || null; tab = 'summary'; save(); refresh();
    });
    else if (action === 'privacy' && a) { a.privacy = !a.privacy; save(); detail(); }
    else if (action.startsWith('assign-') && a) {
      const group = action.slice(7);
      if (!sections[group] || group === 'routing') return;
      dialog('Atribuir ' + sections[group].toLowerCase(),field('Nome','name'), data => {
        (a[group] ||= []).push(data.name.trim()); save(); detail();
      });
    } else if (action.startsWith('unassign-') && a && a[tab]) {
      a[tab].splice(Number(action.slice(9)),1); save(); detail();
    } else if (action === 'routing' && a) dialog('Editar encaminhamento',field('Destino','destination',a.routing), data => {
      a.routing = data.destination.trim(); save(); detail();
    });
  });
  document.addEventListener('click', e => { if (menu && !e.target.closest('.wa-menu-wrap')) { menu = ''; detail(); } });
  if (accounts.some(a => !a.verificationStatus)) {
    accounts.forEach(a => { if (!a.verificationStatus) a.verificationStatus = 'unverified'; });
    save();
  }
  refresh();
  try { if (!localStorage.getItem(introKey)) intro(); } catch {}
})();
