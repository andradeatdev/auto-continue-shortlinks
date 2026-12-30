import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parseSync, traverse } from "@babel/core";

const SRC_PATH = "src/script.user.js";
const DIST_PATH = "dist/script.user.js";
const MATCH_PREFIX = "// @match              https://";
const BUILD_ONLY_PROPS = new Set(["match"]);

const watchMode = process.argv.includes("--watch");
const checkMode = process.argv.includes("--check");

function splitUserscript(source) {
    const endMarker = "// ==/UserScript==";
    const endIndex = source.indexOf(endMarker);
    if (endIndex === -1) {
        throw new Error(`Missing '${endMarker}' in ${SRC_PATH}`);
    }

    const headerEnd = endIndex + endMarker.length;
    return {
        header: source.slice(0, headerEnd),
        body: source.slice(headerEnd),
    };
}

function isDomainsAdd(node) {
    const { callee } = node;
    return callee.type === "MemberExpression" &&
        !callee.computed &&
        callee.object.type === "Identifier" &&
        callee.object.name === "domains" &&
        callee.property.type === "Identifier" &&
        callee.property.name === "add";
}

function readHostsArg(hostsArg) {
    if (hostsArg?.type === "StringLiteral") {
        return { isArray: false, items: [hostsArg.value] };
    }

    if (hostsArg?.type === "ArrayExpression") {
        const items = [];
        for (const element of hostsArg.elements) {
            if (element?.type === "StringLiteral") items.push(element.value);
        }
        return { isArray: true, items };
    }

    return { isArray: false, items: [] };
}

function getPropName(prop) {
    if (prop?.type !== "ObjectProperty") return;
    if (!prop.computed && prop.key.type === "Identifier") return prop.key.name;
    if (prop.key.type === "StringLiteral") return prop.key.value;
}

function computeStripSpan(body, prop) {
    const { start, end } = prop;

    let lineStart = start;
    while (lineStart > 0 && body[lineStart - 1] !== "\n" && body[lineStart - 1] !== "\r") {
        lineStart--;
    }

    let lineEnd = end;
    while (lineEnd < body.length && (body[lineEnd] === " " || body[lineEnd] === "\t")) {
        lineEnd++;
    }
    if (body[lineEnd] === ",") lineEnd++;
    while (lineEnd < body.length && (body[lineEnd] === " " || body[lineEnd] === "\t")) {
        lineEnd++;
    }

    const leadingOnlyWhitespace = /^[\t ]*$/.test(body.slice(lineStart, start));
    const atLineEnd = body[lineEnd] === "\r" || body[lineEnd] === "\n" || lineEnd === body.length;

    if (leadingOnlyWhitespace && atLineEnd) {
        if (body[lineEnd] === "\r" && body[lineEnd + 1] === "\n") lineEnd += 2;
        else if (body[lineEnd] === "\n" || body[lineEnd] === "\r") lineEnd += 1;
        return { start: lineStart, end: lineEnd };
    }

    return { start, end: lineEnd };
}

function stripSpans(body, spans) {
    const sorted = spans.toSorted((a, b) => b.start - a.start);
    let out = body;
    for (const span of sorted) {
        out = out.slice(0, span.start) + out.slice(span.end);
    }
    return out;
}

function scanObjectMeta(objNode, body, spans) {
    let group;
    let matchSuffix;

    for (const prop of objNode.properties) {
        const name = getPropName(prop);

        if (name === "group" && prop.value.type === "StringLiteral") {
            group = prop.value.value;
            continue;
        }

        if (!BUILD_ONLY_PROPS.has(name)) continue;

        if (name === "match" && prop.value.type === "StringLiteral") {
            matchSuffix = prop.value.value;
        }

        spans.push(computeStripSpan(body, prop));
    }

    return { group, matchSuffix };
}

function readPartMeta(parts, body, spans) {
    let group = "shortlinks";
    let matchSuffix = "/*";

    for (const part of parts) {
        if (part.type !== "ObjectExpression") continue;

        const found = scanObjectMeta(part, body, spans);
        if (found.group !== undefined) ({ group } = found);
        if (found.matchSuffix !== undefined) ({ matchSuffix } = found);
    }

    return { group, matchSuffix };
}

function extractMatchData(body) {
    const ast = parseSync(body, {
        filename: SRC_PATH,
        sourceType: "script",
        babelrc: false,
        configFile: false,
    });

    const shortlinkArrays = [];
    const shortlinkSingles = [];
    const hostArrays = [];
    const hostSingles = [];
    const paths = new Map();
    const spans = [];
    const seen = new Set();

    const record = (targetArrays, targetSingles, list, isArray) => {
        if (list.length === 0) return;
        if (isArray) targetArrays.push(list);
        else targetSingles.push(...list);
    };

    traverse(ast, {
        CallExpression(nodePath) {
            const { node } = nodePath;
            if (!isDomainsAdd(node)) return;

            const [hostsArg, ...parts] = node.arguments;
            const { isArray, items } = readHostsArg(hostsArg);
            const { group, matchSuffix } = readPartMeta(parts, body, spans);

            const unique = items.filter((host) => {
                if (seen.has(host)) return false;
                seen.add(host);
                return true;
            });

            if (matchSuffix !== "/*") {
                for (const host of unique) paths.set(host, matchSuffix);
            }

            if (group === "hosts") {
                record(hostArrays, hostSingles, unique, isArray);
            } else {
                record(shortlinkArrays, shortlinkSingles, unique, isArray);
            }
        },
    });

    if (shortlinkSingles.length > 0) shortlinkArrays.push(shortlinkSingles);
    if (hostSingles.length > 0) hostArrays.push(hostSingles);

    return {
        shortlinks: shortlinkArrays,
        hosts: hostArrays,
        paths,
        cleanBody: stripSpans(body, spans),
    };
}

function formatSection(title, groups, paths) {
    const out = [`// From: ${title}`];
    for (const [index, group] of groups.entries()) {
        if (index > 0) out.push("//");
        for (const host of group) {
            const suffix = paths.get(host) ?? "/*";
            out.push(`${MATCH_PREFIX}${host}${suffix}`);
        }
    }
    return out;
}

function pushSeparator(out) {
    if (out.length > 0 && out.at(-1) !== "//") out.push("//");
}

function buildHeader(header, data, eol) {
    const lines = header.split(/\r?\n/);
    const out = [];
    const state = { skip: false, hasShortlinks: false, hasHosts: false };

    const shortlinkLines = formatSection("Shortlinks", data.shortlinks, data.paths);
    const hostLines = formatSection("Hosts", data.hosts, data.paths);

    const flushShortlinks = () => {
        if (state.hasShortlinks) return;
        out.push(...shortlinkLines);
        state.hasShortlinks = true;
    };

    const flushHosts = () => {
        if (state.hasHosts) return;
        flushShortlinks();
        pushSeparator(out);
        out.push(...hostLines);
        state.hasHosts = true;
    };

    for (const line of lines) {
        if (line.startsWith("// From: Shortlinks")) {
            flushShortlinks();
            state.skip = true;
            continue;
        }

        if (line.startsWith("// From: Hosts")) {
            flushHosts();
            state.skip = true;
            continue;
        }

        if (line.startsWith("// From: Captchas pages")) {
            flushHosts();
            pushSeparator(out);
            state.skip = false;
            out.push(line);
            continue;
        }

        if (state.skip && (line.startsWith("// @match") || line.trim() === "//")) {
            continue;
        }

        state.skip = false;
        if (!line.startsWith("// @match")) out.push(line);
    }

    return out.join(eol);
}

function countHosts(groups) {
    let total = 0;
    for (const group of groups) total += group.length;
    return total;
}

function build() {
    const source = fs.readFileSync(SRC_PATH, "utf8");
    const eol = source.includes("\r\n") ? "\r\n" : "\n";
    const { header, body } = splitUserscript(source);
    const data = extractMatchData(body);
    const nextHeader = buildHeader(header, data, eol);
    const output = `${nextHeader}${data.cleanBody}`;

    const shortlinkCount = countHosts(data.shortlinks);
    const hostCount = countHosts(data.hosts);
    const total = shortlinkCount + hostCount;

    if (checkMode) {
        const current = fs.existsSync(DIST_PATH) ? fs.readFileSync(DIST_PATH, "utf8") : undefined;
        if (current !== output) {
            console.error(`${DIST_PATH} is out of date. Run 'npm run build'.`);
            process.exitCode = 1;
            return false;
        }
        console.log(`${DIST_PATH}: up to date (${total} matches: ${shortlinkCount} shortlinks, ${hostCount} hosts)`);
        return true;
    }

    fs.mkdirSync(path.dirname(DIST_PATH), { recursive: true });
    const prev = fs.existsSync(DIST_PATH) ? fs.readFileSync(DIST_PATH, "utf8") : undefined;
    if (prev === output) {
        console.log(`${DIST_PATH}: unchanged (${total} matches: ${shortlinkCount} shortlinks, ${hostCount} hosts)`);
    } else {
        fs.writeFileSync(DIST_PATH, output, "utf8");
        console.log(`${DIST_PATH}: built (${total} matches: ${shortlinkCount} shortlinks, ${hostCount} hosts)`);
    }

    return true;
}

build();

if (watchMode) {
    let timer;
    const schedule = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            try {
                build();
            } catch (error) {
                console.error("[build:watch]", error.message);
            }
        }, 150);
    };

    fs.watch(SRC_PATH, schedule);
    console.log(`Watching ${SRC_PATH}...`);
}
