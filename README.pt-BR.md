# Pahe - Auto Continue Links

[English](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/README.md) · **Português (BR)**

[![Instalar no Greasy Fork](https://img.shields.io/badge/Instalar-Greasy_Fork-670000?style=flat-square)](https://greasyfork.org/scripts/593212)
[![Versão no Greasy Fork](https://img.shields.io/greasyfork/v/593212?style=flat-square&label=vers%C3%A3o)](https://greasyfork.org/scripts/593212)
[![Instalações no Greasy Fork](https://img.shields.io/greasyfork/dt/593212?style=flat-square&label=instala%C3%A7%C3%B5es)](https://greasyfork.org/scripts/593212)
[![Feedbacks no Greasy Fork](https://img.shields.io/greasyfork/rating-count/593212?style=flat-square&label=rating)](https://greasyfork.org/scripts/593212)
[![Licença](https://img.shields.io/github/license/andradeatdev/auto-continue-shortlinks?style=flat-square&logo=gnu)](LICENSE)
[![Hosts suportados](https://img.shields.io/badge/hosts-87%20suportados-2EA44F?style=flat-square)](HOSTS.md)

> **Quer suporte para um novo site?** Comente na [Thread Site requests](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10).  
> Algo parou de funcionar? Use **Report URL issue** no menu do script.

## Índice

- [Pahe - Auto Continue Links](#pahe---auto-continue-links)
- [Hosts suportados](#hosts-suportados)
- [Cache de bypass](#cache-de-bypass)
- [Aceleração de timer](#aceleração-de-timer)
- [Privacidade](#privacidade)
- [Menu do script](#menu-do-script)
- [Scripts relacionados](#scripts-relacionados)
- [Limitações](#limitações)
- [Solução de problemas](#solução-de-problemas)
- [Reportar problemas / Pedir novo host](#reportar-problemas--pedir-novo-host)
- [Licença](#licença)

---

Este userscript cuida dos shortlinks no pahe.ink e em outros sites que usam os mesmos hosts. Funciona com [Violentmonkey](https://violentmonkey.github.io/) e Tampermonkey. Novos hosts vão ser adicionados com o tempo.

## Apoiadores

Obrigado a quem apoia este projeto:

- Mikhail
- Apoiador anônimo

## Hosts suportados

Veja o [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) para a lista completa.

## Cache de bypass

O script usa um Cloudflare Worker (`https://shortlinks.zencore.fun`) como cache compartilhado. Se outra pessoa já chegou ao destino de um shortlink, você vai direto para ele.

- **Leitura:** ao abrir um shortlink suportado (`tpi.li`, `oii.la`, `intercelestial.com`, `pahe.plus`), o script pergunta ao Worker se o destino já é conhecido. Se for, ele navega até lá e pula o timer.
- **Escrita:** quando sua navegação chega a um host final de arquivos (`send.now`, `mega.nz`, ...), o script envia ao Worker o shortlink e o destino alcançado. Assim, a próxima visita ao mesmo shortlink vai direto ao destino.

## Aceleração de timer

O script encurta o timer de espera quando consegue.

Alguns hosts validam o timer no servidor. Nesses sites, ele **não pode ser acelerado**. O script ainda cuida dos cliques e remove elementos desnecessários, mas a contagem corre até o fim. Os hosts marcados com `tuner-timer` no [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) são os que se enquadram nesse caso.

## Privacidade

O Worker recebe apenas duas URLs (veja [Cache de bypass](#cache-de-bypass)):

- A URL do shortlink que você abriu.
- A URL do destino que você alcançou.

Nada mais é enviado. Para desativar, desligue **Use cache** no [menu do script](#menu-do-script), globalmente ou para um domínio.

## Menu do script

Se o seu gerenciador de userscripts tiver comandos de menu, estas opções ficam disponíveis:

| Comando | O que faz | Padrão |
|---|---|---|
| **Use cache** | Liga/desliga o [cache de bypass](#cache-de-bypass). Tem substituição por domínio (`This domain`). | Ligado |
| **Use continue** | Liga/desliga a automação de continuar/clicar nos links. Tem substituição por domínio (`This domain`). | Ligado |
| **Use patcher** | Liga/desliga as correções e acelerações do patcher. Tem substituição por domínio (`This domain`). | Ligado |
| **▶ Report URL issue** | Abre o formulário **site broken** do GitHub em uma nova aba. | – |
| **▶ Support a new shortlink/host** | Abre o formulário **site request** do GitHub em uma nova aba. | – |

Os três toggles mostram o estado com um ícone: **✔** ligado, **✘** desligado, **–** desativado globalmente. Clicar em um muda a configuração e recarrega a página. Os comandos **▶** só abrem um formulário; não mudam nada nem recarregam a página.

## Scripts relacionados

- [City - Auto Use Bypasses](https://github.com/andradeatdev/auto-use-bypasses) — usa o bypass.city e serviços semelhantes em shortlinks.

## Limitações

- Este script **não resolve CAPTCHAs**. Ele clica, remove elementos desnecessários e faz outras etapas simples, mas você ainda precisa resolver o desafio. O [CAPTCHAS.pt-BR.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.pt-BR.md) explica o cookie de acessibilidade do hCaptcha.
- Alguns sites validam o timer no servidor, então ele **não pode ser acelerado** (veja [Aceleração de timer](#aceleração-de-timer)).
- O pahe.ink adiciona novos domínios de vez em quando. Um site muito novo pode não funcionar ainda. Você pode adicionar o domínio manualmente no gerenciador de userscripts ou esperar uma atualização.
- Um bloqueador de anúncios como uBlock Origin ou AdGuard ajuda.

## Solução de problemas

Para script sem efeito, CAPTCHAs, timers, cache e problemas específicos do intercelestial.com, veja [TROUBLESHOOTING.pt-BR.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/TROUBLESHOOTING.pt-BR.md).

## Reportar problemas / Pedir novo host

- **Um site parou de funcionar:** use **Report URL issue** no menu do script ou abra o formulário [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml).
- **Um novo site deveria ser suportado:** comente na thread [Site requests](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10) com pelo menos 3 links e o passo a passo.

## Licença

**GPL-3.0** — © 2024-2026 hdyzen (andradeatdev). Cópias, modificações e redistribuições precisam manter o aviso de copyright e ficar sob a GPL-3.0. Veja [LICENSE](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/LICENSE).
