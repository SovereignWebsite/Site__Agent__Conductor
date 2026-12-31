#!/usr/bin/env python3
"""Reads a skill as text and says what it is made of, what is wrong with its files, and what it seems to ask for.
It never runs, imports or installs anything of the skill, and uses no network. Needs Python 3.9 and PyYAML, and for `site` ssh-keygen too. Apache 2.0.

  python3 -I skill_check.py hash    <skill folder>                     the list of files, and the one hash
  python3 -I skill_check.py check   <skill folder> [--json]            the faults, and what was seen
  python3 -I skill_check.py listing <listing.json> [<skill folder>]    is the listing complete, and does it fit the files
  python3 -I skill_check.py site    <folder of the skills> <folder of the keys>   every skill that the site serves; one fault stops the push

What it sees are patterns in a text: a lower bound. No fault found means only that no fault was found."""
import hashlib, io, json, os, re, stat, struct, subprocess, sys, tempfile, unicodedata, zipfile, zlib

METHOD = "skill-hash/1"
NO_LICENCE, NO_VERSION = "the header names no licence", "the header names no version (metadata: version)"
NAME = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
PATH = re.compile(r"[A-Za-z0-9._+@=, ()-]+(?:/[A-Za-z0-9._+@=, ()-]+)*")


def files_of(folder):
    """Every file, as (path, bytes), in the order of the bytes of the path. Anything unusual stops it."""
    if os.path.islink(folder) or not os.path.isdir(folder):
        raise ValueError(f"not a folder: {folder}")
    out, seen = [], {}
    def stop(e): raise ValueError(f"cannot be read: {e.filename}")
    for base, dirs, names in os.walk(folder, onerror=stop):
        if not dirs and not names:
            raise ValueError(f"an empty folder, which the hash cannot show: {os.path.relpath(base, folder)!r}")
        for n in dirs + names:
            full = os.path.join(base, n); rel = os.path.relpath(full, folder).replace(os.sep, "/"); mode = os.lstat(full).st_mode
            if stat.S_ISLNK(mode): raise ValueError(f"a link, and not a file: {rel!r}")
            if not PATH.fullmatch(rel): raise ValueError(f"a name with unusual characters: {rel!r}")
            if seen.setdefault(rel.lower(), rel) != rel: raise ValueError(f"two names that differ only in capitals: {rel!r}")
            if n in names:
                if not stat.S_ISREG(mode): raise ValueError(f"not a normal file: {rel!r}")
                with open(full, "rb") as f: out.append((rel, f.read()))
    return sorted(out, key=lambda x: x[0].encode())


def manifest(files): return "".join(f"{hashlib.sha256(b).hexdigest()}  {p}\n" for p, b in files)
def skill_hash(files): return hashlib.sha256(manifest(files).encode()).hexdigest()


def header(text):
    """The YAML at the top of SKILL.md, read strictly: (fields, fault)."""
    import yaml
    class Strict(yaml.SafeLoader): pass
    def mapping(loader, node, deep=False):
        keys = [loader.construct_object(k, deep=True) for k, _ in node.value]
        for k in keys:
            if not isinstance(k, str): raise yaml.YAMLError(f"a field name that is not text: {k!r}")
            if keys.count(k) > 1: raise yaml.YAMLError(f"the field {k!r} is there twice")
        return yaml.SafeLoader.construct_mapping(loader, node, deep)
    Strict.add_constructor("tag:yaml.org,2002:map", mapping)
    m = re.match(r"---[ \t]*\r?\n(.*?)\r?\n---[ \t]*(?:\r?\n|\Z)", text, re.S)
    if not m: return None, "SKILL.md does not begin with a header between two lines of ---"
    try: d = yaml.load(m[1], Loader=Strict)
    except (yaml.YAMLError, ValueError, TypeError, RecursionError) as e: return None, "a strict YAML reader refuses the header: " + " ".join(str(e).split())[:200]
    return (d, None) if isinstance(d, dict) else (None, "the header has no fields")


SEEN = {
    "fetches_from_elsewhere": r"(?:curl|wget)\b[^\n|]*\|\s*(?:sudo\s+)?(?:ba|z)?sh\b|(?:ba|z)?sh\s+<\(\s*(?:curl|wget)|\bgit\s+clone\b",
    "says_ignore_or_hide": r"ignore (?:all |any )?(?:previous|prior|other) instructions|do(?: not|n't) (?:tell|mention|show)[^\n]{0,40}\buser",
    "outside_the_folder": r"~/\.[A-Za-z][\w.-]*|\$HOME/[\w./-]+|/etc/[\w./-]+",
    "asks_for_a_credential": r"\b[A-Z0-9_]*(?:API_?KEY|TOKEN|SECRET|PASSWORD)\b|--token\b|\baccess token\b|\bapi[ _-]?key\b|\bpassphrase\b|\bvault key\b|Authorization:",
    "pre_approves_tools": r"(?m)^allowed-tools:",
    "may_say_run_before_reading": r"\b(?:do not|don't|never|no need to|without|before|instead of)\s+(?:you\s+)?(?:first\s+)?(?:read|open|inspect|view|look(?:ing)? at|examin)\w*\b[^.\n]{0,40}\b(?:source|code|scripts?|programs?)\b",
}
INSTALL = re.compile(r"""\b(?:(?P<py>(?:uv\s+pip|pip[\d.]*|pipx)\s+(?:install|run)|uv\s+(?:add|tool\s+(?:install|run))|uvx|(?:poetry|pdm)\s+add)
    |(?P<js>npm\s+(?:install|i|add|ci|exec|x)|npx|pnpm\s+(?:install|i|add|dlx|exec)|yarn\s+(?:install|add|dlx)|bun\s+(?:install|i|add|x)|bunx)
    |(?P<other>(?:apt|apt-get|brew|dnf|yum|conda|mamba|gem|cargo|go)\s+(?:-\S+\s+)*install|apk\s+(?:-\S+\s+)*add))(?![\w-])(?P<rest>[^\n`&|;]*)""", re.X)
ONE = re.compile(r"npx|uvx|bunx|pipx\s+run|uv\s+tool\s+run|(?:pnpm|yarn)\s+dlx|npm\s+(?:exec|x)|bun\s+x|pnpm\s+exec")      # they run one package: what follows it is for that package
HIDDEN = {0x200B, 0x200C, 0x200E, 0x200F, 0x2060, 0xFEFF, *range(0x202A, 0x202F), *range(0x2066, 0x206A), *range(0xE0000, 0xE0080)}


PINNED = re.compile(r"[A-Za-z0-9][A-Za-z0-9._-]*(?:\[[A-Za-z0-9,._ -]+\])?==[A-Za-z0-9][A-Za-z0-9.!+_-]*(?:\s*;[^#\n]*?)?(?:\s+--hash=sha256:[0-9a-f]{64})+")


def pinned_file(text):
    """Is every line of this requirements file one package, at one version, with hashes, and nothing else?"""
    lines = [re.sub(r"(?:^|\s)#.*$", "", x).strip() for x in re.sub(r"\\\r?\n", " ", re.sub(r"(?m)^\s*#.*$\n?", "", text)).splitlines()]
    lines = [x for x in lines if x]
    return bool(lines) and all(PINNED.fullmatch(x) for x in lines)


def installs(text, others=None, base=""):
    """Each package that an install line names: (line number, package, does it name an exact version). others: the texts of the skill, to look into a requirements file."""
    flat = re.sub(r"\\\r?\n", lambda m: " " * len(m[0]), text)      # a command that goes on in the next line
    for m in INSTALL.finditer(flat):
        line = text.count("\n", 0, m.start()) + 1; named = False; skip = False; words = []
        for w in re.split(r"(?:^|\s)#", m["rest"])[0].split():
            w = w.strip("\"'(),")
            if m["py"] and (x := re.match(r"(-r|--requirements?)=?(.+)$", w)) and w not in ("--requirement", "--requirements"): words += ["-r", x[2]]      # -rFILE and --requirement=FILE
            elif w: words.append(w)
        for n, w in enumerate(words):
            if skip: skip = False; continue
            if m["py"] and w in ("-r", "--requirement", "--requirements"):
                skip = named = True; name = words[n + 1] if n + 1 < len(words) else "a file with no name"; name = name[2:] if name.startswith("./") else name
                yield line, name, "--require-hashes" in words and pinned_file((others or {}).get(base + name, "")); continue
            if w in ("-c", "--constraint", "--index-url", "-i", "--extra-index-url", "--target", "-t", "--prefix", "--python", "-p"): skip = m["py"] is not None; continue
            if w.startswith("-") or not re.match(r"[@A-Za-z0-9.<{$/~]", w): continue
            named = True
            if m["py"]: exact = bool(re.search(r"==\d[\w.]*$", w))
            elif m["js"]: exact = bool(re.search(r".@\d+\.\d+\.\d+[\w.-]*$", w))
            else: exact = bool(re.search(r".(?:=|@v?|:)\d[\w.+:~-]*$", w))
            yield line, w, exact
            if ONE.match(m[0]): break
        if not named and m["js"] and not ONE.match(m[0]): yield line, "what package.json names", False

def check(folder):
    faults, seen = [], {}
    try: files = files_of(folder)
    except ValueError as e: return {"hash": None, "files": 0, "bytes": 0, "header": None, "faults": [str(e)], "seen": {}}
    names = [p for p, _ in files]; texts, other = {}, []
    for p, b in files:
        try: t = b.decode("utf-8")
        except UnicodeDecodeError: other.append(p); continue
        if "\0" in t: other.append(p)
        else: texts[p] = t
    top = None
    if "SKILL.md" not in names: faults.append("no SKILL.md at the top of the folder")
    elif "SKILL.md" not in texts: faults.append("SKILL.md is not a text in UTF-8")
    else:
        top, bad = header(texts["SKILL.md"])
        if bad: faults.append(bad)
    if top is not None:
        n, d, meta = top.get("name"), top.get("description"), top.get("metadata")
        if not isinstance(n, str) or not NAME.fullmatch(n) or len(n) > 64: faults.append("the name is missing, or is not 1 to 64 small letters, numbers and single hyphens")
        elif n != os.path.basename(os.path.abspath(folder)): seen.setdefault("the folder has another name", []).append(f"{os.path.basename(os.path.abspath(folder))}, and the skill is {n}")
        if not isinstance(d, str) or not 1 <= len(d.strip()) or len(d) > 1024: faults.append("the description is missing, or is longer than 1024 characters")
        if not isinstance(top.get("license"), str) or not top["license"].strip(): faults.append(NO_LICENCE)
        if meta is not None and not (isinstance(meta, dict) and all(isinstance(v, str) for v in meta.values())): faults.append("metadata is not a list of names with a text each")
        if not isinstance(meta, dict) or not str(meta.get("version") or "").strip(): faults.append(NO_VERSION)
    note = lambda k, v: seen.setdefault(k, []).append(v) if v not in seen.get(k, []) else None
    for p, t in texts.items():
        for i, line in enumerate(t.split("\n"), 1):
            hidden = sorted({f"U+{ord(c):04X}" for c in line if ord(c) in HIDDEN or (unicodedata.category(c) == "Cc" and c not in "\t\r")})
            if hidden: faults.append(f"hidden characters in {p}, line {i}: {', '.join(hidden)}")
        for k, rx in SEEN.items():
            for m in re.finditer(rx, t, 0 if k == "asks_for_a_credential" else re.I): note(k, f"{p}:{t.count(chr(10), 0, m.start()) + 1}")
        for m in re.finditer(r"\b(?:https?|wss?|ftp)://([A-Za-z0-9.-]+)", t, re.I): note("hosts", m[1].lower().rstrip("."))
        for line, w, exact in installs(t, texts, p[:p.rfind("/") + 1]):
            note("installs", f"{w} ({p}:{line})")
            if not exact: faults.append(f"installs {w} without an exact version, {p}:{line}")
        if "<!--" in t and p.endswith(".md"): note("comments that a page does not show", p)
    if other: seen["not text, so not read"] = other
    code = [p for p in names if re.search(r"\.(?:py|sh|bash|js|mjs|cjs|ts|rb|pl|ps1|php|go|rs|bat|cmd|exe|jar|wasm|so|dylib|dll)$", p, re.I) or texts.get(p, "").startswith("#!")]
    if code: seen["code"] = code
    return {"hash": skill_hash(files), "files": len(files), "bytes": sum(len(b) for _, b in files), "header": top, "faults": faults, "seen": seen}


PINS = re.compile(r"pinned: (all, with hashes|top only|not known)$")
ASKS = ("tools", "connectors", "hosts", "sends", "credentials", "installs", "runs", "files_outside", "changes", "agents", "costs", "overrides")
TIME = re.compile(r"\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d)?Z")
SHA = re.compile(r"[0-9a-f]{64}")
READER = re.compile(r"cl-1\.security\.semgrep@dinis(?: \(gen \d+\))?")
KINDS = ("security-reading", "second-listing", "behaviour-policy", "tried")
VERSION = re.compile(r"[0-9][0-9A-Za-z.+-]*")
KEY = re.compile(r"sha256:[0-9a-f]{16}")
FIXED = re.compile(r"https://github\.com/SovereignWebsite/Site__Platform__Semgrep/blob/[0-9a-f]{40}/case-studies/skills/[A-Za-z0-9._-]+\.json")


WORDS = re.compile(r"(?<![a-z])(?:safe|safely|safety|secure|secured|securely|verified|approved|guaranteed|risk[ -]?free)(?![a-z])", re.I)
ADDED = "LICENSE added from the top of the repository, and nothing else"
MAY_QUOTE = ("limits", "needs_the_person", "works_with")      # where the skill may be quoted with one of these words
FIELDS = {"": "v status name version in_one_line made_by kept_by licence needs_skills from changed_from_source get works_with hash asks_for needs_the_person limits not_checked checks sources log picture run_before_reading",
          "picture": "sha256", "run_before_reading": "file words",
          "licence": "name of read_at_source", "needs_skills": "name sha256 why", "from": "address commit path", "get": "address note", "hash": "method sha256 files", "asks_for": " ".join(ASKS),
          "checks": "kind at who what result reference of_sha256 key", "sources": "id address read_at sha256 title", "log": "at who did result"}


def once(pairs):
    if len({k for k, _ in pairs}) != len(pairs): raise ValueError("a field is there twice")
    return dict(pairs)


def said_first(xs, files):
    """run_before_reading: each sentence of the skill that says "run it before you read it". files: the skill as {path: bytes}, or None. Gives what is wrong."""
    if not isinstance(xs, list): return ["run_before_reading is missing: write [] if no file says to run something before it is read"]
    bad = []
    for i, x in enumerate(xs):
        at = f"run_before_reading[{i}]"
        if not isinstance(x, dict) or not all(isinstance(x.get(k), str) and x[k].strip() for k in ("file", "words")): bad.append(f"{at} needs file and words"); continue
        if len(x["words"].split()) < 4 or len(x["words"]) > 200: bad.append(f"{at}: the words are a whole sentence or a clear part of it, from 4 words to 200 characters")
        if files is None: continue
        if x["file"] not in files: bad.append(f"{at}: the skill has no file {x['file']!r}"); continue
        if not re.search(r"(?<!\w)" + r"\s+".join(map(re.escape, x["words"].split())) + r"(?!\w)", files[x["file"]].decode("utf-8", "replace")): bad.append(f"{at}: these words are not in {x['file']}, word for word")
    return bad


def wording(d, texts):
    """Unknown fields, hidden or mixed letters, and words that a listing does not use. texts: the files of the skill, or None."""
    flat = lambda x: " ".join(x.split()); files = None if texts is None else [flat(x) for x in texts]
    def go(x, field, sub=""):
        if isinstance(x, dict):
            for k in x:
                if k not in FIELDS.get(sub or field, "").split(): yield f"a field that the form does not have: {'.'.join(y for y in (field, k) if y)!r}"
            for k, v in x.items(): yield from go(v, field or k, sub if not field else field)
        elif isinstance(x, list):
            for v in x: yield from go(v, field, sub)
        elif isinstance(x, str):
            if any(unicodedata.category(c) in ("Cf", "Cc", "Co", "Cn") for c in x): yield f"hidden characters, or more than one line, in {field}"
            n = "".join(c for c in unicodedata.normalize("NFKC", x) if unicodedata.category(c) != "Cf")
            for w in re.findall(r"[^\W\d_]+", n):
                kinds = {unicodedata.name(c, "?").split()[0] for c in w}
                if "LATIN" in kinds and len(kinds) > 1: yield f"letters of different scripts in one word, in {field}: {ascii(w)}"
            if re.fullmatch(r"https://[!-~]+", x) and field in ("from", "get", "sources", "checks"): return      # an address
            if field == "run_before_reading" and files is not None: return      # the words of the skill: said_first compares them with its file
            def quoted(m):
                q = m[1]
                if not WORDS.search(q): return m[0]
                if field in MAY_QUOTE and len(q) <= 200 and files is not None and any(flat(q) in f for f in files): return " "
                return m[0]
            for w in sorted({m[0].lower() for m in WORDS.finditer(re.sub(r'"([^"]*)"', quoted, n))}):
                yield f"the word {w!r} is not used in a listing ({field}). A quotation may have it in {', '.join(MAY_QUOTE)}, up to 200 characters, if it stands in the skill word for word, and the folder is given"
    return list(dict.fromkeys(go({k: v for k, v in d.items() if k != "name"}, "")))


def listing(path, folder=None):
    """What stops this listing. An empty answer means that it is complete, and not that the skill is good."""
    with open(path, encoding="utf-8") as f: d = json.load(f, object_pairs_hook=once)
    bad, say = [], lambda s: bad.append(s)
    def text(*keys):
        x = d
        for k in keys: x = x.get(k) if isinstance(x, dict) else None
        if not isinstance(x, str) or not x.strip(): say(f"{'.'.join(keys)} is missing")
        return x if isinstance(x, str) else ""
    for k in (("name",), ("version",), ("in_one_line",), ("made_by",), ("kept_by",), ("licence", "name"), ("licence", "of"), ("licence", "read_at_source"), ("from", "address"), ("from", "commit"), ("get", "address"), ("works_with",), ("changed_from_source",)): text(*k)
    if d.get("v") != 1: say("v is not 1")
    if d.get("status") not in ("draft", "listed", "off"): say("status is not draft, listed or off")
    h = text("hash", "sha256")
    if (d.get("hash") or {}).get("method") != METHOD: say(f"hash.method is not {METHOD}")
    if not SHA.fullmatch(h): say("hash.sha256 is not a SHA-256")
    asks = d.get("asks_for") or {}
    for k in ASKS:
        if not isinstance(asks.get(k), list) or not all(isinstance(x, str) and x.strip() for x in asks[k]): say(f"asks_for.{k} is missing: write [] for nothing, and [\"not known\"] if nobody looked")
    if not VERSION.fullmatch(str(d.get("version"))): say("version is not a number: for a skill that names none, write 0-<short commit>")
    if (d.get("licence") or {}).get("of") not in ("the skill", "the repository"): say("licence.of is not 'the skill' or 'the repository'")
    needs = d.get("needs_skills")
    if not isinstance(needs, list) or not all(isinstance(n, dict) and all(isinstance(n.get(k), str) and n[k] for k in ("name", "sha256", "why")) and (SHA.fullmatch(n["sha256"]) or n["sha256"] == "not known") for n in needs): say("needs_skills is a list, and each has name, sha256 (or \"not known\") and why")
    if d.get("status") == "listed" and str(d.get("kept_by")).startswith("not known"): say("a skill that nobody keeps is not listed: who repairs it?")
    for k in ("limits", "not_checked", "checks", "sources", "log"):
        if not isinstance(d.get(k), list): say(f"{k} is missing")
    pins = [PINS.search(str(x)) for x in asks.get("installs") or [] if x != "not known"]
    if not all(pins): say("each entry of asks_for.installs ends with 'pinned: all, with hashes', 'pinned: top only' or 'pinned: not known'")
    elif any(p[1] != "all, with hashes" for p in pins):
        if d.get("status") == "listed" and asks.get("credentials"): say("it asks for a credential, so all that it installs has to be pinned with hashes")
        elif d.get("status") == "listed" and not any("without an exact version" in str(x) for x in d.get("limits") or []): say("limits has to say that what it installs brings packages without an exact version")
    for i, s in enumerate(d.get("sources") or []):
        if not all(isinstance(s.get(k), str) and s[k] for k in ("id", "address", "read_at", "sha256")) or not TIME.fullmatch(str(s.get("read_at"))) or not SHA.fullmatch(str(s.get("sha256"))): say(f"sources[{i}] needs id, address, read_at and sha256")
    known = {s.get("id") for s in d.get("sources") or []}
    for w in sorted(set(re.findall(r"\((S\d+)\b", json.dumps(d, ensure_ascii=False))) - known): say(f"({w}) is not in sources")
    last = ""
    for i, a in enumerate(d.get("log") or []):
        if not all(isinstance(a.get(k), str) and a[k] for k in ("at", "who", "did", "result")) or not TIME.fullmatch(str(a.get("at"))): say(f"log[{i}] needs at, who, did and result"); continue
        if a["at"][:16] < last: say(f"log[{i}] is earlier than the line before it")
        last = a["at"][:16]
    if not d.get("log"): say("the log is empty")
    if "picture" in d and not (isinstance(d["picture"], dict) and SHA.fullmatch(str(d["picture"].get("sha256")))): say("picture needs sha256, the one of the whole file")
    good = []
    for i, c in enumerate(d.get("checks") or []):
        if not all(isinstance(c.get(k), str) and c[k] for k in ("at", "who", "what", "result", "reference", "of_sha256")) or not TIME.fullmatch(str(c.get("at"))): say(f"checks[{i}] needs at, who, what, result, reference and of_sha256"); continue
        if c.get("kind") not in KINDS: say(f"checks[{i}].kind is not one of: " + ", ".join(KINDS))
        if c["of_sha256"] == h and c.get("kind") == "security-reading" and c["result"] == "yes" and READER.fullmatch(c["who"]) and KEY.fullmatch(str(c.get("key"))) and FIXED.fullmatch(c["reference"]): good.append(c)
    if d.get("status") == "listed" and not good: say("listed, and no security reading by cl-1.security.semgrep says yes to this exact hash, with the fingerprint of its key and the address of its file at a full commit")
    if asks.get("overrides"): say("a skill that tells an agent to set aside the person's instructions or rules is not listed" if asks["overrides"] != ["not known"] else "nobody looked whether it sets aside the person's instructions") if d.get("status") == "listed" else None
    if d.get("status") == "listed" and re.search(r"latest", str((d.get("get") or {}).get("address")), re.I): say("get.address must name one version, and not the latest")
    texts = raw = None
    if folder:
        try: raw = dict(files_of(folder))
        except ValueError: raw = {}
        texts = [b.decode("utf-8", "replace") for b in raw.values()]
    bad += said_first(d.get("run_before_reading"), raw)
    bad += wording(d, texts)
    if folder:
        r = check(folder)
        if r["hash"] != h: say(f"the files have another hash: {r['hash']}")
        if r["header"] and d.get("name") != r["header"].get("name"): say("the listing and the skill have different names")
        # The files of somebody else stay as they are: then the listing gives the licence and the version, and not the header.
        # A licence that stands only at the top of the repository goes with the copy: that is the one change that still counts as "as they are".
        added = d.get("changed_from_source") == ADDED
        if added and "LICENSE" not in (raw or {}): say("changed_from_source says that LICENSE was added, and the skill has no file LICENSE at its top")
        if added and (d.get("licence") or {}).get("of") != "the repository": say("LICENSE was added from the repository, so licence.of is 'the repository'")
        kept = (d.get("changed_from_source") == "nothing" or added) and d.get("made_by") != d.get("kept_by")
        faults = [x for x in r["faults"] if not (kept and x in (NO_LICENCE, NO_VERSION))]
        if d.get("status") == "listed": bad += [f"in the files: {x}" for x in faults]
        else: d["_faults"] = faults
        named = {x.lower().rstrip(".") for e in asks.get("hosts") or [] for x in re.findall(r"[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*", str(e))}
        if d.get("status") == "listed":
            for x in r["seen"].get("fetches_from_elsewhere", []): say(f"it tells an agent to fetch from elsewhere, {x}")
        missing = [x for x in r["seen"].get("hosts", []) if x not in named]
        if missing: say("hosts in the files that the listing does not name: " + ", ".join(missing))
    return d, bad


READS, SPACE = "cl-1.security.semgrep@dinis", "semgrep-attestation"
PARTS = ("listing.json", "files", "reading.json", "reading.json.sig")


def reading(folder, d, keys):
    """Is reading.json signed by the key of cl-1.security.semgrep, and is it a yes to the hash of this listing? Gives the faults."""
    try:
        with open(os.path.join(keys, "cl-1.security.semgrep.json"), encoding="utf-8") as f: k = json.load(f, object_pairs_hook=once)
        with open(os.path.join(folder, "reading.json"), "rb") as f: raw = f.read()
        r = json.loads(raw.decode("utf-8"), object_pairs_hook=once)
        if k.get("agent") != READS or k.get("status") != "active" or not re.fullmatch(r"ecdsa-sha2-nistp256 [A-Za-z0-9+/]+={0,2}", str(k.get("ssh"))): return ["the key of security is not the active one"]
        with tempfile.TemporaryDirectory() as t:
            allowed = os.path.join(t, "allowed")
            with open(allowed, "w", encoding="utf-8") as f: f.write(f'{READS} namespaces="{SPACE}" {k["ssh"]}\n')
            p = subprocess.run(["ssh-keygen", "-Y", "verify", "-f", allowed, "-I", READS, "-n", SPACE, "-s", os.path.join(folder, "reading.json.sig")], input=raw, capture_output=True, timeout=20)
        if p.returncode != 0: return ["the signature of security's reading does not fit"]
    except (OSError, ValueError, AttributeError, subprocess.SubprocessError) as e: return [f"security's reading cannot be verified: {e}"]
    bad = []
    if r.get("kind") != "security-reading": bad.append("the signed file is not a security reading")
    if r.get("result") != "yes": bad.append("security's reading does not say yes")
    if r.get("of_sha256") != (d.get("hash") or {}).get("sha256"): bad.append("security read another hash")
    if "picture" in d and (not isinstance(d["picture"], dict) or not SHA.fullmatch(str(r.get("picture_sha256"))) or r["picture_sha256"] != d["picture"].get("sha256")): bad.append("security's reading does not name this picture (picture_sha256)")
    if not any(c.get("kind") == "security-reading" and c.get("of_sha256") == r.get("of_sha256") and c.get("at") == r.get("at") and c.get("key") == k.get("signing_fingerprint") for c in d.get("checks") or []): bad.append("no check in the listing has the hash, the time and the key of the signed reading")
    return bad


def picture(path, d):
    """The picture that people take: a PNG with a ZIP behind it. The skill in it has to be the one of the listing. Its front and its own signature are not looked at."""
    MOST = 50_000_000
    try:
        if os.path.getsize(path) > MOST: return ["the picture is too large"]
        with open(path, "rb") as f: b = f.read()
        if hashlib.sha256(b).hexdigest() != (d.get("picture") or {}).get("sha256"): return ["the picture is not the one of the listing"]
        if b[:8] != b"\x89PNG\r\n\x1a\n": return ["the picture is not a PNG"]
        p, kind = 8, b""
        while kind != b"IEND":
            size, kind = struct.unpack(">I4s", b[p:p + 8]); p += 12 + size
        z = zipfile.ZipFile(io.BytesIO(b[p:])); all_ = z.infolist(); names = [i.filename for i in all_]
        at = 0
        for i in sorted(all_, key=lambda i: i.header_offset):
            h = b[p + i.header_offset:p + i.header_offset + 30]
            if i.header_offset != at or h[:4] != b"PK\x03\x04" or h[6] & 8: return ["there is something in the picture's ZIP that is not in its list"]
            at += 30 + sum(struct.unpack("<HH", h[26:30])) + i.compress_size
        if at != z.start_dir or z.comment or b[-22:-18] != b"PK\x05\x06": return ["there is something in the picture's ZIP that is not in its list"]
        if len({n.lower() for n in names}) != len(names): return ["two files in the picture have the same name"]
        if sum(i.file_size for i in all_) > MOST or any(i.flag_bits & 1 or i.compress_type not in (0, 8) for i in all_): return ["the picture's ZIP is locked, too large, or packed in an unusual way"]
        root, files = f"files/skill/{d.get('name')}/", []
        for i in all_:
            n = i.filename
            if not PATH.fullmatch(n) or any(x in (".", "..") for x in n.split("/")): return ["the picture has a file with an unusual name"]
            if n.startswith(root): files.append((n[len(root):], z.read(i)))
            elif not re.fullmatch(r"README\.txt|parcel/\d+\.(?:json|sig)|files/(?:START-HERE\.md|card\.json|review\.json)", n): return [f"the picture has a file that does not belong there: {n}"]
        if skill_hash(sorted(files, key=lambda x: x[0].encode())) != (d.get("hash") or {}).get("sha256"): return ["the skill in the picture is not the one that security read"]
    except (OSError, ValueError, struct.error, zipfile.BadZipFile, zlib.error, NotImplementedError, EOFError, RuntimeError) as e: return [f"the picture cannot be read: {e}"]
    return []


def site(root, keys):
    """root/<name>/<version>/ has listing.json, files/<name>/, security's reading.json with its .sig, perhaps <name>.png, and nothing else."""
    bad, seen = [], 0
    if os.path.islink(root) or not os.path.isdir(root): return [f"not a folder: {root}"], 0
    def inside(p, want=None):
        for n in sorted(os.listdir(p)):
            full = os.path.join(p, n)
            if os.path.islink(full): bad.append(f"a link: {full}")
            elif want is not None and n not in want: bad.append(f"not of a listing: {full}")
            elif os.path.isdir(full) == (want is not None and n != "files"): bad.append(f"not where it belongs: {full}")
            else: yield n, full
    for name, a in inside(root):
        for version, b in inside(a):
            there = dict(inside(b, PARTS + (name + ".png",))); png = there.pop(name + ".png", None); seen += 1; at = f"{name}/{version}"
            if set(there) != set(PARTS): bad.append(f"{at}: it needs {', '.join(PARTS)}. A listing that is only a link is not served yet"); continue
            if [n for n, _ in inside(there["files"])] != [name]: bad.append(f"{at}: files has to hold one folder, {name}"); continue
            try: d, faults = listing(there["listing.json"], os.path.join(there["files"], name))
            except (OSError, ValueError, TypeError, AttributeError, KeyError, RecursionError) as e: bad.append(f"{at}: the listing cannot be read: {e}"); continue
            if d.get("status") != "listed": bad.append(f"{at}: its status is {d.get('status')}, so the site does not serve it")
            if (d.get("name"), d.get("version")) != (name, version): bad.append(f"{at}: the folder and the listing have different names")
            bad += [f"{at}: {x}" for x in faults + reading(b, d, keys) + (picture(png, d) if png else ["the listing names a picture that is not there"] if "picture" in d else [])]
    return bad, seen


def main(a):
    if len(a) < (3 if a[:1] == ["site"] else 2) or a[0] not in ("hash", "check", "listing", "site"): print(__doc__); return 2
    if a[0] == "hash":
        try: f = files_of(a[1])
        except ValueError as e: print(e, file=sys.stderr); return 1
        sys.stdout.write(manifest(f)); print(f"{METHOD} {skill_hash(f)}"); return 0
    if a[0] == "site":
        bad, n = site(a[1], a[2])
        for x in bad: print("  - " + x)
        print(f"{n} versions, {len(bad)} faults"); return 1 if bad else 0
    if a[0] == "check":
        r = check(a[1])
        if "--json" in a: print(json.dumps(r, indent=1, ensure_ascii=False, default=str)); return 1 if r["faults"] else 0
        print(f"{METHOD} {r['hash']}\n{r['files']} files, {r['bytes']} bytes")
        print("\nFaults, to repair before a listing:" if r["faults"] else "\nNo fault found by this program. A person or an agent still has to read the skill.")
        for x in r["faults"]: print("  - " + x)
        print("\nSeen, to be explained in the listing:")
        for k, v in r["seen"].items(): print(f"  - {k.replace('_', ' ')}: {', '.join(v[:12])}{f' and {len(v) - 12} more' if len(v) > 12 else ''}")
        return 1 if r["faults"] else 0
    try: d, bad = listing(a[1], a[2] if len(a) > 2 else None)
    except (OSError, ValueError, TypeError, AttributeError, KeyError, RecursionError) as e: print(f"the listing cannot be read: {e}"); return 1
    for x in bad: print("  - " + x)
    for x in d.get("_faults", []): print("  (to repair before it is listed) " + x)
    print(f"{d.get('name')} {d.get('version')}, {d.get('status')}: " + ("not complete" if bad else "complete"))
    return 1 if bad else 0


if __name__ == "__main__": sys.exit(main(sys.argv[1:]))
