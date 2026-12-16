const http = require('node:http');
const fs   = require('node:fs');
const path = require('node:path');

const root = __dirname;
const port = Number(process.env.PORT || 4000);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css' : 'text/css; charset=utf-8',
  '.js'  : 'text/javascript; charset=utf-8',
  '.svg' : 'image/svg+xml',
  '.webp': 'image/webp',
  '.png' : 'image/png',
  '.jpg' : 'image/jpeg',
  '.mp4' : 'video/mp4',
  '.ico' : 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff' : 'font/woff',
};

const routes = {
  '/'         : 'index.html',
  '/business/tools/ads-manager': 'index.html',
  '/business/tools/ads-manager/': 'index.html',
  '/business/loginpage': 'pages/business/loginpage.html',
  '/business/loginpage/': 'pages/business/loginpage.html',
  '/latest/settings/business_users' : 'pages/settings/business_users.html',
  '/latest/settings/business_users/': 'pages/settings/business_users.html',
  '/latest/settings/business_info' : 'pages/settings/business_info.html',
  '/latest/settings/business_info/': 'pages/settings/business_info.html',
  '/latest/settings/partners' : 'pages/settings/partners.html',
  '/latest/settings/partners/': 'pages/settings/partners.html',
  '/latest/settings/system_users': 'pages/settings/empty_assets.html',
  '/latest/settings/system_users/': 'pages/settings/empty_assets.html',
  '/latest/settings/pages': 'pages/settings/empty_assets.html',
  '/latest/settings/pages/': 'pages/settings/empty_assets.html',
  '/latest/settings/business_asset_groups': 'pages/settings/empty_assets.html',
  '/latest/settings/business_asset_groups/': 'pages/settings/empty_assets.html',
  '/latest/settings/instagram_account': 'pages/settings/empty_assets.html',
  '/latest/settings/instagram_account/': 'pages/settings/empty_assets.html',
  '/latest/settings/product_catalogs': 'pages/settings/empty_assets.html',
  '/latest/settings/product_catalogs/': 'pages/settings/empty_assets.html',
  '/latest/settings/events_dataset_and_pixel': 'pages/settings/empty_assets.html',
  '/latest/settings/events_dataset_and_pixel/': 'pages/settings/empty_assets.html',
  '/latest/settings/custom_conversions': 'pages/settings/empty_assets.html',
  '/latest/settings/custom_conversions/': 'pages/settings/empty_assets.html',
  '/latest/settings/shared_audiences': 'pages/settings/shared_audiences.html',
  '/latest/settings/shared_audiences/': 'pages/settings/shared_audiences.html',
  '/latest/settings/business_creative_folders': 'pages/settings/empty_assets.html',
  '/latest/settings/business_creative_folders/': 'pages/settings/empty_assets.html',
  '/latest/settings/requests': 'pages/settings/requests.html',
  '/latest/settings/requests/': 'pages/settings/requests.html',
  '/latest/settings/domains': 'pages/settings/empty_assets.html',
  '/latest/settings/domains/': 'pages/settings/empty_assets.html',
  '/latest/settings/block_lists': 'pages/settings/empty_assets.html',
  '/latest/settings/block_lists/': 'pages/settings/empty_assets.html',
  '/latest/settings/connected_apps': 'pages/settings/connected_apps.html',
  '/latest/settings/connected_apps/': 'pages/settings/connected_apps.html',
  '/latest/settings/leads_access': 'pages/settings/leads_access.html',
  '/latest/settings/leads_access/': 'pages/settings/leads_access.html',
  '/latest/settings/conversation_routing': 'pages/settings/conversation_routing.html',
  '/latest/settings/conversation_routing/': 'pages/settings/conversation_routing.html',
  '/latest/settings/ads_mcp_server': 'pages/settings/ads_mcp_server.html',
  '/latest/settings/ads_mcp_server/': 'pages/settings/ads_mcp_server.html',
  '/latest/settings/security_center': 'pages/settings/security_center.html',
  '/latest/settings/security_center/': 'pages/settings/security_center.html',
  '/latest/settings/notifications': 'pages/settings/notifications.html',
  '/latest/settings/notifications/': 'pages/settings/notifications.html',
  '/latest/settings/mv4b': 'pages/settings/meta_verified.html',
  '/latest/settings/mv4b/': 'pages/settings/meta_verified.html',
  '/latest/settings/news_pages': 'pages/settings/news_pages.html',
  '/latest/settings/news_pages/': 'pages/settings/news_pages.html',
  '/latest/settings/setup_guide': 'pages/settings/setup_guide.html',
  '/latest/settings/setup_guide/': 'pages/settings/setup_guide.html',
  '/latest/settings/business_assets': 'pages/settings/business_assets.html',
  '/latest/settings/business_assets/': 'pages/settings/business_assets.html',
  '/latest/settings/authorizations_verifications': 'pages/settings/authorizations_verifications.html',
  '/latest/settings/authorizations_verifications/': 'pages/settings/authorizations_verifications.html',
  '/latest/settings/ad_accounts': 'pages/settings/ad_accounts.html',
  '/latest/settings/ad_accounts/': 'pages/settings/ad_accounts.html',
  '/latest/settings/apps': 'pages/settings/empty_assets.html',
  '/latest/settings/apps/': 'pages/settings/empty_assets.html',
  '/latest/settings/whatsapp_accounts': 'pages/settings/whatsapp_accounts.html',
  '/latest/settings/whatsapp_accounts/': 'pages/settings/whatsapp_accounts.html',
  '/latest/settings/messaging_accounts': 'pages/settings/messaging_accounts.html',
  '/latest/settings/messaging_accounts/': 'pages/settings/messaging_accounts.html',
  '/latest/settings/message_accounts': 'pages/settings/messaging_accounts.html',
  '/latest/settings/message_accounts/': 'pages/settings/messaging_accounts.html',
  '/latest/settings/threads_accounts': 'pages/settings/empty_assets.html',
  '/latest/settings/threads_accounts/': 'pages/settings/empty_assets.html',
  '/latest/settings/offline_event_sets': 'pages/settings/empty_assets.html',
  '/latest/settings/offline_event_sets/': 'pages/settings/empty_assets.html',
  '/latest/billing_hub/accounts/': 'pages/settings/billing.html',
  '/latest/billing_hub/accounts': 'pages/settings/billing.html',
  '/business/tools/creator-marketing': 'pages/settings/creator_content.html',
  '/business/tools/creator-marketing/': 'pages/settings/creator_content.html',

};

http.createServer((req, res) => {
  const url      = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  // rota mapeada
  const mapped = routes[pathname];
  const requested = mapped || pathname.slice(1) || 'index.html';

  const file = path.resolve(root, requested);

  // segurança: evitar path traversal
  if (!file.startsWith(root + path.sep) && file !== root) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Acesso negado');
  }

  fs.readFile(file, (err, content) => {
    if (err) {
      return fs.readFile(path.join(root, '404.html'), (e2, page404) => {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(e2 ? '<!doctype html><html><body><h2>404 — Página não encontrada</h2><a href="/">Voltar ao início</a></body></html>' : page404);
      });
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      'Content-Type' : mime[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(content);
  });
}).listen(port, () => {
  console.log('\x1b[34m%s\x1b[0m', '╔══════════════════════════════════════════╗');
  console.log('\x1b[34m%s\x1b[0m', '║   Meta Ads Manager — Rodando localmente  ║');
  console.log('\x1b[34m%s\x1b[0m', `║   http://localhost:${port}                   ║`);
  console.log('\x1b[34m%s\x1b[0m', '╚══════════════════════════════════════════╝');
});
