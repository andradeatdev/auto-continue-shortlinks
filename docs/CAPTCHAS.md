# CAPTCHAs

**English** · [Português (BR)](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.pt-BR.md)

## Table of Contents

- [Manual action required](#manual-action-required)
- [hCaptcha](#hcaptcha)
  - [Accessibility cookie](#accessibility-cookie)
  - [Setting it up](#setting-it-up)
  - [If the challenge still appears](#if-the-challenge-still-appears)

## Manual action required

This script **doesn't solve CAPTCHAs**, and that isn't on the roadmap. It clicks, removes clutter and handles other simple steps on shortlink pages.

When a shortlink shows a CAPTCHA, **you solve it yourself**. Once you do, the script picks up where it left off.

## hCaptcha

A lot of supported hosts use [hCaptcha](https://www.hcaptcha.com/).

### Accessibility cookie

hCaptcha has an accessibility option that can cut down or remove visual challenges. After you sign up, hCaptcha gives your browser an encrypted cookie. Depending on the site, it either lets you through automatically or shows an accessibility challenge instead.

The option is meant for people who have trouble with visual challenges. Check hCaptcha's own [accessibility page](https://www.hcaptcha.com/learning/accessibility/hcaptcha-accessibility/) to see if it applies to you.

### Setting it up

1. Open <https://dashboard.hcaptcha.com/welcome_accessibility>.
2. If you don't have an account, create one and verify your email. If you do, sign in.
3. On the **Set Cookie** page, click **Set Cookie**.
4. Open a page that shows hCaptcha. It should pass automatically or show an accessibility challenge.

![hCaptcha accessibility page](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/images/hcaptcha-accessibility.png)

Keep in mind:

- The cookie is stored **per browser/device**. If you use several devices, sign in and click **Set Cookie** on each one.
- The cookie **expires**, so sign in and click **Set Cookie** again when the challenge comes back.
- It can be used several times a day, but there's a limit. hCaptcha says the method is strictly rate limited and may ask you to wait if it sees unusual activity from your computer.
- It only works when hCaptcha can set and read cookies on the site you're visiting.

### If the challenge still appears

The accessibility cookie is a cross-site cookie: it belongs to `hcaptcha.com` but is read on other sites. Privacy tools often block it:

- **Ad blockers and privacy extensions** (uBlock Origin, AdGuard, etc.): allow `hcaptcha.com` and `*.hcaptcha.com`.
- **Firefox:** if Enhanced Tracking Protection is set to **Isolate cross-site cookies**, the CAPTCHA iframe won't send the accessibility cookie. Use **Allow all cookies**, or turn off Enhanced Tracking Protection for `hcaptcha.com` and for the site where you're solving the CAPTCHA.
- **Safari and Brave:** both block cross-site cookies by default. Allow cookies from `hcaptcha.com` or turn off cross-site tracking prevention (hCaptcha's accessibility page has the steps).
- **Cookie expired:** sign in to the hCaptcha dashboard and click **Set Cookie** again.

For anything else, contact hCaptcha support through their accessibility page.
