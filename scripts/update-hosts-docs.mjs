import fs from "node:fs";
import process from "node:process";
import * as acorn from "acorn";

const SCRIPT_PATH = "src/script.user.js";
const DOCS = [
    {
        path: "docs/HOSTS.md",
        header: "| Host | speeds up the timer | uses the cache |",
        separator: "| ---- | :--------: | :--------: |",
    },
    {
        path: "docs/HOSTS.pt-BR.md",
        header: "| Host | acelera o timer | usa o cache |",
        separator: "| ---- | :--------: | :--------: |",
    },
];

const checkMode = process.argv.includes("--check");
const dryRun = process.argv.includes("--dry-run") || checkMode;

function walk(node, visitor) {
    if (!node || typeof node !== "object") return;
    visitor(node);

    for (const value of Object.values(node)) {
        if (Array.isArray(value)) {
            for (const item of value) walk(item, visitor);
        } else if (value && typeof value === "object" && value.type) {
            walk(value, visitor);
        }
    }
}

function getPropName(prop) {
    if (prop?.type !== "Property") return;
    if (!prop.computed && prop.key.type === "Identifier") return prop.key.name;
    if (prop.key.type === "Literal" && typeof prop.key.value === "string") return prop.key.value;
}

function isMemberCall(node, objectName, propertyName) {
    return node?.type === "CallExpression" &&
        node.callee.type === "MemberExpression" &&
        !node.callee.computed &&
        node.callee.object.type === "Identifier" &&
        node.callee.object.name === objectName &&
        node.callee.property.type === "Identifier" &&
        node.callee.property.name === propertyName;
}

function isGenericsRef(node) {
    if (node?.type === "MemberExpression" && !node.computed && node.object.type === "Identifier" && node.object.name === "generics" && node.property.type === "Identifier") {
        return node.property.name;
    }

    if (node?.type === "CallExpression" && node.callee.type === "MemberExpression" && !node.callee.computed && node.callee.object.type === "Identifier" && node.callee.object.name === "generics" && node.callee.property.type === "Identifier") {
        return node.callee.property.name;
    }
}

function containsCall(node, objectName, propertyName) {
    let found = false;
    walk(node, (current) => {
        if (!found && isMemberCall(current, objectName, propertyName)) found = true;
    });
    return found;
}

function inspectObjectFlags(objNode) {
    let timer = false;
    let cache = false;

    for (const prop of objNode.properties) {
        const name = getPropName(prop);
        if (name === "cache" || name === "shortlink") cache = true;
        if (containsCall(prop.value, "hook", "haste") || containsCall(prop.value, "generics", "haste")) timer = true;
    }

    return { timer, cache };
}

function collectGenerics(ast) {
    const map = new Map();

    walk(ast, (node) => {
        if (node.type !== "VariableDeclarator" || node.id.type !== "Identifier" || node.id.name !== "generics" || node.init?.type !== "ObjectExpression") {
            return;
        }

        for (const prop of node.init.properties) {
            const name = getPropName(prop);
            if (!name) continue;

            const timer = name === "haste" || containsCall(prop.value, "hook", "haste");
            let cache = false;
            if (prop.value.type === "ObjectExpression") {
                ({ cache } = inspectObjectFlags(prop.value));
            }
            map.set(name, { timer, cache });
        }
    });

    return map;
}

function extractHosts(hostsArg) {
    if (hostsArg?.type === "Literal" && typeof hostsArg.value === "string") {
        return [hostsArg.value];
    }

    if (hostsArg?.type === "ArrayExpression") {
        const hosts = [];
        for (const element of hostsArg.elements) {
            if (element?.type === "Literal" && typeof element.value === "string") {
                hosts.push(element.value);
            }
        }
        return hosts;
    }

    return [];
}

function collectDomains(ast, genericsMap) {
    const hosts = new Map();

    walk(ast, (node) => {
        if (!isMemberCall(node, "domains", "add")) return;

        const [hostsArg, ...parts] = node.arguments;
        const names = extractHosts(hostsArg);
        if (names.length === 0) return;

        let timer = false;
        let cache = false;

        for (const part of parts) {
            const genericName = isGenericsRef(part);
            if (genericName) {
                const flags = genericsMap.get(genericName);
                if (genericName === "haste" || flags?.timer) timer = true;
                if (flags?.cache) cache = true;
                continue;
            }

            if (part.type === "ObjectExpression") {
                const flags = inspectObjectFlags(part);
                timer ||= flags.timer;
                cache ||= flags.cache;
            }
        }

        for (const host of names) {
            const prev = hosts.get(host);
            hosts.set(host, {
                timer: Boolean(timer || prev?.timer),
                cache: Boolean(cache || prev?.cache),
            });
        }
    });

    return hosts;
}

function sortKey(host) {
    return host.replace(/^www\./, "");
}

function buildRows(domainsMap) {
    const entries = domainsMap.entries().toArray().toSorted(([a], [b]) => {
        const ka = sortKey(a);
        const kb = sortKey(b);
        return ka === kb ? a.localeCompare(b) : ka.localeCompare(kb);
    });

    return entries.map(([host, { timer, cache }]) => `| ${host} | ${timer ? "✅" : "—"} | ${cache ? "✅" : "—"} |`);
}

function updateDoc(doc, rows) {
    const raw = fs.readFileSync(doc.path, "utf8");
    const eol = raw.includes("\r\n") ? "\r\n" : "\n";
    const lines = raw.split(/\r?\n/);

    const headingIndex = lines.findIndex((line) => line.trim() === "## Hosts");
    if (headingIndex === -1) {
        throw new Error(`Missing '## Hosts' heading in ${doc.path}`);
    }

    const tableStart = lines.findIndex((line, index) => index > headingIndex && line.startsWith("|"));
    if (tableStart === -1) {
        throw new Error(`Missing Hosts table in ${doc.path}`);
    }

    let tableEnd = tableStart;
    while (tableEnd < lines.length && lines[tableEnd].startsWith("|")) {
        tableEnd++;
    }

    const nextLines = [
        ...lines.slice(0, tableStart),
        doc.header,
        doc.separator,
        ...rows,
        ...lines.slice(tableEnd),
    ];

    const updated = nextLines.join(eol);
    if (!dryRun && updated !== raw) {
        fs.writeFileSync(doc.path, updated, "utf8");
    }

    return updated !== raw;
}

const source = fs.readFileSync(SCRIPT_PATH, "utf8");
const ast = acorn.parse(source, { ecmaVersion: "latest", sourceType: "script" });
const genericsMap = collectGenerics(ast);
const domainsMap = collectDomains(ast, genericsMap);
const rows = buildRows(domainsMap);

const values = domainsMap.values().toArray();
const timerCount = values.filter((v) => v.timer).length;
const cacheCount = values.filter((v) => v.cache).length;

let hasOutdated = false;
for (const doc of DOCS) {
    const changed = updateDoc(doc, rows);
    if (changed && checkMode) hasOutdated = true;
    let status = "up to date";
    if (changed) status = dryRun ? "would update" : "updated";
    console.log(`${doc.path}: ${status}`);
}

console.log(`hosts: ${domainsMap.size} | timer: ${timerCount} | cache: ${cacheCount}`);

if (hasOutdated) {
    console.error("docs/HOSTS*.md are out of date. Run 'npm run docs:hosts'.");
    process.exitCode = 1;
}
