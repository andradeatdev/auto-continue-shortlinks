# CAPTCHAs

**English** · [Português (BR)](CAPTCHAS.pt-BR.md)

## Table of contents

- [Manual action required](#manual-action-required)
- [hCaptcha](#hcaptcha)
  - [Accessibility cookie](#accessibility-cookie)
  - [Setting it up](#setting-it-up)
  - [If the challenge still appears](#if-the-challenge-still-appears)

## Manual action required

This script doesn't solve CAPTCHAs, and that isn't on the roadmap. It clicks, removes clutter, and handles simple steps on shortlink pages.

When a CAPTCHA appears, solve it yourself. Once you do, the script picks up where it left off.

## hCaptcha

A lot of supported hosts use [hCaptcha](https://www.hcaptcha.com/).

### Accessibility cookie

hCaptcha has an accessibility option that can cut down or remove visual challenges. After you sign up, hCaptcha gives your browser an encrypted cookie. Depending on the site, it either lets you through automatically or shows an accessibility challenge instead.

> [!NOTE]
> The option is meant for people who have trouble with visual challenges. Check hCaptcha's [accessibility page](https://www.hcaptcha.com/learning/accessibility/hcaptcha-accessibility/) to see if it applies to you.

### Setting it up

1. Open <https://dashboard.hcaptcha.com/welcome_accessibility>.
2. If you don't have an account, create one and verify your email. If you do, sign in.
3. On the **Set Cookie** page, click **Set Cookie**.
4. Open a page that shows hCaptcha. It should pass automatically or show an accessibility challenge.

![hCaptcha accessibility page](images/hcaptcha-accessibility.png)

Keep in mind:

- The cookie is stored per browser and device. If you use more than one device, sign in and click **Set Cookie** on each one.
- The cookie expires. When challenges return, sign in and click **Set Cookie** again.
- You can use it several times a day, within a limit. hCaptcha says this option is strictly rate limited and may ask you to wait if it sees unusual activity from your computer.
- It only works when hCaptcha can set and read cookies on the site you visit.

### If the challenge still appears

The accessibility cookie belongs to `hcaptcha.com`, so other sites read it as a cross-site cookie. Privacy tools often block it:

- **Ad blockers and privacy extensions** (uBlock Origin, AdGuard, and similar): allow `hcaptcha.com` and `*.hcaptcha.com`.
- **Firefox:** if Enhanced Tracking Protection is set to **Isolate cross-site cookies**, the CAPTCHA iframe won't send the accessibility cookie. Switch to **Allow all cookies**, or turn off Enhanced Tracking Protection for `hcaptcha.com` and the site showing the CAPTCHA.
- **Safari and Brave:** both block cross-site cookies by default. Allow cookies from `hcaptcha.com` or turn off cross-site tracking prevention (steps are on hCaptcha's accessibility page).
- **Expired cookie:** sign in to the hCaptcha dashboard and click **Set Cookie** again.

For anything else, contact hCaptcha support through their accessibility page.
