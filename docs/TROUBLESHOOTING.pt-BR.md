# Solução de problemas

[English](TROUBLESHOOTING.md) · **Português (BR)**

## Índice

- [O script não faz nada na página](#o-script-não-faz-nada-na-página)
- [Aparece um CAPTCHA](#aparece-um-captcha)
- [O timer não é acelerado](#o-timer-não-é-acelerado)
- [Um novo domínio do pahe.ink não funciona](#um-novo-domínio-do-paheink-não-funciona)
- [O cache me leva a um destino errado ou quebrado](#o-cache-me-leva-a-um-destino-errado-ou-quebrado)
- [intercelestial.com](#intercelestialcom)
- [Ainda não funciona?](#ainda-não-funciona)

## O script não faz nada na página

1. Confirme que o script está ativado no seu gerenciador de userscripts ([Violentmonkey](https://violentmonkey.github.io/) ou Tampermonkey).
2. Abra o menu do script e confira **Use continue** e **Use patcher**. Os dois precisam estar com ✔ no geral e em **This domain**. Veja o [menu do script](../README.pt-BR.md#menu-do-script).
3. Veja se o host está na lista de [hosts suportados](HOSTS.pt-BR.md).
4. Se usar bloqueador de anúncios ou extensão de privacidade, desative nessa página e teste de novo.

## Aparece um CAPTCHA

O script **não resolve CAPTCHAs**. Quando aparecer um, você precisa resolver. No hCaptcha, o cookie de acessibilidade ajuda a reduzir a frequência; veja [CAPTCHAS.pt-BR.md](CAPTCHAS.pt-BR.md).

## O timer não é acelerado

Alguns hosts validam o timer no servidor e ele não pode ser acelerado. O script ainda faz as outras etapas, mas a contagem corre até o fim. Os hosts em que o timer **é** acelerado aparecem com `✅` na coluna **acelera o timer** em [HOSTS.pt-BR.md](HOSTS.pt-BR.md).

## Um novo domínio do pahe.ink não funciona

O pahe.ink adiciona domínios novos de tempos em tempos, e um endereço muito recente pode não funcionar ainda. Dá para incluir o domínio manualmente no gerenciador de userscripts ou aguardar uma atualização. Se o host ainda não tiver suporte, [peça suporte](../README.pt-BR.md#reportar-problemas--pedir-novo-host).

## O cache me leva a um destino errado ou quebrado

Para testar se o problema vem do cache, desligue **Use cache** no menu do script (no geral ou em **This domain**) e abra o shortlink de novo. Se funcionar sem ele, [reporte o shortlink](../README.pt-BR.md#reportar-problemas--pedir-novo-host).

## intercelestial.com

- O intercelestial.com muda a detecção com frequência, então uma correção pode levar tempo. Se possível, use outra fonte para o filme ou série.
- A página "Tap Continue to go on" e o aviso "Ad blocker or auto-click script detected" no Waterfox estão em [INTERCELESTIAL_ISSUES.pt-BR.md](INTERCELESTIAL_ISSUES.pt-BR.md).
- O intercelestial.com mostra **"invalid session"** quando você abre várias abas. Não é culpa do script: deixe só uma aba aberta para o shortlink.

## Ainda não funciona?

Use **Report URL issue** no menu do script ou abra o formulário [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml). Informe a URL do shortlink, seu navegador e seu gerenciador de userscripts.
