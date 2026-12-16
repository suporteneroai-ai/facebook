# Meta Ads Manager — cópia local de referência

Projeto local com página de apresentação em português e arquivos estáticos. O servidor usa Node.js 18 ou mais recente.

## Executar

No terminal, nesta pasta, execute `npm start` e abra [http://localhost:4000/business/tools/ads-manager](http://localhost:4000/business/tools/ads-manager).

Vídeos, imagens e ícones usados pela página estão em `assets/`.

## Portfólios locais

Em Configurações, abra o seletor de portfólio na barra lateral para criar ou escolher um registro. Em Informações da empresa, o primeiro botão Editar altera nome, foto e página principal. O segundo altera os dados da empresa. O histórico e as preferências são gravados por portfólio.

Os dados ficam no IndexedDB do navegador, separados por origem. Limpar os dados do navegador remove os registros. Não há sincronização entre dispositivos nem conexão com a Meta. A verificação oficial deve ser realizada na Meta, conforme as [orientações oficiais](https://en-gb.facebook.com/business/learn/lessons/introduction-meta-business-suite).

Para testar os fluxos locais, execute `npm run test:portfolios` com o Chromium do Playwright instalado ou indique o executável em `CHROME_PATH`.
