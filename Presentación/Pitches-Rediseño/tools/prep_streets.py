"""Genera shared/streets.js: capa de calles OSM de Ann Arbor en el espacio normalizado de shared/data.js.

Proyección idéntica a tools/prep_data.py: x = lon·cos(42.28°), y = -lat, normalizado al bbox
(x0, x1, y0, y1) de los nodos no-junction más la geometría de las rutas del run 6018e0f3.

Fuente: OpenStreetMap vía Overpass API (© OpenStreetMap contributors, ODbL). La respuesta cruda
se guarda en tools/raw/ y se reutiliza en ejecuciones posteriores (usa --refresh para volver a descargar).
"""
import json, math, os, sys, time, datetime, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
RAW_DIR = os.path.join(HERE, 'raw')
RAW = os.path.join(RAW_DIR, 'overpass-ann-arbor.json')
META = os.path.join(RAW_DIR, 'overpass-ann-arbor.meta.json')
OUT = os.path.join(HERE, '..', 'shared', 'streets.js')
SRC = '/Users/caballero/Documents/AWS-Hackaton/Presentación/Handoff-Rediseño-Visual/Biblioteca/producto/datos/ui-94a-route-geometry-and-steps.json'
ENDPOINTS = ['https://overpass-api.de/api/interpreter',
             'https://overpass.kumi.systems/api/interpreter',
             'https://overpass.private.coffee/api/interpreter']
ENDPOINT = ENDPOINTS[0]
MARGIN = 0.08
MAX_BYTES = 1_200_000

# --- Proyección: copia exacta de prep_data.py ---
d = json.load(open(SRC))
lat0 = 42.28
k = math.cos(math.radians(lat0))
def proj(lat, lon): return (lon * k, -lat)
pts = [proj(n['latitude'], n['longitude']) for n in d['nodes'] if n['node_type'] != 'junction']
for r in d['routes']:
    pts += [proj(c[1], c[0]) for c in r['geometry']['coordinates']]
xs, ys = [p[0] for p in pts], [p[1] for p in pts]
x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
def norm_xy(x, y): return ((x - x0) / (x1 - x0), (y - y0) / (y1 - y0))

# --- bbox geográfico con margen ---
mx, my = (x1 - x0) * MARGIN, (y1 - y0) * MARGIN
west, east = (x0 - mx) / k, (x1 + mx) / k
north, south = -(y0 - my), -(y1 + my)
HW = 'motorway|trunk|primary|secondary|tertiary|residential|unclassified|motorway_link|trunk_link|primary_link|secondary_link'
query = (f'[out:json][timeout:180];way["highway"~"^({HW})$"]'
         f'({south:.6f},{west:.6f},{north:.6f},{east:.6f});out geom;')

if '--refresh' in sys.argv or not os.path.exists(RAW):
    os.makedirs(RAW_DIR, exist_ok=True)
    print('Descargando de Overpass…', file=sys.stderr)
    body, errors = None, []
    for attempt in range(2):
        for ep in ENDPOINTS:
            try:
                req = urllib.request.Request(ep, data=urllib.parse.urlencode({'data': query}).encode(),
                                             headers={'User-Agent': 'ZMD-Mobility-pitch-prep/1.0'})
                body = urllib.request.urlopen(req, timeout=300).read()
                json.loads(body); ENDPOINT = ep; break
            except Exception as e:
                errors.append(f'{ep}: {e}'); print('  fallo', ep, e, file=sys.stderr); body = None
        if body: break
        time.sleep(5)
    if not body: sys.exit('Overpass no respondió:\n' + '\n'.join(errors))
    open(RAW, 'wb').write(body)
    json.dump({'url': ENDPOINT, 'method': 'POST', 'query': query,
               'bbox_swne': [south, west, north, east], 'margin': MARGIN,
               'downloaded_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
               'bytes': len(body), 'license': 'ODbL 1.0 — © OpenStreetMap contributors'},
              open(META, 'w'), indent=2, ensure_ascii=False)
osm = json.load(open(RAW))
if os.path.exists(META): ENDPOINT = json.load(open(META))['url']
if osm.get('remark'): sys.exit('Respuesta Overpass incompleta: ' + osm['remark'])

CLS = {'motorway': 0, 'trunk': 0, 'motorway_link': 0, 'trunk_link': 0,
       'primary': 1, 'secondary': 1, 'primary_link': 1, 'secondary_link': 1,
       'tertiary': 2}  # el resto (residential, unclassified) → 3

def dp(points, eps):
    """Douglas–Peucker iterativo (evita recursión profunda)."""
    n = len(points)
    if n < 3: return points
    keep = [False] * n; keep[0] = keep[-1] = True
    stack = [(0, n - 1)]
    while stack:
        a, b = stack.pop()
        (ax, ay), (bx, by) = points[a], points[b]
        dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy)
        dmax, idx = 0.0, -1
        for i in range(a + 1, b):
            px, py = points[i]
            dd = (abs(dy * px - dx * py + bx * ay - by * ax) / L) if L > 0 else math.hypot(px - ax, py - ay)
            if dd > dmax: dmax, idx = dd, i
        if dmax > eps:
            keep[idx] = True; stack += [(a, idx), (idx, b)]
    return [p for p, kp in zip(points, keep) if kp]

def length(line): return sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(line, line[1:]))

ways = []
for el in osm['elements']:
    if el.get('type') != 'way' or 'geometry' not in el: continue
    cls = CLS.get(el['tags'].get('highway'), 3)
    line = [norm_xy(*proj(g['lat'], g['lon'])) for g in el['geometry'] if g]
    if len(line) >= 2: ways.append((cls, line))

def build(eps, min_len3):
    lines = []
    for cls, line in ways:
        if cls == 3 and length(line) < min_len3: continue
        s = dp(line, eps)
        q = []
        for x, y in s:
            p = [round(x, 4), round(y, 4)]
            if not q or q[-1] != p: q.append(p)
        if len(q) >= 2: lines.append([cls, q])
    lines.sort(key=lambda l: -l[0])  # residenciales primero; autopistas encima al dibujar en orden
    out = {'attribution': '© OpenStreetMap contributors (ODbL)',
           'source': 'OpenStreetMap vía Overpass API (' + ENDPOINT + ')',
           'classes': {'0': 'motorway/trunk', '1': 'primary/secondary', '2': 'tertiary', '3': 'residential/other'},
           'lines': lines}
    js = ('// Generado por tools/prep_streets.py. No editar a mano. Datos © OpenStreetMap contributors (ODbL).\n'
          'window.ZMD_STREETS = ' + json.dumps(out, separators=(',', ':')) + ';\n')
    return js, lines

# Escalera de ajuste: primero DP fino, luego más agresivo y descartando residenciales cortas.
for eps, min_len3 in [(0.0004, 0.0), (0.0006, 0.0), (0.0008, 0.004), (0.0010, 0.008), (0.0014, 0.012), (0.0020, 0.02)]:
    js, lines = build(eps, min_len3)
    if len(js.encode()) <= MAX_BYTES: break
open(OUT, 'w').write(js)
counts = {c: sum(1 for l in lines if l[0] == c) for c in range(4)}
print(f'eps={eps} min_len_residencial={min_len3} ways_osm={len(ways)} líneas={len(lines)} por_clase={counts} '
      f'puntos={sum(len(l[1]) for l in lines)} bytes={os.path.getsize(OUT)}')
