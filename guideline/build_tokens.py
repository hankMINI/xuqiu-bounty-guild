"""tokens.json → tokens.css、tokens.js、design-spec.md 裡的 token 表
用法：python3 build_tokens.py
- tokens.css：每個 token 變成 CSS 變數（color.text.primary → --color-text-primary；{color.base.ink} → var(--color-base-ink)）
             字級另外有 --type-名稱（font: var(--type-body)）和 .t-名稱 樣式
- tokens.js ：給 guideline.html 畫表格用（window.TOKENS）
- design-spec.md：<!-- tokens:start --> 和 <!-- tokens:end --> 中間的表格自動重寫
"""
import json
import os
import re

D = os.path.dirname(os.path.abspath(__file__))
src = json.load(open(os.path.join(D, "tokens.json"), encoding="utf-8"))
REF = re.compile(r"^\{([^}]+)\}$")
GROUP_NAME = {"color": "顏色", "font": "字型", "type": "字級", "space": "間距", "radius": "圓角", "size": "尺寸",
              "border-width": "線寬", "opacity": "透明度", "shadow": "陰影", "motion": "動態"}


def var(path):
    return "--" + path.replace(".", "-")


def val(v):
    if isinstance(v, str):
        m = REF.match(v)
        return f"var({var(m.group(1))})" if m else v
    if isinstance(v, list):
        return "cubic-bezier(" + ", ".join(str(x) for x in v) + ")"
    return str(v)


def pretty(v):
    if isinstance(v, dict):
        return f"{v['fontSize']} / 行高 {v['lineHeight']} / 字重 {v['fontWeight']}".replace("{font.weight.", "").replace("}", "")
    if isinstance(v, list):
        return "cubic-bezier(" + ", ".join(str(x) for x in v) + ")"
    return str(v)


lines, types, flat = [], [], []


def walk(node, path):
    if "$value" in node:
        name, v, t = ".".join(path), node["$value"], node.get("$type")
        desc = node.get("$description", "")
        flat.append({"name": name, "css": var(name), "type": t, "value": v, "desc": desc})
        if t == "typography":
            base = var(name)
            for k, suffix in (("fontFamily", "family"), ("fontSize", "size"), ("fontWeight", "weight"), ("lineHeight", "line")):
                lines.append(f"  {base}-{suffix}: {val(v[k])};")
            lines.append(f"  {base}: var({base}-weight) var({base}-size)/var({base}-line) var({base}-family);" + (f" /* {desc} */" if desc else ""))
            types.append(path[-1])
        else:
            lines.append(f"  {var(name)}: {val(v)};" + (f" /* {desc} */" if desc else ""))
        return
    for k, child in node.items():
        if k.startswith("$"):
            continue
        if not path:
            lines.append(f"\n  /* ---- {k} ---- */")
        walk(child, path + [k])


walk(src, [])

css = ["/* 由 build_tokens.py 從 tokens.json 產生，不要手改；要改請改 tokens.json 再跑一次。 */", ":root {"] + lines + ["}", "",
       "/* 字級樣式：class=\"t-body\" 這樣用 */"] + [f".t-{t} {{ font: var(--type-{t}); }}" for t in types]
open(os.path.join(D, "tokens.css"), "w", encoding="utf-8").write("\n".join(css) + "\n")

open(os.path.join(D, "tokens.js"), "w", encoding="utf-8").write(
    "/* 由 build_tokens.py 產生，給 guideline.html 用；不要手改 */\nwindow.TOKENS = " + json.dumps(flat, ensure_ascii=False, indent=1) + ";\n")

md_path = os.path.join(D, "design-spec.md")
if os.path.exists(md_path):
    md = open(md_path, encoding="utf-8").read()
    out = ["<!-- tokens:start（這段由 build_tokens.py 自動產生，不要手改） -->"]
    for g, label in GROUP_NAME.items():
        rows = [t for t in flat if t["name"].split(".")[0] == g]
        if not rows:
            continue
        out += ["", f"#### {label}（{g}）", "", "| token | CSS 變數 | 值 | 用在哪 |", "|---|---|---|---|"]
        for t in rows:
            out.append(f"| `{t['name']}` | `{t['css']}` | {pretty(t['value'])} | {t['desc'] or '—'} |")
    out.append("<!-- tokens:end -->")
    md = re.sub(r"<!-- tokens:start.*?<!-- tokens:end -->", "\n".join(out), md, flags=re.S)
    open(md_path, "w", encoding="utf-8").write(md)

print(f"tokens.css：{sum(1 for l in lines if l.strip().startswith('--'))} 個變數、{len(types)} 種字級；tokens.js：{len(flat)} 個 token"
      + ("；design-spec.md 的 token 表已更新" if os.path.exists(md_path) else ""))
