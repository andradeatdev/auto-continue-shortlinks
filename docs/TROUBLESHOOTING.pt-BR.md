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
2. Abra o menu do script e confira **Use continue** e **Use patcher**. Os dois precisam estar com ✔ no geral e em **This domain**. Veja o [menu do script](README.pt-BR.md#menu-do-script).
3. Confirme que o host está na lista de [hosts suportados](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md).
4. Se você usa um bloqueador de anúncios ou extensão de privacidade, desative-a nessa página e tente de novo.

## Aparece um CAPTCHA

O script **não resolve CAPTCHAs**: você precisa resolver. No hCaptcha, o cookie de acessibilidade pode reduzir a frequência. Veja [CAPTCHAS.pt-BR.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.pt-BR.md).

## O timer não é acelerado

Alguns hosts validam o timer no servidor, então ele **não pode ser acelerado**. O script ainda cuida das outras etapas, mas a contagem corre até o fim. Os hosts marcados com `tuner-timer` no [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) são os que se enquadram nesse caso.

## Um novo domínio do pahe.ink não funciona

O pahe.ink adiciona novos domínios de vez em quando. Um site muito novo pode não funcionar ainda. Você pode adicionar o domínio manualmente no gerenciador de userscripts ou esperar uma atualização. Se o host ainda não for suportado, [peça suporte](README.pt-BR.md#reportar-problemas--pedir-novo-host).

## O cache me leva a um destino errado ou quebrado

Para ver se o cache é a causa, desligue **Use cache** no menu do script (globalmente ou em **This domain**) e tente o shortlink de novo. Se funcionar sem o cache, [reporte o shortlink](README.pt-BR.md#reportar-problemas--pedir-novo-host).

## intercelestial.com

- O intercelestial.com muda seu código de detecção com frequência, então uma correção pode demorar. Se puder, procure outra fonte do filme ou da série.
- A página "Tap Continue to go on" e o aviso "Ad blocker or auto-click script detected" no Waterfox estão em [INTERCELESTIAL_ISSUES.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/INTERCELESTIAL_ISSUES.md).
- O intercelestial.com retorna **"invalid session"** quando você abre várias abas. Isso não tem relação com este script: mantenha só uma aba aberta para o shortlink.

## Ainda não funciona?

Use **Report URL issue** no menu do script ou abra o formulário [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml). Informe a URL do shortlink, seu navegador e seu gerenciador de userscripts.
