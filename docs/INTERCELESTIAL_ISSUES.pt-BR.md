# Problemas do intercelestial.com

[English](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/INTERCELESTIAL_ISSUES.md) · **Português (BR)**

Problemas e correções específicos do intercelestial.com. Para outros problemas, veja o [TROUBLESHOOTING.pt-BR.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/TROUBLESHOOTING.pt-BR.md).

## Índice

- [Pular a página "Tap Continue to go on"](#pular-a-página-tap-continue-to-go-on)
  - [1. Instalar uma extensão de injeção de cabeçalhos](#1-instalar-uma-extensão-de-injeção-de-cabeçalhos)
  - [2. Adicionar a regra](#2-adicionar-a-regra)
  - [3. Verificar](#3-verificar)
- [Waterfox: "Ad blocker or auto-click script detected"](#waterfox-ad-blocker-or-auto-click-script-detected)
  - [Por que acontece](#por-que-acontece)
  - [Correção: permitir apenas as requisições-isca do site](#correção-permitir-apenas-as-requisições-isca-do-site)
  - [É só o Waterfox?](#é-só-o-waterfox)

## Pular a página "Tap Continue to go on"

![Intercelestial — pular a página "Tap Continue to go on"](https://github.com/user-attachments/assets/99f00c4c-ea91-47ca-8ca2-f1f033ee3ec5)

A página aparece quando o servidor não recebe o cabeçalho `Sec-Fetch-User: ?1`. O navegador envia esse cabeçalho depois de uma interação real, ou quando uma extensão o define.

### 1. Instalar uma extensão de injeção de cabeçalhos

**Chrome**

| Extensão | Link |
|---|---|
| Requestly | <https://chromewebstore.google.com/detail/requestly-open-source-htt/mdnleldcmiljblolnjhpnblkcekpdkpa> |
| Simple Modify Header | <https://chromewebstore.google.com/detail/simple-modify-headers/gjgiipmpldkpbdfjkgofildhapegmmic> |

**Firefox**

| Extensão | Link |
|---|---|
| Header Editor | <https://addons.mozilla.org/firefox/addon/header-editor/> |
| Simple Modify Header | <https://addons.mozilla.org/firefox/addon/simple-modify-header/> |
| Requestly | <https://requestly.com/> |

### 2. Adicionar a regra

- Domínio: `intercelestial.com`
- Modificar os cabeçalhos de **requisição** (request), ação **set**:
  - `Sec-Fetch-User: ?1` — o único estritamente necessário.
  - Os outros três são opcionais: `Sec-Fetch-Mode: navigate`, `Sec-Fetch-Dest: document` e `Sec-Fetch-Site: same-origin`. Seu navegador já os envia em envios normais; defini-los só faz a regra funcionar independente de como o formulário é enviado.

> [!WARNING]
> **Mantenha a regra restrita ao `intercelestial.com`. Nunca a torne global.**
> O `Sec-Fetch-User: ?1` afirma que uma pessoa iniciou a navegação. Defini-lo em todos os sites informa algo falso e pode quebrar sites que usam esses cabeçalhos nas próprias verificações.

### 3. Verificar

- **Sem injeção (padrão):** o fluxo cai na página "Tap Continue to go on" e um toque real conclui. Isso é normal; não há nada para corrigir.
- **Com a extensão:** o fluxo vai direto ao destino. Sem página de toque, sem clique extra.
- Nos dois casos, "Please turn off the auto-click script" significa que a requisição chegou ao servidor sem o `?1` **e** com campos de comportamento que não parecem humanos.

## Waterfox: "Ad blocker or auto-click script detected"

O bloqueador integrado do Waterfox pode causar este erro:

> Ad blocker or auto-click script detected

### Por que acontece

O site envia uma requisição-isca para verificar se um anúncio pode carregar. O script reenvia essa requisição quando uma extensão a bloqueia, para que o site veja uma página com anúncios habilitados.

O Waterfox também filtra requisições de extensões e userscripts, não só as da página. Ele bloqueia a requisição reenviada também. O site nunca vê a resposta e mostra o erro de detecção, mesmo com este script instalado.

### Correção: permitir apenas as requisições-isca do site

Adicione este filtro de exceção ao bloqueador integrado do Waterfox:

```
@@||intercelestial.com^$1p,xhr
```

O que cada parte faz:

- `@@` transforma a regra em permissão.
- `||intercelestial.com^` restringe ao domínio.
- `$1p` limita a requisições de primeira parte.
- `xhr` limita a XHR/`fetch`.

Os anúncios continuam bloqueados. Só a sonda do site passa.

### É só o Waterfox?

Abra o mesmo shortlink em outro navegador (Firefox, Brave etc.) com o mesmo gerenciador de userscripts:

- **Aparece lá também:** o site mudou a detecção. Abra uma issue com a URL do shortlink e a mensagem exata.
- **Só no Waterfox:** o bloqueador integrado está filtrando as requisições. Use o filtro acima ou desative o bloqueador para `intercelestial.com` e recarregue.
