"""Extrae geometría y perfiles de batería del run 6018e0f3 (94a4e1d) para dibujar mapas nativos."""
import json, math, csv, sys, os, random
H = '/Users/caballero/Documents/AWS-Hackaton/Presentación/Handoff-Rediseño-Visual'
d = json.load(open(f'{H}/Biblioteca/producto/datos/ui-94a-route-geometry-and-steps.json'))
lat0 = 42.28
k = math.cos(math.radians(lat0))
def proj(lat, lon): return (lon * k, -lat)
nodes = d['nodes']
pts = [proj(n['latitude'], n['longitude']) for n in nodes if n['node_type'] != 'junction']
for r in d['routes']:
    pts += [proj(c[1], c[0]) for c in r['geometry']['coordinates']]
xs, ys = [p[0] for p in pts], [p[1] for p in pts]
x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
span = max(x1 - x0, y1 - y0)
def norm(lat, lon):
    x, y = proj(lat, lon)
    return [round((x - x0) / (x1 - x0), 5), round((y - y0) / (y1 - y0), 5)]
aspect = (x1 - x0) / (y1 - y0)
def dp(points, eps):
    if len(points) < 3: return points
    (ax, ay), (bx, by) = points[0], points[-1]
    dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-12
    dmax, idx = 0, 0
    for i in range(1, len(points) - 1):
        px, py = points[i]
        dd = abs(dy * px - dx * py + bx * ay - by * ax) / L
        if dd > dmax: dmax, idx = dd, i
    if dmax > eps:
        return dp(points[:idx + 1], eps)[:-1] + dp(points[idx:], eps)
    return [points[0], points[-1]]
visit_vehicle, visit_order = {}, {}
routes = []
for r in d['routes']:
    line = [norm(c[1], c[0]) for c in r['geometry']['coordinates']]
    far = max(range(len(line)), key=lambda i: (line[i][0]-line[0][0])**2+(line[i][1]-line[0][1])**2)
    simp = dp(line[:far+1], 0.0007)[:-1] + dp(line[far:], 0.0007)
    # battery profile: x = cumulative assumed km (energy / 0.2), y = arrival energy
    prof, cum, deliveries = [], 0.0, []
    for s in r['steps']:
        prof.append([round(cum / 0.2, 3), round(s['arrival_energy_kwh'], 4)])
        if s['delivered_visit_ids']:
            deliveries.append([round(cum / 0.2, 3), round(s['arrival_energy_kwh'], 4), s['delivered_visit_ids'][0]])
        cum += s['energy_kwh'] or 0
    step = max(1, len(prof) // 120)
    prof_s = prof[::step] + [prof[-1]]
    for i, v in enumerate(r['served_visit_ids']):
        visit_vehicle[v] = r['vehicle_id']; visit_order[v] = i + 1
    routes.append({'vehicle_id': r['vehicle_id'], 'points': simp, 'n_raw': len(line), 'distance_km': r['distance_km'],
                   'energy_kwh': r['energy_kwh'], 'served': r['served_visit_ids'], 'profile': prof_s,
                   'deliveries': deliveries, 'min_kwh': min(p[1] for p in prof)})
out = {'run_id': d['run_id'], 'commit': d['commit'], 'scenario': d['scenario'], 'aspect': aspect,
       'base': norm(*[(n['latitude'], n['longitude']) for n in nodes if n['node_type'] == 'base'][0]),
       'visits': [{'id': n['node_id'], 'xy': norm(n['latitude'], n['longitude']), 'vehicle': visit_vehicle.get(n['node_id']),
                   'order': visit_order.get(n['node_id'])} for n in nodes if n['node_type'] == 'visit'],
       'chargers': [norm(n['latitude'], n['longitude']) for n in nodes if n['node_type'] == 'charger'],
       'routes': routes}
random.seed(4)
junc = [norm(n['latitude'], n['longitude']) for n in nodes if n['node_type'] == 'junction']
out['junction_sample'] = random.sample(junc, 900)
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'data', 'run-6018e0f3-map.json'), 'w'))
print('aspect', aspect, [(r['vehicle_id'], len(r['points']), r['n_raw'], r['min_kwh']) for r in routes], len(out['chargers']))
print('chargers in bbox:', sum(1 for c in out['chargers'] if 0 <= c[0] <= 1 and 0 <= c[1] <= 1))
js = os.path.join(os.path.dirname(__file__), '..', 'shared', 'data.js')
open(js, 'w').write('// Generado por tools/prep_data.py desde run 6018e0f3 (main@94a4e1d). No editar a mano.\nwindow.ZMD_RUN = ' + json.dumps(out, separators=(',', ':')) + ';\n')
print('data.js', os.path.getsize(js))
