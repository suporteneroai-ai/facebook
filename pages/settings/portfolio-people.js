(async function () {
  'use strict';
  const body = document.getElementById('people-tbody');
  if (!body) return;
  const store = window.LocalPortfolios;
  let portfolio = await store.current();
  if (portfolio) portfolio = await store.touch(portfolio.id) || portfolio;
  const modal = document.getElementById('modal-invite');
  const email = document.getElementById('invite-email');
  const escape = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function date(value) {
    return value ? new Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'short', year:'numeric' }).format(new Date(value)).replace('.', '') : '—';
  }
  function render() {
    if (!portfolio) { body.replaceChildren(); return; }
    const people = [{ name:portfolio.contact || 'Contato do portfólio', owner:true, role:'admin', lastActiveAt:portfolio.lastActiveAt }, ...(portfolio.invitedPeople || [])];
    body.innerHTML = people.map((person, index) => `<tr class="x-tr" data-person-index="${index}">
      <td class="x-td x-td-name"><div class="x-person-cell"><div class="x-person-avatar"><span class="x-person-id-icon" aria-hidden="true"></span><img class="x-person-facebook" src="/assets/social-fb-color.svg" alt="Facebook"></div>
      <div class="x-person-meta"><div class="x-person-name">${escape(person.name || person.email)}</div>${person.owner ? '' : `<div class="x-person-email">${escape(person.email)}</div>`}</div></div></td>
      <td class="x-td x-td-access"><div class="x-access-cell"><span class="x-access-label">${person.role === 'admin' ? 'Acesso total' : 'Acesso parcial'}</span><span class="x-access-sub">${person.role === 'admin' ? 'Tudo' : 'Ativos atribuídos'}</span>
      ${person.owner ? '' : `<button type="button" class="x-access-adv" data-person-action="advanced">Opções avançadas</button>${person.finance ? '<div class="x-access-finance">Finanças (ver e gerenciar)</div>' : ''}`}</div></td>
      <td class="x-td x-td-last">${date(person.lastActiveAt)} <span class="x-badge ${person.owner ? 'x-badge-active' : ''}">${person.owner ? 'Ativo' : 'Pendente'}</span></td>
      <td class="x-td x-td-status"><div class="x-row-actions"><button type="button" class="x-row-btn" data-person-action="details">Detalhes</button></div></td></tr>`).join('');
  }
  function showDetails(index, advanced) {
    const person = index === 0 ? { name:portfolio.contact, role:'admin', owner:true } : portfolio.invitedPeople[index - 1];
    if (!person) return;
    const dialog = document.createElement('dialog'); dialog.className = 'local-portfolio-dialog';
    dialog.innerHTML = `<form><header><h2>${advanced ? 'Opções avançadas' : 'Detalhes da pessoa'}</h2><button type="button" class="local-close" aria-label="Fechar">×</button></header>
      <div class="local-dialog-body"><p>${escape(person.name || person.email)}</p><p>${person.role === 'admin' ? 'Acesso total · Tudo' : 'Acesso parcial'}</p>
      ${person.owner ? '<p>Contato principal do portfólio.</p>' : `<label><input type="checkbox" name="finance" ${person.finance ? 'checked' : ''}> Finanças (ver e gerenciar)</label>`}</div>
      <footer><button type="button" data-close>Fechar</button>${person.owner ? '' : '<button type="submit" class="local-primary">Guardar</button>'}</footer></form>`;
    document.body.append(dialog);
    dialog.querySelectorAll('.local-close,[data-close]').forEach(b => b.onclick = () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove(), { once:true });
    dialog.querySelector('form').onsubmit = async event => {
      event.preventDefault();
      if (person.owner) return;
      const invitedPeople = (portfolio.invitedPeople || []).map((p, i) => i === index - 1 ? { ...p, finance:dialog.querySelector('[name=finance]').checked } : p);
      try { portfolio = await store.update(portfolio, { invitedPeople }, 'Permissões locais atualizadas'); render(); dialog.close(); }
      catch (error) { dialog.querySelector('.local-dialog-body').append(document.createTextNode(error.message)); }
    };
    dialog.showModal();
  }
  body.addEventListener('click', event => {
    const button = event.target.closest('[data-person-action]');
    if (button) showDetails(Number(button.closest('tr').dataset.personIndex), button.dataset.personAction === 'advanced');
  });
  window.addEventListener('portfolio-activity', event => {
    if (portfolio && event.detail.id === portfolio.id) { portfolio.lastActiveAt = event.detail.at; render(); }
  });
  render();
  if (!portfolio || !modal) return;
  const invite = modal.querySelector('.x-modal-footer .x-btn-primary');
  const hint = document.createElement('p'); hint.className = 'x-hint'; hint.setAttribute('role', 'status');
  modal.querySelector('.x-modal-body').append(hint);
  invite.onclick = async () => {
    if (!email.reportValidity() || !email.value.trim()) { email.focus(); return; }
    const address = email.value.trim().toLowerCase();
    if ((portfolio.email || '').toLowerCase() === address || (portfolio.invitedPeople || []).some(p => p.email === address)) {
      hint.textContent = 'Este email já está cadastrado.'; return;
    }
    const role = modal.querySelector('[name=biz-role]:checked')?.value || 'employee';
    invite.disabled = true;
    try {
      const invitedPeople = [...(portfolio.invitedPeople || []), { email:address, role, finance:false, at:new Date().toISOString() }];
      portfolio = await store.update(portfolio, { invitedPeople }, 'Convite local registrado');
      render(); modal.classList.add('x-hidden'); email.value = ''; hint.textContent = 'Convite registrado localmente. Nenhum email foi enviado.';
    } catch (error) { hint.textContent = error.message; }
    finally { invite.disabled = false; }
  };
  if (new URLSearchParams(location.search).get('invite') === 'admin') {
    document.getElementById('btn-invite').click();
    const admin = modal.querySelector('[name=biz-role][value=admin]');
    if (admin) { admin.checked = true; admin.dispatchEvent(new Event('change')); }
  }
})();
