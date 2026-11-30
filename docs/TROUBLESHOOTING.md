# Troubleshooting

**English** · [Português (BR)](TROUBLESHOOTING.pt-BR.md)

## Table of Contents

- [The script does nothing on a page](#the-script-does-nothing-on-a-page)
- [A CAPTCHA appears](#a-captcha-appears)
- [The timer is not accelerated](#the-timer-is-not-accelerated)
- [A new pahe.ink domain doesn't work](#a-new-paheink-domain-doesnt-work)
- [The cache sends me to a wrong or broken destination](#the-cache-sends-me-to-a-wrong-or-broken-destination)
- [intercelestial.com](#intercelestialcom)
- [Still not working?](#still-not-working)

## The script does nothing on a page

1. Make sure the script is enabled in your userscript manager ([Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey).
2. Open the script menu and check **Use continue** and **Use patcher**. Both need a ✔ globally and for **This domain**. See the [script menu](README.md#script-menu).
3. Confirm the host is in the [supported hosts](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) list.
4. If you use an ad blocker or privacy extension, disable it for that page and try again.

## A CAPTCHA appears

The script **doesn't solve CAPTCHAs**: you have to solve them yourself. With hCaptcha, the accessibility cookie can make this happen less often. See [CAPTCHAS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.md).

## The timer is not accelerated

Some hosts validate the timer on the server, so it **can't be sped up**. The script still handles the other steps, but the countdown runs for its full length. Hosts marked with `tuner-timer` in [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) are the ones where this applies.

## A new pahe.ink domain doesn't work

pahe.ink adds new domains from time to time. A very new site may not work yet. You can add the domain manually in your userscript manager or wait for an update. If the host isn't supported yet, [request it](README.md#report-an-issue--request-a-new-host).

## The cache sends me to a wrong or broken destination

To see whether the cache is causing the problem, turn off **Use cache** in the script menu (globally or for **This domain**) and try the shortlink again. If it works without the cache, [report the shortlink](README.md#report-an-issue--request-a-new-host).

## intercelestial.com

- intercelestial.com changes its detection code often, so a fix can take a while. If you can, look for another source for the movie or series.
- The "Tap Continue to go on" page and the Waterfox "Ad blocker or auto-click script detected" warning are covered in [INTERCELESTIAL_ISSUES.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/INTERCELESTIAL_ISSUES.md).
- intercelestial.com returns **"invalid session"** when you open several tabs. That has nothing to do with this script: keep one tab open for the shortlink.

## Still not working?

Use the **Report URL issue** command in the script menu, or open the [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml) form. Include the shortlink URL, your browser and your userscript manager.
