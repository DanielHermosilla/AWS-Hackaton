"""Build an offline gallery from the three traceable collection manifests."""
from pathlib import Path
import hashlib
import html
import json
import re
from PIL import Image

BUNDLE = Path(__file__).resolve().parents[1]
LIB = BUNDLE / "Biblioteca"
THUMBS = LIB / "previews"
THUMBS.mkdir(exist_ok=True)


def plain(value):
    if value is None:
        return ""
    if isinstance(value, (dict, list)):
        return json.dumps(value, ensure_ascii=False)
    return html.unescape(re.sub(r"<[^>]+>", "", str(value)))


def category(kind, has_file):
    if not has_file:
        return "Referencias"
    if "generated" in kind:
        return "Ilustraciones"
    if "photograph" in kind:
        return "Fotografías"
    if "brand" in kind:
        return "Marca"
    if "chart" in kind:
        return "Gráficos"
    return "Producto"


resources = []
files = []
for collection in ("fotografia-transporte", "chile-contexto", "producto"):
    manifest_path = LIB / collection / "manifest.json"
    manifest = json.loads(manifest_path.read_text())
    entries = manifest.get("assets", manifest.get("resources", []))
    by_id = {}
    for entry in entries:
        local = entry.get("file") or entry.get("local_file")
        path = LIB / collection / local if local else None
        if path and not path.is_file():
            raise RuntimeError(f"Missing asset {path}")
        kind = entry.get("kind", "")
        uid = collection + "-" + entry["id"]
        title = (
            entry.get("title_short")
            or entry.get("display_title")
            or entry.get("title")
            or entry.get("alt")
            or entry["id"]
        )
        title = plain(title).removeprefix("File:")
        if uid in by_id:
            item = by_id[uid]
        else:
            item = {
                "id": uid,
                "title": title,
                "category": category(kind, bool(path)),
                "kind": kind,
                "collection": collection,
                "source": entry.get("source_page", ""),
                "author": plain(entry.get("author") or entry.get("creator") or "Proyecto ZMD"),
                "license": plain(entry.get("license") or "Recurso del proyecto; conservar procedencia y atribución"),
                "license_url": entry.get("license_url", ""),
                "use": plain(entry.get("suggested_use") or entry.get("proposed_use") or entry.get("best_use")),
                "limits": plain(entry.get("limitations") or entry.get("truth_label") or entry.get("restrictions")),
                "conditions": plain(entry.get("license_conditions") or entry.get("restrictions")),
                "crop": plain(entry.get("crop_recommendation") or entry.get("composition") or entry.get("crop_guidance")),
                "alt": plain(entry.get("alt_es") or entry.get("alt") or title),
                "version": plain(entry.get("commit") or entry.get("publication_commit") or entry.get("date_photo") or entry.get("photo_date")),
                "run_id": entry.get("run_id"),
                "credit": plain(entry.get("credit")),
                "status": plain(entry.get("status")),
                "archived": bool(re.search(r"superseded|discard|descart|reject|not_use|do_not_use", plain(entry.get("status")), re.I)),
                "original": plain(entry.get("original") or entry.get("source_image_original") or entry.get("direct_url")),
                "manifest": f"{collection}/manifest.json",
                "formats": [],
                "preview": "",
                "dimensions": "",
            }
            by_id[uid] = item
            resources.append(item)
        if not path:
            continue
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        expected = entry.get("sha256")
        if expected and digest != expected:
            raise RuntimeError(f"Hash mismatch: {path}")
        href = path.relative_to(LIB).as_posix()
        item["formats"].append({"label": path.suffix[1:].upper(), "href": href})
        files.append({"file": href, "sha256": digest, "bytes": path.stat().st_size})
        if path.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}:
            with Image.open(path) as image:
                item["dimensions"] = f"{image.width} × {image.height}"
                image.thumbnail((880, 540))
                if image.mode in {"RGBA", "LA", "P"}:
                    rgba = image.convert("RGBA")
                    background = Image.new("RGBA", rgba.size, "#e9ede9")
                    background.alpha_composite(rgba)
                    image = background.convert("RGB")
                else:
                    image = image.convert("RGB")
                preview = THUMBS / (uid + ".jpg")
                image.save(preview, quality=86)
                item["preview"] = preview.relative_to(LIB).as_posix()
        elif not item["preview"]:
            item["preview"] = href
            item["dimensions"] = "Vectorial"

for item in resources:
    if not item["credit"]:
        item["credit"] = f'{item["title"]} — {item["author"]}. {item["license"]}.'
        if item["source"]:
            item["credit"] += " Fuente: " + item["source"]
        if item["license_url"]:
            item["credit"] += " Licencia: " + item["license_url"]

counts = {}
for item in resources:
    counts[item["category"]] = counts.get(item["category"], 0) + 1
catalog = {"resources": resources, "counts": counts, "asset_files": files}
(LIB / "catalogo.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n")

md = [
    "# Biblioteca visual de ZMD",
    "",
    "Abrir [galería offline](INDICE.html). Los archivos maestros se conservan; los previews son copias reducidas.",
    "",
    "Las capturas de `94a4e1d` y los benchmarks publicados en `5d8745e` corresponden a ensayos distintos. Las fotos de contexto y las ilustraciones no son evidencia del producto.",
    "",
    "| Categoría | Recursos |",
    "|---|---:|",
]
md += [f"| {key} | {value} |" for key, value in counts.items()]
md += ["", "Los gráficos con PNG/SVG cuentan como un recurso con dos formatos.", ""]
for item in resources:
    md += [
        f'## {item["title"]}',
        "",
        f'**{item["category"]}** · ID `{item["id"]}` · {item["dimensions"] or "Enlace de referencia"}',
        "**Variante descartada para los decks; conservar solo como historial.**" if item["archived"] else "",
        "",
        " · ".join(f'[{fmt["label"]}]({fmt["href"]})' for fmt in item["formats"])
        or "Referencia sin archivo redistribuido.",
        "",
        f'**Uso:** {item["use"]}',
        "",
        f'**Límite:** {item["limits"]}',
        "",
        f'**Autor / licencia:** {item["author"]} · {item["license"]}',
        "",
        f'**Crédito:** {item["credit"]}',
        "",
        f'**Recorte:** {item["crop"]}',
        "",
        f'[Ficha completa]({item["manifest"]})',
        "",
    ]
(LIB / "CATALOGO.md").write_text("\n".join(md))

template = r"""<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Biblioteca visual · ZMD Mobility</title>
<style>
:root{color-scheme:light;--ink:#19332c;--muted:#55675e;--green:#08795f;--line:#dce5df}
*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#f7f9f7;font:16px/1.5 system-ui,-apple-system,sans-serif}
a{color:var(--green);text-underline-offset:3px}button,input{font:inherit}button,a,input{outline-offset:4px}
header{padding:44px max(24px,6vw) 32px;background:white;border-bottom:1px solid var(--line)}
.brand{font-size:13px;letter-spacing:.12em;font-weight:650;text-transform:uppercase;color:var(--green)}
h1{font-size:clamp(36px,5vw,60px);line-height:1.05;letter-spacing:-.04em;margin:20px 0}
header p{max-width:820px;color:var(--muted);margin:12px 0}nav{display:flex;flex-wrap:wrap;gap:12px 24px;margin-top:25px;font-size:14px}
main{padding:28px max(24px,6vw) 64px}.toolbar{display:flex;gap:20px;justify-content:space-between;flex-wrap:wrap;margin-bottom:20px}
.filters{display:flex;gap:8px;flex-wrap:wrap}.filters button{background:white;border:1px solid var(--line);border-radius:30px;padding:8px 15px;cursor:pointer}
.filters button[aria-pressed=true]{background:var(--ink);color:white;border-color:var(--ink)}
input{min-width:260px;max-width:100%;border:1px solid #b5c6bb;border-radius:10px;padding:9px 13px;background:white}
#count{color:var(--muted);font-size:14px;margin:12px 0 22px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
article{background:white;border:1px solid var(--line);border-radius:16px;overflow:hidden;min-width:0}
.picture{aspect-ratio:1.63;background:#e9ede9;display:flex;align-items:center;justify-content:center;border-bottom:1px solid var(--line)}
.picture img{width:100%;height:100%;object-fit:contain}.picture.generated img,.picture.photo img{object-fit:cover}
.picture.dark{background:#19332c}.picture.empty{padding:30px;color:var(--muted);font-size:15px}
.body{padding:20px}.tag{font-size:11px;letter-spacing:.06em;text-transform:uppercase;font-weight:750;color:var(--green)}
h2{font-size:19px;line-height:1.24;letter-spacing:-.02em;margin:9px 0 12px}.body p{font-size:14px;margin:10px 0;color:var(--muted)}
.small{font-size:12px!important}.links{display:flex;gap:12px;flex-wrap:wrap;font-size:14px;margin-top:18px}
.archived{color:#8a4f0b!important;background:#fff1d9;padding:7px 10px;border-radius:5px}
details{margin-top:17px;border-top:1px solid var(--line);padding-top:13px;font-size:13px}
summary{cursor:pointer;font-weight:650}details p{font-size:12px!important;overflow-wrap:anywhere}
.empty-result{padding:45px;text-align:center;grid-column:1/-1}
footer{border-top:1px solid var(--line);padding:24px max(24px,6vw);color:var(--muted);font-size:13px;background:white}
@media(max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:680px){.grid{grid-template-columns:1fr}header{padding-top:30px}input{width:100%}.toolbar{gap:14px}main{padding-top:20px}}
</style>
<header><div class="brand">ZMD Mobility · Material de trabajo</div><h1>Biblioteca visual</h1>
<p>Recursos para rehacer tres presentaciones: impacto, innovación y demo. Cada archivo conserva su procedencia, uso sugerido y límites.</p>
<p><strong>Antes de insertar:</strong> las fotografías sitúan el contexto, las ilustraciones son conceptuales y las capturas y gráficos pertenecen a ejecuciones identificadas.</p>
<nav><a href="../PROMPT-PARA-LA-SIGUIENTE-LLM.md">Prompt de relevo</a><a href="producto/DIAGNOSTICO-VISUAL.md">Diagnóstico de los decks</a><a href="../RECURSOS-Y-ACCESOS.md">Memoria y skills</a><a href="CATALOGO.md">Catálogo completo</a><a href="../02-Pitches-Anteriores/">Pitches anteriores</a></nav>
</header><main>
<div class="toolbar"><div class="filters" role="group" aria-label="Filtrar por tipo de recurso"></div>
<input id="search" type="search" aria-label="Buscar recursos" placeholder="Buscar: Leaf, mapa, energía…"></div>
<div id="count" role="status"></div><div id="grid" class="grid"></div></main>
<footer>Maestros y licencias conservados. SVG y PNG del mismo gráfico se agrupan; un vector no equivale a un gráfico nativo de PowerPoint. La galería funciona sin internet; los enlaces de fuente pueden requerir conexión.</footer>
<script>
const DATA = __DATA__;
let filter='Todos';
const grid=document.querySelector('#grid'), search=document.querySelector('#search');
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function link(text,href){const a=node('a',text);a.href=href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener noreferrer'}return a}
function para(parent,label,text){if(!text)return;const p=node('p');const b=node('strong',label+' ');p.append(b,document.createTextNode(text));parent.append(p)}
const categories=['Todos',...Object.keys(DATA.counts)];
const filters=document.querySelector('.filters');
for(const name of categories){const b=node('button',name);b.type='button';b.setAttribute('aria-pressed',String(name===filter));b.onclick=()=>{filter=name;for(const x of filters.children)x.setAttribute('aria-pressed',String(x===b));render()};filters.append(b)}
function render(){
grid.replaceChildren();const query=search.value.toLocaleLowerCase('es');
const rows=DATA.resources.filter(r=>(filter==='Todos'||r.category===filter)&&[r.title,r.use,r.limits,r.category,r.author].join(' ').toLocaleLowerCase('es').includes(query));
document.querySelector('#count').textContent=rows.length+' recursos · '+DATA.asset_files.length+' archivos maestros descargados o copiados · '+Object.entries(DATA.counts).map(([k,v])=>v+' '+k.toLowerCase()).join(' / ');
for(const r of rows){
 const card=node('article'), picture=node(r.preview?'a':'div',null,'picture');
 if(r.category==='Fotografías')picture.classList.add('photo');
 if(r.category==='Ilustraciones')picture.classList.add('generated');
 if(/inverse|mint/.test(r.id)&&r.category==='Marca')picture.classList.add('dark');
 if(r.preview){picture.href=r.formats.find(f=>f.label==='PNG')?.href||r.formats[0].href;const image=node('img');image.src=r.preview;image.alt=r.alt;image.loading='lazy';picture.append(image)}
 else{picture.classList.add('empty');picture.textContent='Referencia institucional · consultar la fuente'}
 card.append(picture);const body=node('div',null,'body');body.append(node('div',r.category+' · '+(r.dimensions||'Fuente externa'),'tag'),node('h2',r.title));
 if(r.archived)body.append(node('p','Descartada para los decks · solo historial','archived'));
 body.append(node('p',r.use));const links=node('div',null,'links');
 for(const f of r.formats)links.append(link('Abrir '+f.label,f.href));
 if(r.source&&/^https?:/.test(r.source))links.append(link('Fuente',r.source));
 body.append(links);const details=node('details');details.append(node('summary','Uso, límites y crédito'));
 para(details,'Límites:',r.limits);para(details,'Recorte:',r.crop);para(details,'Versión:',r.version);para(details,'Run:',r.run_id);
 para(details,'Licencia:',r.license);para(details,'Condiciones:',r.conditions);para(details,'Crédito:',r.credit);
 details.append(link('Manifiesto completo',r.manifest));body.append(details);card.append(body);grid.append(card);
}
if(!rows.length)grid.append(node('p','No hay recursos con ese filtro. Prueba otro término.','empty-result'));
}search.addEventListener('input',render);render();
</script></html>"""
data = json.dumps(catalog, ensure_ascii=False).replace("</", "<\\/")
(LIB / "INDICE.html").write_text(template.replace("__DATA__", data))
print(json.dumps({"counts": counts, "resources": len(resources), "files": len(files)}, ensure_ascii=False))
