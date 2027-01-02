// ==UserScript==
// @name               Pahe - Auto continue links
// @namespace          https://greasyfork.org/users/821661
// @version            1.37.2
// @description        Auto-continues shortlinks (pahe and similar hosts): clicks continue/download buttons, speeds up timers, and stores reached destinations on Cloudflare Worker for instant next-time access.
// @author             hdyzen
//
// From: Shortlinks
// @match              https://tpi.li/*
// @match              https://oii.la/*
// @match              https://srnky.com/*
// @match              https://clksz.com/*
// @match              https://aii.sh/*
//
// @match              https://financeehelp.com/*
// @match              https://cloudhostt.com/*
// @match              https://mortgageln.com/*
// @match              https://financeguidz.com/*
// @match              https://techbixby.com/*
// @match              https://loanbixby.com/*
//
// @match              https://ouo.io/*
// @match              https://ouo.press/*
//
// @match              https://exeygo.com/*
// @match              https://cuttty.com/*
//
// @match              https://boost.ink/*
// @match              https://bst.gg/*
//
// @match              https://invest.datapendidikan.com/*
// @match              https://crm.urlwebsite.com/*
// @match              https://go.fakta.id/*
//
// @match              https://xut.io/*
// @match              https://textfrog.com/*
// @match              https://eduify.app/*
// @match              https://gamescrate.app/*
//
// @match              https://fc-lc.xyz/*
// @match              https://oii.io/*
//
// @match              https://premium.hairmova.com/*
// @match              https://product.hairmova.com/*
// @match              https://business.hairmova.com/*
//
// @match              https://shrinkme.click/*
// @match              https://shrinki.cc/*
//
// @match              https://themezon.net/*
// @match              https://themepluginblog.com/*
//
// @match              https://horrorpay.online/*
// @match              https://icutlink.com/*
//
// @match              https://lnbz.la/*
// @match              https://lnbzi.com/*
//
// @match              https://pixq.online/*
// @match              https://xdue.online/*
//
// @match              https://mtc1.thehiddenatlas.in/*
// @match              https://mtc1.questain.com/*
//
// @match              https://mtc1.higgsdominorpapk.com/*
// @match              https://mtc1.jobyojna.com/*
// @match              https://mtc1.uptestbook.in/*
// @match              https://mtc1.gujaratsetu.com/*
// @match              https://mtc1.evloadercarrompool.com/*
//
// @match              https://echo.cararabic.com/*
// @match              https://prime.poetryinurdu.pk/*
// @match              https://esladvice.com/*
// @match              https://noble.resultlogin.com.bd/*
// @match              https://noble.ogrenciyardim.net/*
// @match              https://biosjourney.com/*
// @match              https://echo.infotipsnet.com/*
//
// @match              https://forumdinheiro.com/*
// @match              https://guis2.com/*
// @match              https://horoscopeonday.com/*
//
// @match              https://pahe.ink/*
// @match              https://linegee.net/*
// @match              https://pahe.plus/*
// @match              https://intercelestial.com/*
// @match              https://en.mrproblogger.com/*
// @match              https://aradmag.online/*
// @match              https://cloud.unblockedgames.world/*
// @match              https://jobzhub.store/*
// @match              https://aknewz.xyz/*
// @match              https://toolskitpro.net/*
// @match              https://avnsgames.com/*
// @match              https://uiil.ink/*
// @match              https://coinclix.co/*
// @match              https://geekgrove.net/*
// @match              https://www.google.com/url?*
// @match              https://toolkit.inshorturl.com/*
// @match              https://mahitimanch.in/*
// @match              https://inshorturl.in/*
// @match              https://blog.adlink.click/*
// @match              https://bit.ly/*
// @match              https://adfoc.us/*
// @match              https://speedy-links.com/*
// @match              https://nerventualken.com/captcha?urid=*
// @match              https://linkvertise.com/*
// @match              https://app.khaddavi.net/*
// @match              https://sfl.gl/*
// @match              https://link4m.net/*
// @match              https://gplinks.co/*
// @match              https://skrresults.com/*
// @match              https://rekonise.com/*
// @match              https://safelinkearn.com/*
// @match              https://www.mirrored.to/*
// @match              https://f95zone.to/*
// @match              https://online-fix.me/*
// @match              https://link.snipcash.com/*
// @match              https://fdsite.lat/*
// @match              https://topshare.in/*
// @match              https://psarips.is/*
// @match              https://get-to.link/*
// @match              https://no-bots-allowed.org/*
// @match              https://fileroy.com/*
// @match              https://en.thenaukriadda.in/*
// @match              https://filesyard.com/*
// @match              https://www.keeplinks.org/*
// @match              https://flycutlink.com/*
// @match              https://www.sub2get.com/*
// @match              https://www.uploadedpremiumlink.net/*
// @match              https://get4all.org/*
// @match              https://4us.indevs.in/*
// @match              https://shortxlinks.com/*
// @match              https://shortlink.click/*
// @match              https://imagec.at/*
// @match              https://linkjust.com/*
// @match              https://primepropertynow.com/*
// @match              https://blog.linksflys.com/*
// @match              https://jobs.jobsady.com/*
// @match              https://astrorede.com/*
// @match              https://app.lovemodz.space/*
// @match              https://alpharede.com/*
// @match              https://romenix.net/*
// @match              https://cpmlink.net/*
//
// From: Hosts
// @match              https://upfilesgo.com/*
// @match              https://upfiles.com/*
//
// @match              https://www.up-4ever.net/*
// @match              https://up-4ever.net/*
//
// @match              https://www.filecrypt.cc/*
// @match              https://filecrypt.cc/*
//
// @match              https://megaup.net/*
// @match              https://download.megaup.net/*
//
// @match              https://vik1ngf1le.com/*
// @match              https://vik1ngf1le.online/*
//
// @match              https://vexfile.com/*
// @match              https://filespayouts.com/*
// @match              https://modsfire.com/*
// @match              https://www.file-upload.org/*
// @match              https://safefileku.com/*
// @match              https://uploadrar.com/*
// @match              https://uploady.io/*
// @match              https://apkadmin.com/*
// @match              https://zdrive.to/*
// @match              https://cloudfam.io/*
// @match              https://datanodes.to/*
// @match              https://fuckingfast.co/*
// @match              https://filekeeper.net/*
// @match              https://www.nexusmods.com/*
// @match              https://anon.to/*
// @match              https://devuploads.com/*
// @match              https://datavaults.co/*
// @match              https://dailyuploads.net/*
// @match              https://rapidgator.net/*
// @match              https://down.mdiaload.com/*
// @match              https://usersdrive.com/*
// @match              https://nitroflare.com/*
// @match              https://ddownload.com/*
// @match              https://fileserve.com/*
// @match              https://katfile.co/*
// @match              https://filestore.me/*
// @match              https://1fichier.com/*
// @match              https://leaksbb.com/*
// @match              https://send.now/*
// @match              https://bzzhr.to/*
//
// From: Captchas pages
// @exclude-match      https://challenges.cloudflare.com/*
// @exclude-match      https://newassets.hcaptcha.com/*
// @exclude-match      https://www.google.com/recaptcha/*
// 
// @run-at             document-start
// @icon               https://www.google.com/s2/favicons?domain=pahe.ink
// 
// @grant              GM_xmlhttpRequest
// @grant              GM_getValue
// @grant              GM_setValue
// @grant              GM_deleteValue
// @grant              GM_addValueChangeListener
// @grant              GM_removeValueChangeListener
// @grant              GM_registerMenuCommand
// @grant              GM_openInTab
// @grant              GM_info
// @grant              unsafeWindow
// @grant              window.close
// 
// @connect            self
// @connect            shortlinks.zencore.fun
//
// @copyright          2024-2026 hdyzen (andradeatdev) — https://github.com/andradeatdev/auto-continue-shortlinks/
// @license            GPL-3.0
// @homepageURL        https://github.com/andradeatdev/auto-continue-shortlinks/
// ==/UserScript==

// Copyright (C) 2026 hdyzen (andradeatdev). This script is free software:
// you may copy, modify and redistribute it only under the GNU General Public
// License v3. Source and this notice must be kept intact (GPL-3.0, §4–§5).

const win = typeof unsafeWindow === "undefined" ? window : unsafeWindow;

// ===== L0 — base: safe, handle, matcher, ctx, storage, config, net =====

const safe = {
    signal: AbortSignal.timeout.bind(AbortSignal),

    run(fn, spec = {}) {
        const { onError = console.error } = spec;
        const fail = (error) => { onError(error); };

        try {
            const result = fn();
            return typeof result?.then === "function" ? result.then(undefined, fail) : result;
        } catch (error) {
            fail(error);
        }
    },

    url(value, base = location.href) {
        if (typeof value !== "string" || !value) return;
        return this.run(() => {
            const url = new URL(value, base);
            return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
        }, { onError: () => { } });
    },

    timeout(fn, ms) {
        const signal = this.signal(ms);
        signal.onabort = fn;
        return signal;
    },

    sleep(ms) {
        return new Promise(resolve => this.timeout(resolve, ms));
    },
};

const handle = {
    make(input = {}) {
        const { stop = () => { }, done = Promise.resolve(), applied = true } = input;
        let isStopped = false;

        return {
            done,
            applied,
            stop() {
                if (isStopped) return;
                isStopped = true;
                safe.run(stop);
            },
        };
    },

    join(handles) {
        return handle.make({
            done: Promise.all(handles.map(h => h.done)),
            applied: handles.every(item => item.applied),
            stop: () => { for (const item of handles) item.stop(); },
        });
    },
};

const ctx = {
    store: new Map(),

    of(name, init) {
        if (!this.store.has(name)) this.store.set(name, init ?? {});
        return this.store.get(name);
    },
};

const matcher = {
    value(actual, expected, { exact = false } = {}) {
        if (typeof expected === "function") return Boolean(expected(actual));

        if (typeof actual === "string" && expected instanceof RegExp) {
            expected.lastIndex = 0;
            return expected.test(actual);
        }

        if (!exact && typeof actual === "string" && typeof expected === "string") {
            return Boolean(expected) && actual.includes(expected);
        }

        return actual === expected;
    },

    text(actual, expected) {
        if (expected === null || expected === undefined) return true;

        if (typeof expected === "object" && !(expected instanceof RegExp)) {
            const { includes, excludes } = expected;
            if (includes && !matcher.value(actual, includes)) return false;
            if (excludes && matcher.value(actual, excludes)) return false;
            return true;
        }

        return matcher.value(actual, expected);
    },

    node(node, options) {
        const isNil = (v) => v === null || v === undefined;
        if (isNil(options)) return true;

        const is = (selector) => typeof node?.matches === "function" && node.matches(selector);
        if (typeof options === "string") return is(options);

        const matchAttrs = (attrs) => {
            if (typeof node?.hasAttribute !== "function" || typeof node?.getAttribute !== "function") return false;
            return Object.entries(attrs).every(([name, expected]) => {
                if (expected === true) return node.hasAttribute(name);
                if (expected === false) return !node.hasAttribute(name);
                return matcher.value(node.getAttribute(name), expected);
            });
        };

        const matchProps = (props) =>
            Boolean(node) && Object.entries(props).every(([key, expected]) => matcher.value(node[key], expected));

        const matchCss = (css) => {
            if (node?.nodeType !== 1) return false;
            const style = getComputedStyle(node);
            return Object.entries(css).every(([key, value]) => style[key] === value);
        };

        const matchVisible = (visible) =>
            typeof node?.checkVisibility === "function"
            && node.checkVisibility({ visibilityProperty: true, opacityProperty: true }) === visible;

        const { is: sel, not, attrs, props, text, visible, css, when } = options;

        const checks = [
            [!isNil(sel), () => !is(sel)],
            [!isNil(not), () => is(not)],
            [!isNil(attrs), () => !matchAttrs(attrs)],
            [!isNil(props), () => !matchProps(props)],
            [!isNil(text), () => !matcher.text(node?.textContent, text)],
            [typeof visible === "boolean", () => !matchVisible(visible)],
            [!isNil(css), () => !matchCss(css)],
            [!isNil(when), () => !when(node)],
        ];

        return checks.every(([enabled, test]) => !enabled || !test());
    },

    listener({ type, target, text } = {}) {
        const isNil = (v) => v === null || v === undefined;
        const source = (fn) => {
            const handler = typeof fn === "function" ? fn : fn?.handleEvent;
            return typeof handler === "function" ? handler.toString() : "";
        };

        return (self, name, handler) =>
            (isNil(type) || matcher.value(name, type, { exact: true }))
            && matcher.node(self, target)
            && (isNil(text) || matcher.text(source(handler), text));
    },
};

const storage = {
    set(key, value) {
        GM_setValue(key, value);
    },

    get(key, defaultValue) {
        return GM_getValue(key, defaultValue);
    },

    local() {
        return this.scope("@local", location.hostname);
    },

    global() {
        return this.scope("@global");
    },

    scope(ns, bucket) {
        const full = key => bucket === undefined ? `${ns}|${key}` : `${ns}|${bucket}|${key}`;

        const scope = {
            get(key, defaultValue) {
                const value = storage.get(full(key));
                return value ?? defaultValue;
            },

            set(key, value) {
                storage.set(full(key), value);
            },

            remove(key) {
                GM_deleteValue(full(key));
            },

            merge(key, value) {
                scope.set(key, { ...scope.get(key, {}), ...value });
            },

            watch(key, callback) {
                const id = GM_addValueChangeListener(full(key), (_name, before, after, remote) => {
                    if (JSON.stringify(before) === JSON.stringify(after)) return;
                    callback(after, before, remote);
                });

                return handle.make({
                    stop: () => {
                        if (typeof GM_removeValueChangeListener === "function") GM_removeValueChangeListener(id);
                    },
                });
            },
        };

        return scope;
    },

    migrate() {
        for (const ns of ["@local", "@global"]) {
            const root = this.get(ns);
            if (!root) continue;

            const copy = (prefix, values = {}) => {
                const entries = Object.entries(values);
                for (const [key, value] of entries) {
                    const name = `${prefix}|${key}`;
                    if (!this.get(name)) this.set(name, value);
                }
            };

            if (ns === "@global") copy(ns, root);
            else for (const [host, values] of Object.entries(root)) copy(`${ns}|${host}`, values);

            GM_deleteValue(ns);
        }
    },
};

const config = {
    stages: ["cache", "patcher", "continue"],

    options: {
        useCache: { label: "cache", default: true },
        useContinue: { label: "continue", default: true },
        useContinueHosts: {
            label: "Hosts domains",
            default: false,
            parent: "useContinue",
            when: ({ isHost }) => isHost,
        },
        usePatcher: { label: "patcher", default: true },
    },

    read(key, { local = false } = {}) {
        const fallback = config.options[key].default;
        return local ? storage.local().get(key, fallback) : storage.get(key, fallback);
    },

    enabled(key, context = {}) {
        if (!config.read(key) || !config.read(key, { local: true })) return false;

        for (const [name, { parent, when }] of Object.entries(config.options)) {
            if (parent === key && when?.(context) && !config.read(name)) return false;
        }

        return true;
    },

    toggle(key, { local = false } = {}) {
        const next = !config.read(key, { local });
        if (local) storage.local().set(key, next);
        else storage.set(key, next);
        return next;
    },

    menu() {
        const sub = (key, name, local) => ({ key, name, local, value: config.read(key, { local }) });
        const options = Object.entries(config.options);
        const items = [];

        for (const [key, { label, parent }] of options) {
            if (parent) continue;

            const children = [sub(key, "This domain", true)];

            for (const [name, option] of options) {
                if (option.parent === key) children.push(sub(name, option.label, false));
            }

            items.push({ key, label, value: config.read(key), children });
        }

        return items;
    },

    get cache() {
        return config.enabled("useCache");
    },
    get continue() {
        return config.enabled("useContinue");
    },
    get patcher() {
        return config.enabled("usePatcher");
    },
};

const net = {
    get(url, spec = {}) {
        return this.request(url, spec);
    },

    post(url, body, spec = {}) {
        return this.request(url, { ...spec, method: "POST", data: body });
    },

    request(url, spec = {}) {
        if (typeof url !== "string") throw new TypeError("[net.request] Missing `url` argument");

        const { method = "GET", redirect = "follow", headers = {}, data, timeout, overrideMimeType, responseType = "text", anonymous } = spec;

        const fail = (reason) => ({
            ok: false,
            status: 0,
            url,
            error: new Error(`[net.request] ${reason}: ${url}`),
        });

        const { promise, resolve } = Promise.withResolvers();

        GM_xmlhttpRequest({
            method,
            url,
            redirect,
            headers,
            responseType,
            data,
            timeout,
            overrideMimeType,
            anonymous,
            onload: (response) => resolve({
                ok: response.status >= 200 && response.status < 300,
                status: response.status,
                url: response.finalUrl ?? url,
                data: response.response,
                raw: response,
            }),
            onerror: (failure) => resolve(fail(failure?.error || "falha de rede")),
            ontimeout: () => resolve(fail("timeout")),
            onabort: () => resolve(fail("abortado")),
        });

        return promise;
    },

    json(method, url, body) {
        return this.request(url, {
            method,
            data: body && JSON.stringify(body),
            headers: { "Content-Type": "application/json" },
            responseType: "json",
        });
    },
};

// ===== L1 — engine: observer, proxy, events, hook, shadow, frame =====

const observer = {
    options: { childList: true, subtree: true, attributes: true, characterData: true },
    callbacks: new Set(),
    instance: new MutationObserver((mutations) => { for (const callback of observer.callbacks) safe.run(() => callback(mutations)); }),
    running: false,
    pending: new Set(),
    attached: new WeakSet(),

    start() {
        if (this.running) return;
        this.running = true;
        this.instance.observe(document.documentElement, this.options);

        for (const root of this.pending) this.instance.observe(root, this.options);
        this.pending.clear();
    },

    attach(root) {
        if (this.attached.has(root)) return;
        this.attached.add(root);

        if (!this.running) {
            this.pending.add(root);
            return;
        }

        this.instance.observe(root, this.options);
    },

    watch(callback) {
        this.start();
        this.callbacks.add(callback);
        return handle.make({ stop: () => this.callbacks.delete(callback) });
    },
};

const proxy = {
    swap(owner, property, install) {
        const own = Object.getOwnPropertyDescriptor(owner, property);
        if (own && !own.configurable) return;

        install(own);

        return () => {
            if (own) Object.defineProperty(owner, property, own);
            else delete owner[property];
        };
    },

    state() {
        const bag = ctx.of("conceal");
        bag.originals ??= new WeakMap();
        bag.realms ??= new WeakSet();
        bag.mirrors ??= new Set();
        bag.applied ??= new WeakMap();
        bag.paths ??= undefined;
        bag.mirrorArmed ??= false;
        return bag;
    },

    index(map, key) {
        const desc = Object.getOwnPropertyDescriptor(win, key);
        if (!desc || !("value" in desc)) return;

        const val = desc.value;
        const isObj = val && (typeof val === "object" || typeof val === "function");
        if (!isObj) return;

        if (!map.has(val)) map.set(val, [key]);
        if (typeof val !== "function") return;

        const protoDesc = Object.getOwnPropertyDescriptor(val, "prototype");
        const proto = protoDesc && "value" in protoDesc ? protoDesc.value : undefined;
        if (proto && typeof proto === "object" && !map.has(proto)) {
            map.set(proto, [key, "prototype"]);
        }
    },

    paths() {
        const map = new WeakMap();
        const roots = ["document", "performance", "console", "navigator", "history", "location"];

        for (const key of roots) {
            const desc = Object.getOwnPropertyDescriptor(win, key);
            const val = desc && "value" in desc ? desc.value : safe.run(() => win[key]);
            if (val && typeof val === "object") map.set(val, [key]);
        }

        for (const key of Object.getOwnPropertyNames(win)) proxy.index(map, key);
        return map;
    },

    path(owner) {
        if (!owner || typeof owner !== "object" && typeof owner !== "function") return;
        if (owner === win) return [];

        const bag = proxy.state();
        bag.paths ??= proxy.paths();
        return bag.paths.get(owner);
    },

    resolve(root, path) {
        let cur = root;
        for (const key of path) {
            if (!cur) return;
            cur = cur[key];
        }
        return cur ?? undefined;
    },

    wrap(owner, property, traps, label, options = {}) {
        const target = owner[property];

        if (typeof target !== "function") {
            console.warn(`[hook.${label}] '${property}' is not a function`);
            return handle.make({ applied: false });
        }

        traps.setPrototypeOf = (current, prototype) => {
            const { originals } = proxy.state();
            const original = originals.get(current) ?? current;

            for (let link = prototype; link; link = Object.getPrototypeOf(link)) {
                if (link === current || originals.get(link) === original) return false;
            }

            return Reflect.setPrototypeOf(current, prototype);
        };

        const undo = proxy.swap(owner, property, (own) => {
            const wrapped = new Proxy(target, traps);
            proxy.conceal(wrapped, target);

            if (own && "value" in own) Object.defineProperty(owner, property, { ...own, value: wrapped });
            else owner[property] = wrapped;
        });

        if (!undo) {
            console.warn(`[hook.${label}] '${property}' is not configurable`);
            return handle.make({ applied: false });
        }

        const bag = proxy.state();
        const path = options.mirror === false ? undefined : proxy.path(owner);
        if (!path) return handle.make({ stop: undo });

        const entry = { path, property, traps, label, refs: new Set() };
        bag.mirrors.add(entry);

        if (!bag.mirrorArmed) {
            bag.mirrorArmed = true;
            frame.scope(proxy.mirror);
        }

        return handle.make({
            stop: () => {
                bag.mirrors.delete(entry);
                undo();

                for (const ref of entry.refs) {
                    const realm = ref.deref();
                    if (!realm) continue;
                    const realmUndos = bag.applied.get(realm);
                    const realmUndo = realmUndos?.get(entry);
                    if (realmUndo) {
                        realmUndo();
                        realmUndos.delete(entry);
                    }
                }

                entry.refs.clear();
            },
        });
    },

    conceal(fake, original) {
        const bag = proxy.state();
        bag.originals.set(fake, bag.originals.get(original) ?? original);
        proxy.seal(win);
    },

    seal(realm) {
        if (!realm?.Function?.prototype) return;

        const bag = proxy.state();
        const { Function: ctor } = realm;
        if (bag.realms.has(ctor)) return;
        bag.realms.add(ctor);

        const proto = ctor.prototype;
        const native = proto.toString;
        const toString = new Proxy(native, {
            apply: (target, self, args) => Reflect.apply(target, bag.originals.get(self) ?? self, args),
        });

        bag.originals.set(toString, native);

        proxy.swap(proto, "toString", (own) => Object.defineProperty(proto, "toString", {
            value: toString,
            writable: own?.writable ?? true,
            enumerable: own?.enumerable ?? false,
            configurable: true,
        }));
    },

    mirror(realm) {
        if (!realm || realm === win) return;
        proxy.seal(realm);

        const bag = proxy.state();
        let realmUndos = bag.applied.get(realm);
        if (!realmUndos) {
            realmUndos = new Map();
            bag.applied.set(realm, realmUndos);
        }

        for (const entry of bag.mirrors) {
            if (realmUndos.has(entry)) continue;
            const realmOwner = proxy.resolve(realm, entry.path);
            if (!realmOwner) continue;

            const realmTarget = realmOwner[entry.property];
            if (typeof realmTarget !== "function") continue;

            const undo = proxy.swap(realmOwner, entry.property, (own) => {
                const wrapped = new Proxy(realmTarget, entry.traps);
                bag.originals.set(wrapped, bag.originals.get(realmTarget) ?? realmTarget);

                if (own && "value" in own) Object.defineProperty(realmOwner, entry.property, { ...own, value: wrapped });
                else realmOwner[entry.property] = wrapped;
            });

            if (undo) {
                realmUndos.set(entry, undo);
                entry.refs.add(new WeakRef(realm));
            }
        }
    },
};

const events = {
    mouse: new Set(["click", "dblclick", "auxclick", "contextmenu"]),

    type(name) {
        if (name.startsWith("pointer")) return win.PointerEvent;
        if (name === "beforeinput") return win.InputEvent;
        if (name.startsWith("key")) return win.KeyboardEvent;
        if (name.startsWith("mouse") || this.mouse.has(name)) return win.MouseEvent;
        return win.Event;
    },

    make(name, init) {
        const EventClass = this.type(name);
        return new EventClass(name, init);
    },
};

const hook = {
    apply(owner, property, fn, options) {
        return proxy.wrap(owner, property, {
            apply: (target, self, args) => fn({
                target, self, args,
                call: (next = args) => Reflect.apply(target, self, next),
            }),
        }, "apply", options);
    },

    construct(owner, property, fn, options) {
        return proxy.wrap(owner, property, {
            construct: (target, args, self) => fn({
                target, args, self,
                call: (next = args) => Reflect.construct(target, next, self),
            }),
        }, "construct", options);
    },

    define(owner, property, input) {
        const orig = hook.descriptor(owner, property);
        const { get, set } = input;

        const undo = proxy.swap(owner, property, () => Object.defineProperty(owner, property, {
            configurable: true,
            enumerable: orig.desc?.enumerable ?? true,
            get() {
                if ("value" in input) return input.value;
                if (get) return get.call(this, () => orig.get(this), this);
                return orig.get(this);
            },
            set(value) {
                if (!set) { orig.set(this, value); return; }

                const setter = (...out) => orig.set(this, out.length > 0 ? out[0] : value);
                set.call(this, value, setter, this);
            },
        }));

        if (!undo) {
            console.warn(`[hook.define] '${property}' is not configurable`);
            return handle.make({ applied: false });
        }

        return handle.make({ stop: undo });
    },

    get(owner, property, fn) {
        return hook.define(owner, property, { get: fn });
    },

    set(owner, property, fn) {
        return hook.define(owner, property, { set: fn });
    },

    const(owner, property, value) {
        return hook.define(owner, property, { value });
    },

    trap(owner, chain, value) {
        const [property, ...rest] = chain.split(".");
        if (!property) return handle.make({ applied: false });

        if (rest.length === 0) return hook.const(owner, property, value);

        const current = owner[property];
        if (current && typeof current === "object") return hook.trap(current, rest.join("."), value);

        let stored = current;
        const nested = new Set();
        const next = hook.define(owner, property, {
            get: () => stored,
            set: (incoming, setter) => {
                stored = incoming;
                if (incoming && typeof incoming === "object") {
                    setter(incoming);
                    nested.add(hook.trap(incoming, rest.join("."), value));
                } else {
                    setter(incoming);
                }
            },
        });

        return handle.make({
            applied: next.applied,
            stop: () => {
                next.stop();
                for (const item of nested) item.stop();
            },
        });
    },

    descriptor(owner, property) {
        let desc;
        for (let o = owner; o && !desc; o = Object.getPrototypeOf(o)) {
            desc = Object.getOwnPropertyDescriptor(o, property);
        }

        const store = new WeakMap();

        return {
            desc,
            get(self) {
                if (desc?.get) return desc.get.call(self);
                return store.has(self) ? store.get(self) : desc?.value;
            },
            set(self, value) {
                if (desc?.set) desc.set.call(self, value);
                else if (!desc?.get) store.set(self, value);
            },
        };
    },

    drop(input = {}) {
        const matches = matcher.listener(input);

        return hook.apply(win.EventTarget.prototype, "addEventListener", ({ self, args, call }) => {
            const [name, handler] = args;
            if (!matches(self, name, handler)) return call();
        });
    },

    dispatch(input = {}) {
        const { type, target, text, times = 1, event, wait = 0 } = input;
        const matchesType = matcher.listener({ type });
        const matchesText = matcher.listener({ text });
        const init = { bubbles: true, cancelable: true, composed: true, view: win, ...event };

        const isFunction = handler => typeof handler === "function";

        const isReady = (self, name, handler) => {
            if (!matcher.node(self, target)) return false;
            return isFunction(handler) || matchesText(self, name, handler);
        };

        const isStillReady = async (self, name, handler) => {
            if (!isReady(self, name, handler)) return false;
            if (wait <= 0) return true;

            await safe.sleep(wait);
            return self.isConnected !== false && isReady(self, name, handler);
        };

        const fire = (self, name) => {
            const send = () => self.dispatchEvent(events.make(name, init));
            for (let i = 0; i < times; i++) queueMicrotask(() => safe.run(send));
        };

        const fireWhenReady = async (self, name, handler) => {
            while (!await isStillReady(self, name, handler)) await safe.sleep(250);
            fire(self, name);
        };

        return hook.apply(win.EventTarget.prototype, "addEventListener", ({ self, args, call }) => {
            const [name, handler] = args;
            const result = call();

            if (!matchesType(self, name, handler)) return result;
            if (!isFunction(handler) || matchesText(self, name, handler)) fireWhenReady(self, name, handler);

            return result;
        });
    },

    haste(input = {}) {
        const { factor = 0.005, text, ms, when } = input;

        const speed = 1 / (factor || 0.001);
        const realDate = win.Date.now.bind(win.Date);
        const realPerf = win.performance.now.bind(win.performance);

        let isChecking = false;
        const isFast = () => {
            if (!when) return true;
            if (isChecking) return false;

            isChecking = true;
            const result = safe.run(when);
            isChecking = false;

            return Boolean(result);
        };

        const clock = (read) => {
            let realAt = read();
            let virtualAt = realAt;
            let isCurrentFast = false;

            return (nextFast) => {
                const real = read();
                const currentSpeed = isCurrentFast ? speed : 1;

                if (nextFast !== isCurrentFast) {
                    virtualAt += (real - realAt) * currentSpeed;
                    realAt = real;
                    isCurrentFast = nextFast;
                }

                return virtualAt + (real - realAt) * currentSpeed;
            };
        };

        const dateNow = clock(realDate);
        const perfNow = clock(realPerf);

        const shouldScale = (fn, delay) =>
            typeof delay === "number" &&
            (ms === undefined || ms === delay) &&
            matcher.text(String(fn), text);

        const scale = ({ args, call }) => {
            if (shouldScale(args[0], args[1]) && isFast()) args[1] *= factor;
            return call();
        };

        return handle.join([
            hook.apply(win, "setTimeout", scale),
            hook.apply(win, "setInterval", scale),
            hook.apply(win.Date, "now", () => dateNow(isFast())),
            hook.apply(win.performance, "now", () => perfNow(isFast())),
            proxy.wrap(win, "Date", {
                construct: (target, args, newTarget) =>
                    Reflect.construct(target, args.length > 0 ? args : [dateNow(isFast())], newTarget),
                apply: target => new target(dateNow(isFast())).toString(),
            }, "haste"),
        ]);
    },

    mask(target, spec = {}) {
        const { styles, match } = spec;
        const bag = ctx.of("mask", { map: new Map() });

        bag.map.set(target, { styles, match });

        bag.watcher ??= hook.apply(win, "getComputedStyle", ({ args, call }) => {
            const result = call();
            const [node] = args;

            if (!node?.matches) return result;

            const found = bag.map.entries()
                .find(([selector, conf]) => matcher.node(node, { ...conf.match, is: selector }))?.[1];

            if (!found) return result;

            return new Proxy(result, {
                get(computed, prop) {
                    if (Object.hasOwn(found.styles ?? {}, prop)) return found.styles[prop];
                    const value = Reflect.get(computed, prop, computed);
                    return typeof value === "function" ? value.bind(computed) : value;
                },
            });
        });

        return handle.make({
            applied: bag.watcher.applied,
            stop: () => {
                bag.map.delete(target);
                if (bag.map.size > 0) return;

                bag.watcher.stop();
                bag.watcher = undefined;
            },
        });
    },
};

const shadow = {
    roots: new WeakMap(),
    watcher: undefined,

    of(host) {
        return host.shadowRoot || this.roots.get(host);
    },

    capture() {
        if (this.watcher) return this.watcher;

        this.watcher = hook.apply(win.Element.prototype, "attachShadow", ({ self, call }) => {
            const root = call();
            this.roots.set(self, root);
            observer.attach(root);
            return root;
        });

        return this.watcher;
    },

    *select(selector, root = document) {
        const pierce = function* (nodes, parts) {
            if (parts.length === 0) {
                yield* nodes;
                return;
            }

            const [part, ...rest] = parts;

            for (const host of nodes) {
                const inner = shadow.of(host);
                if (!inner) continue;

                observer.attach(inner);
                yield* pierce(inner.querySelectorAll(part), rest);
                yield* pierce(inner.querySelectorAll("*"), parts);
            }
        };

        if (!selector.includes(">>>")) {
            yield* root.querySelectorAll(selector);
            return;
        }

        shadow.capture();

        const [head, ...tail] = selector.split(">>>").map(part => part.trim());
        yield* pierce(root.querySelectorAll(head), tail);
    },
};

const frame = {
    installers: new Set(),
    seen: new WeakSet(),
    handles: [],
    watcher: undefined,

    scope(install) {
        if (!this.installers.has(install)) {
            this.installers.add(install);
            safe.run(() => install(win));
        }

        return this.capture();
    },

    visit(realm) {
        if (!realm) return;

        const ctor = safe.run(() => realm.Function, { onError: () => { } });
        if (!ctor || this.seen.has(ctor)) return;
        this.seen.add(ctor);

        this.observe(realm);

        if (realm !== win) {
            for (const install of this.installers) safe.run(() => install(realm));
        }

        this.walk(realm);
    },

    walk(realm) {
        for (let i = 0; i < realm.length; i++) this.visit(realm[i]);
    },

    patch(realm, prototype, names) {
        if (!prototype) return;

        for (const name of names) {
            if (typeof prototype[name] !== "function") continue;

            this.handles.push(hook.apply(prototype, name, ({ call }) => {
                const result = call();
                this.walk(realm);
                return result;
            }, { mirror: false }));
        }
    },

    observe(realm) {
        const { Node, Element, CharacterData, Document, Range, HTMLIFrameElement, document } = realm;
        const methods = [
            [Node, ["appendChild", "insertBefore", "replaceChild"]],
            [Element, ["append", "prepend", "replaceChildren", "before", "after", "replaceWith", "moveBefore",
                "insertAdjacentElement", "insertAdjacentHTML", "setHTMLUnsafe"]],
            [CharacterData, ["before", "after", "replaceWith"]],
            [Document, ["append", "prepend", "replaceChildren", "moveBefore", "write", "writeln"]],
            [Range, ["insertNode", "surroundContents"]],
        ];

        for (const [ctor, names] of methods) {
            if (ctor) this.patch(realm, ctor.prototype, names);
        }

        for (const name of ["innerHTML", "outerHTML"]) {
            this.handles.push(hook.set(Element.prototype, name, (value, setter) => {
                setter();
                this.walk(realm);
            }));
        }

        for (const name of ["contentWindow", "contentDocument"]) {
            this.handles.push(hook.get(HTMLIFrameElement.prototype, name, getter => {
                const result = getter();
                this.visit(name === "contentWindow" ? result : result?.defaultView);
                return result;
            }));
        }

        const onLoad = ({ target }) => this.visit(target.contentWindow);
        document.addEventListener("load", onLoad, { capture: true });
        this.handles.push(handle.make({ stop: () => document.removeEventListener("load", onLoad, true) }));
    },

    capture() {
        if (this.watcher) return this.watcher;

        this.visit(win);

        this.watcher = handle.make({
            stop: () => {
                for (const item of this.handles) item.stop();

                this.handles.length = 0;
                this.seen = new WeakSet();
                this.watcher = undefined;
            },
        });

        return this.watcher;
    },
};

// ===== L2 — API: el, captcha, bypass =====

const el = {
    watch(target, handler, spec = {}) {
        const { match, limit = Infinity, repeat = false, root = document } = spec;

        if (target instanceof Node) {
            if (!matcher.node(target, match)) return handle.make({ applied: false });
            return handle.make({ done: Promise.resolve(safe.run(() => handler(target))) });
        }

        const seen = new WeakSet();
        let handled = 0;
        let isStopped = false;
        let isRunning = false;
        let isDirty = false;
        const { promise: done, resolve: settle } = Promise.withResolvers();

        const visit = async (node) => {
            if (!repeat && seen.has(node)) return;

            const result = await safe.run(() => handler(node));
            if (result?.stop === true) return watcher.stop();
            if (result?.continue === true) return;

            if (!repeat) seen.add(node);
            if (++handled >= limit) watcher.stop();
        };

        const sweep = async () => {
            const found = shadow.select(target, root);
            for (const node of found) {
                if (isStopped) break;
                if (!node?.isConnected || !matcher.node(node, match)) continue;
                await visit(node);
            }
        };

        const run = async () => {
            if (isStopped) return;
            if (isRunning) { isDirty = true; return; }

            isRunning = true;
            await safe.run(sweep);
            isRunning = false;

            if (isDirty) { isDirty = false; run(); }
        };

        const changes = observer.watch(run);

        const watcher = handle.make({
            stop: () => {
                isStopped = true;
                changes.stop();
                settle();
            },
            done,
        });

        run();
        return watcher;
    },

    async find(target, spec = {}) {
        const { match, timeout = 0, root } = spec;

        const one = (selector) => {
            const { promise, resolve, reject } = Promise.withResolvers();

            let timer;
            let stop = () => { };

            if (timeout > 0) {
                timer = setTimeout(() => {
                    stop();
                    reject(new Error(`Timeout of ${timeout}ms reached waiting for: ${typeof selector === "string" ? selector : "<element>"}`));
                }, timeout);
            }

            const watcher = el.watch(selector, node => {
                clearTimeout(timer);
                resolve(node);
                return { stop: true };
            }, { match, root });

            stop = () => watcher.stop();
            return promise;
        };

        if (target && typeof target === "object" && !(target instanceof Node)) {
            const entries = Object.entries(target);
            const nodes = await Promise.all(entries.map(([, selector_2]) => one(selector_2)));
            return Object.fromEntries(entries.map(([key], i) => [key, nodes[i]]));
        }

        return one(target);
    },

    click(target, spec = {}) {
        const { wait = 0, scroll = false, event, limit = 1, repeat = true, match } = spec;
        const { behavior = "smooth", block = "center", inline = "center" } = scroll === true ? {} : scroll;
        const init = { bubbles: true, cancelable: true, composed: true, view: win, ...event };

        return el.watch(target, async node => {
            if (wait > 0) {
                await safe.sleep(wait);
                if (!node.isConnected || !matcher.node(node, match)) return { continue: true };
            }

            if (scroll !== false) node.scrollIntoView({ behavior, block, inline });
            node.dispatchEvent(new MouseEvent("click", init));
        }, { limit, repeat, match });
    },

    scroll(target, spec = {}) {
        const { behavior = "smooth", block = "center", inline = "center", limit = 1, match } = spec;
        return el.watch(target, node => node.scrollIntoView({ behavior, block, inline }), { limit, match });
    },

    remove(target, spec = {}) {
        const { limit, match } = spec;
        return el.watch(target, node => node.remove(), { limit, match });
    },

    hide(target, spec = {}) {
        const { others = false, limit, match, root = document } = spec;
        const rule = "[data-acs-hide] { display: none !important; }";
        const state = ctx.of("hide", { scopes: new WeakSet(), styles: new WeakMap() });

        const applyStyle = (node) => {
            const scope = node.getRootNode?.() ?? document;
            if (state.scopes.has(scope) || state.styles.get(scope)?.isConnected) return;

            const adopted = safe.run(() => {
                const sheet = new CSSStyleSheet();
                sheet.replaceSync(rule);
                scope.adoptedStyleSheets.push(sheet);
                state.scopes.add(scope);
                return true;
            }, { onError: () => { } });

            if (adopted) return;

            const style = document.createElement("style");
            style.textContent = rule;
            (scope.documentElement ?? scope).append(style);
            state.styles.set(scope, style);
        };

        if (others) {
            return el.watch(":not(html, body, head, script, style, link, meta)", node => {
                const targets = [...shadow.select(target, root)].filter(t => t?.isConnected && matcher.node(t, match));
                if (targets.length === 0) return { continue: true };
                if (targets.some(t => node === t || node.contains(t) || t.contains(node))) return { continue: true };

                applyStyle(node);
                node.dataset.acsHide = "";
            }, { limit, root });
        }

        return el.watch(target, node => {
            applyStyle(node);
            node.dataset.acsHide = "";
        }, { limit, match, root });
    },

    follow(target, spec = {}) {
        const { attr: name = "href", limit = 1, match } = spec;

        return el.watch(target, node => {
            const value = safe.url(node.getAttribute(name));
            if (!value || value === location.href) return { continue: true };
            location.assign(value);
        }, { limit, match: { attrs: { [name]: true }, ...match } });
    },
};

const captcha = {
    turnstile(selector = "") {
        return `:has([name="cf-turnstile-response"][value]) ${selector}`;
    },

    hcaptcha(selector = "") {
        return `:has([data-hcaptcha-response]:not([data-hcaptcha-response=''])) ${selector}`;
    },

    recaptcha(selector = "") {
        const state = ctx.of("recaptcha", { started: false });

        if (!state.started) {
            state.started = true;
            const poll = (node) => {
                if (node.value === "") return setTimeout(() => poll(node), 500);
                node.dataset.recaptchaSolved = "";
            };

            el.watch("#g-recaptcha-response", (node) => {
                setTimeout(() => poll(node), 500);
                return { stop: true };
            });
        }

        return `:has(#g-recaptcha-response[data-recaptcha-solved]) ${selector}`;
    },
};

const bypass = {
    url: "https://shortlinks.zencore.fun",
    slug: /^\/[A-Za-z0-9_-]{3,}$/,
    gate: /^\/r\/[^/]+\/.+$/,
    domains: [
        "send.now",
        "1fichier.com",
        /^(?:[\w-]+\.)*1024tera\.com$/,
        /^(\w+\.)?gdflix\.(\w+)$/,
        /^(\w+\.)?gdlink\.(\w+)$/,
        "mega.nz",
        "vik1ngf1le.site", "vikingfile.com", "vik1ngf1le.online",
        "pahe.plus",
        "filecrypt.cc",
        "www.filecrypt.cc",
        "ouo.io", "ouo.press",
        /^rentry\.(org|co)$/,
        "bzzhr.to",
        "pixeldrain.com",
        "workupload.com",
        "datanodes.to",
        "gofile.io",
        "mxdrop.click",
        "uploadhaven.com",
        "flycutlink.com",
        "drive.google.com",
        "driveseed.org",
        "www.mediafire.com",
        "hexload.com",
        "fileserve.com",
        "katfile.com",
        "clicknupload.click",
        "ddownload.com",
        "down.fast-down.com",
        "down.mdiaload.com",
        "usersdrive.com",
        "megaup.net",
        "nitroflare.com",
        "modsfire.com",
        "controlc.com",
        "telegra.ph",
        "filedm.com",
        /^(?:www\.)?dropbox\.com$/,
        /^(?:[\w-]+\.)*filepress\.lat$/,
        /^(?:www\.)?linkbox\.fun$/,
        "link-center.net",
        "linkvertise.com",
        "pastebin.com",
        "www.mirrored.to",
        "playmogo.com",
        "mkvdrama.net",
        "fuckingfast.net",
        "uptobox.com",
        "multiup.io",
        "viewcrate.cc",
        "itsfileditchfiles.st",
        "qiwi.gg",
        "www.terabox.app",
        "fastt.gg",
        "disk.yandex.com",
        "docs.google.com",
        "upfilesgo.com",
        "rapidgator.net",
        "get4all.org",
        "ddlbase.com",
        "safefileku.com",
        "storage.googleapis.com",
        "www.turboimagehost.com",
        "cloud.mail.ru",
        "buzzheavier.com",
        "filekeeper.net",
        "my3cloud.com",
        "new.gdtot.dad",
        "note3s.top",
        "uploadrar.com",
        "paste.elenemigos.com",
        "modrinth.com",
        "ln5.sync.com",
        "akirabox.to",
        "www.terabox.com",
        "mocha.my",
        "letsupload.io",
        "upaste.top",
        // eslint-disable-next-line sonarjs/regex-complexity
        /^(?:[\w-]+\.)*bunkr\.(?:cr|fi|pk|ax|si|is|ws|lu|lv|bi|cm|ci|ac|at|black|by|cx|media|red|ph|ps|ru|site|sk|sx)$/,
        "vidoza.net",
        "voe.sx",
        "www.uploadedpremiumlink.net",
        "upfiles.com",
        "skpaste.com",
        "streamtape.com",
        "legioncaliente.com",
        "lnk.acb.im",
        "dlinks.locuranime.com",
        "imgpv.com",
        "www.mp4upload.com",
        "paste.monster",
        "drive.klop.me",
        "doodrive.com",
        "sharer.pw",
        "www.fireload.com",
        "vidstreaming.org",
        "transfer.it",
        "zerobin.net",
        "iceyfile.com",
        "mxdrop.st",
        "cloud.ryuugames.com",
        "filester.me",
        "clickndownload.org",
        "justpaste.it",
        /^(?:[\w-]+\.)*imgbox\.com$/,
        "files.darkarmy.eu.org",
        "nflf.dramaday.me",
        "filecrypt.co",
        "peeplink.in",
        "t.me",
        "l.unicorn.asso.eu.org",
        "streamtape.net",
        /^(?:[\w-]+\.)*dotflix\.website$/,
        "acefile.co",
        "luplaylu.com",
        "1024terabox.com",
        "slexy.org",
        "hgcloud.to",
        "streamfap.com",
        "uploadg.com",
        "etextpad.com",
        "mods.to",
        "pixhost.to",
        "bowfile.com",
        "clicknupload.cc",
        /^(?:[\w-]+\.)*nicepaste\.com$/,
        "mixdrop.ag",
        "mixdrop.co",
        "filekiwi.io",
        "suvobox.com",
    ],

    trusted(hostname) {
        return this.domains.some(domain => matcher.value(hostname, domain, { exact: true }));
    },

    async destinations(href) {
        const { data } = await net.json("GET", `${bypass.url}/api/check?url=${encodeURIComponent(href)}`);
        if (data?.status !== "ok") return [];

        return data.destinations.filter(destination => this.trusted(new URL(destination).hostname));
    },

    async check(href) {
        const [first, ...others] = await this.destinations(href);
        if (!first || others.length > 0 || first === location.href) return;

        navigation.navigate(first, { info: "bypass_link" });
    },

    async follow(url, limit = 10) {
        if (!limit || this.trusted(new URL(url).hostname)) return url;

        const result = await net.get(url, {
            redirect: "manual",
            headers: {
                Referer: location.href,
                "Sec-Fetch-Dest": "document",
                "Sec-Fetch-Mode": "navigate",
                "Sec-Fetch-Site": "same-origin",
            },
        });

        const header = /^location:\s*(\S+)/im.exec(result.raw?.responseHeaders)?.[1];
        const next = new URL(header ?? result.url, url).href;
        if (next === url) return url;

        return this.follow(next, limit - 1);
    },

    async resolve(shortlink, url) {
        const final = await this.follow(url);
        if (this.trusted(new URL(final).hostname)) return this.save(shortlink, final);

        navigation.navigate(final, { info: "bypass_link" });
    },

    listen(href, gate) {
        const shortlink = href ?? sessionStorage.getItem("acs-shortlink");
        if (!shortlink) return;

        navigation.addEventListener("navigate", event => {
            if (event.info === "bypass_link") return;
            if (!event.cancelable || event.downloadRequest || event.hashChange) return;

            const dest = new URL(event.destination.url);
            if (dest.href === shortlink) return;

            if (this.trusted(dest.hostname)) {
                event.preventDefault();
                this.save(shortlink, dest.href);
                return;
            }

            if (gate?.test(dest.pathname + dest.search)) {
                event.preventDefault();
                this.resolve(shortlink, dest.href);
            }
        });
    },

    remember(pattern) {
        if (!pattern?.test(location.pathname + location.search)) return false;

        this.check(location.href);
        sessionStorage.setItem("acs-shortlink", location.href);
        return true;
    },

    async save(hrefOrDest, destination) {
        if (Array.isArray(destination)) {
            const { data, error } = await net.json("POST", `${bypass.url}/api/save`, { shortlink: hrefOrDest, destinations: destination });
            if (data?.status !== "ok") console.error(data ?? error);
            return;
        }

        const options = destination && typeof destination === "object" ? destination : undefined;
        const hasExplicit = typeof destination === "string";
        const href = hasExplicit ? hrefOrDest : sessionStorage.getItem("acs-shortlink");
        const dest = hasExplicit ? destination : hrefOrDest;

        if (typeof href !== "string" || typeof dest !== "string" || !href || href === dest) {
            return;
        }

        if (options?.stop) window.stop();

        const request = net.json("POST", `${bypass.url}/api/save`, { shortlink: href, destination: dest });
        const result = await Promise.race([request, safe.sleep(5000)]);
        if (result && result.data?.status !== "ok") console.error(result.data ?? result.error);
        navigation.navigate(dest, { info: "bypass_link" });
    },

    async record(title, links) {
        const { data } = await net.json("POST", `${bypass.url}/api/titles`, { title, links });
        if (data?.status !== "ok") console.error(data);
    },

    async lookup(titles) {
        const { data } = await net.json("POST", `${bypass.url}/api/titles/lookup`, { titles });

        if (data?.status !== "ok") console.error(data);
        if (!data?.results) return [];

        return data?.results || [];
    },
};

// ===== L3 — app: commands, domains =====

const commands = {
    rendered: false,

    get actions() {
        return [
            {
                name: "Support a new shortlink/host",
                action() {
                    GM_openInTab("https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10");
                },
            },
            {
                name: "Report URL issue",
                action() {
                    const { script, scriptHandler, platform = {}, userAgentData = {} } = GM_info;

                    const browser = platform.browserName && platform.browserVersion
                        ? `${platform.browserName} ${platform.browserVersion}`
                        : userAgentData.brands?.
                            filter(({ brand }) => !/Not.?A.?Brand/i.test(brand))
                            .map(({ brand, version }) => `${brand} ${version}`)
                            .join(", ") || "Unknown browser";

                    const params = new URLSearchParams({
                        template: "site-broken.yml",
                        url: location.href.split("?", 1)[0],
                        version: script.version,
                        env: `${browser} + ${scriptHandler} ${GM_info.version}`,
                    });

                    GM_openInTab(`https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?${params}`);
                },
            },
            {
                name: `Version ${GM_info.script.version}`,
                action() {
                    GM_openInTab("https://github.com/andradeatdev/auto-continue-shortlinks/");
                },
            },
        ];
    },

    run() {
        if (this.rendered) return;
        this.rendered = true;

        for (const cmd of config.menu()) this.register(cmd);
        for (const cmd of this.actions) GM_registerMenuCommand(`▶  ${cmd.name}`, () => cmd.action());
    },

    register(cmd) {
        GM_registerMenuCommand(`[${cmd.value ? "✔" : "✖"}] Use ${cmd.label} - all domains`, () => this.toggle(cmd.key));

        for (const child of cmd.children) {
            const childIcon = child.value ? "✔" : "✖";
            const icon = cmd.value ? childIcon : "–";
            GM_registerMenuCommand(`\u{2003}└ [${icon}] ${child.name} (${cmd.label})`, () => this.toggle(child.key, { local: child.local }));
        }
    },

    toggle(key, spec = {}) {
        config.toggle(key, spec);
        location.reload();
    },
};

const domains = {
    run(stage, enabled, handler) {
        const fn = handler[stage];
        if (!fn || !enabled) return;

        return fn.call(handler);
    },

    add(hosts, ...parts) {
        if (![hosts].flat().includes(location.hostname)) return;

        // Cloudflare page
        if (win._cf_chl_opt) return;

        const handler = this.compose(...parts.filter(Boolean));

        if (config.cache) bypass.remember(handler.shortlink);

        handler.cache ??= () => {
            safe.run(() => bypass.listen(undefined, handler.gate), { onError: error => console.error("[cache]", error) });
        };

        commands.run();
        const isHost = handler.group === "hosts";
        this.run("cache", config.cache, handler);
        this.run("patcher", config.patcher, handler);
        this.run("continue", config.enabled("useContinue", { isHost }), handler);
    },

    compose(...parts) {
        const merged = Object.assign({}, ...parts);

        for (const stage of config.stages) {
            const fns = parts.map(part => part[stage]).filter(Boolean);
            if (fns.length === 0) continue;

            merged[stage] = function () {
                return Promise.all(fns.map(fn =>
                    safe.run(() => fn.call(this), { onError: error => console.error(`[${stage}]`, error) }),
                ));
            };
        }

        return merged;
    },
};

// ===== sites: generics + domains.add =====

// Drop the migration call after a few releases.
storage.migrate();

const generics = {
    haste: (options) => ({
        patcher() {
            hook.haste({ ...options, when() { return !new Error("get stack").stack.includes("https://challenges.cloudflare.com/turnstile/v0/api.js"); } });
        },
    }),
    visible: {
        patcher() {
            const visibleEvents = new Set([
                "blur", "focus", "focusin", "focusout", "afterblur",
                "pageshow", "pagehide",
                "visibilitychange", "webkitvisibilitychange", "mozvisibilitychange",
                "freeze", "resume",
            ]);

            const doc = Document.prototype;
            hook.const(doc, "visibilityState", "visible");
            hook.const(doc, "hidden", false);
            hook.const(doc, "webkitVisibilityState", "visible");
            hook.const(doc, "webkitHidden", false);
            hook.const(doc, "mozVisibilityState", "visible");
            hook.const(doc, "mozHidden", false);
            hook.apply(doc, "hasFocus", () => true);

            const blockInline = (target, props) => {
                // eslint-disable-next-line unicorn/no-null
                for (const prop of props) hook.define(target, prop, { get: () => null, set: () => { } });
            };

            blockInline(win, ["onblur", "onfocus", "onfocusin", "onfocusout", "onpagehide", "onpageshow"]);
            blockInline(doc, [
                "onblur", "onfocus", "onfocusin", "onfocusout",
                "onvisibilitychange", "onwebkitvisibilitychange", "onmozvisibilitychange",
                "onfreeze", "onresume",
            ]);

            hook.apply(win.EventTarget.prototype, "addEventListener", ({ args: [type], call }) => {
                if (typeof type === "string" && visibleEvents.has(type)) return;
                return call();
            });
        },
    },
    link: {
        continue() {
            el.click(".get-link:not(.disabled)");
        },
    },
    pahe: {
        patcher() {
            // el.find("link[href*='120x600-']").then(n => { n.href = "data:text/css,/120x600-x"; });

            // hook.apply(win.EventTarget.prototype, "dispatchEvent", ({ args: [event], call }) => {
            //     if (event.type === "DOMContentLoaded") return;
            //     return call();
            // });

            // hook.apply(win.performance, "getEntriesByName", ({ args: [name], call }) => {
            //     if (typeof name === "string" && /gpt(?:%2E|[.])js/i.test(name)) {
            //         return [{ name, entryType: "resource", encodedBodySize: 1, decodedBodySize: 32_768 }];
            //     }

            //     return call();
            // });

            // const mirror = (url, dest) => {
            //     net.request(url, {
            //         headers: {
            //             "Referer": `${location.origin}/`,
            //             "Sec-Fetch-Dest": dest,
            //             "Sec-Fetch-Mode": "no-cors",
            //             "Sec-Fetch-Site": "same-origin",
            //         },
            //     });
            // };

            // document.addEventListener("error", event => {
            //     const source = event.target;

            //     if (source instanceof HTMLScriptElement && source.src.includes("pagead/conversion.js")) {
            //         mirror(source.src, "script");
            //     } else if (source instanceof HTMLLinkElement && source.href.includes("120x600")) {
            //         mirror(source.href, "style");
            //     }
            // }, { capture: true });

            // hook.construct(win, "Image", ({ call }) => {
            //     const img = call();
            //     img.addEventListener("error", event => {
            //         if (img.src.includes("antiadblockcore.com")) {
            //             event.stopImmediatePropagation();
            //             img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
            //             return;
            //         }

            //         if (!img.src.includes("ads/banner")) return;

            //         mirror(img.src, "image");
            //     }, { capture: true });
            //     return img;
            // });

            // hook.construct(win, "Promise", ({ args, call }) => {
            //     const [executor, ...rest] = args;
            //     if (typeof executor !== "function") return call();

            //     const wrapper = (resolve, reject) => {
            //         const resolveMod = (value) => {
            //             if (Array.isArray(value) && value.length === 1 && typeof value[0] === "string" && value[0] !== "ok") {
            //                 return resolve([]);
            //             }
            //             return resolve(value);
            //         };
            //         return executor(resolveMod, reject);
            //     };
            //     return call([wrapper, ...rest]);
            // });

            // hook.apply(Promise.prototype, "then", ({ args, call }) => {
            //     const [onFulfilled, onRejected] = args;
            //     if (typeof onFulfilled !== "function") return call();

            //     const modOnFulfilled = function (value) {
            //         if (value?.includes?.("wit_hide") || value?.includes?.("byp_tamper")) {
            //             return onFulfilled.call(this, []);
            //         }

            //         return onFulfilled.call(this, value);
            //     };

            //     return call([onFulfilled, onRejected]);
            // });
        },
    },
    antiadbcore: {
        patcher() {
            const hosts = ["pagead2.googlesyndication.com", "s.amazon-adsystem.com", "www.googleadservices.com"];

            hook.apply(win, "fetch", ({ args, call }) => {
                const isAd = typeof args[0] === "string" && hosts.some(h => args[0].includes(h));
                const isNoCors = args?.[1]?.mode === "no-cors";
                if (isAd && isNoCors) args[0] = "https://httpbin.org/get";
                return call();
            });

            // const AD_REGEX = /pagead2.googlesyndication.com|securepubads.g.doubleclick.net|googletagservices.com|s.amazon-adsystem.com|googleadservices.com/;

            // hook.apply(win, "fetch", ({ target, args: [url], call }) => {
            //     if (!(typeof url === "string" && AD_REGEX.test(url))) return call();
            //     return target("https://jsonplaceholder.typicode.com/users", { mode: "no-cors" });
            // });

            // hook.apply(win.Node.prototype, "appendChild", ({ args: [node], call }) => {
            //     const result = call();

            //     if (node.tagName === "SECTION" ||
            //         node.tagName?.includes("-") ||
            //         node.getHTML?.()?.includes("adblock")) {
            //         node.remove();
            //     }

            //     if (node.nodeName === "SLOT") {
            //         el.hide(":not(slot)", { root: node.getRootNode() });
            //     }

            //     return result;
            // });
        },
    },
    devtools: {
        patcher() {
            hook.apply(win.Object, "defineProperty", ({ args: [target, name, desc], call }) => {
                if (name === "id" && target instanceof win.Element && typeof desc?.get === "function") {
                    return call([target, name, {
                        value: "",
                        writable: true,
                        enumerable: desc.enumerable ?? true,
                        configurable: true,
                    }]);
                }

                return call();
            });

            hook.apply(win.Object.prototype, "__defineGetter__", ({ self, args: [name], call }) => {
                if (name === "id" && self instanceof win.Element) {
                    return win.Object.defineProperty(self, name, {
                        value: "",
                        writable: true,
                        configurable: true,
                    });
                }

                return call();
            });

            hook.get(win, "outerWidth", (get, self) => {
                return self.innerWidth * self.devicePixelRatio;
            });
            hook.get(win, "outerHeight", (get, self) => {
                return self.innerHeight * self.devicePixelRatio;
            });

            hook.define(win.Date.prototype, "toString", { set: () => { } });
            hook.define(win.RegExp.prototype, "toString", { set: () => { } });
            hook.define(win.Function.prototype, "toString", { set: () => { } });

            let last;
            hook.apply(win.Date.prototype, "getTime", ({ call }) => {
                const now = call();
                last = last !== undefined && now - last > 100 ? last + 1 : now;
                win.queueMicrotask(() => { last = undefined; });
                return last;
            });

            hook.apply(win.console, "table", ({ args }) => win.console.log(...args));

            hook.const(win, "eruda");
            hook.const(win, "_vcOrigConsole");
            hook.apply(win.document, "querySelector", ({ args: [selector], call }) => {
                if (selector === "#__vconsole.vc-toggle") return;
                return call();
            });
        },
    },
    gogate: {
        cache() {
            navigation.addEventListener("navigate", async event => {
                const dest = new URL(event.destination.url);
                if (!this.gate.test(dest.pathname)) return;

                const token = event.formData?.get("_token");
                if (!token) return;

                event.preventDefault();

                const res = await net.post(dest.href, event.formData, { redirect: "manual" });
                const header = /^location:\s*([^\n]+)/im.exec(res.raw?.responseHeaders)?.[1];
                const url = header ?? res.url;
                const final = await bypass.follow(url);

                const destination = safe.url(final);
                if (destination) bypass.save(destination);
            });
        },
    },
    xxc: {
        async cache() {
            const xxc = await el.find("#xxc[href]");
            if (xxc) bypass.save(xxc.href, { stop: true });
        },
    },
};

// ===== shortlinks: multi =====

domains.add(["tpi.li", "oii.la", "srnky.com", "clksz.com", "aii.sh"], generics.antiadbcore, generics.pahe, generics.visible, {
    shortlink: bypass.slug,
    gate: bypass.gate,
    continue() {
        el.click("button:where(.btn-primary, .btn-success):not([disabled], .disabled)");
    },
    patcher() {
        el.watch(":is(html, body)[style]", node => node.removeAttribute("style"), { limit: 10, repeat: true });
        hook.apply(win.Object, "getOwnPropertyDescriptor", ({ args: [obj, prop], call }) => {
            const desc = call();
            return prop === "isTrusted" && obj instanceof Event ? { ...desc, get: () => true } : desc;
        });
    },
});

domains.add(["financeehelp.com", "cloudhostt.com", "mortgageln.com", "financeguidz.com", "techbixby.com", "loanbixby.com"], generics.haste(), generics.visible, {
    continue() {
        el.click("#startButton:not([style])", { wait: 500 });
        el.click("#getnewlink", { wait: 2500, match: { visible: true } });
    },
    patcher() {
        hook.const(win, "open", () => { });
        el.hide("h1, h2, h3, h6, p, img, aside, ul, li, ol");
        el.hide("div", { match: { text: "Blocker" } });
    },
});

domains.add(["ouo.io", "ouo.press"], generics.haste(), generics.gogate, {
    shortlink: bypass.slug,
    gate: /^\/xreallcygo\/[A-Za-z0-9_-]{3,}$/,
    continue() {
        el.click("#btn-main:not(.disabled)");
        el.click(captcha.turnstile("#invisibleCaptchaShortlink"));
    },
});

domains.add(["exeygo.com", "cuttty.com"], generics.visible, generics.gogate, {
    shortlink: bypass.slug,
    gate: /^\/go\/[A-Za-z0-9_-]{3,}$/,
    continue() {
        el.watch("[data-ladder-state='open'] form#free-submit-form", node => node.submit());
        el.click("[data-ladder-state='open'] #submit-button");
    },
    patcher() {
        hook.construct(win, "Promise", () => Promise.resolve());
        hook.trap(win, "vhit.detectAdblock", () => false);
        hook.apply(win.JSON, "stringify", ({ call }) => {
            const result = call();
            if (!result.includes("network_control_blocked")) return result;
        });
    },
});

domains.add(["boost.ink", "bst.gg"], {
    async continue() {
        const { data } = await net.request(location.href);
        const match = /unlock.js.+[a-z]+="([^"]+)"/.exec(data);
        if (!match) return;

        const target = safe.url(atob(match[1]));
        if (target) location.assign(target);
    },
});

domains.add(["invest.datapendidikan.com", "crm.urlwebsite.com", "go.fakta.id"], {
    patcher() {
        const AD_SELECTORS = ".adsbox, .pub_300x250, .ad-banner, .ad-unit, .text-ad, .adsbygoogle, .ad-placement, .textads, .banner-ads, #adsense";
        const isAd = (node) => node.matches(AD_SELECTORS);

        el.hide(".crumb, .post-title, .post-meta, .share, figure, .toc, .site-footer, .side, .section-title, h1");
        hook.mask(AD_SELECTORS, { styles: { display: "block", visibility: "visible" } });

        hook.get(win.HTMLElement.prototype, "offsetParent", (getter, self) => {
            return isAd(self) ? document.body : getter();
        });
        hook.get(win.HTMLElement.prototype, "offsetHeight", (getter, self) => {
            return isAd(self) ? 1 : getter();
        });
        hook.get(win.HTMLElement.prototype, "offsetWidth", (getter, self) => {
            return isAd(self) ? 1 : getter();
        });
        hook.set(win.HTMLImageElement.prototype, "src", (value, setter, self) => {
            self.onerror = undefined;
            self.onload();
        });
    },
    continue() {
        el.click("#go-btn:not([disabled])");
        el.click("#step-top .step-btn:not([disabled])");
        el.click("#step-bottom .step-btn:not([disabled])", { limit: 2 });
    },
});

domains.add(["xut.io", "textfrog.com", "eduify.app", "gamescrate.app"], generics.link, {
    continue() {
        el.click("#sl-primary:not([disabled])", { match: { visible: true } });
    },
});

domains.add(["fc-lc.xyz", "oii.io"], {
    patcher() {
        hook.const(win, "AdscoreInit", () => { });
    },
    async continue() {
        el.click(captcha.hcaptcha("button#hCaptchaShortlink"));
        el.click(captcha.turnstile("button#submitBtn"));

        setInterval(() => document.dispatchEvent(new MouseEvent("mousemove")), 100);
    },
});

domains.add(["premium.hairmova.com", "product.hairmova.com", "business.hairmova.com"], {
    patcher() {
        el.hide(".single-content > :not(div), #masthead, .post-navigation, .entry-related, #comments, footer");
    },
    continue() {
        el.scroll("#safegate-wait1").done.then(async () => {
            await safe.sleep(1000);
            el.scroll("#safegate-wait1");
        });
        el.click("#safegate-proceed-btn", { match: { visible: true } });
        el.click("#safegate-go", { match: { visible: true } });

        el.watch("#safegate-reveal-overlay > div > div > span", node => {
            storage.global().set("no-bots-allowed", node.textContent.trim());
            window.close();
        });
    },
});


domains.add(["shrinkme.click", "shrinki.cc"], generics.link, generics.visible, {
    shortlink: bypass.slug,
    continue() {
        el.click(captcha.turnstile(":is(#invisibleCaptchaShortlink, .btn-captcha):not([disabled])"));
    },
});

domains.add(["themezon.net", "themepluginblog.com"], generics.visible, {
    continue() {
        el.click("#smg-spot-header #j-start", { wait: 1000 });
        el.click("#j-next:not([disabled])");
        el.click("#smg-spot-end #j-start", { wait: 1000 });
    },
    patcher() {
        el.hide("nav, header, .entry > :not(#smg-spot-end), .feat, aside, .author-box, .related, footer, .share-in");
        el.remove("#j-adblock");

        hook.apply(win.Element.prototype, "getAttribute", ({ args: [name], call }) => {
            return name === "data-adblock" ? undefined : call();
        });
    },
});

domains.add(["horrorpay.online", "icutlink.com"], generics.link);

domains.add(["lnbz.la", "lnbzi.com"], generics.antiadbcore, generics.pahe, generics.link, {
    shortlink: bypass.slug,
    gate: bypass.gate,
    continue() {
        el.click(captcha.turnstile("button.btn-primary"), { match: { text: "Continue", visible: true }, event: { cancelable: false } });
        el.click("button.btn-primary", { match: { text: "Get Link", visible: true }, event: { bubbles: false, cancelable: false } });
    },
    patcher() {
        hook.apply(win.Object, "getOwnPropertyDescriptor", ({ args: [obj, prop], call }) => {
            const desc = call();
            return prop === "isTrusted" && obj instanceof Event ? { ...desc, get: () => true } : desc;
        });
    },
});

domains.add(["pixq.online", "xdue.online"], {
    continue() {
        el.scroll("#wait-cta");
        el.click(".btn-primary:not([disabled])");
        el.click("#wait-cta button[type='button']", { wait: 1000 });

        el.find("#wait-cta p.font-bold").then(async node => {
            const match = /\d+\s*(?:[+\-*])\s*\d+/.exec(node.textContent);
            if (!match) return;

            // eslint-disable-next-line sonarjs/code-eval
            const result = new Function(`return (${match[0]})`)();
            const input = await el.find("form input.field");
            input.value = result;

            el.click("form button[type='submit']");
        });
    },
    patcher() {
        el.hide("section");

        hook.construct(win, "Promise", ({ args, call }) => {
            const [executor, ...rest] = args;
            if (typeof executor !== "function") return call();

            const wrapper = (resolve, reject) => {
                const resolveMod = (value) => {
                    if (value === false) return resolve(true);
                    return resolve(value);
                };
                return executor(resolveMod, reject);
            };
            return call([wrapper, ...rest]);
        });
    },
});

domains.add(["mtc1.thehiddenatlas.in", "mtc1.questain.com"], {
    continue() {
        el.follow("#check-redirect-main-button[data-view-url]", { attr: "data-view-url" });
    },
});

domains.add(["mtc1.higgsdominorpapk.com", "mtc1.jobyojna.com", "mtc1.uptestbook.in", "mtc1.gujaratsetu.com", "mtc1.evloadercarrompool.com"], generics.haste(), {
    continue() {
        // Step 1
        hook.dispatch({ type: "click", target: "#startImg" });
        hook.dispatch({ type: "click", target: { is: "#hstScrollToNextTop", visible: true } });
        hook.dispatch({ type: "click", target: { is: "#hstScrollToNextBottom", visible: true } });
        hook.dispatch({ type: "click", target: { is: "#hstReadingContinue", visible: true } });
        hook.dispatch({ type: "click", target: { is: "#nextPostLink", visible: true } });
        hook.dispatch({ type: "click", target: { is: "#nextPostLink:has(.timerComplete)", visible: true } });

        // Step 2
        hook.dispatch({ type: "click", target: { is: "#adClickContinueBtn", visible: true } });
    },
    patcher() {
        el.hide("h1, h2, h3, h4, h5, p, figure, header, nav, #comments");
    },
});

domains.add(["echo.cararabic.com", "prime.poetryinurdu.pk", "esladvice.com", "noble.resultlogin.com.bd", "noble.ogrenciyardim.net", "biosjourney.com", "echo.infotipsnet.com"], generics.visible, {
    continue() {
        el.click("#sf-go-btn:not([disabled])", { wait: 1000 }).done.then(() => {
            el.click("#sf-go-btn2:not([disabled])", { limit: 2, scroll: true });
        });
        el.click(":has(#redirect-link[style*='display: none']) #sf-go-btn-t:not([disabled])", { wait: 1000 }).done.then(() => {
            el.click("#sf-go-btn2-t:not([disabled])", { limit: 2, scroll: true });
        });
    },
    patcher() {
        // Patches from: https://github.com/uBlockOrigin/uAssets/discussions/27472#discussioncomment-12437078
        cookieStore.set({ name: "adScriptCooldown", value: "1", path: "/" });

        hook.apply(win.Storage.prototype, "setItem", ({ args: [key, value], call }) => {
            if (/^(?:mustClickAd|viewTask)\d+$/.test(key) && String(value) === "1") return;
            return call();
        });

        for (const key of Object.keys(sessionStorage)) {
            if (/^(?:mustClickAd|viewTask)\d+$/.test(key)) sessionStorage.removeItem(key);
        }

        el.hide("#click, #redirect-link, [class^='btn-'], #captcha-container, #switchCaptcha, [src*='/recaptcha/'], .text-ad, .sflink-verify-box, .sflink-timer-box, #sf-go-btn2, #sf-grp-t form", { others: true });
    },
});

domains.add(["forumdinheiro.com", "guis2.com", "horoscopeonday.com"], generics.haste(), {
    continue() {
        el.scroll("#init", { limit: 10 });
        el.click("#count", { scroll: true, limit: 10 });
        el.click("article button:not([disabled])", { limit: 10 });
    },
    patcher() {
        const page = (delay = 1000) => {
            const undoHidden = hook.const(document, "hidden", true);
            const undoVisibility = hook.const(document, "visibilityState", "hidden");

            win.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true }));
            document.dispatchEvent(new Event("visibilitychange"));

            setTimeout(() => {
                undoHidden.stop();
                undoVisibility.stop();

                win.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
                document.dispatchEvent(new Event("visibilitychange"));

            }, delay);
        };

        setInterval(page, 500);
        setTimeout(() => location.reload(), 6000);

        el.hide("body > div:not([class])", { match: { text: "bloqueador" } });
        el.hide("h1, h2, p, div:has(> img), ul, aside, footer, header, input, a, svg, span");
    },
});

// ===== shortlinks: single =====

domains.add("pahe.ink", generics.antiadbcore, generics.pahe, {
    patcher() {
        const isPopupUrl = url => typeof url === "string" && /\/wp-(?:content|includes)\//.test(url);
        const findLink = ev => ev.composedPath().find((element) => element.matches?.("a[href], area[href]"));

        addEventListener("pointerdown", event => {
            const link = findLink(event);
            if (!link || isPopupUrl(link.href)) return;

            event.stopPropagation();
            event.stopImmediatePropagation();
        }, { capture: true });

        addEventListener("click", event => {
            const link = findLink(event);
            if (!link || !isPopupUrl(link.href)) return;

            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
        }, { capture: true });
    },
});

domains.add("linegee.net", generics.antiadbcore, generics.pahe, generics.xxc, {
    shortlink: bypass.slug,
    async continue() {
        const re = /location\.href\s*=\s*atob\(\s*['"]([^'"]+)['"]/;
        const script = await el.find("script", { match: { text: re } });

        const match = re.exec(script.textContent);
        if (!match) return;

        safe.timeout(() => location.assign(atob(match[1])), 4000);
    },
});

domains.add("pahe.plus", generics.antiadbcore, generics.pahe, {
    shortlink: bypass.slug,
    continue() {
        el.watch(`${captcha.hcaptcha()} form#link-view`, node => node.submit());
        el.follow(".get-link[href^='https://']:not(.disabled)");
    },
    patcher() {
        el.hide(".banner, body > [style*='fixed'], html > div, a[target='_blank']");
        el.remove("style", { match: { text: /(?:%3e|>)?(?:%41|A)(?:%64|d)(?:%3c|<)/i } });
    },
});

domains.add("intercelestial.com", generics.antiadbcore, generics.pahe, generics.xxc, {
    shortlink: /^\/\?ht=[a-zA-Z0-9%]+$/,
    continue() {
        el.watch(".myButton", async node => {
            while (node.isConnected) {
                await safe.sleep(500);
                node.click();
            }
        }, { limit: 3 });
    },
    patcher() {
        el.hide(`.right-sidebar.penci_sidebar.container, .penci-home-popular-posts.container, p, ul, li, [href*="s0-greate"], #sidebar, .post-pagination, .single-breadcrumb.penci-breadcrumb.container, .penci-move-title-above.post-image, #footer-section, .post-related, #comments, .post-share.tags-share-box, .alignleft.wp-caption, #target.pk-page-ready > #sales-banner, html > div`);
        hook.apply(win, "open", () => { });
        hook.apply(HTMLFormElement.prototype, "submit", ({ self, call }) => {
            for (const element of self.elements) {
                if (element.name === "ll_ct" || element.name === "ll_pop") element.value = "1";
                else if (element.name === "ll_dt") element.value = Math.floor(Math.random() * (480 - 350 + 1) + 350);
            }

            return call();
        });
    },
});

domains.add("en.mrproblogger.com", generics.link, { shortlink: bypass.slug });

domains.add("aradmag.online", generics.haste(), {
    continue() {
        el.click("[id^='ow_step']:last-of-type button");
        el.click("#offerContinueBtn");
        el.click("#continueBtn:not([disabled])");
    },
    patcher() {
        hook.apply(win, "open", () => { });
    },
});

domains.add("cloud.unblockedgames.world", {
    continue() {
        el.click("a[onclick]", { match: { text: "Start Verification" } });
        el.click("#verify_button2");
        el.click("#verify_button");

        el.follow("#two_steps_btn[href]");
    },
});

domains.add("jobzhub.store", {
    continue() {
        el.click("#next", { match: { visible: true } });
        el.click("#scroll", { match: { visible: true } });
        el.click("#glink", { match: { visible: true } });
        el.click(captcha.turnstile("#surl:not(.disabled)"));
    },
});

domains.add("aknewz.xyz", generics.visible, {
    continue() {
        el.click("#next", { wait: 500 });
        el.click("#scroll:not(.hidden)", { limit: 2 });
        el.click("#glink:not(.hidden)", { wait: 500 });
        el.click(captcha.turnstile("#surl"));
    },
});

domains.add("toolskitpro.net", {
    continue() {
        el.remove("div", { match: { css: { position: "fixed" } } });
        el.click(".show #afterBtn");
        el.click("#nxt");
        el.click("#getl");
    },
});

domains.add("avnsgames.com", {
    continue() {
        el.click(":has([name='next_page']) #getnewlink");
        el.click(":not(:has([name='next_page'])) #getnewlink", { wait: 26_000 });
    },
});

domains.add("uiil.ink", {
    shortlink: bypass.slug,
    continue() {
        el.click("#form-continue [type='submit']");
        el.click(captcha.turnstile("#invisibleCaptchaShortlink"));
        el.click(`#multiLinkBtn:not(.disabled)`);
    },
});

domains.add("coinclix.co", {
    async continue() {
        el.click("#link-card > #btnVerification");
        el.follow("#link-card > .btn-primary[href]");

        const linkInstructions = await el.find("#link-instructions-body");
        const keys = linkInstructions.querySelectorAll("kbd");
        const key = keys[keys.length - 1];
        const url = `https://geekgrove.net/?key=${key.textContent}`;

        GM_openInTab(`https://www.google.com/url?sa=t&source=web&rct=j&url=${encodeURIComponent(url)}&ved=2ahUKEwjS8I_fjaDdAhXqKsAKHQLeD3cQFjAAegQIABAB`, {
            active: true,
            insert: true,
        });

        storage.global().watch("geekgrove-return-key", async (newValue) => {
            el.watch("#link-card input#verificationCode", node => { node.value = newValue; }, { limit: 1 });
            el.click("#link-card button#btnVerification");
        });
    },
});

domains.add("geekgrove.net", {
    async continue() {
        const key = new URLSearchParams(location.search).get("key");
        if (key) {
            const resp = await fetch("/link/process/", {
                "method": "POST",
                "credentials": "include",
                "headers": { "Content-Type": "application/json" },
                "referrer": "https://geekgrove.net/",
                "body": `{"linkInit":"${key}"}`,
            });
            const text = await resp.text();
            const match = /href=\\"([^\\]+)/.exec(text);
            if (!match) return;

            const target = safe.url(match[1]);
            if (target) location.assign(target);
        };

        el.click("#btnLinkStart", { match: { text: "Start" } });
        el.click("#btnLinkContinue", { wait: 1000, match: { text: "Verify" } });
        el.click("#btnLinkContinue", { match: { text: "Verify" } });
        el.click("#btnLpcont", { match: { text: "Continue" } });

        const returnKey = await el.find("#linkResHeader kbd");
        storage.global().set("geekgrove-return-key", returnKey.textContent);
        window.close();
    },
    patcher() {
        hook.const(win.document, "activeElement", { tagName: "IFRAME" });
        hook.apply(win.Document.prototype, "hasFocus", () => false);
        hook.drop({ type: "click", target: { not: "button" } });

        el.remove(".container-fluid:has(h2), body > .row, nav ~ .row, body .▶, .revbid-bottom-container, html > iframe, .▭, body > div:has(#accept-btn), div[style*='z-index']");
    },
});

domains.add("www.google.com", {
    continue() {
        el.follow("a[href^='https://'], a[href^='/goto?url=']");
    },
});

domains.add("toolkit.inshorturl.com", {
    continue() {
        el.follow("#lkActions a[href]");
    },
});

domains.add("mahitimanch.in", {
    continue() {
        el.click("#link");
        el.click("#linkx");
        el.follow("#gtelinkbtn[href]");
    },
});

domains.add("inshorturl.in", {
    continue() {
        el.follow("#ts-get-link[href^='https']");
    },
});

domains.add("blog.adlink.click", generics.link);

domains.add("bit.ly", {
    continue() {
        el.follow(`a#${CSS.escape("action:continue")}`);
    },
});

domains.add("adfoc.us", {
    continue() {
        el.click(".nv-skip, #showSkip > a");
    },
});

domains.add("speedy-links.com", {
    shortlink: /^\/s\?[A-Za-z0-9_-]{3,}$/,
    continue() {
        el.click("[class*='task-list'] > *");
        el.click("[class*='unlock-btn'].enabled");
    },
    patcher() {
        hook.apply(win, "fetch", async ({ args: [, init], call }) => {
            if (init?.method === "POST" && typeof init.body === "string") {
                const body = init.body.replaceAll(/(?<="num_of_tasks":|"max_tasks":)\d+/g, "1");
                init.body = body;
            }

            const response = await call();
            const clone = response.clone();
            const isJson = response.headers.get("content-type")?.includes("application/json");

            if (isJson) {
                const json = await clone.json();
                if (!Array.isArray(json)) return response;

                const tasks = json.filter(t => t.title === "Confirm you are human");

                return Response.json(tasks, {
                    status: response.status,
                    statusText: response.statusText,
                    headers: response.headers,
                });
            }

            return response;
        });
    },
});

domains.add("nerventualken.com", {
    continue() {
        el.click(captcha.turnstile("#go"));
    },
});

domains.add("linkvertise.com", {
    shortlink: /^\/(?:access\/)?\d+\/\w+$/,
    continue() {
        el.follow("a[href]:has(> button)", { match: { text: "Get access" } });
        el.click("ui-divider + lv-membership-plan-option");
        el.click(":has(ui-divider + lv-membership-plan-option > div.active) .membership-plan-selection__button button");
        el.click(".skip-button > *", { limit: 4 });
        el.click(":not(:has(ui-popover)) .success-card button[data-color='orange']", { wait: 500 });
        el.click("ui-popover [aria-label='Close']");
    },
    patcher() {
        hook.haste({ factor: 0.05 });

        hook.apply(win.HTMLElement.prototype, "click", ({ self, call }) => {
            if (self.nodeName === "A" && self.href) location.assign(self.href);
            return call();
        });
    },
});

domains.add("app.khaddavi.net", {
    continue() {
        el.click("button.ready", { limit: 4 });
    },
});

domains.add("sfl.gl", {
    shortlink: bypass.slug,
    cache() {
        if (location.pathname.startsWith("/ready/go")) bypass.listen();
    },
    continue() {
        el.click("button", { match: { text: "OPEN LINK" }, wait: 500 });
    },
});

domains.add("link4m.net", generics.link, {
    patcher() {
        el.remove("body > div", { match: { text: "Adblock" } });
    },
});

domains.add("gplinks.co", {
    continue() {
        el.follow(".gate-btn-skip[href]");
        el.follow(captcha.turnstile("#captchaButton[href]:not(.disabled)"));
    },
});

domains.add("skrresults.com", generics.haste({ factor: 0.01 }), {
    continue() {
        el.click("#VerifyBtn", { match: { visible: true } });
        el.click("#NextBtn", { match: { visible: true } });
    },
});

domains.add("rekonise.com", {
    shortlink: /^\/[A-Za-z0-9_-]{3,}$/,
    continue() {
        el.click(".action-button:not([disabled])", { limit: 10 });
        el.click(":has(.all-done-row) .cta-button:not([disabled])", { wait: 2000 });
    },
    patcher() {
        hook.apply(win, "open", ({ args: [url] }) => {
            if (!document.querySelector(".all-done-row")) return;
            location.assign(url);
        });
    },
});

domains.add("safelinkearn.com", {
    continue() {
        el.click(".open-btn");
    },
});

domains.add("www.mirrored.to", {
    continue() {
        el.click(".get_btn");
        el.follow(".highlight a[href]:has(.get_btn)");
    },
});

domains.add("f95zone.to", {
    cache() {
        const params = new URLSearchParams(location.search);
        const k = params.get("k");
        if (!k) return;

        const url = `${location.origin}${location.pathname}?k=${k}`;
        bypass.check(url);
        bypass.listen(url);
    },
    continue() {
        el.click(":has([name='w'][value]) .f95dl-go button", { match: { when: () => document.readyState === "complete" } });
        hook.apply(win.EventTarget.prototype, "addEventListener", ({ self, args, call }) => {
            const [type, fn] = args;
            if (type !== "click" || !self?.matches?.(".f95dl-continue")) return call();

            args[1] = () => fn.call(self, { isTrusted: true });
            call();
        });
    },
});

domains.add("online-fix.me", generics.haste(), {
    shortlink: /^\/ext\/.+$/,
    continue() {
        el.click(".dl_content button[onclick]");
    },
});

domains.add("link.snipcash.com", generics.link, {
    shortlink: bypass.slug,
    continue() {
        el.click(captcha.recaptcha("#invisibleCaptchaShortlink:not([disabled])"));
    },
});

domains.add("fdsite.lat", {
    continue() {
        el.click(".dl-card button.btn-primary", { wait: 1000, match: { visible: true } });
    },
});

domains.add("topshare.in", {
    continue() {
        el.click("#btn-download", { match: { visible: true } });
    },
    patcher() {
        el.hide(".post-content-container, #normal");
    },
});

domains.add("psarips.is", {
    async cache() {
        const entry = await el.find(".entry-inner:has(> .sp-wrap)");
        const headsNode = entry.querySelectorAll(".sp-head");

        const titles = [...headsNode].filter(head => matcher.node(head, { text: /-(?:PSA|ASP|ETHEL|GRACE)$/m })).map(n => n.textContent.trim()).filter(Boolean);
        if (titles.length === 0) return;

        const links = await bypass.lookup(titles);
        for (const link of links) {
            if (!link.found) continue;

            el.watch(".sp-head", n => {
                const downloadIcon = n.nextElementSibling?.querySelector(".fa-download");
                const body = downloadIcon?.closest(".sp-body");
                const nodeLinks = link.links.map(l => `<a href="${l}">${l}</a>`).join("<br>");
                body?.insertAdjacentHTML("afterbegin", `<p>${nodeLinks}</p>`);
            }, { match: { text: link.title } });
        }
    },
});

domains.add("get-to.link", {
    async cache() {
        const { titleNode, pNode } = await el.find({
            titleNode: "#content-box center h2",
            pNode: "#content-box p:has(a[href][target='_blank'])",
        });

        const title = titleNode.textContent.trim();
        const links = [...pNode.querySelectorAll("a[href][target='_blank']")].map(l => l.href);

        bypass.record(title, links);
    },
    async continue() {
        if (!location.pathname.startsWith("/safegate/")) return;

        const fire = (target, type, clientX, clientY) => target.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX, clientY }));

        const drag = (thumb, rail) => {
            const maxLeft = rail.offsetWidth - thumb.offsetWidth - 4;
            const rect = thumb.getBoundingClientRect();

            const x = rect.left + (maxLeft - ((Number(thumb.style.left) || 2) - 2)) + rect.width / 2;
            const y = rect.top + rect.height / 2;

            fire(thumb, "mousedown", rect.left + rect.width / 2, y);
            fire(thumb, "mousemove", x, y);
            fire(thumb, "mouseup", x, y);
        };

        const rail = await el.find("#sg-track");
        const thumb = rail.querySelector("#sg-thumb");
        drag(thumb, rail);

        el.watch("#sg-code-a", async (node) => {
            storage.global().set("no-bots-allowed", node.textContent.trim());
            GM_openInTab("https://no-bots-allowed.org", { active: true, insert: true });

            const { input, button } = await el.find({
                input: "input.sg-input",
                button: "button.sg-btn",
            });
            storage.global().watch("no-bots-allowed", (newValue) => {
                input.value = newValue;
                button.click();
            });

            return { stop: true };
        });
    },
});

domains.add("no-bots-allowed.org", {
    continue() {
        const code = storage.global().get("no-bots-allowed");

        el.watch("input#nba-code", node => {
            if (!code) return { stop: true };
            node.value = code;
        });

        el.click(":has(input#nba-code:not(:placeholder-shown)) .nba-btn");
    },
});

domains.add("fileroy.com", {
    continue() {
        el.click(".fr-gate-button:not([disabled])");
        el.click(".download-file-link", { wait: 1000 });
    },
});

domains.add("en.thenaukriadda.in", {
    shortlink: /^\/\?sid=.+$/,
    continue() {
        el.click(".wp-block-button__link", { wait: 500, limit: 10 });
    },
});

domains.add("filesyard.com", generics.haste(), {
    continue() {
        el.click(".download-button");
    },
});

domains.add("www.keeplinks.org", {
    async cache() {
        const div = await el.find(".lcf-lb:has(a[href][target='_blank'])");
        const links = [...div.querySelectorAll(":scope .lcf-l > a[href][target='_blank']")];
        if (links.length === 0) return;

        bypass.save(location.origin + location.pathname, links.map(l => l.href));
    },
    async continue() {
        el.watch("form#frmprotect:not([action])", node => node.submit());
        el.watch(`form#frmprotect[action]${captcha.turnstile()}`, node => node.submit(), { match: { when: () => win.fncheckform?.() } });
    },
    patcher() {
        el.hide(".kg-w");
    },
});

domains.add("flycutlink.com", {
    continue() {
        el.click("#form-continue button.btn-primary:not([disabled])");
        el.click(captcha.hcaptcha("#invisibleCaptchaShortlink:not([disabled])"));
        el.click(".get-link:not(.disabled)");
    },
});

domains.add("www.sub2get.com", {
    continue() {
        el.follow("#butunlock #updateHiddenUnlocks[href]");
    },
});

domains.add("www.uploadedpremiumlink.net", {
    continue() {
        el.follow(".container a.primary[href]", { match: { text: "GO NEXT STEP" } });
    },
});

domains.add("get4all.org", {
    continue() {
        el.click("#btnGateway.is-ready");
        el.click("#btnGateway.is-final");
    },
});

domains.add("4us.indevs.in", {
    continue() {
        el.click(".btn-unlocked:not([disabled])", { limit: 10 });
    },
    patcher() {
        el.hide("#adblock-overlay");
    },
});

domains.add("shortxlinks.com", {
    continue() {
        el.watch("a.btn", async () => {
            await safe.sleep(2000);
            location.reload();
        }, { match: { text: "Try Again" } });
        el.follow("a.get-link[href]");
    },
});

domains.add("shortlink.click", {
    continue() {
        el.click("input#gw-human");
        el.click("#gw-continue:not([disabled])");
        el.click(".gw-btn-go");
    },
});

domains.add("imagec.at", {
    continue() {
        el.click("#slg-continue:not([disabled])", { limit: 20 });
    },
});

domains.add("linkjust.com", {
    shortlink: bypass.slug,
    cache() {
        if (!this.shortlink.test(location.pathname)) return;

        const { origin, pathname } = location;
        bypass.check(origin + pathname);
        bypass.listen(origin + pathname);
    },
    continue() {
        el.follow("#click.btn-success[href]");
    },
});

domains.add("primepropertynow.com", {
    cache() {
        el.watch("[id*='final-link-wrapper'][href]", node => {
            const search = new URLSearchParams(node.search);
            const article = search.get("GetArticle");
            if (!article) return;

            const [id] = article.split("~", 1);
            if (id) bypass.check(`https://linkjust.com/${id}`);
        });
    },
    continue() {
        // el.click("button", { match: { text: "Continue without an ad" } });
        // el.click("#next-timer-btn .btn-success", { match: { visible: true } });
        // el.click("[id*='mid-nextbutton']", { match: { visible: true } });
        // el.click("[id*='final-nextbutton']", { match: { visible: true } });
        el.follow("[id*='final-link-wrapper'][href]");
    },
    patcher() {
        el.hide("#custom-reward-modal, header, aside, p, h1, h2, h3, h4, img, ul, li, ol, .post-nav, .author-box, .bidmatic-container, .entry-footer, footer, .entry-meta, .post-category");
    },
});

domains.add("blog.linksflys.com", generics.visible, {
    continue() {
        el.click(".get-link[href]:not([href*='javascript'])");
    },
    patcher() {
        el.hide("img, iframe, .link-page-video");
    },
});

domains.add("jobs.jobsady.com", generics.haste({ text: "countdownButton" }), {
    continue() {
        el.click(captcha.recaptcha("#initialButton"));
        el.click("#yuidea-snp a.yu-btn.yu-blue[href]", { wait: 1000 });
    },
});

domains.add("astrorede.com", {
    continue() {
        el.click("#bt", { wait: 500, limit: 10 });
        el.click("#bt", { match: { text: "CONTINUAR" } });
    },
});

domains.add("app.lovemodz.space", generics.haste(), {
    continue() {
        el.click("#sl-g1");
        el.click("#sl-g3", { match: { visible: true } });
        el.click("#sl-g5", { match: { visible: true } });
    },
});

domains.add("alpharede.com", {
    continue() {
        el.click("button", { match: { text: "IR PARA O LINK" }, wait: 1000, limit: 10 });
    },
});

domains.add("romenix.net", generics.haste(), {
    shortlink: /^\/game\/download\/.+$/,
    continue() {
        el.follow("a#btnd.premium-dl-button[href]");
    },
});

domains.add("cpmlink.net", {
    shortlink: bypass.slug,
    continue() {
        el.follow("#continue #btn-main[href]");
    },
});

// ===== hosts: multi =====

domains.add(["upfilesgo.com", "upfiles.com"], {
    group: "hosts",
    continue() {
        el.watch("[data-ladder-state='open'] form#free-download-form", node => node.submit());
        el.click("[data-ladder-state='open'] #link-button");
    },
    patcher() {
        hook.construct(win, "Promise", () => Promise.resolve());
        hook.trap(win, "vhit.detectAdblock", () => false);
        hook.apply(win.JSON, "stringify", ({ call }) => {
            const result = call();
            if (!result.includes("network_control_blocked")) return result;
        });
    },
});

domains.add(["www.up-4ever.net", "up-4ever.net"], {
    group: "hosts",
    continue() {
        el.click(`button[name="method_free"]`);
        el.click("#downloadbtn.is-ready");
        el.follow("a#dl2btn[href]");
    },
    patcher() {
        el.remove("#u4ab_modal");
    },
});

domains.add(["www.filecrypt.cc", "filecrypt.cc"], {
    group: "hosts",
    async patcher() {
        el.hide("html > :not(body), body > :is(iframe, div, img):not(#page)");

        el.find("form[onsubmit*='CNLPOP']").then(async form => {
            const match = /'([^']{32})'.+?'([^']{35,})'/.exec(form.getAttribute("onsubmit"));
            if (!match) return;

            const [, hex, b64] = match;
            const key = new Uint8Array(hex.match(/.{1,2}/g).map(b => Number.parseInt(b, 16)));
            const cipher = Uint8Array.from(atob(b64), c => c.codePointAt(0));

            const cryptoKey = await crypto.subtle.importKey(
                "raw", key, { name: "AES-CBC" }, false, ["decrypt"],
            );
            const decryptedBuffer = await crypto.subtle.decrypt(
                { name: "AES-CBC", iv: key }, cryptoKey, cipher,
            );

            const plain = new TextDecoder().decode(decryptedBuffer);
            const clean = plain.split(/[\r\n]+/).map(url => url.replaceAll("\u{0}", "").trim());

            const table = await el.find("table:has(tr a.download[href])");
            const trs = table.querySelectorAll("tr:has(a.download[href])");
            for (const tr of trs) {
                const hostname = tr.querySelector(".external_link[href]")?.hostname;
                const anchor = tr.querySelector("a.download[href]");
                if (!hostname || !anchor) continue;

                const idx = clean.findIndex((u) => u.startsWith(`https://${hostname}`) || u.startsWith(`http://${hostname}`));
                const target = clean[idx];
                if (!target) continue;

                clean.splice(idx, 1);
                anchor.href = target;
            }
        });
    },
});

domains.add(["megaup.net", "download.megaup.net"], {
    group: "hosts",
    patcher() {
        hook.haste();
    },
    continue() {
        el.click(".download-timer .btn--primary");
        el.click("#btndownload", { wait: 500 });
    },
});

domains.add(["vik1ngf1le.com", "vik1ngf1le.online"], {
    group: "hosts",
    continue() {
        el.follow("a#download-link[href]");
    },
});

// ===== hosts: single =====

domains.add("vexfile.com", {
    group: "hosts",
    continue() {
        el.follow(".generate-link[href]:not(.blocked)");
    },
});

domains.add("filespayouts.com", generics.haste({ text: "tick" }), {
    group: "hosts",
    continue() {
        el.click("#method_free");
        el.click(captcha.turnstile("#downloadbtn"));
    },
});

domains.add("modsfire.com", generics.haste(), {
    group: "hosts",
    continue() { el.click(".download-button"); },
});

domains.add("www.file-upload.org", {
    group: "hosts",
    continue() {
        el.click("button[name='method_free']");
        el.click(captcha.hcaptcha("#downloadbtn:not([disabled])"));
    },
});


domains.add("safefileku.com", generics.haste(), {
    group: "hosts",
    continue() {
        el.click(captcha.turnstile("button[type='submit']"));
    },
});

domains.add("uploadrar.com", {
    group: "hosts",
    continue() {
        el.click("button[name='method_free']");
        el.click("#downloadbtn:not([disabled])");
        el.click("a.btn-primary.active[href]");
    },
});

domains.add("uploady.io", {
    group: "hosts",
    continue() {
        el.click("#free_dwn");
        el.click("#downloadbtn");
    },
});

domains.add("apkadmin.com", {
    group: "hosts",
    continue() {
        el.click("#downloadbtn");
    },
});


domains.add("zdrive.to", {
    group: "hosts",
    continue() {
        el.click("#freeBtn", { wait: 500 });
        el.click("#down_1Form button", { match: { visible: true } });
        el.click("#down_2Form button", { match: { visible: true } });
        el.click(".btn-download:not(.disabled)");
    },
});

domains.add("cloudfam.io", {
    group: "hosts",
    continue() {
        el.follow("#btn-clean-continue[href]");
        el.follow("#cf-btn-free[href]");
        el.follow("#free-btn[href]");
        el.follow("#cf-dl-btn[href]");
    },
});

domains.add("datanodes.to", {
    group: "hosts",
    continue() {
        el.click("#method_free:not([disabled])");
        el.click("[data-dl-free]");
    },
});

domains.add("fuckingfast.co", {
    group: "hosts",
    continue() {
        el.click(".link-button", { wait: 500 });
    },
});

domains.add("filekeeper.net", {
    group: "hosts",
    continue() {
        el.click("#download-button");
    },
});

domains.add("www.nexusmods.com", {
    group: "hosts",
    continue() {
        el.click("mod-file-download >>> .nxm-button-secondary-filled-weak");
    },
});

domains.add("anon.to", {
    group: "hosts",
    continue() {
        el.follow("a#continue[href]");
    },
});

domains.add("devuploads.com", {
    group: "hosts",
    continue() {
        el.click("[type='submit'][name='method_free']:not([disabled], [value*='Please wait'])", { wait: 1000, limit: 2 });
        el.click(".dl-actions button[type='submit']", { wait: 1000 });
        el.click(".dl-actions button.is-ready", { wait: 1000 });
        el.click(".dl-actions a[href]", { wait: 1000, match: { text: "Download File" } });
        el.click(".dl-actions a[href].is-ready", { wait: 1000, match: { text: "Download File" } });
    },
    patcher() {
        el.hide(".dl-promo, .dl-promo-mini, section.card-pad, .signup-band");
    },
});

domains.add("datavaults.co", {
    group: "hosts",
    continue() {
        el.click("#original");
        el.click(captcha.recaptcha("#downloadbtn:not([disabled])"));
    },
});

domains.add("dailyuploads.net", generics.haste(), {
    group: "hosts",
    continue() {
        el.click(".du-dl-opt.is-free");
        el.click("#downloadbtn:not([disabled])");
    },
});

domains.add("rapidgator.net", {
    group: "hosts",
    continue() {
        hook.dispatch({ type: "click", target: ".free .btn-free, .btn-download" });
        el.click(captcha.turnstile("#submit-button"));
        el.click(".btn-download");
    },
});

domains.add("down.mdiaload.com", generics.antiadbcore, {
    group: "hosts",
    continue() {
        el.click("input[name='method_free'][type='submit']");
        el.scroll(".download-option-btn");

        el.find("#countdown", { match: { text: /[\t\n]0[\t\n]+/ } }).then(() => [
            el.click(captcha.turnstile(".download-option-btn button")),
        ]);

        el.click("a.btn-dow[href*='/files/']");
    },
});

domains.add("usersdrive.com", {
    group: "hosts",
    continue() {
        el.click(captcha.turnstile("#downloadbtn:not(.disabled)"));
        el.follow(".btn-download[href]");
    },
});

domains.add("nitroflare.com", {
    group: "hosts",
    patcher() {
        el.hide("#superbox-overlay, #superbox-wrapper");
    },
    continue() {
        el.click("#slow-download");
        el.click("#beforeStartTimerBtn", { wait: 1000 });
    },
});


domains.add("ddownload.com", generics.visible, {
    group: "hosts",
    patcher() {
        el.hide(".dk-pricing, .modern-footer, #dl-promo-card");
    },
    continue() {
        el.click("#downloadbtn:not(.disbled, [disabled])");
    },
});

domains.add("fileserve.com", generics.visible, {
    group: "hosts",
    patcher() {
        el.hide("#desktop-upsell-container, .comparison-wrapper, .premium-banner");
        el.hide(".dl-half-left");
    },
    continue() {
        el.click("[name='method_free']");
        el.click("#btn-start-timer", { wait: 500 });
        el.click(captcha.hcaptcha("#downloadbtn"));
        el.follow("a#direct_download_btn[href]");
    },
});

domains.add("katfile.co", {
    group: "hosts",
    continue() {
        el.click(".kfd-slow", { wait: 1000, limit: 2 });
        el.click(captcha.turnstile(".downloadbtn"));
        el.follow("a#dlink[href]");
    },
    patcher() {
        el.hide("#kfPrem, .kf-shorts-promo, .kf-dl2-side");
    },
});

domains.add("filestore.me", {
    group: "hosts",
    continue() {
        el.click("#method_free[value='Free Download']");

        el.find("td input.captcha_code").then(async node => {
            const tdParent = node.closest("td");
            if (!tdParent) return;

            const captchaCodeNode = tdParent.previousElementSibling;
            if (!captchaCodeNode) return;

            const spans = [...captchaCodeNode.querySelectorAll("span")];
            spans.sort((a, b) => parseInt(getComputedStyle(a).paddingLeft) - parseInt(getComputedStyle(b).paddingLeft));

            const captchaCode = spans.map(span => span.textContent).join("");
            node.value = captchaCode;

            el.click("#downloadbtn:not([disabled])");
        });
    },
});

domains.add("1fichier.com", {
    group: "hosts",
    continue() {
        el.watch("form#f1[action]:has(button#dlw:not([disabled]))", node => node.submit());
        el.follow("a.ok.btn-general.btn-orange[href]");
    },
});

domains.add("leaksbb.com", {
    group: "hosts",
    async cache() {
        const list = await el.find(".lb-mirror-list");
        const mirrors = [...list.querySelectorAll("a.lb-mirror-btn[href]")];
        if (mirrors.length === 0) return;

        const current = location.origin + location.pathname;
        const destinations = await bypass.destinations(current);
        if (destinations.length > 0) {
            for (const mirror of mirrors) {
                const host = mirror.querySelector(".lb-mirror-btn__host")?.textContent;
                if (!host) continue;

                const idx = destinations.findIndex(d => d.includes(host));
                const [target] = idx ? destinations.splice(idx, 1) : [destinations.shift()];

                mirror.href = target;
            }

        }

        const results = await Promise.allSettled(mirrors.map(m => bypass.follow(m.href)));
        const finals = results.map(r => r.status === "fulfilled" ? r.value : undefined).filter(Boolean);
        bypass.save(current, finals);
    },
});

domains.add("send.now", {
    group: "hosts",
    continue() {
        el.watch("form#F1.dlp-form", node => node.submit());
    },
});

domains.add("bzzhr.to", {
    group: "hosts",
    continue() {
        el.click("a.download-btn[hx-get]", { wait: 500 });
    },
});