# Troubleshooting

**English** · [Português (BR)](TROUBLESHOOTING.pt-BR.md)

## Table of contents

- [The script does nothing on a page](#the-script-does-nothing-on-a-page)
- [A CAPTCHA appears](#a-captcha-appears)
- [The timer is not accelerated](#the-timer-is-not-accelerated)
- [A new pahe.ink domain doesn't work](#a-new-paheink-domain-doesnt-work)
- [The cache sends me to a wrong or broken destination](#the-cache-sends-me-to-a-wrong-or-broken-destination)
- [intercelestial.com](#intercelestialcom)
- [Still not working?](#still-not-working)

## The script does nothing on a page

1. Make sure the script is enabled in your userscript manager ([Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey).
2. Open the script menu and check **Use continue** and **Use patcher**. Both need a ✔ globally and for **This domain**. See the [script menu](../README.md#script-menu).
3. Confirm the host is in the [supported hosts](HOSTS.md) list.
4. If you use an ad blocker or privacy extension, disable it for that page and try again.

## A CAPTCHA appears

The script doesn't solve CAPTCHAs, so you have to solve them yourself. If a site uses hCaptcha, the accessibility cookie can reduce how often challenges appear. See [CAPTCHAS.md](CAPTCHAS.md).

## The timer is not accelerated

Some hosts validate the timer on the server, so it can't be sped up. The script still handles the other steps, while the countdown runs for its full length. Hosts where the timer **is** sped up are marked with `✅` in the **speeds up the timer** column of [HOSTS.md](HOSTS.md).

## A new pahe.ink domain doesn't work

pahe.ink adds new domains from time to time, so a brand-new site may not work yet. You can add the domain manually in your userscript manager or wait for an update. If the host isn't supported yet, [request it](../README.md#report-an-issue--request-a-new-host).

## The cache sends me to a wrong or broken destination

To see whether the cache is causing the problem, turn off **Use cache** in the script menu (globally or for **This domain**) and try the shortlink again. If it works without the cache, [report the shortlink](../README.md#report-an-issue--request-a-new-host).

## intercelestial.com

- intercelestial.com changes its detection code often, so fixes can take time. If you can, look for another source for the movie or series.
- See [INTERCELESTIAL_ISSUES.md](INTERCELESTIAL_ISSUES.md) for help with the "Tap Continue to go on" page and the Waterfox "Ad blocker or auto-click script detected" warning.
- Opening several tabs causes intercelestial.com to return "invalid session". That comes from the site, not this script, so keep one tab open for the shortlink.

## Still not working?

Use the **Report URL issue** command in the script menu, or open the [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml) form. Include the shortlink URL, your browser and your userscript manager.
