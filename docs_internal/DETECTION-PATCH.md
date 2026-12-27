
---

## Promise.then intercept to filter byp_tamper (uBO filter fix)

The engine resolves `Promise` objects for various async checks. In configurations where uBO
filters the network or modifies the resolved value, the resolved array may contain `"byp_tamper"`
as a side‑effect of the userscript's own `Promise` wrapper. The detection engine then interprets that
as a blocker and sets `detected:true`.

**Patch** — `src/script.user.js` monkey‑patches `Promise.prototype.then` to strip any
`byp_tamper` entry before the original callback runs:

```js
hook.apply(Promise.prototype, "then", ({ args, self, call }) => {
    const [onFulfilled] = args;
    args[0] = (value) => {
        if (Array.isArray(value) && value.includes("byp_tamper")) {
            return onFulfilled?.([]);
        }
        return onFulfilled?.(value) ?? value;
    };
    return call(self, ...args);
});
```

- Intercepts the resolver passed to `then`.
- If the resolved value is an array containing `"byp_tamper"`, it replaces it with an empty array
  before invoking the original `onFulfilled`.
- Preserves normal behavior for non‑array or non‑matching values.

**Limitation** — This patch only affects native `Promise` objects. The engine also uses a custom
`lH` promise implementation (returned by `l4()`) whose `.then` method is not patched. Consequently,
`byp_tamper` may still be added to the POST via `l4()` results. For full coverage, consider
modifying `l4()` to return a native `Promise` or patching the `lH` object's `.then` method.