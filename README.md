# Treino

Site pessoal de treino, usado no celular e no computador: https://mikhailnikolay.github.io/treino-2026/

Tem treino guiado com descanso automático, sequência de dias ativos, metas, missões, recordes, corrida com GPS, alimentação (metas, cardápio, receitas, compras, dicas, registro pelo peso) e gráficos de evolução.

Não tem etapa de build. São arquivos estáticos publicados pelo GitHub Pages a partir da branch `main`.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | Página única. Carrega o CSS e os módulos, com o número de versão `v=`. |
| `css/app.css` | Todo o visual. |
| `js/app.js` | Telas e cliques. |
| `js/store.js` | Guardar e carregar os registros, importar o site antigo, sincronizar, calcular XP, sequência e recordes. |
| `js/data.js` | Exercícios, treinos A e B, níveis, conquistas e missões. |
| `js/run.js` | Cálculo da corrida a partir dos pontos do GPS. |
| `js/food.js` | Alimentos, receitas, cardápios, dicas e cálculo das metas. |
| `js/charts.js` | Gráficos de barras e de linha. |
| `sw.js` | Deixa o site abrir sem internet. |
| `servidor/sync-worker.js` | Cópia do serviço de sincronização (Cloudflare Worker `treino-sync` com banco D1 `treino-sync`). |

## Onde ficam os dados

- No navegador de cada aparelho (`localStorage`, chave `treino_v3`).
- Com a sincronização ligada, também no banco D1 da Cloudflare, separados por um código de 12 letras.
- Nada pessoal fica neste repositório.

## Para publicar uma mudança

1. Suba o número `v=` em todos os lugares do `index.html` (CSS, mapa de módulos e `app.js`). Sem isso o navegador mostra a versão antiga por até 10 minutos.
2. Suba o nome do cache no começo do `sw.js` (`treino-v10`, `treino-v11`...). Arquivo novo em `js/` também entra na lista `FILES` e no mapa de módulos.
3. `git push` na `main`. O GitHub Pages publica em cerca de um minuto.

Mudança em `servidor/sync-worker.js` não é publicada pelo `git push`: precisa ser enviada à Cloudflare à parte. Tipo novo de registro precisa entrar na lista `KINDS` do Worker e nas listas do `js/store.js`.

## Para testar no computador

Sirva a pasta em `http://localhost:8765` (por exemplo, `py -m http.server 8765`). O serviço de sincronização só aceita pedidos desse endereço e do endereço publicado.

A versão anterior do site está na marcação `v1-antigo`.
