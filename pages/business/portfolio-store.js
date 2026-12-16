(function () {
  'use strict';
  const colors = ['#b8df9c', '#d5a8e5', '#a9c9f2', '#f0bf9e', '#a3dbd1', '#e9b4cb'];
  const logoCache = new Map();
  function logo(record) {
    if (record.photo && /^data:image\/(png|jpeg|webp);base64,/i.test(record.photo)) return record.photo;
    if (/^\s*\p{N}/u.test(record.name || '')) return '/assets/business-portfolio.webp';
    const initial = (String(record.name || '').match(/\p{L}/u)?.[0] || '?').toLocaleUpperCase('pt-BR');
    const color = /^#[0-9a-f]{6}$/i.test(record.color || '') ? record.color : '#a9c9f2';
    const key = initial + color;
    if (record.generatedLogo && record.logoKey === key && record.generatedLogo.startsWith('data:image/webp;')) return record.generatedLogo;
    if (!logoCache.has(key)) {
      const canvas = document.createElement('canvas'); canvas.width = canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = color; ctx.fillRect(0, 0, 128, 128);
      const rgb = [1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) * .48));
      ctx.fillStyle = `rgb(${rgb.join(',')})`; ctx.font = '700 66px Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(initial, 64, 68);
      logoCache.set(key, canvas.toDataURL('image/webp', .95));
    }
    return logoCache.get(key);
  }
  function stampLogo(record) {
    const initial = (String(record.name || '').match(/\p{L}/u)?.[0] || '?').toLocaleUpperCase('pt-BR');
    if (!record.photo && !/^\s*\p{N}/u.test(record.name || '')) {
      record.generatedLogo = logo(record); record.logoKey = initial + (record.color || '#a9c9f2');
    } else { delete record.generatedLogo; delete record.logoKey; }
    return record;
  }
  function toWebp(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 512 / Math.max(image.width, image.height));
          canvas.width = Math.max(1, Math.round(image.width * scale)); canvas.height = Math.max(1, Math.round(image.height * scale));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/webp', .95));
        } catch (error) { reject(error); }
      };
      image.onerror = () => reject(new Error('Não foi possível converter a imagem.')); image.src = source;
    });
  }
  const database = new Promise((resolve, reject) => {
    const request = indexedDB.open('business-backup-local', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore('portfolios', { keyPath: 'id' });
      db.createObjectStore('preferences');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Feche outras abas e tente novamente.'));
  });
  async function transact(store, mode, operation) {
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const request = operation(tx.objectStore(store));
      let result;
      request.onsuccess = () => { result = request.result; };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || request.error);
      tx.onabort = () => reject(tx.error || request.error || new Error('Operação cancelada.'));
    });
  }
  const get = id => transact('portfolios', 'readonly', s => s.get(id));
  const denied = id => transact('preferences', 'readonly', s => s.get('denied:' + id));
  const canAccess = async id => !!id && !!(await get(id)) && !(await denied(id));
  const list = async () => {
    const records = await transact('portfolios', 'readonly', s => s.getAll());
    const keys = new Set(await transact('preferences', 'readonly', s => s.getAllKeys()));
    const accessible = records.filter(record => !keys.has('denied:' + record.id));
    const untouchedExample = record => {
      if (!record.example || record.history?.length !== 1 || record.history[0].action !== 'Exemplo local iniciado') return false;
      try { return !localStorage.getItem('backup.whatsappAccounts.' + record.id); } catch { return false; }
    };
    return accessible.filter(record => !untouchedExample(record));
  };
  const selected = () => transact('preferences', 'readonly', s => s.get('selected'));
  const select = async id => {
    if (id && !(await canAccess(id))) throw new Error('Portfólio indisponível.');
    return transact('preferences', 'readwrite', s => s.put(id, 'selected'));
  };
  function notifyAccessChanged() {
    try { localStorage.setItem('portfolio-access-changed', String(Date.now()) + Math.random()); } catch {}
  }
  const leave = async id => {
    if (!(await canAccess(id))) throw new Error('Portfólio indisponível.');
    await transact('preferences', 'readwrite', s => s.put(true, 'denied:' + id));
    if (await selected() === id) await select('');
    notifyAccessChanged();
  };
  const save = record => transact('portfolios', 'readwrite', s => s.put(record));
  async function touch(id) {
    if (!(await canAccess(id))) return null;
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction('portfolios', 'readwrite');
      const portfolios = tx.objectStore('portfolios');
      const request = portfolios.get(id);
      let record;
      request.onsuccess = () => {
        record = request.result;
        if (!record) return;
        const now = new Date();
        if (!record.lastActiveAt || new Date(record.lastActiveAt).toDateString() !== now.toDateString()) {
          record.lastActiveAt = now.toISOString();
          portfolios.put(record);
        }
      };
      tx.oncomplete = () => resolve(record || null);
      tx.onerror = () => reject(tx.error || request.error);
      tx.onabort = () => reject(tx.error || new Error('Não foi possível registrar a atividade.'));
    });
  }
  const remove = async id => {
    if (!(await canAccess(id))) throw new Error('Portfólio indisponível.');
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['portfolios', 'preferences'], 'readwrite');
      tx.objectStore('portfolios').delete(id);
      tx.objectStore('preferences').put(true, 'issued:' + id);
      tx.oncomplete = () => { notifyAccessChanged(); resolve(); };
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Não foi possível excluir o portfólio.'));
    });
  };
  async function initialize() {
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['portfolios', 'preferences'], 'readwrite');
      const preferences = tx.objectStore('preferences');
      const initialized = preferences.get('initialized');
      initialized.onsuccess = () => {
        if (initialized.result) return;
        preferences.put(true, 'initialized');
      };
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('Não foi possível iniciar o banco local.'));
    });
  }
  function randomId() {
    const bytes = new Uint32Array(2);
    crypto.getRandomValues(bytes);
    return String(1000000000000000n + ((BigInt(bytes[0]) << 32n) | BigInt(bytes[1])) % 9000000000000000n);
  }
  async function create(name, contact, email) {
    const now = new Date().toISOString();
    const record = {
      id: '', name, contact, email, color: colors[Math.floor(Math.random() * colors.length)],
      photo: '', mainPage: '', legalName: '', country: '', address: '', address2: '', city: '', region: '', postal: '', phone: '', website: '', taxId: '', adAccountLimit: 3,
      createdAt: now, updatedAt: now, history: [{ action: 'Portfólio criado', at: now }]
    };
    stampLogo(record);
    const db = await database;
    for (;;) {
      record.id = randomId();
      const inserted = await new Promise((resolve, reject) => {
        const tx = db.transaction(['portfolios', 'preferences'], 'readwrite');
        const portfolios = tx.objectStore('portfolios');
        const preferences = tx.objectStore('preferences');
        let collision = false;
        const issued = preferences.get('issued:' + record.id);
        issued.onsuccess = () => {
          if (issued.result) { collision = true; return; }
          const existing = portfolios.getKey(record.id);
          existing.onsuccess = () => {
            if (existing.result !== undefined) { collision = true; return; }
            portfolios.add(record);
            preferences.put(true, 'issued:' + record.id);
            preferences.put(record.id, 'selected');
          };
        };
        tx.oncomplete = () => resolve(!collision);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('Não foi possível criar o portfólio.'));
      });
      if (inserted) return record;
    }
  }
  async function current() {
    const requested = new URLSearchParams(location.search).get('business_id');
    if (requested && !(await canAccess(requested))) return null;
    const available = await list();
    const id = requested || await selected();
    let record = requested ? await get(requested) : available.find(item => item.id === id);
    if (!record) record = available.sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
    if (record) {
      let changed = false;
      if (/^data:image\/(png|jpeg);base64,/i.test(record.photo || '')) {
        try { record.photo = await toWebp(record.photo); changed = true; } catch {}
      }
      if (!record.photo && !/^\s*\p{N}/u.test(record.name || '') && !record.generatedLogo) {
        stampLogo(record); changed = true;
      }
      if (changed) await save(record);
    }
    if (record && record.id !== await selected()) await select(record.id);
    return record || null;
  }
  async function update(record, changes, action) {
    if (!(await canAccess(record.id))) throw new Error('Portfólio indisponível.');
    const fresh = await get(record.id);
    if (!fresh) throw new Error('Portfólio não encontrado.');
    const now = new Date().toISOString();
    const next = stampLogo({ ...fresh, ...changes, updatedAt: now, history: [...(fresh.history || []), { action, at: now }] });
    await save(next);
    return next;
  }
  window.LocalPortfolios = { get, list, selected, select, create, current, update, remove, leave, canAccess, initialize, logo, toWebp, touch };
})();
