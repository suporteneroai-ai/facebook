(function () {
  'use strict';

  const routePrefix = '#/adsmanager/manage/campaigns';
  const defaultAccount = '1635129420478266';
const defaultParams = 'act=' + defaultAccount + '&attribution_windows=default&columns=name%2Cdelivery%2Crecommendations_guidance%2Cattribution_setting%2Cresults%2Ccost_per_result%2Cbudget%2Cspend%2Cimpressions%2Creach%2Cschedule%2Cend_time%2Cbid%2Clast_significant_edit%2Cquality_score_organic%2Cquality_score_ectr%2Cquality_score_ecvr%2Ccampaign_name&date=2026-11-14_2026-12-13%2Clast_30d&insights_date=2026-11-14_2026-12-13%2Clast_30d&nav_source=fb4b&selected_ad_ids=120259866073140093&treenav=true';
  function businessKey(name) {
    return name.toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  const businessRecords = [
    ['70.365.370 Thamyres Dias Gomes Barreto Aguiar', [['1460282449095665', 'Links X Lever - C218 - FJ- Gabriel - P']]],
    ['70.373.157 Thamyres Garcia Coelho'],
    ['70.441.155 Jonatas Araujo De Lima'],
    ['70.441.900 Jonatas Cardoso Da Rocha'],
    ['70.445.448 Jonatas Vieira De Souza', [['2051425552187090', 'Gustavo 17 - P']]],
    ['70.446.808 Jonatas Coutinho Da Silva'],
    ['70.449.216 Jonatas Dos Santos E Santos'],
    ['97.529.894 Ruan Mateus Zatti'],
    ['97.533.425 Tiago Gualberto Morais'],
    ['97.544.563 Adriano Pinto'],
    ['97.547.136 Adriano Pereira Pimentel'],
    ['97.551.560 Adriano Souza Dos Reis'],
    ['A C Guilherme - Cursos'],
    ['Acai Verao Vivo Ltda'],
    ['Ad Referendum Servicos Especiais Ltda', [['989651540507956', 'Aurora 49-7']]],
    ['Adriano Lara Nibi'],
    ['Adriano Marcos Dill & Cia Ltda'],
    ['Af Clinident Odontologia Ltda'],
    ['Alapucha Marketing & Vendas Ltda', [['1025443089834530', 'MAZOTTI 19']]],
    ['Alec Gestao Empresarial Ltda', [['1561299479228456', 'INFOSPDL']]],
    ['Amed Distribuicao, Vendas E Promocao De Vendas Ltda', [['1762590171478557', 'Aurora 54+8']]],
    ['Angel Estacionamento Ltda'],
    ['Angela Della Giustina Tramontim'],
    ['Anotecnica Pintura A Po Ltda'],
    ['Aquarella Store Stilo Kids/Teen LTDA'],
    ['Aquila Ester E Leopoldo Administracao E Vendas De Imoveis Ltda'],
    ['Assecex Comercio Exterior Ltda'],
    ['Associacao Nacional De Pos-Graduacao E Pesquisa Em Geografia - Anpege'],
    ['Avicultura A Pequenina Ltda'],
    ['Bm digital'],
    ['Boreal Assessoria Empresarial e Contabil Sociedade Simples', [['1476554937960969', 'RR 01']]],
    ['Bunas Produtos Para Borrachas Ltda', [['1728557295530076', 'Links X Lever - C175 - AR - Gabriel - P']]],
    ['Carlos Jose Rodrigues Rio Preto'],
    ['Ceramica Pe De Cedro Limitada'],
    ['Cicconeto Vendas E Treinamentos Ltda'],
    ['Condominio Do Residencial Le Monde', [['1180960057740299', 'SV CORPORATION 02']]],
    ['Condominio Edificio Gabriela'],
    ['Deposito De Materiais Para Construcao Biagiotti Ltda'],
    ['Distribuidora De Frutas Zero Ltda'],
    ['Domenico Leone Guedes', [['1618645852898062', 'MAZOTTI 21']]],
    ['Domus Potens Contabilidade E Assessoria Fiscal Ltda'],
    ['El Promocao De Vendas Ltda'],
    ['Eliana Zapelini Consultoria Em Publicidade E Vendas Ltda', [['1793292189467506', 'Aurora 58-7']]],
    ['Elizivania Dias Cardoso'],
    ['Els Promocoes De Vendas E Empreendimentos Ltda', [['1184319650599896', 'ELLO 04']]],
    ['Engenho Viamonense Industria E Comercio De Cereais Ltda'],
    ['Erika K Schnell'],
    ['Erika Rodrigues De Sousa Ltda'],
    ['Erika Tecidos Ltda'],
    ['Estilo De Vida Fonoaudiologia Ltda'],
    ['Faztudo Servicos Digitais Na Internet Ltda'],
    ['Ferricor Oxidos E Metais Em Po Ltda'],
    ['Fundacao Universidade Estadual De Mato Grosso Do Sul'],
    ['G.joppert Ind E Comercio De Po De Pedra Ltda'],
    ['Gelson Guezzi Comercio Do Vestuario Ltda'],
    ['Gi Conecta Ltda'],
    ['Gi Romero Servicos Medicos Ltda'],
    ['Gil e Gil Clinica Medica Ltda'],
    ['Gil e Gil Servicos Eletricos Ltda'],
    ['Gilberto Da Silva Goulart'],
    ['Gio Care Ltda'],
    ['Gio Gonzalez Servicos Ltda'],
    ['Gioconda De Sant Anna Souza Ltda'],
    ['Gisele Vanes'],
    ['Hair Shopping Cabelo E Pele Ltda'],
    ['Horacio Urpia Projetos E Pericias Ltda'],
    ['Ironberg Sp Academia de Musculacao LTDA', [['1835607237561379', 'Ironberg Sp Academia de Musculacao LTDA']]],
    ['J A C Muiva Contabil Calculos Juridicos'],
    ['Ja Capital Promocao De Vendas Ltda'],
    ['Jessica Maysa Goering Maia LTDA'],
    ['Jm Center Comercio De Materiais Para Construcao Ltda'],
    ['Joao Carlos Le Lanchonete'],
    ['Kandoka Thiago LTDA'],
    ['La Comercial Promocao De Vendas Ltda'],
    ['La Rosa Aquisicoes E Promocoes De Vendas Ltda', [['1722114149430362', 'Eric 39']]],
    ['La Selva Promocao De Vendas Ltda', [['4084833488478978', 'Eric 38']]],
    ['Le Four E Croc Petiscaria Ltda'],
    ['Lucas Maron Valerio'],
    ['Luiz Antonio De Souza', [['1675302394326734', 'Eric 41']]],
    ['Luiz Augusto Rovielo'],
    ['Luiza Rapozo Ltda'],
    ['M E Melo Torres'],
    ['Marijo Comercio De Alimentos Ltda'],
    ['Nucleo Educacional Joanna De Angelis', [['1407855294548405', 'Gustavo 20 - P']]],
    ['Pablo Alexander Soca Apoio Administrativo Ltda'],
    ['Padaria Erika Ltda'],
    ['Pe 37 Comercio E Confeccoes De Enfeites Ltda'],
    ['Persianas Medflex LTDA', [['1414421957434200', 'Persianas Medflex LTDA']]],
    ['Plan - Ex Trade E Servicos Ltda'],
    ['Qa Today Tecnologia Ltda'],
    ['R A Schaarschmidt'],
    ['R Griesang Esquadrias Ltda'],
    ['Ramires Birigui Ltda'],
    ['Ravi Carvalho Dos Campos'],
    ['Reis Em Servicos Me Before Promocao De Vendas Ltda', [['1144790535079672', 'ELLO 07']]],
    ['Remont Servicos Ltda'],
    ['Retroplena Comercio de Vestuario LTDA'],
    ['Ricardo De Pilla Bueno Da Silva Promocao De Vendas E Marketing'],
    ['Rodrigo Vieira Lins'],
    ['Rovi Marmores E Granitos Ltda'],
    ['Ryan Rimes Promocoes De Venda'],
    ['Serra Catarinense Vendas Ltda', [['30091931857076679', 'Eric 40']]],
    ['Shmoreira Vendas De Produtos E Servicos De Ti Ltda'],
    ['Slavka Laskowski Le Dani Restaurante Ltda'],
    ['Sociedade Espirita Bezerra De Menezes De Viamao', [['1981898739440651', 'Prosperar 1']]],
    ['Sorveteria Milk-Bom Ltda'],
    ['Soul Sociedade De Onibus Uniao Ltda'],
    ['Soupex Pintura Eletrostatica A Po Ltda'],
    ['Stefanie Dias Costa Ltda'],
    ['Supermercado Arvoredo Ltda'],
    ['T Pilla Promocao De Vendas Ltda'],
    ['T&S'],
    ['Tania Souza Design Ltda'],
    ['Thalis Va Ltda'],
    ['Thomazini & De Angelis Ltda', [['1640345227869620', 'Gustavo 19 - P']]],
    ['Tiago Gabriel Dos Santos'],
    ['Tiago Roberto Genovese Penha'],
    ['Tradicional Limonada Ltda'],
    ['Use Km Moda Fitness LTDA'],
    ['Va Consultoria E Treinanemtos De Tecnologia Ltda'],
    ['Va Gestao De Riscos Ltda'],
    ['Valeria Monteiro De Carvalho Vendas'],
    ['Venda No Zap Ltda'],
    ['WinFit', [['1374494191359098', 'Thalles Costa']]],
    ['Zaphkiel Promotora De Vendas Ltda']
  ].map(([name, accountRows = []]) => ({
    key: businessKey(name),
    name,
    accounts: accountRows.map(([id, accountName]) => ({ id, name: accountName, label: accountName }))
  }));
  const ownAccount = {
    key: 'win-fit',
    name: 'Win Fit',
    accounts: [
      { id: '1635129420478266', name: '1635129420478266', label: '1635129420478266' },
      { id: '1711530840526671', name: 'Links X Lever - C144 - FJ - Gabriel - P', label: 'Links X Lever - C144 - FJ - ...' }
    ]
  };
  const portfolios = Object.fromEntries([...businessRecords, ownAccount].map((business) => [business.key, business.accounts]));
  const businessIds = { [businessKey('70.365.370 Thamyres Dias Gomes Barreto Aguiar')]: '970624562596286' };
  const portfolioDisplay = { 'win-fit': 'WF' };
  const avatarColors = ['am-blue', 'am-violet', 'am-amber', 'am-green'];

  let toastTimer;
  let loadingOverlay;
  let loadingSequence = 0;
  let activeBusiness = '';
  let activeLevel = 'campaigns';
  let selectedObjective = '';
  let selectedCount = 0;
  let activeFilter = 'all';
  let searchQuery = '';
  let sortColumn = -1;
  let sortAscending = true;
  let grouping = 'Nenhum';
  let breakdown = 'Nenhum';
  let advancedFilters = { status: 'all', objective: 'all' };
  let openMenuElement;
  let navigationPanel;
  const selectedIds = new Set();
  const storageKey = 'meta-dashboard-ads-v1';
  const levels = ['campaigns', 'adsets', 'ads'];
  const levelNames = { campaigns: 'campanha', adsets: 'conjunto de anúncios', ads: 'anúncio' };
  let parentFilters = {};
  let store;
  try { store = JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch {}
  if (!store || typeof store.accounts !== 'object' || !store.accounts) store = { accounts: {}, views: [], history: [] };
  function saveStore() {
    try { localStorage.setItem(storageKey, JSON.stringify(store)); }
    catch { showToast('Não foi possível salvar os dados neste navegador.'); }
  }
  function accountId() { return hashParams().get('act') || defaultAccount; }
  function accountData() {
    const id = accountId();
    if (!Object.prototype.hasOwnProperty.call(store.accounts, id)) {
      const data = Object.fromEntries(levels.map((level) => [level, id === defaultAccount ? seedDatasets(level) : []]));
      if (id === defaultAccount) {
        levels.forEach((level) => data[level].forEach((item) => { item.metricDate = '2026-12-13'; }));
        data.adsets.forEach((item, index) => { item.parentId = data.campaigns[index].id; });
        data.ads.forEach((item, index) => { item.parentId = data.adsets[index].id; });
      }
      Object.defineProperty(store.accounts, id, { value: data, writable: true, enumerable: true, configurable: true });
    }
    return store.accounts[id];
  }
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }
  function uniqueId() { return 'local-' + crypto.randomUUID(); }
  function recordChange(message) {
    store.history.unshift({ message, time: new Date().toISOString(), account: accountId() });
    store.history = store.history.slice(0, 200);
    saveStore();
  }
  function markDraft(item) {
    if (!item.previous && !item.isNew) item.previous = { ...item, draft: false };
    item.draft = true;
  }

  function hashParams() {
    const raw = location.hash.includes('?') ? location.hash.slice(location.hash.indexOf('?') + 1) : '';
    return new URLSearchParams(raw);
  }
  function routeHash(accountId = hashParams().get('act') || defaultAccount) {
    const params = hashParams();
    if (!params.has('act')) new URLSearchParams(defaultParams).forEach((v, k) => params.set(k, v));
    params.set('act', accountId);
    return routePrefix + '?' + params.toString();
  }
  function showToast(message) {
    const toast = document.querySelector('.am-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }
  function closeMenu() {
    openMenuElement?.remove();
    openMenuElement = null;
  }
  function showMenu(anchor, title, options, onSelect) {
    closeMenu();
    const menu = document.createElement('div');
    menu.className = 'am-popup-menu';
    menu.setAttribute('role', 'menu');
    const heading = document.createElement('strong');
    heading.textContent = title;
    menu.append(heading);
    options.forEach((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('role', 'menuitem');
      button.textContent = option.label;
      if (option.checked) button.classList.add('is-checked');
      button.addEventListener('click', () => { closeMenu(); onSelect?.(option.value, option.label); });
      menu.append(button);
    });
    document.body.append(menu);
    const rect = anchor.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(rect.left, innerWidth - menu.offsetWidth - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(rect.bottom + 4, innerHeight - menu.offsetHeight - 8)) + 'px';
    openMenuElement = menu;
    menu.querySelector('button')?.focus();
  }
  function closeNavigation() {
    navigationPanel?.remove();
    navigationPanel = null;
  }
  function showNavigation(selected = 'Campanhas') {
    closeNavigation();
    const entries = [
      ['Notificações', 'notifications'], ['Visão geral da conta', 'overview'],
      ['Campanhas', 'campaigns'], ['Relatórios de anúncios', 'reports'], ['Públicos', 'people'],
      ['Configurações de publicidade', 'megaphone'], ['Cobrança e pagamentos', 'payments'],
      ['Gerenciador de Eventos', 'events'], ['Todas as ferramentas', 'tools']
    ];
    const panel = document.createElement('nav');
    panel.className = 'am-navigation-panel';
    panel.setAttribute('aria-label', 'Gerenciador de Anúncios');
    panel.innerHTML = '<div class="am-navigation-brand"><img src="/assets/meta-logo-mark.png" alt=""> Meta</div><h2>Gerenciador de Anúncios</h2>' +
      entries.map(([label, icon], index) => '<button type="button" data-nav-index="' + index + '" class="' + (label === selected ? 'is-active' : '') + '"><svg viewBox="0 0 20 20" aria-hidden="true"><use href="/assets/meta-business-icons.svg#' + icon + '"/></svg>' + label + '</button>').join('') +
      '<button type="button" class="am-navigation-close">Fechar menu</button>';
    document.querySelector('#ads-manager-app').append(panel);
    navigationPanel = panel;
    panel.addEventListener('click', (event) => {
      const entry = event.target.closest('[data-nav-index]');
      if (entry) {
        const label = entries[Number(entry.dataset.navIndex)][0];
        closeNavigation();
        openTool(label);
      } else if (event.target.closest('.am-navigation-close')) closeNavigation();
    });
  }
  function showLoading() {
    if (!loadingOverlay) {
      loadingOverlay = document.createElement('div');
      loadingOverlay.className = 'am-loading-backdrop';
      loadingOverlay.setAttribute('role', 'status');
      loadingOverlay.setAttribute('aria-live', 'polite');
      loadingOverlay.setAttribute('aria-busy', 'true');
      const card = document.createElement('div');
      card.className = 'am-loading-card';
      const label = document.createElement('strong');
      label.className = 'am-loading-label';
      label.textContent = 'Carregando...';
      const spinner = document.createElement('span');
      spinner.className = 'am-loading-spinner';
      spinner.setAttribute('aria-hidden', 'true');
      card.append(label, spinner);
      loadingOverlay.append(card);
    }
    const token = ++loadingSequence;
    document.body.append(loadingOverlay);
    return { node: loadingOverlay, token };
  }
  function hideLoading(loading) {
    if (loading && loading.token === loadingSequence) loading.node.remove();
  }
  function finishLoading(loading, startedAt, minimumDuration = 0) {
    return new Promise((resolve) => setTimeout(() => {
      hideLoading(loading);
      resolve();
    }, Math.max(0, minimumDuration - (Date.now() - startedAt))));
  }
  function money(value) { return value; }

  function seedDatasets(level) {
    if (level === 'campaigns') return common;
    if (level === 'adsets') return [
    ];
  }

  function datasets() {
    const items = accountData()[activeLevel];
    const parent = parentFilters[activeLevel];
    return parent ? items.filter((item) => parent.includes(item.parentId)) : items;
  }

  function dialog(title, content, buttons = []) {
    document.querySelector('.am-work-dialog')?.remove();
    const element = document.createElement('dialog');
    element.className = 'am-work-dialog';
    element.innerHTML = '<header><h2>' + escapeHtml(title) + '</h2><button type="button" class="am-dialog-close" aria-label="Fechar">×</button></header><div class="am-dialog-content"></div><footer></footer>';
    const body = element.querySelector('.am-dialog-content');
    if (typeof content === 'string') body.innerHTML = content;
    else if (content) body.append(content);
    const close = () => { element.close(); element.remove(); };
    element.querySelector('.am-dialog-close').addEventListener('click', close);
    element.addEventListener('close', () => element.remove(), { once: true });
    element.addEventListener('click', (event) => { if (event.target === element) close(); });
    const footer = element.querySelector('footer');
    buttons.forEach(({ label, primary, action }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = primary ? 'am-dialog-primary' : '';
      button.textContent = label;
      button.addEventListener('click', () => { if (action) action(body, close); else close(); });
      footer.append(button);
    });
    document.body.append(element);
    element.showModal();
    return element;
  }

  function selectedItems() { return accountData()[activeLevel].filter((item) => selectedIds.has(item.id)); }
  function refreshItems() {
    selectedCount = selectedIds.size;
    renderRows();
  }
  function makeItem(name, objective, budget, parentId) {
    return {
      id: uniqueId(), name, objective, parentId, draft: true, isNew: true,
      delivery: 'Em configuração', attribution: '—', attributionNote: '',
      result: '—', resultNote: '', cost: '—', costNote: '',
      budget: Number(budget).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      spend: 'R$ 0,00', impressions: '0', reach: '0', end: '—', bid: 'Volume mais alto', enabled: false
    };
  }
  function openEditor({ items = [], objective = '', creating = false } = {}) {
    const level = activeLevel;
    const first = items[0];
    const parents = level === 'campaigns' ? [] : accountData()[level === 'adsets' ? 'campaigns' : 'adsets'];
    if (creating && level !== 'campaigns' && !parents.length) {
      dialog('Crie primeiro uma ' + (level === 'adsets' ? 'campanha' : 'campanha e um conjunto de anúncios'), '<p>Este nível precisa de um item superior para continuar.</p>', [
        { label: 'Cancelar' }, { label: 'Ir para campanhas', primary: true, action: (_, close) => { close(); switchLevel('campaigns'); } }
      ]);
      return;
    }
    const multi = items.length > 1;
    const budget = first?.budget?.replace(/[^\d,]/g, '') || '0,00';
    const form = document.createElement('form');
    form.innerHTML = '<label>Nome<input name="name" maxlength="160" ' + (multi ? 'placeholder="Manter nomes atuais"' : 'required') + '></label>' +
      (level !== 'ads' ? '<label>Orçamento diário (R$)<input name="budget" inputmode="decimal" ' + (multi ? 'placeholder="Manter valores atuais"' : 'required') + '></label>' : '') +
      (creating && parents.length ? '<label>Item superior<select name="parent">' + parents.map((p) => '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.name) + '</option>').join('') + '</select></label>' : '') +
      '<label>Status<select name="enabled">' + (multi ? '<option value="">Manter status atual</option>' : '') + '<option value="false">Desativado</option><option value="true">Ativado</option></select></label>' +
      (objective ? '<p>Objetivo · ' + escapeHtml(objective) + '</p>' : '');
    form.elements.name.value = creating ? 'Nova ' + levelNames[level] + (objective ? ' de ' + objective : '') : multi ? '' : first?.name || '';
    if (form.elements.budget) form.elements.budget.value = multi ? '' : budget;
    form.elements.enabled.value = multi ? '' : String(first?.enabled || false);
    if (form.elements.parent && parentFilters[level]?.length) form.elements.parent.value = parentFilters[level][0];
    const save = (_, close) => {
      if (!form.reportValidity()) return;
      const name = form.elements.name.value.trim();
      const rawBudget = form.elements.budget?.value.trim();
      const amount = rawBudget ? Number(rawBudget.replace(/\./g, '').replace(',', '.')) : null;
      if ((!multi && !name) || (rawBudget && (!Number.isFinite(amount) || amount < 0))) {
        showToast('Informe um nome e um orçamento válido.');
        return;
      }
      const enabled = form.elements.enabled.value;
      if (creating) {
        const parentId = form.elements.parent?.value;
        const item = makeItem(name, objective || parents.find((parent) => parent.id === parentId)?.objective || '', amount || 0, parentId);
        item.enabled = enabled === 'true';
        accountData()[level].unshift(item);
        if (parentFilters[level] && !parentFilters[level].includes(item.parentId)) parentFilters[level] = [];
        selectedIds.clear();
        selectedIds.add(item.id);
      } else {
        items.forEach((item) => {
          markDraft(item);
          if (name) item.name = name;
          if (amount !== null) item.budget = amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          if (enabled) item.enabled = enabled === 'true';
        });
      }
      recordChange(creating ? 'Item criado' : 'Edição salva');
      close();
      refreshItems();
      showToast('Rascunho salvo neste navegador.');
    };
    form.addEventListener('submit', (event) => { event.preventDefault(); form.closest('dialog').querySelector('.am-dialog-primary').click(); });
    dialog((creating ? 'Criar ' : 'Editar ') + (multi ? 'itens selecionados' : levelNames[level]), form, [
      { label: 'Cancelar' }, { label: 'Salvar rascunho', primary: true, action: save }
    ]);
  }
  function duplicateItems() {
    const items = selectedItems();
    if (!items.length) return;
    dialog('Duplicar itens', '<p>Serão criadas cópias locais de ' + items.length + ' item(ns), com métricas zeradas.</p>', [
      { label: 'Cancelar' }, { label: 'Duplicar', primary: true, action: (_, close) => {
        selectedIds.clear();
        items.forEach((item) => {
          const copy = makeItem(item.name + ' — Cópia', item.objective, 0, item.parentId);
          copy.budget = item.budget;
          accountData()[activeLevel].unshift(copy);
          selectedIds.add(copy.id);
        });
        recordChange('Itens duplicados');
        close();
        refreshItems();
        showToast('Cópias salvas como rascunhos.');
      } }
    ]);
  }
  function draftAction(discard) {
    const data = accountData();
    const drafts = levels.flatMap((level) => data[level].filter((item) => item.draft).map((item) => ({ level, item })));
    if (!drafts.length) return;
    dialog(discard ? 'Descartar rascunhos' : 'Revisar alterações', '<p>' + (discard ? 'Os rascunhos novos serão removidos e as edições serão revertidas neste navegador.' : 'Revise os itens abaixo. A publicação aqui altera apenas o estado local.') + '</p><ul>' +
      drafts.map(({ item }) => '<li>' + escapeHtml(item.name) + '</li>').join('') + '</ul>', [
      { label: 'Cancelar' }, { label: discard ? 'Descartar' : 'Publicar localmente', primary: true, action: (_, close) => {
        drafts.forEach(({ level, item }) => {
          if (discard && item.isNew) data[level] = data[level].filter((entry) => entry.id !== item.id);
          else if (discard && item.previous) { Object.assign(item, item.previous); delete item.previous; }
          else { item.draft = false; delete item.previous; delete item.isNew; }
        });
        selectedIds.clear();
        recordChange(discard ? 'Rascunhos descartados' : 'Alterações publicadas localmente');
        close();
        refreshItems();
        showToast(discard ? 'Rascunhos descartados.' : 'Alterações salvas localmente.');
      } }
    ]);
  }
  function switchLevel(level) {
    if (!levels.includes(level)) return;
    if (level !== activeLevel) {
      if (level === 'adsets' && activeLevel === 'campaigns') parentFilters.adsets = selectedIds.size ? [...selectedIds] : undefined;
      if (level === 'ads' && activeLevel === 'adsets') parentFilters.ads = selectedIds.size ? [...selectedIds] : undefined;
      if (level === 'ads' && activeLevel === 'campaigns' && selectedIds.size) {
        const sets = accountData().adsets.filter((item) => selectedIds.has(item.parentId));
        parentFilters.ads = sets.map((item) => item.id);
      }
      selectedIds.clear();
    }
    activeLevel = level;
    const app = document.querySelector('#ads-manager-app');
    app.querySelectorAll('[data-level]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.level === level);
      tab.setAttribute('aria-selected', String(tab.dataset.level === level));
    });
    const table = app.querySelector('.am-campaign-table');
    table.classList.toggle('am-current-adsets', level === 'adsets');
    table.classList.toggle('am-current-ads', level === 'ads');
    document.title = 'Gestor de Anúncios - Gerir anúncios - ' + ({ campaigns: 'Campanhas', adsets: 'Conjuntos de anúncios', ads: 'Anúncios' })[level];
    app.querySelector('.am-topbar h1').textContent = ({ campaigns: 'Campanhas', adsets: 'Conjuntos de anúncios', ads: 'Anúncios' })[level];
    refreshItems();
  }
  function exportCsv() {
    const items = (selectedItems().length ? selectedItems() : datasets()).map(displayMetrics);
    const fields = [['Nome', 'name'], ['Veiculação', 'delivery'], ['Resultados', 'result'], ['Custo por resultado', 'cost'], ['Orçamento', 'budget'], ['Valor gasto', 'spend'], ['Impressões', 'impressions'], ['Alcance', 'reach']];
    const quote = (value) => '"' + String(value ?? '').replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""') + '"';
    const csv = '\ufeff' + [fields.map(([label]) => quote(label)).join(';'), ...items.map((item) => fields.map(([, key]) => quote(item[key])).join(';'))].join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'relatorio-' + activeLevel + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Relatório CSV exportado.');
  }
  function analyzeItems() {
    const items = (selectedItems().length ? selectedItems() : datasets()).map(displayMetrics);
    dialog('Analisar ' + (selectedItems().length ? 'seleção' : 'resultados'), items.length ?
      '<div class="am-analysis-list">' + items.map((item) => '<section><strong>' + escapeHtml(item.name) + '</strong><p>Resultados · ' + escapeHtml(item.result) + '　 Valor gasto · ' + escapeHtml(item.spend) + '</p><p>Impressões · ' + escapeHtml(item.impressions) + '　 Alcance · ' + escapeHtml(item.reach) + '</p></section>').join('') + '</div>' :
      '<p>Nenhum resultado disponível para esta conta.</p>', [{ label: 'Fechar' }, { label: 'Exportar CSV', primary: true, action: (_, close) => { close(); exportCsv(); } }]);
  }
  function openExperiment() {
    const items = datasets();
    if (items.length < 2) {
      dialog('Teste A/B', '<p>Crie pelo menos dois itens neste nível para configurar uma comparação local.</p>', [
        { label: 'Fechar' }, { label: 'Criar item', primary: true, action: (_, close) => { close(); openModal(); } }
      ]); return;
    }
    const options = items.map((item) => '<option value="' + escapeHtml(item.id) + '">' + escapeHtml(item.name) + '</option>').join('');
    dialog('Configurar teste A/B', '<label>Nome do teste<input name="experiment" required maxlength="100"></label><label>Versão A<select name="a">' + options + '</select></label><label>Versão B<select name="b">' + options + '</select></label><p>A comparação será salva localmente.</p>', [
      { label: 'Cancelar' }, { label: 'Salvar teste', primary: true, action: (body, close) => {
        const name = body.querySelector('input');
        const [a, b] = body.querySelectorAll('select');
        if (!name.reportValidity() || !name.value.trim()) return;
        if (a.value === b.value) { showToast('Selecione duas versões diferentes.'); return; }
        (store.experiments ||= []).push({ account: accountId(), level: activeLevel, name: name.value.trim(), a: a.value, b: b.value });
        recordChange('Teste A/B local criado'); close(); showToast('Teste A/B salvo localmente.');
      } }
    ]);
    document.querySelector('.am-work-dialog select[name="b"]').selectedIndex = 1;
  }
  function showHistory() {
    const entries = store.history.filter((entry) => entry.account === accountId());
    const trash = (store.trash || []).filter((entry) => entry.account === accountId());
    dialog('Histórico de alterações', entries.length ? '<ul>' + entries.map((entry) => '<li>' + escapeHtml(entry.message) + ' · ' + escapeHtml(new Date(entry.time).toLocaleString('pt-BR')) + '</li>').join('') + '</ul>' : '<p>Nenhuma alteração local registrada para esta conta.</p>', [
      { label: 'Fechar' }, ...(trash.length ? [{ label: 'Restaurar último item excluído', primary: true, action: (_, close) => {
        const entry = trash[trash.length - 1];
        entry.items.forEach(({ level, item }) => accountData()[level].push(item));
        store.trash.splice(store.trash.indexOf(entry), 1);
        recordChange('Itens restaurados'); close(); refreshItems(); showToast('Itens restaurados.');
      } }] : [])
    ]);
  }
  function deleteItems() {
    const items = selectedItems();
    if (!items.length) { showToast('Selecione um item primeiro.'); return; }
    dialog('Excluir itens', '<p>Os itens selecionados e seus itens inferiores serão movidos para a lixeira local. Você poderá restaurá-los pelo histórico.</p>', [
      { label: 'Cancelar' }, { label: 'Mover para a lixeira', primary: true, action: (_, close) => {
        const data = accountData();
        const removed = [];
        let ids = new Set(items.map((item) => item.id));
        for (const level of levels.slice(levels.indexOf(activeLevel))) {
          const matches = data[level].filter((item) => ids.has(item.id) || ids.has(item.parentId));
          matches.forEach((item) => removed.push({ level, item }));
          data[level] = data[level].filter((item) => !matches.includes(item));
          ids = new Set(matches.map((item) => item.id));
        }
        (store.trash ||= []).push({ account: accountId(), items: removed });
        selectedIds.clear(); recordChange('Itens movidos para a lixeira'); close(); refreshItems(); showToast('Itens movidos para a lixeira.');
      } }
    ]);
  }
  function configureColumns() {
    const labels = ['Veiculação', 'Ações', 'Configuração de atribuição', 'Resultados', 'Custo por resultado', 'Orçamento', 'Valor gasto', 'Impressões', 'Alcance', 'Término', 'Estratégia de lance'];
    const hidden = store.hiddenColumns || [];
    const content = document.createElement('div');
    content.className = 'am-column-options';
    labels.forEach((label, index) => {
      const row = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = String(index + 4);
      input.checked = !hidden.includes(index + 4);
      row.append(input, document.createTextNode(label));
      content.append(row);
    });
    dialog('Personalizar colunas', content, [{ label: 'Cancelar' }, { label: 'Aplicar', primary: true, action: (_, close) => {
      store.hiddenColumns = [...content.querySelectorAll('input:not(:checked)')].map((input) => Number(input.value));
      saveStore(); applyColumns(); close();
    } }]);
  }
  function applyColumns() {
    let style = document.querySelector('#am-column-visibility');
    if (!style) { style = document.createElement('style'); style.id = 'am-column-visibility'; document.head.append(style); }
    style.textContent = (store.hiddenColumns || []).filter((n) => n >= 4 && n <= 14).map((n) => '.am-campaign-table th:nth-child(' + n + '), .am-campaign-table tbody td:nth-child(' + n + '){display:none}').join('\n');
  }
  function saveView() {
    dialog('Criar uma visualização', '<label>Nome da visualização<input name="viewName" maxlength="80" required placeholder="Ex.: Campanhas ativas"></label><p>O filtro atual será salvo neste navegador.</p>', [
      { label: 'Cancelar' }, { label: 'Salvar', primary: true, action: (body, close) => {
        const input = body.querySelector('input');
        if (!input.reportValidity() || !input.value.trim()) return;
        (store.views ||= []).push({ name: input.value.trim(), filter: activeFilter, columns: [...(store.hiddenColumns || [])] });
        saveStore(); close(); showToast('Visualização salva.');
      } }
    ]);
  }
  function dateRange(label) {
    const end = new Date();
    end.setHours(12, 0, 0, 0);
    const days = { 'Hoje': 1, 'Ontem': 1, 'Últimos 7 dias': 7, 'Últimos 30 dias': 30, 'Últimos 90 dias': 90 }[label];
    if (label !== 'Hoje') end.setDate(end.getDate() - 1);
    const start = new Date(end);
    start.setDate(start.getDate() - days + 1);
    setDateRange(start, end, label);
  }
  function setDateRange(start, end, label) {
    const iso = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    const params = hashParams();
    const range = iso(start) + '_' + iso(end) + ',' + ({ 'Hoje': 'today', 'Ontem': 'yesterday', 'Últimos 7 dias': 'last_7d', 'Últimos 30 dias': 'last_30d', 'Últimos 90 dias': 'last_90d' }[label] || 'custom');
    params.set('date', range); params.set('insights_date', range);
    history.replaceState(null, '', routePrefix + '?' + params.toString());
    document.querySelector('.am-date-button span').textContent = label + ': ' + start.toLocaleDateString('pt-BR') + ' – ' + end.toLocaleDateString('pt-BR');
    renderRows();
    showToast('Período atualizado.');
  }
  function displayMetrics(item) {
    const range = hashParams().get('date')?.split(',')[0]?.split('_');
    if (!range || range.length !== 2 || !item.metricDate) return item;
    if (item.metricDate >= range[0] && item.metricDate <= range[1]) return item;
    return { ...item, result: '—', resultNote: '', cost: '—', costNote: '', spend: 'R$ 0,00', impressions: '0', reach: '0' };
  }
  function customDate() {
    dialog('Período personalizado', '<label>Data inicial<input type="date" name="start" required></label><label>Data final<input type="date" name="end" required></label>', [
      { label: 'Cancelar' }, { label: 'Aplicar', primary: true, action: (body, close) => {
        const [start, end] = [...body.querySelectorAll('input')];
        if (!start.reportValidity() || !end.reportValidity()) return;
        if (start.value > end.value) { end.setCustomValidity('A data final deve ser posterior à inicial.'); end.reportValidity(); end.oninput = () => end.setCustomValidity(''); return; }
        setDateRange(new Date(start.value + 'T12:00:00'), new Date(end.value + 'T12:00:00'), 'Personalizado'); close();
      } }
    ]);
  }
  function openTool(label) {
    if (label === 'Campanhas') { switchLevel('campaigns'); return; }
    if (label === 'Histórico') { showHistory(); return; }
    if (label === 'Gráficos' || label === 'Abrir gráfico') { analyzeItems(); return; }
    if (label === 'Relatórios' || label === 'Relatórios de anúncios') {
      dialog('Relatórios de anúncios', '<p>Exporte os resultados da conta e do nível selecionados em CSV.</p>', [
        { label: 'Fechar' }, { label: 'Exportar CSV', primary: true, action: (_, close) => { close(); exportCsv(); } }
      ]); return;
    }
    if (label === 'Visão geral da conta' || label === 'Resumo da conta') { analyzeItems(); return; }
    if (label === 'Notificações') { showHistory(); return; }
    if (label === 'Perfil do Facebook') {
      dialog('Perfis e contas', '<p>Conta selecionada · ' + escapeHtml(accountId()) + '</p><p>Os dados desta interface são locais.</p>', [
        { label: 'Fechar' }, { label: 'Trocar conta', primary: true, action: (_, close) => { close(); document.querySelector('.am-account-trigger')?.click(); } }
      ]); return;
    }
    if (label === 'Pontuação de oportunidade') {
      const recommendations = accountData().campaigns.filter((item) => item.recommendation || item.error);
      dialog(label, recommendations.length ? '<ul>' + recommendations.map((item) => '<li>' + escapeHtml(item.name) + ' · ' + escapeHtml(item.error || item.recommendation) + '</li>').join('') + '</ul>' : '<p>Nenhuma recomendação local disponível.</p>', [
        { label: 'Fechar' }, { label: 'Ver campanhas', primary: true, action: (_, close) => { close(); switchLevel('campaigns'); } }
      ]); return;
    }
    if (label === 'Relatar um problema') {
      dialog('Relatar um problema', '<label>Descrição<textarea name="description" rows="4" maxlength="1000" required></textarea></label><p>O relato será salvo neste navegador.</p>', [
        { label: 'Cancelar' }, { label: 'Salvar relato', primary: true, action: (body, close) => {
          const input = body.querySelector('textarea');
          if (!input.reportValidity() || !input.value.trim()) return;
          (store.reports ||= []).push({ account: accountId(), description: input.value.trim(), time: new Date().toISOString() });
          recordChange('Relato local salvo'); close(); showToast('Relato salvo neste navegador.');
        } }
      ]); return;
    }
    if (label === 'Configurações' || label === 'Configurações de publicidade' || label === 'Definições de publicidade') {
      const checked = store.preferences?.compact ? 'checked' : '';
      dialog('Configurações de publicidade', '<label class="am-check-label"><input type="checkbox" name="compact" ' + checked + '> Linhas compactas</label>', [
        { label: 'Cancelar' }, { label: 'Salvar', primary: true, action: (body, close) => {
          store.preferences = { compact: body.querySelector('input').checked };
          document.querySelector('#ads-manager-app').classList.toggle('am-compact-rows', store.preferences.compact);
          saveStore(); close(); showToast('Preferências salvas.');
        } }
      ]); return;
    }
    if (label === 'Públicos') {
      const audiences = (store.audiences ||= []).filter((item) => item.account === accountId());
      dialog('Públicos', audiences.length ? '<ul>' + audiences.map((item) => '<li>' + escapeHtml(item.name) + '</li>').join('') + '</ul>' : '<p>Nenhum público local criado para esta conta.</p>', [
        { label: 'Fechar' }, { label: 'Criar público', primary: true, action: (_, close) => {
          close();
          dialog('Criar público local', '<label>Nome do público<input required maxlength="100"></label>', [
            { label: 'Cancelar' }, { label: 'Salvar', primary: true, action: (body, finish) => {
              const input = body.querySelector('input');
              if (!input.reportValidity() || !input.value.trim()) return;
              store.audiences.push({ account: accountId(), name: input.value.trim() });
              recordChange('Público local criado'); finish(); showToast('Público local salvo.');
            } }
          ]);
        } }
      ]); return;
    }
    const descriptions = {
      'Cobrança e pagamentos': 'Nenhuma informação de cobrança está conectada a esta conta local.',
      'Faturação e pagamentos': 'Nenhuma informação de cobrança está conectada a esta conta local.',
      'Gerenciador de Eventos': 'Nenhuma fonte de eventos está conectada a esta conta local.',
      'Ajuda': 'Use as abas para alternar entre campanhas, conjuntos de anúncios e anúncios. Selecione uma linha para editar ou duplicar.',
      'Mais opções': 'Use as ações da barra de ferramentas para gerenciar os itens locais.',
      'Filtros': 'Use a pesquisa e as opções de filtro disponíveis na barra de visualizações.',
    };
    dialog(label, '<p>' + escapeHtml(descriptions[label] || 'Nenhum dado conectado para esta ferramenta.') + '</p>', [{ label: 'Fechar' }]);
  }
  function openFilters() {
    const objectives = [...new Set(accountData().campaigns.map((item) => item.objective).filter(Boolean))];
    const content = document.createElement('div');
    content.innerHTML = '<label>Status<select name="status"><option value="all">Todos</option><option value="on">Ativado</option><option value="off">Desativado</option></select></label>' +
      '<label>Objetivo<select name="objective"><option value="all">Todos</option>' + objectives.map((value) => '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + '</option>').join('') + '</select></label>';
    content.querySelector('[name="status"]').value = advancedFilters.status;
    content.querySelector('[name="objective"]').value = advancedFilters.objective;
    dialog('Filtros', content, [
      { label: 'Limpar', action: (_, close) => { advancedFilters = { status: 'all', objective: 'all' }; renderRows(); close(); } },
      { label: 'Aplicar', primary: true, action: (_, close) => {
        advancedFilters = { status: content.querySelector('[name="status"]').value, objective: content.querySelector('[name="objective"]').value };
        renderRows(); close();
      } }
    ]);
  }

  function renderRows() {
    const body = document.querySelector('[data-campaign-rows]');
    const totals = document.querySelector('[data-campaign-totals]');
    if (!body || !totals) return;
    const allItems = datasets();
    const items = allItems.map(displayMetrics).filter((item) => {
      const matchesFilter = activeFilter === 'all' ||
        (activeFilter === 'active' && item.enabled) ||
        (activeFilter === 'actions' && (item.error || item.recommendation)) ||
        (activeFilter === 'delivered' && Number(item.result) > 0);
      const matchesStatus = advancedFilters.status === 'all' || (advancedFilters.status === 'on' ? item.enabled : !item.enabled);
      const matchesObjective = advancedFilters.objective === 'all' || item.objective === advancedFilters.objective;
      return matchesFilter && matchesStatus && matchesObjective && (!searchQuery || Object.values(item).join(' ').toLocaleLowerCase().includes(searchQuery));
    });
    const sortKeys = ['enabled', 'name', 'delivery', 'recommendation', 'attribution', 'result', 'cost', 'budget', 'spend', 'impressions', 'reach', 'end', 'bid'];
    const sortKey = sortKeys[sortColumn - 1];
    if (sortKey) {
      const numeric = ['result', 'cost', 'budget', 'spend', 'impressions', 'reach'].includes(sortKey);
      const number = (value) => Number(String(value ?? '').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0;
      items.sort((a, b) => (sortAscending ? 1 : -1) * (numeric ? number(a[sortKey]) - number(b[sortKey]) : String(a[sortKey] ?? '').localeCompare(String(b[sortKey] ?? ''), 'pt-BR')));
    }
    const groupBy = grouping !== 'Nenhum' ? grouping : breakdown;
    const groupName = (item) => groupBy === 'Status' ? (item.enabled ? 'Ativado' : 'Desativado') : item.objective || 'Sem objetivo';
    if (groupBy !== 'Nenhum') items.sort((a, b) => groupName(a).localeCompare(groupName(b), 'pt-BR'));
    body.innerHTML = items.length ? items.map((item, index) =>
      (groupBy !== 'Nenhum' && (index === 0 || groupName(item) !== groupName(items[index - 1])) ? '<tr class="am-group-row"><td colspan="15">' + escapeHtml(groupBy + ' · ' + groupName(item)) + '</td></tr>' : '') +
      '<tr class="' + (selectedIds.has(item.id) ? 'is-selected' : '') + '" data-row="' + escapeHtml(item.id) + '">' +
      '<td><input type="checkbox" aria-label="Selecionar ' + escapeHtml(item.name) + '" ' + (selectedIds.has(item.id) ? 'checked' : '') + '></td>' +
      '<td><button class="am-toggle ' + (item.enabled ? 'is-on' : '') + '" type="button" role="switch" aria-checked="' + item.enabled + '" aria-label="Ativar ' + escapeHtml(item.name) + '"></button></td>' +
      '<td><a href="#" class="am-row-name">' + escapeHtml(item.name) + '</a>' + (item.draft ? '<span class="am-draft-tag">Edições não publicadas</span>' : '') + '</td>' +
      '<td class="am-delivery"><span class="am-status-dot"></span>' + item.delivery + '</td>' +
      '<td>' + (item.error ? '<span class="am-error-pill"><svg><use href="/assets/meta-business-icons.svg#error"/></svg>' + item.error + '</span>' : item.recommendation ? '<span class="am-rec-pill"><svg><use href="/assets/meta-business-icons.svg#sparkle"/></svg>' + item.recommendation + '</span>' : '—') + '</td>' +
      '<td>' + item.attribution + '<small class="am-secondary">' + item.attributionNote + '</small></td>' +
      '<td class="am-metric"><span class="am-dotted">' + item.result + '</span><small>' + item.resultNote + '</small></td>' +
      '<td class="am-metric"><span class="am-dotted">' + item.cost + '</span><small>' + item.costNote + '</small></td>' +
      '<td class="am-metric">' + item.budget + '<small>Diário</small></td>' +
      '<td class="am-metric"><span class="am-dotted">' + item.spend + '</span></td>' +
      '<td class="am-metric">' + item.impressions + '</td><td class="am-metric"><span class="am-dotted">' + item.reach + '</span></td>' +
      '<td>' + item.end + '</td><td>' + item.bid + '</td><td></td></tr>').join('') : '';
    const empty = document.querySelector('.am-empty-state');
    if (empty) empty.hidden = items.length > 0;
    const app = document.querySelector('#ads-manager-app');
    app?.classList.toggle('am-empty-account', levels.every((level) => accountData()[level].length === 0));
    const draftCount = levels.reduce((count, level) => count + accountData()[level].filter((item) => item.draft).length, 0);
    const publish = document.querySelector('.am-top-actions .am-primary-button');
    if (publish) {
      publish.disabled = draftCount === 0;
      publish.textContent = draftCount ? 'Conferir e publicar (' + draftCount + ')' : 'Rever e publicar';
    }
    const discard = document.querySelector('.am-top-actions .am-outline-button');
    if (discard) discard.hidden = draftCount === 0;
    document.querySelectorAll('[data-action="duplicate"], [data-action="edit"]').forEach((button) => { button.disabled = !selectedCount; });
    const selectAll = document.querySelector('.am-campaign-table thead input[type=checkbox]');
    if (selectAll) {
      selectAll.checked = items.length > 0 && items.every((item) => selectedIds.has(item.id));
      selectAll.indeterminate = items.some((item) => selectedIds.has(item.id)) && !selectAll.checked;
    }
    const sum = (key) => items.reduce((total, item) => total + (Number(String(item[key] || '').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')) || 0), 0);
    const numberFormat = (value) => value.toLocaleString('pt-BR');
    const currency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    totals.innerHTML = items.length ? '<tr class="am-total-row"><td colspan="3" class="am-total-label">Resultados de ' + items.length + ' ' + (activeLevel === 'campaigns' ? 'campanhas' : activeLevel === 'adsets' ? 'conjuntos de anúncios' : 'anúncios') + '　<span class="am-info-mark" aria-label="Informações">i</span></td><td colspan="3">—</td><td class="am-metric">' + numberFormat(sum('result')) + '<small>Todas as conversões</small></td><td class="am-metric">' + (sum('result') ? currency(sum('spend') / sum('result')) : '—') + '</td><td></td><td class="am-metric">' + currency(sum('spend')) + '<small>Total usado</small></td><td class="am-metric">' + numberFormat(sum('impressions')) + '<small>Total</small></td><td class="am-metric">' + numberFormat(sum('reach')) + '<small>Contas Meta</small></td><td colspan="3"></td></tr>' : '';
    document.querySelectorAll('[data-level] .am-selected-pill').forEach((pill) => {
      if (pill.parentElement.dataset.level !== activeLevel) pill.remove();
    });
    const activeTab = document.querySelector('[data-level="' + activeLevel + '"]');
    let pill = activeTab?.querySelector('.am-selected-pill');
    if (activeTab && !pill) {
      pill = document.createElement('span'); pill.className = 'am-selected-pill'; activeTab.append(pill);
    }
    if (pill) {
      pill.hidden = !selectedCount;
      pill.innerHTML = selectedCount + ' item' + (selectedCount > 1 ? 's' : '') + ' selecionado' + (selectedCount > 1 ? 's' : '') + ' <svg class="am-pill-close" viewBox="0 0 20 20" aria-label="Limpar seleção"><use href="/assets/meta-business-icons.svg#close"/></svg>';
    }
  }

  async function enterAdsManager() {
    if (!location.hash.startsWith(routePrefix)) return;
    document.title = 'Gestor de Anúncios - Gerir anúncios - Campanhas';
    const startedAt = Date.now();
    if (document.querySelector('#ads-manager-app')) {
      syncRouteAccount();
      return;
    }
    const loading = showLoading();
    try {
      const response = await fetch('/pages/ads_manager.html', { cache: 'no-store' });
      if (!response.ok) throw new Error('Não foi possível abrir o Gerenciador de Anúncios.');
      const html = await response.text();
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const app = parsed.querySelector('#ads-manager-app');
      if (!app) throw new Error('A tela do Gerenciador de Anúncios está indisponível.');
      document.body.className = 'ads-manager-page';
      document.body.replaceChildren(document.importNode(app, true), loading.node);
      renderBusinessItems();
      bindControls();
      syncRouteAccount();
      renderRows();
      await finishLoading(loading, startedAt);
    } catch (error) {
      hideLoading(loading);
      showToast(error.message || 'Erro ao abrir o Gerenciador de Anúncios.');
    }
  }

  function syncRouteAccount() {
    const accountId = hashParams().get('act') || defaultAccount;
    const app = document.querySelector('#ads-manager-app');
    if (app) app.classList.toggle('am-compact-account', accountId !== defaultAccount);
    const score = document.querySelector('.am-score');
    if (score) score.textContent = accountId === defaultAccount ? '17' : '100';
    const dateLabel = document.querySelector('.am-date-button span');
    const dateParts = hashParams().get('date')?.split(',');
    const bounds = dateParts?.[0]?.split('_');
    const dateNames = { today: 'Hoje', yesterday: 'Ontem', last_7d: 'Últimos 7 dias', last_30d: 'Últimos 30 dias', last_90d: 'Últimos 90 dias', custom: 'Personalizado' };
    if (dateLabel && bounds?.length === 2 && bounds.every((value) => /^\d{4}-\d{2}-\d{2}$/.test(value))) {
      const format = (value) => new Date(value + 'T12:00:00').toLocaleDateString('pt-BR');
      dateLabel.textContent = (dateNames[dateParts[1]] || 'Período') + ': ' + format(bounds[0]) + ' – ' + format(bounds[1]);
    } else if (dateLabel && accountId !== defaultAccount) {
      const end = new Date();
      end.setDate(end.getDate() - 1);
      const start = new Date(end);
      start.setDate(start.getDate() - 29);
      const format = (date) => date.toLocaleDateString('pt-BR');
      dateLabel.textContent = 'Últimos 30 dias: ' + format(start) + ' – ' + format(end);
    }
    if (app?.dataset.currentAccount && app.dataset.currentAccount !== accountId) {
      activeFilter = 'all';
      searchQuery = '';
      advancedFilters = { status: 'all', objective: 'all' };
      parentFilters = {};
      activeLevel = 'campaigns';
      document.title = 'Gestor de Anúncios - Gerir anúncios - Campanhas';
      app.querySelector('.am-topbar h1').textContent = 'Campanhas';
      app.querySelectorAll('[data-level]').forEach((tab) => tab.classList.toggle('is-active', tab.dataset.level === activeLevel));
      app.querySelector('.am-campaign-table')?.classList.remove('am-current-adsets', 'am-current-ads');
      const search = app.querySelector('.am-search-bar input');
      if (search) search.value = '';
      app.querySelectorAll('[data-filter]').forEach((chip) => chip.classList.toggle('is-selected', chip.dataset.filter === 'all'));
    }
    const label = document.querySelector('[data-account-id]');
    const currentAccount = Object.values(portfolios).flat().find((account) => account.id === accountId);
    if (label) label.textContent = currentAccount?.name || accountId;
    const suffix = document.querySelector('.am-account-title > span');
    if (suffix) suffix.textContent = '(' + accountId.slice(0, 8) + '…)';
    document.querySelector('.am-account-trigger')?.setAttribute('aria-expanded', 'false');
    const pop = document.querySelector('.am-account-popover');
    if (pop) pop.hidden = true;
    const accountBusiness = Object.entries(portfolios).find(([, accounts]) => accounts.some((account) => account.id === accountId));
    activeBusiness = accountBusiness?.[0] || '';
    const initials = portfolioInitials(activeBusiness);
    const accountAvatar = document.querySelector('.am-account-trigger .am-account-avatar');
    if (accountAvatar) accountAvatar.textContent = initials;
    if (app?.dataset.currentAccount !== accountId) selectedIds.clear();
    if (app) app.dataset.currentAccount = accountId;
    selectedCount = datasets().filter((item) => selectedIds.has(item.id)).length;
    if (document.querySelector('#ads-manager-app')) {
      replaceAccounts(activeBusiness);
      document.querySelectorAll('.am-business-item').forEach((item) => item.classList.toggle('is-current', item.dataset.business === activeBusiness));
      document.querySelectorAll('.am-adaccount-option').forEach((option) => option.classList.toggle('is-selected', option.dataset.account === accountId));
    }
    renderRows();
  }

  function portfolioInitials(key) {
    if (portfolioDisplay[key]) return portfolioDisplay[key];
    const record = businessRecords.find((business) => business.key === key);
    const name = (record?.name || '').replace(/^\d[\d.]*\s*/, '').trim();
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'BM';
  }

  function renderBusinessItems() {
    const list = document.querySelector('[data-business-rows]');
    if (!list) return;
    const businessList = list.closest('.am-business-list');
    businessList?.classList.remove('is-expanded');
    const seeMore = businessList?.querySelector('.am-see-more');
    if (seeMore) {
      seeMore.hidden = businessRecords.length <= 12;
      seeMore.setAttribute('aria-expanded', 'false');
      seeMore.querySelector('span').textContent = 'Ver mais';
    }
    list.replaceChildren();
    businessRecords.forEach((business, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'am-business-item';
      button.hidden = index >= 12;
      button.dataset.business = business.key;
      const avatar = document.createElement('span');
      avatar.className = 'am-business-avatar ' + avatarColors[index % avatarColors.length];
      avatar.textContent = portfolioInitials(business.key);
      const details = document.createElement('span');
      const name = document.createElement('b');
      name.textContent = business.name;
      const count = document.createElement('small');
      count.textContent = business.accounts.length + ' conta' + (business.accounts.length === 1 ? '' : 's') + ' de anúncios';
      details.append(name, count);
      button.append(avatar, details);
      list.append(button);
    });
  }

  function replaceAccounts(businessKey) {
    activeBusiness = businessKey;
    const list = document.querySelector('.am-adaccount-list');
    if (!list) return;
    const currentId = hashParams().get('act') || defaultAccount;
    const accounts = businessKey ? (portfolios[businessKey] || []) : [{ id: currentId, name: currentId, label: currentId }];
    list.innerHTML = '<h3>' + accounts.length + ' conta' + (accounts.length === 1 ? '' : 's') + ' de anúncios</h3>' + (accounts.length ? accounts.map((account) => '<button class="am-adaccount-option ' + (account.id === currentId ? 'is-selected' : '') + '" data-account="' + escapeHtml(account.id) + '" data-name="' + escapeHtml(account.name) + '"><span class="am-radio"></span><span class="am-ad-icon"><svg><use href="/assets/meta-business-icons.svg#business"/></svg></span><span><b>' + escapeHtml(account.label) + '</b><small>Identificação da conta de anúncios:<br>' + escapeHtml(account.id) + '</small></span><span class="am-option-more"><svg><use href="/assets/meta-business-icons.svg#more"/></svg></span></button>').join('') : '<p class="am-no-accounts">Este portfólio ainda não tem contas de anúncios.</p>');
  }

  function bindControls() {
    const app = document.querySelector('#ads-manager-app');
    if (!app || app.dataset.bound) return;
    app.dataset.bound = 'true';
    applyColumns();
    app.classList.toggle('am-compact-rows', Boolean(store.preferences?.compact));
    const assistant = document.createElement('button');
    assistant.type = 'button';
    assistant.className = 'am-assistant-button';
    assistant.setAttribute('aria-label', 'Assistente de negócios');
    assistant.title = 'Assistente de negócios';
    assistant.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="am-assistant-gradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d945f5"/><stop offset="1" stop-color="#5946f2"/></linearGradient></defs><g fill="url(#am-assistant-gradient)">' +
      Array.from({ length: 8 }, (_, index) => '<ellipse cx="20" cy="7" rx="3.5" ry="6" transform="rotate(' + index * 45 + ' 20 20)"/>').join('') + '</g></svg>';
    app.append(assistant);
    assistant.addEventListener('click', () => {
      const items = datasets();
      dialog('Assistente de negócios', '<p>Resumo da conta selecionada</p><p>' + items.length + ' item(ns) neste nível e ' + items.filter((item) => item.enabled).length + ' ativado(s).</p>', [
        { label: 'Fechar' }, { label: 'Analisar resultados', primary: true, action: (_, close) => { close(); analyzeItems(); } }
      ]);
    });
    app.querySelectorAll('.am-inline-chevron use, .am-date-chevron use').forEach((icon) => icon.setAttribute('href', '/assets/meta-business-icons.svg#caret-down'));
    const popover = app.querySelector('.am-account-popover');
    app.querySelectorAll('.am-campaign-table thead th').forEach((header, index) => {
      const caret = header.querySelector('.am-th-caret');
      if (caret) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'am-column-menu';
        button.setAttribute('aria-label', 'Opções de ' + header.querySelector('span')?.textContent.trim());
        caret.querySelector('use')?.setAttribute('href', '/assets/meta-business-icons.svg#caret-down');
        caret.replaceWith(button);
        button.append(caret);
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          const options = [{ label: 'Ordenar crescente', value: 'asc' }, { label: 'Ordenar decrescente', value: 'desc' }];
          if (index >= 3 && index <= 13) options.push({ label: 'Ocultar coluna', value: 'hide' });
          showMenu(button, header.querySelector('span')?.textContent.trim() || 'Coluna', options, (value) => {
            if (value === 'hide') {
              store.hiddenColumns = [...new Set([...(store.hiddenColumns || []), index + 1])];
              applyColumns(); saveStore();
            } else {
              sortColumn = index; sortAscending = value === 'asc';
              app.querySelectorAll('.am-campaign-table thead th').forEach((cell) => {
                cell.classList.toggle('is-sorted', cell === header);
                cell.removeAttribute('aria-sort');
              });
              header.setAttribute('aria-sort', sortAscending ? 'ascending' : 'descending');
              renderRows();
            }
          });
        });
      }
      if (!header.querySelector('.am-sort-icon')) return;
      header.tabIndex = 0;
      header.title = 'Ordenar coluna';
      const sort = () => {
        sortAscending = sortColumn === index ? !sortAscending : true;
        sortColumn = index;
        app.querySelectorAll('.am-campaign-table thead th').forEach((cell) => {
          cell.classList.toggle('is-sorted', cell === header);
          cell.removeAttribute('aria-sort');
          const icon = cell.querySelector('.am-sort-icon use');
          if (icon) icon.setAttribute('href', '/assets/meta-business-icons.svg#' + (cell === header ? 'sort-down' : 'sort'));
        });
        header.setAttribute('aria-sort', sortAscending ? 'ascending' : 'descending');
        renderRows();
      };
      header.addEventListener('click', sort);
      header.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); sort(); }
      });
    });
    app.querySelectorAll('.am-rail-icon').forEach((button) => {
      button.title = button.getAttribute('aria-label') || '';
      button.addEventListener('click', () => {
        const label = button.getAttribute('aria-label');
        if (navigationPanel) { closeNavigation(); return; }
        if (label === 'Pesquisar') { app.querySelector('.am-search-bar input')?.focus(); return; }
        if (label === 'Todas as ferramentas') { showNavigation('Campanhas'); return; }
        openTool(label);
      });
    });
    app.querySelector('.am-account-trigger')?.addEventListener('click', (event) => {
      event.stopPropagation();
      const opening = popover.hidden;
      popover.hidden = !opening;
      app.querySelector('.am-account-trigger').setAttribute('aria-expanded', String(opening));
    });
    app.querySelector('.am-business-list')?.addEventListener('click', (event) => {
      const button = event.target.closest('.am-business-item');
      if (!button) return;
      app.querySelectorAll('.am-business-item').forEach((item) => item.classList.remove('is-current'));
      button.classList.add('is-current');
      replaceAccounts(button.dataset.business);
      const search = app.querySelector('.am-account-search input');
      if (search) search.value = '';
    });
    app.querySelector('.am-see-more')?.addEventListener('click', (event) => {
      const list = app.querySelector('.am-business-list');
      const expanded = !list.classList.contains('is-expanded');
      list.classList.toggle('is-expanded', expanded);
      event.currentTarget.setAttribute('aria-expanded', String(expanded));
      event.currentTarget.querySelector('span').textContent = expanded ? 'Ver menos' : 'Ver mais';
      app.querySelectorAll('[data-business-rows] .am-business-item').forEach((item, index) => item.hidden = !expanded && index >= 12);
    });
    app.querySelector('.am-adaccount-list')?.addEventListener('click', (event) => {
      const button = event.target.closest('.am-adaccount-option');
      if (!button || !button.dataset.account) return;
      const params = hashParams();
      params.set('act', button.dataset.account);
      params.delete('business_id');
      if (button.dataset.account !== defaultAccount) params.delete('selected_ad_ids');
      if (businessIds[activeBusiness]) params.set('business_id', businessIds[activeBusiness]);
      location.hash = routePrefix + '?' + params.toString();
    });
    app.querySelector('.am-account-search input')?.addEventListener('input', (event) => {
      const q = event.target.value.toLocaleLowerCase();
      const expanded = app.querySelector('.am-business-list')?.classList.contains('is-expanded');
      app.querySelectorAll('.am-business-item').forEach((item, index) => {
        const matches = item.textContent.toLocaleLowerCase().includes(q);
        item.hidden = q ? !matches : (!item.classList.contains('is-own') && !expanded && index >= 12);
      });
      const seeMore = app.querySelector('.am-see-more');
      if (seeMore) seeMore.hidden = Boolean(q) || businessRecords.length <= 12;
      app.querySelectorAll('.am-adaccount-option').forEach((item) => item.hidden = !item.textContent.toLocaleLowerCase().includes(q));
    });
    app.addEventListener('click', (event) => {
      if (event.target.closest('.am-pill-close')) {
        event.stopPropagation(); selectedIds.clear(); refreshItems(); return;
      }
      const filterChip = event.target.closest('.am-chip');
      if (filterChip && filterChip.closest('.am-filter-chips')) {
        app.querySelectorAll('.am-filter-chips .am-chip').forEach((chip) => chip.classList.remove('is-selected'));
        filterChip.classList.add('is-selected');
        activeFilter = filterChip.dataset.filter || 'all';
        renderRows();
      }
      const menuButton = event.target.closest('.am-more-filter, .am-filter-right button, .am-date-button, .am-opportunity, .am-toolbar-right button, .am-more-button');
      if (menuButton) {
        const action = menuButton.dataset.action;
        const label = menuButton.getAttribute('aria-label') || menuButton.textContent.trim();
        if (label === 'Criar uma visualização') { saveView(); return; }
        if (label === 'Filtros' || menuButton.matches('.am-opportunity')) {
          if (label === 'Filtros') openFilters(); else openTool('Pontuação de oportunidade');
          return;
        }
        if (label === 'Baixar') { exportCsv(); return; }
        if (label === 'Abrir gráfico') { analyzeItems(); return; }
        if (label === 'Relatórios') { openTool(label); return; }
        const menus = {
          columns: ['Desempenho', 'Entrega', 'Configurar colunas'],
          breakdown: ['Nenhum', 'Status', 'Objetivo'],
          group: ['Nenhum', 'Status', 'Objetivo'],
          more: ['Duplicar', 'Editar', 'Exportar CSV', 'Histórico', 'Excluir'],
        };
        let choices = menus[action] || [];
        if (menuButton.matches('.am-date-button')) choices = ['Hoje', 'Ontem', 'Últimos 7 dias', 'Últimos 30 dias', 'Últimos 90 dias', 'Personalizado'];
        if (menuButton.matches('.am-more-filter, .am-filter-right button')) choices = ['Todos os anúncios', 'Ações', 'Anúncios ativos', 'Foi apresentado'];
        if (menuButton.matches('.am-more-filter')) {
          const views = (store.views || []).map((view, index) => ({ label: view.name, value: 'view:' + index }));
          showMenu(menuButton, 'Visualizações', [...choices.map((name) => ({ label: name, value: name })), ...views], (value) => {
            if (value.startsWith('view:')) {
              const view = store.views[Number(value.slice(5))];
              store.hiddenColumns = view.columns; applyColumns(); saveStore();
              app.querySelector('[data-filter="' + view.filter + '"]')?.click();
            } else [...app.querySelectorAll('[data-filter]')].find((chip) => chip.textContent.trim() === value)?.click();
          });
          return;
        }
        if (menuButton.matches('.am-opportunity')) choices = ['Pontuação de oportunidade', 'Ver recomendações'];
        showMenu(menuButton, label, choices.map((name) => ({label: name, value: name})), (value) => {
          if (menuButton.matches('.am-date-button')) {
            if (value === 'Personalizado') customDate(); else dateRange(value);
          } else if (menuButton.matches('.am-more-filter, .am-filter-right button')) {
            [...app.querySelectorAll('[data-filter]')].find((chip) => chip.textContent.trim() === value)?.click();
          } else if (action === 'columns') {
            if (value === 'Configurar colunas') { configureColumns(); return; }
            store.hiddenColumns = value === 'Entrega' ? [6, 7, 8, 9, 10, 11] : [];
            applyColumns(); saveStore();
            menuButton.childNodes.forEach((node) => { if (node.nodeType === Node.TEXT_NODE) node.textContent = 'Colunas: ' + value; });
          } else if (action === 'group' || action === 'breakdown') {
            if (action === 'group') grouping = value; else breakdown = value;
            menuButton.childNodes.forEach((node) => { if (node.nodeType === Node.TEXT_NODE) node.textContent = (action === 'group' ? 'Agrupar: ' : 'Discriminação: ') + value; });
            renderRows();
          } else if (action === 'more') {
            if (value === 'Duplicar') duplicateItems();
            else if (value === 'Editar' && selectedItems().length) openEditor({ items: selectedItems() });
            else if (value === 'Exportar CSV') exportCsv();
            else if (value === 'Histórico') showHistory();
            else if (value === 'Excluir') deleteItems();
            else showToast('Selecione um item primeiro.');
          }
        });
        return;
      }
      const level = event.target.closest('[data-level]');
      if (level) {
        switchLevel(level.dataset.level);
      }
      const toggle = event.target.closest('.am-toggle');
      if (toggle) {
        const item = datasets().find((entry) => entry.id === toggle.closest('tr')?.dataset.row);
        if (item) {
          markDraft(item); item.enabled = !item.enabled;
          item.delivery = item.enabled ? 'Ativo' : 'Desativado';
          recordChange(item.enabled ? 'Item ativado' : 'Item desativado');
          renderRows(); showToast('Status salvo como rascunho.');
        }
      }
      const rowName = event.target.closest('.am-row-name');
      if (rowName) {
        event.preventDefault();
        const item = datasets().find((entry) => entry.id === rowName.closest('tr')?.dataset.row);
        if (item) { selectedIds.clear(); selectedIds.add(item.id); refreshItems(); openEditor({ items: [item] }); }
        return;
      }
      if (event.target.matches('.am-campaign-table tbody input[type=checkbox]')) {
        const rowId = event.target.closest('tr')?.dataset.row;
        if (rowId) event.target.checked ? selectedIds.add(rowId) : selectedIds.delete(rowId);
        selectedCount = selectedIds.size;
        renderRows();
      }
      if (event.target.matches('.am-campaign-table thead input[type=checkbox]')) {
        datasets().forEach((item) => event.target.checked ? selectedIds.add(item.id) : selectedIds.delete(item.id));
        selectedCount = selectedIds.size;
        renderRows();
      }
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (action === 'create') openModal();
      else if (action === 'duplicate') duplicateItems();
      else if (action === 'edit' && selectedItems().length) openEditor({ items: selectedItems() });
      else if (action === 'analyze') analyzeItems();
      else if (action === 'ab') openExperiment();
      else if (event.target.closest('.am-top-actions .am-primary-button')) draftAction(false);
      else if (event.target.closest('.am-top-actions .am-outline-button')) draftAction(true);
      else if (event.target.closest('[aria-label="Atualizar"]')) {
        const loading = showLoading();
        renderRows();
        finishLoading(loading, Date.now(), 400);
        showToast('Tabela local atualizada.');
      }
      else if (event.target.closest('.am-profile')) openTool('Perfil do Facebook');
      else if (event.target.closest('.am-top-actions [aria-label="Mais opções"]')) {
        const anchor = event.target.closest('button');
        showMenu(anchor, 'Mais opções', ['Exportar CSV', 'Histórico', 'Configurações'].map((label) => ({ label, value: label })), (value) => {
          if (value === 'Exportar CSV') exportCsv(); else if (value === 'Histórico') showHistory(); else openTool(value);
        });
      }
      else if (event.target.closest('[aria-label="Adicionar coluna"]')) configureColumns();
      else if (event.target.closest('.am-side-tools button')) {
        const label = event.target.closest('button').getAttribute('aria-label');
        if (label === 'Editar') {
          if (selectedItems().length) openEditor({ items: selectedItems() });
          else showToast('Selecione um item para editar.');
        } else openTool(label);
      }
    });
    app.querySelector('.am-search-bar input')?.addEventListener('input', (event) => {
      searchQuery = event.target.value.trim().toLocaleLowerCase();
      renderRows();
    });
    document.addEventListener('click', (event) => {
      if (navigationPanel && !navigationPanel.contains(event.target) && !event.target.closest('.am-rail-icon')) closeNavigation();
      if (openMenuElement && !openMenuElement.contains(event.target) && !event.target.closest('.am-more-filter, .am-filter-right button, .am-date-button, .am-opportunity, .am-toolbar-right button, .am-more-button, .am-top-actions [aria-label="Mais opções"]')) closeMenu();
      if (!event.target.closest('.am-account-wrap')) {
        if (popover) popover.hidden = true;
        app.querySelector('.am-account-trigger')?.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      closeMenu();
      closeNavigation();
      if (popover && !popover.hidden) {
        popover.hidden = true;
        const trigger = app.querySelector('.am-account-trigger');
        trigger?.setAttribute('aria-expanded', 'false');
        trigger?.focus();
      }
      const dialog = app.querySelector('.am-modal-backdrop');
      if (dialog && !dialog.hidden) dialog.hidden = true;
    });
    const modal = app.querySelector('.am-modal-backdrop');
    app.querySelectorAll('[data-objective]').forEach((button) => button.addEventListener('click', () => {
      selectedObjective = button.dataset.objective;
      app.querySelectorAll('[data-objective]').forEach((item) => item.classList.toggle('is-selected', item === button));
      app.querySelector('.am-modal-next').disabled = false;
    }));
    app.querySelector('.am-modal-close')?.addEventListener('click', () => modal.hidden = true);
    app.querySelector('.am-modal-cancel')?.addEventListener('click', () => modal.hidden = true);
    app.querySelector('.am-modal-next')?.addEventListener('click', () => {
      if (!selectedObjective) return;
      modal.hidden = true;
      openEditor({ creating: true, objective: selectedObjective });
      selectedObjective = '';
    });
    renderRows();
  }

  function openModal() {
    if (activeLevel !== 'campaigns') { openEditor({ creating: true }); return; }
    const modal = document.querySelector('.am-modal-backdrop');
    if (modal) {
      selectedObjective = '';
      modal.querySelectorAll('[data-objective]').forEach((button) => button.classList.remove('is-selected'));
      modal.querySelector('.am-modal-next').disabled = true;
      modal.hidden = false;
      document.querySelector('.am-objectives button')?.focus();
    }
  }

  document.addEventListener('DOMContentLoaded', enterAdsManager);
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith(routePrefix)) {
      if (!document.querySelector('#ads-manager-app')) enterAdsManager();
      else {
        syncRouteAccount();
      }
    } else if (document.body.classList.contains('ads-manager-page')) {
      location.reload();
    }
  });
  if (document.readyState !== 'loading') enterAdsManager();
})();
