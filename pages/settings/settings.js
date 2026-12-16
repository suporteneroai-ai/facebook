/* =====================================================
   META BUSINESS SUITE — SETTINGS / BUSINESS USERS JS
   ===================================================== */

(function () {
  'use strict';

  document.querySelectorAll('.x-sidenav-single, .x-sidenav-group-toggle, .x-sidenav-item').forEach(function (item) {
    Array.prototype.slice.call(item.childNodes).forEach(function (node) {
      if (node.nodeType !== 3 || !node.textContent.trim()) return;
      var label = document.createElement('span');
      label.className = 'x-sidenav-label';
      label.textContent = node.textContent.trim();
      item.replaceChild(label, node);
    });
  });

  function markCurrentSettingsPage() {
    var links = Array.from(document.querySelectorAll('.x-sidenav a.x-sidenav-single, .x-sidenav a.x-sidenav-item'));
    var normalizePath = function (path) { return path.replace(/\/+$/, '') || '/'; };
    var currentPath = normalizePath(location.pathname);
    var current = links.find(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return false;
      var url = new URL(link.href, location.href);
      return url.origin === location.origin && normalizePath(url.pathname) === currentPath;
    });
    if (!current) return;
    links.forEach(function (link) {
      link.classList.toggle('x-sidenav-active', link === current);
      if (link === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    var group = current.closest('.x-sidenav-group-items');
    if (group) {
      group.classList.remove('x-sidenav-group-items-hidden');
      var toggle = document.querySelector('[data-group="' + group.id.replace('group-', '') + '"]');
      if (toggle) toggle.classList.add('x-sidenav-group-open');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markCurrentSettingsPage);
  else markCurrentSettingsPage();

  /* ── Sidebar: accordion groups ── */
  document.querySelectorAll('.x-sidenav-group-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var groupId = 'group-' + btn.dataset.group;
      var items   = document.getElementById(groupId);
      var isOpen  = !items.classList.contains('x-sidenav-group-items-hidden');

      if (isOpen) {
        items.classList.add('x-sidenav-group-items-hidden');
        btn.classList.remove('x-sidenav-group-open');
      } else {
        items.classList.remove('x-sidenav-group-items-hidden');
        btn.classList.add('x-sidenav-group-open');
      }
    });
  });

  /* Sidebar collapse control and its accessible tooltip. */
  var sidebar = document.getElementById('sidebar');
  var collapseButton = document.getElementById('btn-collapse-bottom');
  if (sidebar && collapseButton) {
    var tooltip = document.createElement('div');
    tooltip.className = 'x-sidebar-tooltip';
    tooltip.id = 'settings-sidebar-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.hidden = true;
    document.body.appendChild(tooltip);
    function updateCollapse() {
      var collapsed = sidebar.classList.contains('x-sidebar-collapsed');
      tooltip.textContent = collapsed ? 'Expandir' : 'Fechar';
      collapseButton.setAttribute('aria-expanded', String(!collapsed));
      collapseButton.setAttribute('aria-label', collapsed ? 'Expandir o menu Configurações' : 'Fechar o menu Configurações');
      collapseButton.removeAttribute('title');
    }
    function positionTooltip() {
      var rect = collapseButton.getBoundingClientRect();
      tooltip.style.left = Math.min(window.innerWidth - tooltip.offsetWidth - 8, rect.right + 8) + 'px';
      tooltip.style.top = (rect.top + (rect.height - tooltip.offsetHeight) / 2) + 'px';
    }
    function showTooltip() {
      updateCollapse();
      tooltip.hidden = false;
      collapseButton.setAttribute('aria-describedby', tooltip.id);
      positionTooltip();
    }
    function hideTooltip() {
      tooltip.hidden = true;
      collapseButton.removeAttribute('aria-describedby');
    }
    updateCollapse();
    collapseButton.addEventListener('pointerenter', showTooltip);
    collapseButton.addEventListener('pointerleave', hideTooltip);
    collapseButton.addEventListener('focus', showTooltip);
    collapseButton.addEventListener('blur', hideTooltip);
    collapseButton.addEventListener('click', function () {
      sidebar.classList.toggle('x-sidebar-collapsed');
      updateCollapse();
      if (!tooltip.hidden) positionTooltip();
    });
    window.addEventListener('resize', function () { if (!tooltip.hidden) positionTooltip(); });
  }

  /* ── Table: row selection ── */
  window.selectRow = function (row, id) {
    // toggle selected on the clicked row
    var already = row.classList.contains('x-tr-selected');
    document.querySelectorAll('.x-tr').forEach(function (r) {
      r.classList.remove('x-tr-selected');
      var chk = r.querySelector('.x-row-check');
      if (chk) chk.checked = false;
    });
    if (!already) {
      row.classList.add('x-tr-selected');
      var chk = row.querySelector('.x-row-check');
      if (chk) chk.checked = true;
    }
  };

  /* ── Check-all ── */
  var checkAll = document.getElementById('check-all');
  if (checkAll) {
    checkAll.addEventListener('change', function () {
      document.querySelectorAll('.x-row-check').forEach(function (c) {
        c.checked = checkAll.checked;
      });
      document.querySelectorAll('.x-tr').forEach(function (r) {
        if (checkAll.checked) r.classList.add('x-tr-selected');
        else r.classList.remove('x-tr-selected');
      });
    });
  }

  /* ── Individual checkboxes (stop row-click propagation) ── */
  document.querySelectorAll('.x-row-check').forEach(function (chk) {
    chk.addEventListener('click', function (e) {
      e.stopPropagation();
      var row = chk.closest('.x-tr');
      if (chk.checked) row.classList.add('x-tr-selected');
      else             row.classList.remove('x-tr-selected');
    });
  });

  /* ── Modal: open ── */
  var btnInvite = document.getElementById('btn-invite');
  var modal     = document.getElementById('modal-invite');
  if (btnInvite && modal) {
    btnInvite.addEventListener('click', function () {
      modal.classList.remove('x-hidden');
    });
  }

  /* ── Modal: close ── */
  function closeModal() {
    if (modal) modal.classList.add('x-hidden');
  }
  var btnClose  = document.getElementById('modal-close');
  var btnCancel = document.getElementById('modal-cancel');
  if (btnClose)  btnClose.addEventListener('click', closeModal);
  if (btnCancel) btnCancel.addEventListener('click', closeModal);

  /* ── Modal: close on backdrop click ── */
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  /* ── Modal: role option checked state ── */
  document.querySelectorAll('input[name="biz-role"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      document.querySelectorAll('.x-role-opt').forEach(function (opt) {
        opt.classList.remove('x-role-checked');
      });
      radio.closest('.x-role-opt').classList.add('x-role-checked');
    });
  });

  /* ── Search filter ── */
  var searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.toLowerCase().trim();
      document.querySelectorAll('#people-tbody .x-tr').forEach(function (row) {
        var name  = row.querySelector('.x-person-name')  ? row.querySelector('.x-person-name').textContent.toLowerCase()  : '';
        var email = row.querySelector('.x-person-email') ? row.querySelector('.x-person-email').textContent.toLowerCase() : '';
        row.style.display = (!q || name.includes(q) || email.includes(q)) ? '' : 'none';
      });
    });
  }

  /* ── Row buttons: stop propagation ── */
  document.querySelectorAll('.x-row-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); });
  });

})();

/* Business Suite rail controls */
(function () {
  'use strict';
  var rail = document.querySelector('.br-rail');
  if (!rail) return;
  var popover = rail.querySelector('.br-popover');
  var frequency = rail.querySelector('.br-frequency');
  var frequent = rail.querySelector('.br-frequent');
  if (frequency && frequent) {
    frequency.addEventListener('click', function () {
      frequent.hidden = !frequent.hidden;
      frequency.setAttribute('aria-expanded', String(!frequent.hidden));
    });
  }
  function closePopover() {
    if (window.LocalPortfolioUI) window.LocalPortfolioUI.closeSelector(popover);
    popover.hidden = true;
    popover.replaceChildren();
  }
  function addLink(label, href) {
    var link = document.createElement('a');
    link.textContent = label;
    link.href = href;
    popover.appendChild(link);
  }
  function showMessage(message) {
    var text = document.createElement('p');
    text.textContent = message;
    popover.appendChild(text);
  }
  rail.querySelectorAll('[data-br-action]').forEach(function (button) {
    button.addEventListener('click', function () {
      var action = button.dataset.brAction;
      var wasOpen = !popover.hidden && popover.dataset.action === action;
      closePopover();
      if (wasOpen) return;
      popover.dataset.action = action;
      popover.hidden = false;
      if (action === 'business') {
        if (window.LocalPortfolioUI) {
          window.LocalPortfolioUI.selector(popover).catch(function () {
            showMessage('Não foi possível carregar os portfólios locais.');
          });
        } else {
          addLink('Informações do negócio', '/latest/settings/business_info');
          addLink('Criar portfólio empresarial', '/business/loginpage/?create_business_portfolio_for_bm=1');
        }
      } else if (action === 'search') {
        var input = document.createElement('input');
        input.type = 'search';
        input.placeholder = 'Pesquisar ferramentas';
        input.setAttribute('aria-label', 'Pesquisar ferramentas');
        popover.appendChild(input);
        var results = document.createElement('div');
        popover.appendChild(results);
        function renderResults() {
          results.replaceChildren();
          rail.querySelectorAll('.br-nav a.br-row').forEach(function (link) {
            if (link.textContent.toLowerCase().includes(input.value.toLowerCase().trim())) {
              var result = link.cloneNode(true);
              result.className = '';
              result.replaceChildren(document.createTextNode(link.getAttribute('aria-label')));
              results.appendChild(result);
            }
          });
        }
        input.addEventListener('input', renderResults);
        renderResults();
        input.focus();
      } else if (action === 'tools') {
        addLink('Configurações do negócio', '/latest/settings/business_info');
        addLink('Pessoas', '/latest/settings/business_users');
        addLink('Contas do WhatsApp', '/latest/settings/whatsapp_accounts');
        addLink('Faturação e pagamentos', '/latest/billing_hub/accounts');
      } else if (action === 'help') {
        addLink('Guia de configuração', '/latest/settings/setup_guide');
      } else {
        closePopover();
      }
    });
  });
  document.addEventListener('click', function (event) {
    if (!rail.contains(event.target)) closePopover();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !popover.hidden) closePopover();
  });
})();
