# Pahe - Auto Continue Links

**English** · [Português (BR)](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/README.pt-BR.md)

[![Install on Greasy Fork](https://img.shields.io/badge/Install-Greasy_Fork-670000?style=flat-square)](https://greasyfork.org/scripts/593212)
[![Greasy Fork version](https://img.shields.io/greasyfork/v/593212?style=flat-square&label=version)](https://greasyfork.org/scripts/593212)
[![Greasy Fork installs](https://img.shields.io/greasyfork/dt/593212?style=flat-square&label=installs)](https://greasyfork.org/scripts/593212)
[![Greasy Fork rating](https://img.shields.io/greasyfork/rating-count/593212?style=flat-square&label=rating)](https://greasyfork.org/scripts/593212)
[![License](https://img.shields.io/github/license/andradeatdev/auto-continue-shortlinks?style=flat-square&logo=gnu)](LICENSE)
[![Supported hosts](https://img.shields.io/badge/hosts-87%20supported-2EA44F?style=flat-square)](HOSTS.md)

> **Want support for a new site?** Comment on the [Site requests thread](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10).  
> Something stopped working? Use **Report URL issue** in the script menu.

## Table of Contents

- [Pahe - Auto Continue Links](#pahe---auto-continue-links)
- [Supported Hosts](#supported-hosts)
- [Bypass Cache](#bypass-cache)
- [Timer Acceleration](#timer-acceleration)
- [Privacy](#privacy)
- [Script Menu](#script-menu)
- [Related Scripts](#related-scripts)
- [Limitations](#limitations)
- [Troubleshooting](#troubleshooting)
- [Report an Issue / Request a New Host](#report-an-issue--request-a-new-host)
- [License](#license)

---

This userscript handles shortlinks on pahe.ink and other sites that use the same hosts. It works with [Violentmonkey](https://violentmonkey.github.io/) and Tampermonkey. New hosts will be added over time.

## Supporters

Thanks to those who support this project:

- Mikhail
- Anonymous supporter

## Supported Hosts

The full list is in [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md).

## Bypass Cache

The script uses a Cloudflare Worker (`https://shortlinks.zencore.fun`) as a shared cache. If another user has already reached the destination through a shortlink, you go straight there.

- **Reading:** when you open a supported shortlink (`tpi.li`, `oii.la`, `intercelestial.com`, `pahe.plus`), the script asks the Worker whether the destination is known. If it is, it navigates there and skips the timer.
- **Writing:** when you land on a final file host (`send.now`, `mega.nz`, ...), the script sends the shortlink and its destination to the Worker. The next visit to that shortlink can then skip the page.

## Timer Acceleration

The script shortens wait timers where it can.

Some hosts check the timer on the server. There the timer **can't be sped up**. The script still handles clicks and removes clutter, but the countdown runs for its full length. Hosts marked with `tuner-timer` in [HOSTS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/HOSTS.md) are the ones where this applies.

## Privacy

The Worker only gets two URLs (see [Bypass Cache](#bypass-cache)):

- The shortlink you opened.
- The destination you reached.

Nothing else is sent. To opt out, switch **Use cache** off in the [script menu](#script-menu), globally or for one domain.

## Script Menu

If your userscript manager supports menu commands, these options are available:

| Command | What it does | Default |
|---|---|---|
| **Use cache** | Toggles the [bypass cache](#bypass-cache). Has a per-domain override (`This domain`). | On |
| **Use continue** | Toggles the continue/click automation on links. Has a per-domain override (`This domain`). | On |
| **Use patcher** | Toggles the patcher fix/speedup. Has a per-domain override (`This domain`). | On |
| **▶ Report URL issue** | Opens the GitHub **site broken** report form in a new tab. | – |
| **▶ Support a new shortlink/host** | Opens the GitHub **site request** form in a new tab. | – |

The three toggles show their state with an icon: **✔** on, **✘** off, **–** disabled globally. Clicking one changes the setting and reloads the page. The **▶** commands just open a form; they don't change a setting or reload anything.

## Related Scripts

- [City - Auto Use Bypasses](https://github.com/andradeatdev/auto-use-bypasses) — uses bypass.city and similar bypass services in shortlinks.

## Limitations

- This script **doesn't solve CAPTCHAs**. It clicks, removes clutter and handles other simple steps, but you still have to solve the challenge yourself. [CAPTCHAS.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/CAPTCHAS.md) covers hCaptcha's accessibility cookie.
- Some sites check the timer on the server, so it **can't be sped up** (see [Timer Acceleration](#timer-acceleration)).
- pahe.ink adds new domains from time to time. A very new site may not work yet. You can add the domain manually in your userscript manager or wait for an update.
- An ad blocker such as uBlock Origin or AdGuard helps.

## Troubleshooting

For a script that does nothing, CAPTCHAs, timers, the cache or intercelestial.com problems, see [TROUBLESHOOTING.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/TROUBLESHOOTING.md).

## Report an Issue / Request a New Host

- **A site stopped working:** use **Report URL issue** in the script menu or open the [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml) form.
- **A new site should be supported:** comment on the [Site requests](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10) thread with at least 3 links and the steps.

## License

**GPL-3.0** — © 2024-2026 hdyzen (andradeatdev). Copies, modifications and redistributions must keep the copyright notice and stay under GPL-3.0. See [LICENSE](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/LICENSE).
