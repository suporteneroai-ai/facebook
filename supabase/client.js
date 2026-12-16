// Cria o cliente Supabase no navegador (window.supabaseClient).
// Requer que o build UMD do supabase-js já esteja carregado (script do CDN) antes deste arquivo:
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>
(function () {
  'use strict';
  var config = window.SUPABASE_CONFIG || {};

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.warn('[supabase] Biblioteca supabase-js não carregada. Inclua o <script> do CDN antes deste arquivo.');
    return;
  }
  if (!config.url || !config.publishableKey) {
    console.warn('[supabase] window.SUPABASE_CONFIG incompleto (url/publishableKey).');
    return;
  }

  window.supabaseClient = window.supabase.createClient(config.url, config.publishableKey);

  // Verifica a conectividade com o projeto Supabase (endpoint público de health do Auth).
  window.supabaseCheckConnection = async function () {
    try {
      var response = await fetch(config.url + '/auth/v1/health', {
        headers: { apikey: config.publishableKey },
      });
      var data = null;
      try { data = await response.json(); } catch (e) { /* corpo não-JSON */ }
      return { ok: response.ok, status: response.status, data: data };
    } catch (error) {
      return { ok: false, status: 0, error: error.message };
    }
  };
})();
