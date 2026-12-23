<h1 align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/icon.svg" alt="" width="34" height="34" valign="middle">
  dsh-connect-credits
</h1>

<p align="center">
  <a href="README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.bn.md">বাংলা</a> ·
  <b>Português</b> ·
  <a href="README.ur.md">اردو</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.tr.md">Türkçe</a>
</p>

<p align="center">
  <a href="https://github.com/the-shop/mitnc/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/v/dsh-connect-credits" alt="npm version"></a>
  <img src="https://img.shields.io/badge/i18n-15%20languages-blue" alt="i18n">
  <a href="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml"><img src="https://github.com/yekz/dsh-connect-credits/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/dsh-connect-credits"><img src="https://img.shields.io/npm/dm/dsh-connect-credits" alt="npm downloads"></a>
  <img src="https://img.shields.io/badge/read--only-zero%20credentials-brightgreen" alt="read-only">
  <img src="https://img.shields.io/badge/%F0%9F%A5%9A-%E9%A2%86%E9%B8%A1%E8%9B%8B%E5%85%9A%E5%A4%A7%E5%96%9C-brightgreen" alt="领鸡蛋党大喜">
  <a href="https://dshfind.com/zh/plugins/yekz/dsh-connect-credits?ref=badge"><img src="https://dshfind.com/api/badge/yekz/dsh-connect-credits" alt="dshfind"></a>
  <a href="https://awesome-dsh-plugin.com/p/yekz/dsh-connect-credits/"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin"></a>
</p>

> **Português:** Um plugin do DeepSeek Harness (DSH) que reúne créditos, créditos a vencer e cota dos conectores WorkBuddy / Trae / Qoder / Doubao / Qwen Work / MiniMax Code e do `dsh-opencode-go` em um painel recolhível na barra lateral. Somente leitura: sem credenciais armazenadas, sem automação de login, sem endpoints sem autenticação. Instale com `dsh plugin --profile web add dsh-connect-credits -w`.

> Juntar ovos demais tem um problema pior do que não ganhar nenhum: eles acabam espalhados por contas e canais demais, e você só descobre que venceram depois 🧺
>
> Um plugin independente do DSH. Ele reúne na barra lateral os créditos e os créditos a vencer das contas dos conectores WorkBuddy, Trae, Qoder, Doubao, Qwen Work e MiniMax Code, além das três janelas de cota do dsh-opencode-go (5 horas / semanal / mensal) — tudo em um só lugar.

## Destaques

1️⃣ **Os ovos ficam em vários ninhos — e cada ninho tem mais de uma conta** 🧺

Os créditos e os créditos a vencer de cada conta de conector aparecem agrupados por canal → conta, com o total e o que está perto de vencer à vista. Plugins não instalados ficam ocultos em silêncio, sem cartão vazio.

2️⃣ **Só descobrir depois que venceu é o prejuízo de verdade** 🥚

O painel da barra lateral lista, conta por conta, os créditos e os créditos a vencer; os valores perto do vencimento ficam em laranja. Recolhido, o painel vira uma linha em formato de pílula: um clique abre o detalhamento.

3️⃣ **Ninho com limite de uso avisa antes** ⏳

O painel lê direto a conclusão da sondagem feita pelo conector upstream: limite de taxa, congestionamento, fila, esgotado — com contagem regressiva para a recuperação. A linha do modelo só recebe a cápsula quando nenhuma conta está mesmo utilizável.

4️⃣ **Os ovos vêm do check-in do conector; este plugin não faz isso por você** 🔒

Lê apenas as rotas que o conector já expõe: não faz login próprio, não simula check-in, não guarda credenciais de conta, não cria endpoints sem autenticação e não registra logs.

5️⃣ **Dá para contar ovos no celular também** 📱

Com dsh-pocket-plugin e dsh-pocket-app instalados, o snapshot de créditos é sincronizado automaticamente para a coluna direita do celular. O plugin funciona sozinho, sem depender do dsh-pocket.

6️⃣ **Uma faixa de imagens a mais acima da caixa de entrada** 🖼️

As imagens geradas na sessão atual ficam acima da caixa de entrada, numa fileira de miniaturas de 40 px; um clique abre a visualização grande dentro da página, com navegação para os lados, e também devolve a imagem à caixa de entrada com um clique. Sem imagens, a faixa não ocupa espaço. A faixa se alinha à borda interna do cartão de entrada e fica ao lado do mascote do tema; quando colide com a lista de tarefas, sobe sozinha, e o toque fora das miniaturas atravessa para a lista de sessões embaixo.

7️⃣ **Interface web do DSH aprimorada, especialmente no celular** ✨

As pílulas da caixa de entrada perdem a moldura externa, a barra de ferramentas fica mais enxuta em telas estreitas, a contagem de palavras some no celular e o painel de créditos pode ser arrastado. A tela da lista de modelos também foi arrumada: o cabeçalho do grupo de provedores traz os créditos daquele grupo, o fim das linhas de modelo ganha pílulas conforme a promoção do upstream (`限时免费`, `夜间折扣`, `Free now`), a linha selecionada fica destacada por inteiro e palavras-chave do nome do modelo são destacadas conforme uma lista própria. Tudo isso vale no tema padrão e em `dsh-claude-style`: o plugin reconhece os atributos `data-dsh-claude-*` do tema Claude e também `data-provider-id` / `data-model-id` do tema padrão. Os atributos de vínculo do tema Claude se recuperam sozinhos, via patch, depois de uma atualização do tema.

## Capturas de tela

**① Painel de créditos · canais e contas em um só lugar**

Um painel recolhível no fim da barra lateral: créditos totais, créditos a vencer, agrupados por canal → conta, com uma linha por conta trazendo os créditos e o que vai vencer. Recolhido, resta uma linha em formato de pílula.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-credits-panel.webp" alt="Painel de créditos na barra lateral do desktop: total, a vencer e detalhamento por canal e conta" width="100%">
</p>

**② Lista de modelos · créditos por grupo, pílulas promocionais e linha atual destacada**

À direita do cabeçalho do grupo de provedores fica o total de créditos do grupo; o fim das linhas de modelo ganha pílulas conforme a promoção do upstream, e a linha selecionada fica destacada por inteiro — dá para ver de relance quais faixas são grátis ou estão com desconto.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-model-list.webp" alt="Lista de modelos: créditos do grupo WorkBuddy, pílulas promocionais e linha atual destacada" width="320">
</p>

**③ Faixa de imagens e visualização · imagem grande direto acima da caixa de entrada**

As imagens geradas na sessão ficam acima da caixa de entrada, numa fileira de miniaturas; um clique abre a visualização grande na própria página, com navegação para os lados, `插入输入框` (inserir na caixa de entrada) devolve a imagem com um clique e `关闭` (fechar) encerra. Sem imagens, a faixa não ocupa espaço.

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/desktop-image-strip.webp" alt="Faixa de imagens e visualização: miniaturas acima da caixa de entrada, visualização grande na página e botão de inserir na caixa de entrada" width="100%">
</p>

**Celular · área de créditos na coluna direita**

<p align="center">
  <img src="https://raw.githubusercontent.com/yekz/dsh-connect-credits/main/docs/assets/screenshots/mobile-credits-panel.jpg" alt="Área de créditos na coluna direita do celular" width="320">
</p>

## O que o plugin faz

Instale um pacote e a barra lateral ganha um painel de créditos recolhível no rodapé (recolhido, uma linha em formato de pílula). Aberto, mostra tudo agrupado por canal → conta → créditos / a vencer.

- **Origem dos dados**: as rotas de crédito de WorkBuddy, Trae, Qoder, Doubao, Qwen Work e MiniMax Code, o saldo do pool de canais do `channel-pack` e as três janelas de cota do `dsh-opencode-go` (`rolling` / `weekly` / `monthly`).
- **Campos de cota**: `GET /plugins/dsh-connect-credits/quota` entrega ao app a cota somente leitura; `window.__DCC_CREDITS__.goQuota` sincroniza os mesmos dados no mesmo formato. Quando não dá para ler, o campo inteiro desaparece e quem consome oculta a seção, em vez de desenhar um 0 falso.
- **Fonte de verdade da configuração**: a configuração de destaque de palavras-chave fica em `$DSH_HOME/dsh-connect-credits/keywords.json`, compartilhada por todos os clientes. O localStorage serve apenas como cache local.
- **Faixa de imagens da sessão**: lê os blocos de imagem dos eventos da sessão e busca os bytes pelo `session.attachment` do host, sem abrir rota HTTP própria. Deduplica por `attachmentId`, com limite de 30 imagens; quando a lista de tarefas colide com a faixa, a faixa sobe para desviar. A faixa só absorve cliques nas miniaturas; no resto, o toque atravessa para a lista de sessões embaixo.

Os ganchos de cada mudança de estilo estão em [docs/DETAIL.md](docs/DETAIL.md). A lista de plugins suportados e necessários vem na próxima seção.

## Plugins suportados e dependências

Este plugin não produz dados nem desenha a interface do host. Os plugins abaixo fornecem dados ou ganchos de interface. Faltando uma dependência, a degradação é a regra: ocultar em silêncio, não dar erro, não desenhar cartão vazio, não desenhar 0 falso.

**As três capacidades da lista de modelos valem no tema padrão e em `dsh-claude-style`.** As pílulas promocionais, os créditos no cabeçalho do grupo de provedores e o destaque de palavras-chave no nome do modelo reconhecem dois DOMs: no `dsh-claude-style`, o elemento de linha traz `data-dsh-claude-provider` / `data-dsh-claude-model` (inseridos em tempo de execução pelo patch de tema deste plugin e recuperados sozinhos depois de uma atualização do tema); no tema padrão, o nó com o nome dentro da linha já vem com `data-provider-id` / `data-model-id` e o cabeçalho do grupo é `[data-menu-group-heading]`, sem precisar de patch. Se nenhum dos dois DOMs estiver presente, nada é desenhado, nem badge vazio. **Os demais hacks de estilo** (contagem de palavras da barra de estatísticas da sessão recolhida, cor do ponto de execução etc.) continuam sendo injetados apenas com o `dsh-claude-style` ativo. Ao trocar de tema, os estilos já injetados e as pílulas/destaques da rodada anterior são limpos.

### Origens de créditos e cota

| Plugin | O que fornece | O que este plugin lê |
| --- | --- | --- |
| `dsh-connect-workbuddy` | Créditos da conta | `GET /plugins/dsh-connect-workbuddy/usage` (`region=cn` ou `global`), incluindo créditos, vencimento, promoções e sondagem de limite de taxa |
| `dsh-connect-trae` | Créditos da conta | `GET /plugins/dsh-connect-trae/usage` (`region=cn` ou `ai`); a versão internacional é por assinatura e a coluna de créditos mostra `—` |
| `dsh-connect-qoder` | Créditos da conta | `GET /plugins/dsh-connect-qoder/usage` (`region=cn` ou `global`) |
| `dsh-connect-doubao` | Cota de uma conta | `GET /plugins/dsh-connect-doubao/quota`; `available` conta como créditos e `resetsAt` entra no aviso de reset |
| `dsh-qwenwork-connect` | Créditos dos sites cn e internacional | `GET /plugins/dsh-qwenwork-connect/status?site=cn\|intl`; `remaining` conta como créditos e `nickname`/`account` viram nome da conta |
| `dsh-connect-minimaxcode` | Saldo de conta única do MiniMax Code | `GET /plugins/dsh-connect-minimaxcode/status`; `credits.total` conta como créditos, `expiring` (em 3 dias) como a vencer, e o número de 30 dias e `nextExpiryAtMs` alimentam o aviso |
| `dsh-opencode-go` | Cota em três janelas rotativas | lê só `rolling` / `weekly` / `monthly`, sem somar ao pool de créditos; faltando uma janela, o bloco inteiro não é desenhado |
| `our-free-model` | Canais de modelos gratuitos | lê o saldo do pool de canais via RPC do `channel-pack`, agrupado por `ofm:<id>` |

### Ganchos de estilo da interface

| Plugin | Sinal de dependência | Mudança deste plugin |
| --- | --- | --- |
| **`dsh-claude-style`** | `body[data-dsh-claude-style]` | pílulas promocionais nas linhas de modelo, badge de créditos no cabeçalho do grupo, destaque de palavras-chave no nome do modelo, contagem de palavras da barra de estatísticas recolhida, espaçamento entre as duas linhas da área de entrada, ponto de execução na cor do tema |
| `dsh-armory` | nó `.dsh-mcp-*` ou chave de nível de entrada | recolhe o botão flutuante `.dsh-mcp-fab` do canto inferior direito; se o nível `fab` for a única entrada, o botão fica |
| `dsh-task-progress` | `.dtp-overlay` | levanta a faixa de imagens quando ela colide com a lista de tarefas |
| `dsh-pocket` | `[data-mobile-nav="frame"]` | estilos próprios do enquadramento móvel, sem efeito no desktop |
| `dsh-mobile-plugin` | blocos de imagem nos eventos da sessão | a faixa busca os bytes do anexo conforme o critério dele, sem abrir rota própria |

### Integração com o celular

| Plugin | O que fornece |
| --- | --- |
| `dsh-pocket-plugin` | agrega no lado Node o snapshot de créditos para a coluna direita do app |
| `dsh-pocket-app` | o app de celular, que mostra os créditos e a cota sincronizados |

## Instalação

```sh
dsh plugin --profile web add dsh-connect-credits -w
```

## Em conjunto com o dsh-pocket

O plugin funciona sozinho e não depende do dsh-pocket. Se [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) e [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) estiverem instalados ao mesmo tempo: este repositório expõe os campos de cota por `GET /plugins/dsh-connect-credits/quota` e `window.__DCC_CREDITS__.goQuota`, e o dsh-pocket-plugin agrega também no lado Node um snapshot de créditos para a coluna direita do app. Os três repositórios compartilham o mesmo contrato de campos de cota.

## Premissas de segurança

Os dados de créditos vêm das rotas dos conectores em que o usuário já está logado. O plugin não guarda credenciais de conta nem adiciona endpoints sem autenticação; o plano de dados dos créditos não registra logs (a reprodução e os avisos de falha do patch de tema geram logs de execução).

## Repositórios relacionados

| Repositório | Responsável por |
| --- | --- |
| [dsh-pocket-app](https://github.com/yekz/dsh-pocket-app) | shell Tauri para desktop e shell nativo Android |
| [dsh-pocket-plugin](https://github.com/yekz/dsh-pocket-plugin) | plugin de host do DSH: página de configurações de acesso pelo celular, proxy local, três caminhos de conexão |
| [dsh-pocket-relay](https://github.com/yekz/dsh-pocket-relay) | servidor de relay próprio |
| dsh-connect-credits (este repositório) | plugin de créditos e de interface |

## Licença

[MITNC-1.0](https://github.com/the-shop/mitnc/blob/main/LICENSE).