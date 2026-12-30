# Problemas do intercelestial.com

[English](INTERCELESTIAL_ISSUES.md) · **Português (BR)**

Problemas e correções para o intercelestial.com. Para outros casos, veja [TROUBLESHOOTING.pt-BR.md](TROUBLESHOOTING.pt-BR.md).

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

Essa página aparece quando o servidor não recebe o cabeçalho `Sec-Fetch-User: ?1`. O navegador só envia esse valor após uma interação real, a menos que uma extensão o adicione.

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
- Cabeçalhos de **requisição** (request), ação **set**:
  - `Sec-Fetch-User: ?1`: o único obrigatório.
  - Os outros três são opcionais: `Sec-Fetch-Mode: navigate`, `Sec-Fetch-Dest: document` e `Sec-Fetch-Site: same-origin`. O navegador já manda esses cabeçalhos no fluxo normal; incluí-los garante que a regra funcione qualquer que seja a forma de envio do formulário.

> [!WARNING]
> **Restrinja a regra ao `intercelestial.com`. Nunca use como regra global.**
> O cabeçalho `Sec-Fetch-User: ?1` indica que uma pessoa iniciou a navegação. Ativá-lo em todos os sites engana essa checagem e pode quebrar páginas que dependem desses cabeçalhos.

### 3. Verificar

- **Sem a regra (padrão):** você cai na página "Tap Continue to go on" e um toque resolve. É o comportamento normal, sem nada para corrigir.
- **Com a extensão:** o fluxo vai direto ao destino. Sem página de toque, sem clique extra.
- Nos dois casos, "Please turn off the auto-click script" quer dizer que a requisição chegou sem o `?1` **e** com campos de comportamento fora do padrão humano.

## Waterfox: "Ad blocker or auto-click script detected"

O bloqueador integrado do Waterfox pode causar este erro:

> Ad blocker or auto-click script detected

### Por que acontece

O site dispara uma requisição-isca para testar se os anúncios carregam. Quando uma extensão bloqueia esse pedido, o script o reenvia para que o site veja os anúncios ativos.

O problema é que o Waterfox filtra não só a página, mas também extensões e userscripts. O reenvio acaba bloqueado igual. Sem resposta, o site acusa detecção mesmo com o script instalado.

### Correção: permitir apenas as requisições-isca do site

Adicione este filtro de exceção ao bloqueador integrado do Waterfox:

```
@@||intercelestial.com^$1p,xhr
```

O que cada parte faz:

- `@@` libera em vez de bloquear.
- `||intercelestial.com^` restringe ao domínio.
- `$1p` limita a requisições de primeira parte.
- `xhr` limita a XHR/`fetch`.

Os anúncios continuam bloqueados. Só a sonda do site passa.

### É só o Waterfox?

Abra o mesmo shortlink em outro navegador (Firefox, Brave etc.) com o mesmo gerenciador de userscripts:

- **Aparece lá também:** o site mudou a detecção. Abra uma issue com a URL do shortlink e a mensagem exata.
- **Só no Waterfox:** o bloqueador integrado está barrando o reenvio. Use o filtro acima ou desative o bloqueador para `intercelestial.com` e recarregue.
