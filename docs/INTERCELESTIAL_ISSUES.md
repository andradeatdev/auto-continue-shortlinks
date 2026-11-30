# intercelestial.com Issues

**English** · [Português (BR)](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/INTERCELESTIAL_ISSUES.pt-BR.md)

Problems and fixes specific to intercelestial.com. For anything else, see [TROUBLESHOOTING.md](https://github.com/andradeatdev/auto-continue-shortlinks/blob/main/docs/TROUBLESHOOTING.md).

## Table of Contents

- [Skipping the "Tap Continue to go on" page](#skipping-the-tap-continue-to-go-on-page)
  - [1. Install a header-injection extension](#1-install-a-header-injection-extension)
  - [2. Add the rule](#2-add-the-rule)
  - [3. Verify](#3-verify)
- [Waterfox: "Ad blocker or auto-click script detected"](#waterfox-ad-blocker-or-auto-click-script-detected)
  - [Why it happens](#why-it-happens)
  - [Fix: allow only the site's bait requests](#fix-allow-only-the-sites-bait-requests)
  - [Is it only Waterfox?](#is-it-only-waterfox)

## Skipping the "Tap Continue to go on" page

![Intercelestial — skipping the "Tap Continue to go on" page](https://github.com/user-attachments/assets/99f00c4c-ea91-47ca-8ca2-f1f033ee3ec5)

The site serves the "Tap Continue to go on" page when its server doesn't receive `Sec-Fetch-User: ?1`. A browser sends that header after a real interaction, or when an extension sets it.

### 1. Install a header-injection extension

**Chrome**

| Extension | Link |
|---|---|
| Requestly | <https://chromewebstore.google.com/detail/requestly-open-source-htt/mdnleldcmiljblolnjhpnblkcekpdkpa> |
| Simple Modify Header | <https://chromewebstore.google.com/detail/simple-modify-headers/gjgiipmpldkpbdfjkgofildhapegmmic> |

**Firefox**

| Extension | Link |
|---|---|
| Header Editor | <https://addons.mozilla.org/firefox/addon/header-editor/> |
| Simple Modify Header | <https://addons.mozilla.org/firefox/addon/simple-modify-header/> |
| Requestly | <https://requestly.com/> |

### 2. Add the rule

- Domain: `intercelestial.com`
- Modify **request** headers, action **set**:
  - `Sec-Fetch-User: ?1` — the only one strictly needed.
  - The other three are optional: `Sec-Fetch-Mode: navigate`, `Sec-Fetch-Dest: document` and `Sec-Fetch-Site: same-origin`. Your browser already sends them on normal submits; setting them just makes the rule work no matter how the form is sent.

> [!WARNING]
> **Keep the rule scoped to `intercelestial.com`. Never make it global.**
> `Sec-Fetch-User: ?1` says a real user started the navigation. Setting it everywhere tells every site something false and can break sites that use these headers for their own checks.

### 3. Verify

- **No injection (default):** the gate lands on "Tap Continue to go on" and one real tap finishes it. That's normal; nothing needs fixing.
- **With the extension:** the gate goes straight to the destination. No Tap page, no extra click.
- In both cases, "Please turn off the auto-click script" means the request reached the server without `?1` **and** with behavior fields that don't look human.

## Waterfox: "Ad blocker or auto-click script detected"

Waterfox's built-in ad blocker can trigger this error:

> Ad blocker or auto-click script detected

### Why it happens

The site sends a bait request to check whether an ad can load. The script re-sends that request when an extension blocks it, so the site sees an ad-enabled page.

Waterfox also filters requests from extensions and userscripts, not just the page. It blocks the re-sent request too. The site never sees the answer and shows the detection error, even with this script installed.

### Fix: allow only the site's bait requests

Add this exception filter to the Waterfox built-in ad blocker:

```
@@||intercelestial.com^$1p,xhr
```

What each part does:

- `@@` turns it into an allow rule.
- `||intercelestial.com^` keeps it on this domain.
- `$1p` limits it to first-party requests.
- `xhr` limits it to XHR/`fetch` requests.

Ads stay blocked. Only the site's probe gets through.

### Is it only Waterfox?

Open the same shortlink in another browser (Firefox, Brave, etc.) with the same userscript manager:

- **It shows there too:** the site changed its detection. Open an issue with the shortlink URL and the exact message.
- **Only in Waterfox:** the built-in ad blocker is filtering the requests. Use the exception filter above, or disable the built-in ad blocker for `intercelestial.com`, then reload.
