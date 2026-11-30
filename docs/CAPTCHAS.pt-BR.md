# CAPTCHAs

[English](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.md) · **Português (BR)**

## Índice

- [Ação manual necessária](#ação-manual-necessária)
- [hCaptcha](#hcaptcha)
  - [Cookie de acessibilidade](#cookie-de-acessibilidade)
  - [Como configurar](#como-configurar)
  - [Se o desafio continuar aparecendo](#se-o-desafio-continuar-aparecendo)

## Ação manual necessária

Este script **não resolve CAPTCHAs**, e isso não está previsto. Ele clica, remove elementos desnecessários e faz outras etapas simples nas páginas de shortlink.

Quando um shortlink mostra um CAPTCHA, **você resolve**. Depois disso, o script continua de onde parou.

## hCaptcha

Vários hosts suportados usam o [hCaptcha](https://www.hcaptcha.com/).

### Cookie de acessibilidade

O hCaptcha tem uma opção de acessibilidade que pode reduzir ou eliminar desafios visuais. Depois do cadastro, ele fornece ao seu navegador um cookie criptografado. Dependendo do site, o cookie faz você passar automaticamente ou mostra um desafio de acessibilidade no lugar do visual.

A opção é para pessoas que têm dificuldade com desafios visuais. Veja a [página de acessibilidade](https://www.hcaptcha.com/learning/accessibility/hcaptcha-accessibility/) do hCaptcha para saber se se aplica ao seu caso.

### Como configurar

1. Acesse <https://dashboard.hcaptcha.com/welcome_accessibility>.
2. Se ainda não tiver conta, crie uma e confirme seu e-mail. Se já tiver, faça login.
3. Na página **Set Cookie**, clique em **Set Cookie**.
4. Abra uma página que mostre o hCaptcha. Você deve passar automaticamente ou receber um desafio de acessibilidade.

![Página de acessibilidade do hCaptcha](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/images/hcaptcha-accessibility.png)

Alguns pontos importantes:

- O cookie fica salvo **por navegador/dispositivo**. Se você usa vários dispositivos, faça login e clique em **Set Cookie** em cada um.
- O cookie **expira**: quando o desafio voltar, faça login e clique em **Set Cookie** de novo.
- Ele pode ser usado várias vezes por dia, mas tem limite. O hCaptcha informa que o método tem limitação rigorosa de uso e pode pedir espera se detectar comportamento incomum no seu computador.
- Ele só funciona quando o hCaptcha pode definir e ler cookies no site que você está visitando.

### Se o desafio continuar aparecendo

O cookie de acessibilidade é de terceiros: pertence ao `hcaptcha.com`, mas é lido em outros sites. Por isso, ferramentas de privacidade costumam bloqueá-lo:

- **Bloqueadores de anúncios e extensões de privacidade** (uBlock Origin, AdGuard etc.): permita `hcaptcha.com` e `*.hcaptcha.com`.
- **Firefox:** se a Proteção Aprimorada contra Rastreamento estiver com a opção de cookies em **Isolate cross-site cookies**, o iframe do CAPTCHA não envia o cookie de acessibilidade. Use **Allow all cookies** ou desative a proteção para o domínio `hcaptcha.com` e para o site onde você está resolvendo o CAPTCHA.
- **Safari e Brave:** bloqueiam cookies entre sites por padrão. Permita cookies do `hcaptcha.com` ou desative a prevenção de rastreamento entre sites (a página de acessibilidade do hCaptcha explica como).
- **Cookie expirado:** faça login no painel do hCaptcha e clique em **Set Cookie** novamente.

Para outros problemas, fale com o suporte do hCaptcha pela página de acessibilidade deles.
