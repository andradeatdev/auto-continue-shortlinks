# CAPTCHAs

[English](CAPTCHAS.md) · **Português (BR)**

## Índice

- [Ação manual necessária](#ação-manual-necessária)
- [hCaptcha](#hcaptcha)
  - [Cookie de acessibilidade](#cookie-de-acessibilidade)
  - [Como configurar](#como-configurar)
  - [Se o desafio continuar aparecendo](#se-o-desafio-continuar-aparecendo)

## Ação manual necessária

Este script **não resolve CAPTCHAs**, e isso não está nos planos. Ele clica nos botões, remove elementos desnecessários e conclui etapas simples nas páginas de shortlink.

Quando um shortlink mostra um CAPTCHA, **você resolve**. Depois disso, o script continua de onde parou.

## hCaptcha

Vários hosts suportados usam o [hCaptcha](https://www.hcaptcha.com/).

### Cookie de acessibilidade

O hCaptcha oferece uma opção de acessibilidade que reduz ou elimina desafios visuais. Depois do cadastro, ele grava um cookie criptografado no seu navegador. Dependendo do site, você passa direto ou recebe um desafio de acessibilidade no lugar das imagens.

> [!NOTE]
> A opção é voltada para quem tem dificuldade com desafios visuais. Veja na [página de acessibilidade](https://www.hcaptcha.com/learning/accessibility/hcaptcha-accessibility/) do hCaptcha se você se enquadra.

### Como configurar

1. Acesse <https://dashboard.hcaptcha.com/welcome_accessibility>.
2. Se ainda não tiver conta, crie uma e confirme seu e-mail. Se já tiver, faça login.
3. Na página **Set Cookie**, clique em **Set Cookie**.
4. Abra uma página com hCaptcha. Você deve passar direto ou ver um desafio de acessibilidade.

![Página de acessibilidade do hCaptcha](images/hcaptcha-accessibility.png)

Pontos importantes:

- O cookie vale **por navegador e dispositivo**. Se você usa mais de um, entre na conta e clique em **Set Cookie** em cada um.
- O cookie **expira**: quando o desafio voltar, faça login e clique em **Set Cookie** de novo.
- Dá para usar várias vezes ao dia, mas há limite. Segundo o hCaptcha, o método tem controle rígido de uso e pode exigir uma espera se detectar atividade incomum no seu computador.
- O recurso só funciona se o hCaptcha conseguir gravar e ler cookies no site aberto.

### Se o desafio continuar aparecendo

O cookie de acessibilidade é de terceiros (pertence ao `hcaptcha.com`, mas é lido em outros sites). Por isso, ferramentas de privacidade costumam bloqueá-lo:

- **Bloqueadores de anúncios e extensões de privacidade** (uBlock Origin, AdGuard etc.): permita `hcaptcha.com` e `*.hcaptcha.com`.
- **Firefox:** se a Proteção Aprimorada contra Rastreamento estiver em **Isolate cross-site cookies**, o iframe do CAPTCHA não envia o cookie. Mude para **Allow all cookies** ou desative a proteção para `hcaptcha.com` e para o site do desafio.
- **Safari e Brave:** bloqueiam cookies entre sites por padrão. Permita cookies do `hcaptcha.com` ou desative a prevenção de rastreamento entre sites (a página de acessibilidade do hCaptcha explica como).
- **Cookie expirado:** faça login no painel do hCaptcha e clique em **Set Cookie** novamente.

Se o problema continuar, fale com o suporte do hCaptcha pela página de acessibilidade.
