# Pahe - Auto Continue Links

**English** · [Português (BR)](README.pt-BR.md)

[![Install on Greasy Fork][badge-install]][greasyfork]
[![Greasy Fork version][badge-version]][greasyfork]
[![Greasy Fork installs][badge-installs]][greasyfork]
[![Greasy Fork rating][badge-rating]][greasyfork]
[![License][badge-license]](LICENSE)
[![Supported hosts][badge-hosts]][hosts]

A userscript that automates shortlinks on pahe.ink and other sites using the same hosts. Works with [Violentmonkey][violentmonkey] and Tampermonkey.

- **Automated steps.** Clicks through continue buttons and removes clutter on supported pages.
- **Shared cache.** Skips straight to the destination when another visitor has already reached it.
- **Per-site controls.** Toggle caching, click automation, and timer/fix patches globally or per domain.

> [!NOTE]
> Want support for a new site? Comment on the [Site requests thread][discussions].  
> Something stopped working? Use **Report URL issue** in the script menu.

## Install

1. Install a userscript manager such as [Violentmonkey][violentmonkey] or Tampermonkey.
2. Open the script page on [Greasy Fork][greasyfork] and click **Install**.
3. Open a supported shortlink from [HOSTS.md][hosts] — the script runs automatically.

## What it does

- **Bypass cache.** Checks a shared Cloudflare Worker (`https://shortlinks.zencore.fun`) for known destinations when you open supported shortlinks (`tpi.li`, `oii.la`, `intercelestial.com`, `pahe.plus`). When you reach a final file host (`send.now`, `mega.nz`, ...), the script saves the pair so the next visit can skip ahead. [Hosts list][hosts]
- **Timer acceleration.** Shortens wait timers where possible. Hosts where the timer is accelerated are marked with `✅` in the **speeds up the timer** column of [HOSTS.md][hosts]. On hosts marked `—`, the countdown runs for its full length (often because the server validates it).
- **Menu controls.** Toggle features globally or for a single site without editing the script. See [Script menu](#script-menu).

## Privacy

| Sent | Not sent | How to disable |
| --- | --- | --- |
| The shortlink URL you opened and the final destination URL you reached. | Everything else. | Turn off **Use cache** in the [script menu](#script-menu) (globally or for one domain). |

## Script menu

If your userscript manager supports menu commands, these options are available:

| Command | What it does | Default |
| --- | --- | --- |
| **Use cache** | Toggles the shared bypass cache. Has a per-domain override (`This domain`). | On |
| **Use continue** | Toggles continue/click automation on links. Has a per-domain override (`This domain`). | On |
| **Use patcher** | Toggles patches and timer speedups. Has a per-domain override (`This domain`). | On |
| **▶ Report URL issue** | Opens the GitHub **site broken** report form in a new tab. | – |
| **▶ Support a new shortlink/host** | Opens the GitHub **site request** form in a new tab. | – |

Toggle icons show the current state: **✔** on, **✘** off, **–** disabled globally. Clicking a toggle saves the change and reloads the page. The **▶** commands only open a form.

## Limitations

- Does not solve CAPTCHAs. Solve the challenge yourself and the script continues. See [CAPTCHAS.md][captchas] for hCaptcha's accessibility cookie.
- Hosts that validate timers on the server cannot be sped up.
- New pahe.ink domains may not work immediately. Add the domain manually in your userscript manager or wait for an update.
- An ad blocker such as uBlock Origin or AdGuard helps.

## Guides

- [Supported hosts][hosts] — full table of supported shortlinks, timer/cache flags, and final destinations.
- [Troubleshooting][troubleshooting] — common issues and fixes.
- [CAPTCHAs][captchas] — manual steps and hCaptcha accessibility cookie setup.
- [intercelestial.com issues][intercelestial] — site-specific fixes and Waterfox notes.
- [Contributing][contributing] — local build, lint, docs script, and commit workflow.

## Related scripts

- [City - Auto Use Bypasses](https://github.com/andradeatdev/auto-use-bypasses) — uses bypass.city and similar bypass services on shortlinks.

## Report an issue / request a new host

- **Broken site:** use **Report URL issue** in the script menu or open the [Site stopped working][issue-broken] form.
- **New site:** comment on the [Site requests][discussions] thread with at least 3 links and the steps.

## Supporters

Thanks to those who support this project:

- Mikhail
- Anonymous supporter

## License

GPL-3.0, © 2024-2026 hdyzen (andradeatdev). Copies, modifications, and redistributions must keep the copyright notice and stay under GPL-3.0. See [LICENSE](LICENSE).

[badge-install]: https://img.shields.io/badge/Install-Greasy_Fork-670000?style=flat-square
[badge-version]: https://img.shields.io/greasyfork/v/593212?style=flat-square&label=version
[badge-installs]: https://img.shields.io/greasyfork/dt/593212?style=flat-square&label=installs
[badge-rating]: https://img.shields.io/greasyfork/rating-count/593212?style=flat-square&label=rating
[badge-license]: https://img.shields.io/github/license/andradeatdev/auto-continue-shortlinks?style=flat-square&logo=gnu
[badge-hosts]: https://img.shields.io/badge/hosts-157%20supported-2EA44F?style=flat-square
[greasyfork]: https://greasyfork.org/scripts/593212
[violentmonkey]: https://violentmonkey.github.io/
[hosts]: docs/HOSTS.md
[captchas]: docs/CAPTCHAS.md
[troubleshooting]: docs/TROUBLESHOOTING.md
[intercelestial]: docs/INTERCELESTIAL_ISSUES.md
[contributing]: CONTRIBUTING.md
[discussions]: https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10
[issue-broken]: https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml
