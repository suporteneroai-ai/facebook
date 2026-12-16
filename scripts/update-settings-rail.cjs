// Keep the shared navigation in the settings pages consistent.
const fs = require('node:fs');
const path = require('node:path');
const directory = path.join(__dirname, '..', 'pages', 'settings');
const escapeHtml = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const icon = name => '<span class="br-icon br-icon-' + name + '" aria-hidden="true"></span>';
const row = (name, label, href) => {
  const tag = href ? 'a' : 'button';
  const attrs = href ? ' href="' + escapeHtml(href) + '"' : ' type="button" data-br-action="' + name + '"';
  return '<' + tag + ' class="br-row" aria-label="' + label + '"' + attrs + '>' +
    icon(name) + '<span class="br-label">' + label + '</span></' + tag + '>';
};
for (const file of fs.readdirSync(directory).filter(name => name.endsWith('.html'))) {
  const target = path.join(directory, file);
  let html = fs.readFileSync(target, 'utf8');
  const previous = html.match(/<aside class="x-icon-rail(?: br-rail)?"[\s\S]*?<\/aside>/);
  if (!previous) continue;
  const business = previous[0].match(/class="x-rail-business"[\s\S]*?<span>([^<]+)<\/span>/);
  const businessName = business ? business[1] : (previous[0].match(/data-br-business-name>([^<]+)</) || [])[1] || 'Portfólio empresarial';
  const ads = previous[0].match(/class="x-product-link product-adsmanager" href="([^"]+)"/) ||
    previous[0].match(/class="br-row" aria-label="Gestor de Anúncios" href="([^"]+)"/);
  const adsHref = ads ? ads[1].replace(/&amp;/g, '&') : '/#/adsmanager/manage/campaigns';
  const rail = [
    '<aside class="x-icon-rail br-rail" aria-label="Meta Business Suite">',
    '<a class="br-brand" href="/" aria-label="Meta Business Suite"><img src="/assets/meta-logo-mark.png" alt=""><span class="br-brand-text">Meta<br><strong>Business Suite</strong></span></a>',
    '<button class="br-business" type="button" data-br-action="business" aria-label="Selecionar portfólio"><span class="br-business-icon"><img src="/assets/business-portfolio.png" alt=""></span><span class="br-label" data-br-business-name>' + businessName + '</span><span class="br-chevron br-label" aria-hidden="true"></span></button>',
    '<nav class="br-nav" aria-label="Ferramentas do Business Suite">',
    row('home', 'Página inicial'),
    row('notifications', 'Notificações', '/latest/settings/notifications'),
    row('ads-manager', 'Gestor de Anúncios', adsHref),
    row('inbox', 'Caixa de entrada'),
    row('content', 'Conteúdos'),
    row('planner', 'Organizador'),
    row('ads', 'Anúncios', adsHref),
    row('statistics', 'Estatísticas'),
    '<div class="br-divider"></div>',
    '<button class="br-frequency" type="button" aria-expanded="true"><span class="br-label">Utilizadas com frequência</span><span class="br-frequency-arrow br-label" aria-hidden="true">⌃</span></button>',
    '<div class="br-frequent">',
    row('support', 'Página de apoio para negócios', '/latest/settings/setup_guide'),
    row('events', 'Gestor de Eventos'),
    row('billing', 'Faturação e pagamentos', '/latest/billing_hub/accounts'),
    '</div>',
    '<div class="br-divider"></div>',
    row('tools', 'Mais ferramentas'),
    '</nav>',
    '<div class="br-bottom">',
    row('search', 'Pesquisar'),
    '<a class="br-row br-current" href="/latest/settings/business_info" aria-label="Definições" aria-current="true">' + icon('settings') + '<span class="br-label">Definições</span></a>',
    row('help', 'Ajuda'),
    '</div>',
    '<div class="br-popover" hidden></div>',
    '</aside>'
  ].join('\n');
  html = html.replace(previous[0], rail)
    .replace(/settings\.css\?v=[^"]+/g, 'settings.css?v=20261216-business-rail')
    .replace(/settings\.js\?v=[^"]+/g, 'settings.js?v=20261216-business-rail');
  fs.writeFileSync(target, html);
}
