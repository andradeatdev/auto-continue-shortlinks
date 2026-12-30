# Pahe - Auto Continue Links

[English](README.md) · **Português (BR)**

[![Instalar no Greasy Fork][badge-install]][greasyfork]
[![Versão no Greasy Fork][badge-version]][greasyfork]
[![Instalações no Greasy Fork][badge-installs]][greasyfork]
[![Feedbacks no Greasy Fork][badge-rating]][greasyfork]
[![Licença][badge-license]](LICENSE)
[![Hosts suportados][badge-hosts]][hosts]

Um userscript que automatiza shortlinks no pahe.ink e em outros sites que usam os mesmos hosts. Funciona no [Violentmonkey][violentmonkey] e no Tampermonkey.

- **Etapas automáticas.** Clica nos botões de continuar e remove elementos desnecessários nas páginas suportadas.
- **Cache compartilhado.** Pula direto para o destino quando outra pessoa já chegou lá.
- **Controle por site.** Liga ou desliga cache, cliques automáticos e aceleração/correções no geral ou por domínio.

> [!NOTE]
> Quer suporte para um novo site? Comente na [thread Site requests][discussions].  
> Algo parou de funcionar? Use **Report URL issue** no menu do script.

## Instalação

1. Instale um gerenciador de userscripts como [Violentmonkey][violentmonkey] ou Tampermonkey.
2. Abra a página do script no [Greasy Fork][greasyfork] e clique em **Install**.
3. Abra um shortlink listado em [HOSTS.pt-BR.md][hosts] — o script roda automaticamente.

## O que ele faz

- **Cache de bypass.** Consulta um Cloudflare Worker compartilhado (`https://shortlinks.zencore.fun`) para verificar se o destino já é conhecido ao abrir shortlinks suportados (`tpi.li`, `oii.la`, `intercelestial.com`, `pahe.plus`). Ao chegar em um host final (`send.now`, `mega.nz`, ...), salva o par para a próxima visita pular a página. [Lista de hosts][hosts]
- **Aceleração de timer.** Encurta o tempo de espera onde é possível. Hosts em que o timer é acelerado aparecem com `✅` na coluna **acelera o timer** em [HOSTS.pt-BR.md][hosts]. Nos marcados com `—`, a contagem roda até o fim (geralmente por validação no servidor).
- **Controles no menu.** Ative ou desative recursos no geral ou só em um domínio, sem editar o script. Veja [Menu do script](#menu-do-script).

## Privacidade

| O que é enviado | O que não é enviado | Como desativar |
| --- | --- | --- |
| A URL do shortlink aberto e a URL final de destino alcançada. | Nada além disso. | Desligue **Use cache** no [menu do script](#menu-do-script) (no geral ou por domínio). |

## Menu do script

Se o seu gerenciador de userscripts suportar comandos de menu, estas opções ficam disponíveis:

| Comando | O que faz | Padrão |
| --- | --- | --- |
| **Use cache** | Liga ou desliga o cache de bypass compartilhado. Aceita configuração por domínio (`This domain`). | Ligado |
| **Use continue** | Liga ou desliga os cliques automáticos nos links. Aceita configuração por domínio (`This domain`). | Ligado |
| **Use patcher** | Liga ou desliga as correções e acelerações. Aceita configuração por domínio (`This domain`). | Ligado |
| **▶ Report URL issue** | Abre o formulário **site broken** do GitHub em uma nova aba. | – |
| **▶ Support a new shortlink/host** | Abre o formulário **site request** do GitHub em uma nova aba. | – |

Cada opção mostra o estado com um ícone: **✔** ligado, **✘** desligado, **–** desativado no geral. Ao clicar, a configuração muda e a página recarrega. Os comandos **▶** apenas abrem um formulário.

## Limitações

- Não resolve CAPTCHAs. Resolva o desafio manualmente e o script continua de onde parou. Veja [CAPTCHAS.pt-BR.md][captchas] para o cookie de acessibilidade do hCaptcha.
- Hosts que validam o timer no servidor não podem ser acelerados.
- Novos domínios do pahe.ink podem não funcionar na hora. Adicione manualmente no gerenciador ou aguarde atualização.
- Um bloqueador de anúncios como uBlock Origin ou AdGuard ajuda.

## Guias

- [Hosts suportados][hosts] — tabela completa de shortlinks suportados, colunas de timer/cache e destinos finais.
- [Solução de problemas][troubleshooting] — problemas comuns e soluções.
- [CAPTCHAs][captchas] — etapas manuais e configuração do cookie de acessibilidade do hCaptcha.
- [Problemas do intercelestial.com][intercelestial] — correções específicas do site e notas sobre o Waterfox.
- [Contribuição][contributing] — build local, lint, script de hosts e fluxo de commits.

## Scripts relacionados

- [City - Auto Use Bypasses](https://github.com/andradeatdev/auto-use-bypasses) — usa o bypass.city e serviços parecidos em shortlinks.

## Reportar problemas / pedir novo host

- **Site quebrado:** use **Report URL issue** no menu do script ou abra o formulário [Site stopped working][issue-broken].
- **Novo site:** comente na thread [Site requests][discussions] com pelo menos 3 links e o passo a passo.

## Apoiadores

Obrigado a quem apoia este projeto:

- Mikhail
- Apoiador anônimo

## Licença

GPL-3.0, © 2024-2026 hdyzen (andradeatdev). Cópias, modificações e redistribuições precisam manter o aviso de copyright e seguir sob a GPL-3.0. Texto completo em [LICENSE](LICENSE).

[badge-install]: https://img.shields.io/badge/Instalar-Greasy_Fork-670000?style=flat-square
[badge-version]: https://img.shields.io/greasyfork/v/593212?style=flat-square&label=vers%C3%A3o
[badge-installs]: https://img.shields.io/greasyfork/dt/593212?style=flat-square&label=instala%C3%A7%C3%B5es
[badge-rating]: https://img.shields.io/greasyfork/rating-count/593212?style=flat-square&label=rating
[badge-license]: https://img.shields.io/github/license/andradeatdev/auto-continue-shortlinks?style=flat-square&logo=gnu
[badge-hosts]: https://img.shields.io/badge/hosts-148%20suportados-2EA44F?style=flat-square
[greasyfork]: https://greasyfork.org/scripts/593212
[violentmonkey]: https://violentmonkey.github.io/
[hosts]: docs/HOSTS.pt-BR.md
[captchas]: docs/CAPTCHAS.pt-BR.md
[troubleshooting]: docs/TROUBLESHOOTING.pt-BR.md
[intercelestial]: docs/INTERCELESTIAL_ISSUES.pt-BR.md
[contributing]: CONTRIBUTING.pt-BR.md
[discussions]: https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10
[issue-broken]: https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml
