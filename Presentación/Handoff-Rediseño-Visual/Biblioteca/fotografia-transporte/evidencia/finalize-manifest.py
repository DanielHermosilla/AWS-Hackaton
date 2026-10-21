import pathlib,json,re,html,hashlib
from PIL import Image,ImageDraw
base=pathlib.Path(__file__).resolve().parents[1]
man=json.loads((base/'manifest.json').read_text());raw=json.loads((base/'evidencia/commons-metadata-gpt-selected.json').read_text());logs=json.loads((base/'evidencia/download-log-gpt-selected.json').read_text());existing={a['id'] for a in man['assets']}
notes={
'T11':('Leaf 2013 · Oslo','Nissan Leaf blanco delante del Palacio Real de Oslo, con espacio libre junto a arquitectura.','A / C: vehículo oficial como contexto editorial; gran candidata real para portada.','16:9 preservando vehículo a derecha, título a izquierda sobre zona de menor detalle.','Oslo, Noruega. No es Santiago, Ann Arbor, CASE ni una operación ZMD. No afirmar año por silueta: ficha identifica modelo2013.'),
'T12':('Flota eléctrica · Warwick','Furgonetas blancas eléctricas alineadas en la Universidad de Warwick.','A: coordinación de flota y réplica futura; B: contexto visual de asignación entre vehículos.','16:9 horizontal; conservar la repetición de vehículos para comunicar escala sin una tabla.','Flota ajena a ZMD y a CASE; no son dos Leaf2013. Solo contexto de aplicación potencial, no evidencia de escala probada.'),
'T13':('Reparto eléctrico · TNT','Furgoneta eléctrica naranja de TNT junto a arquitectura moderna.','A: contexto de última milla y operación urbana; variante editorial cálida.','16:9 o 3:2 preservando vehículo completo, evitar titular encima de marca.','Marca comercial visible; no implica cliente, acuerdo ni uso de ZMD. Vehículo distinto del escenario oficial.')}
for p,r in zip(raw['query']['pages'].values(),logs):
 if r['id'] in existing:continue
 ii=p['imageinfo'][0];m=ii['extmetadata'];v=lambda k:html.unescape(re.sub('<[^>]+>','',m.get(k,{}).get('value','')));n=notes[r['id']]
 man['assets'].append({**r,'title_short':n[0],'kind':'photograph_real','status':'seleccionado_contextual','source_page':ii['descriptionurl'],'source_image_original':ii['url'],'author':v('Artist'),'license':v('LicenseShortName'),'license_url':v('LicenseUrl'),'license_conditions':'Conservar autor, fuente y enlace a licencia; indicar recortes/cambios. Mantener licencia compatible en adaptación CC BY-SA.','license_verified_via':'Sugerencia ChatGPT verificada independientemente con API oficial Wikimedia imageinfo.extmetadata','date_consulted':'2026-10-16','date_photo':v('DateTimeOriginal'),'original_resolution':{'width':ii['width'],'height':ii['height']},'format':'JPEG','original_description':v('ImageDescription'),'alt_es':n[1],'suggested_use':n[2],'crop_recommendation':n[3],'limitations':n[4],'derivative_changes':'Resolución 1920 px servida por Wikimedia; no edición local.'})
for a in man['assets']:
 if a['id']=='G01':a['status']='rejected_for_deck';a['title_short']='DESCARTADA para el deck · depósito con cargador';a['suggested_use']='NO INSERTAR EN LOS PITCHES. Conservar solo como historial de dirección de arte. Usar G03, depósito sin recarga.'
for ident,file,title,alt,use,limits in [
('G02','G02-detalle-recarga-conceptual.png','Detalle de recarga · composición original','Cable de carga negro que entra en un vehículo blanco a la derecha; suelo claro libre a la izquierda. Escena generada.','A / B: transición visual hacia oportunidad de recarga, con título nativo en izquierda.','No fotografía ni conector técnicamente validado. No representa Leaf2013, cliente, infraestructura real o piloto.'),
('G03','G03-flota-deposito-sin-recarga-conceptual.png','Dos vehículos listos para salir · depósito sin recarga','Dos vehículos eléctricos compactos estacionados frente a un depósito, sin infraestructura de recarga; espacio negativo a izquierda. Escena generada.','A: portada o cierre preferido. C: apertura contextual antes de la UI real.','Ilustración conceptual generada; no foto de la flota de CASE, ubicación real ni prueba de operaciones. No usar como evidencia técnica del modelo o diseño exacto del Leaf2013.')]:
 p=base/'assets'/file
 if not p.exists() or ident in existing:continue
 w,h=Image.open(p).size
 man['assets'].append({'id':ident,'title_short':title,'kind':'generated_conceptual','status':'selected_with_limits','file':str(p.relative_to(base)),'width':w,'height':h,'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'format':'PNG','author':'Generada mediante ChatGPT con dirección de arte de este agente para el usuario','license':'Salida de IA; no licencia documental ni garantía de exclusividad','source_page':man['chat_generation_url'],'source_image_original':None,'download_method':'Botón Download del visor ChatGPT; copia sin cambios del original descargado','model_visible':'ChatGPT; selector High. Identificador del modelo de imagen no visible.','date_consulted':'2026-10-16','alt_es':alt,'suggested_use':use,'crop_recommendation':'Composición cercana a16:9. Preservar contenido derecho y texto nativo a izquierda; no rasterizar títulos.','limitations':limits,'prompt_file':f'PROMPTS-GENERACION.md#{ident}','review':'Inspección visual del original y verificación de resolución y hash; evaluación final dentro del deck pendiente.'})
man['assets'].sort(key=lambda a:(a['kind']=='generated_conceptual',a['id']))
man['total_asset_bytes']=sum(a.get('bytes',0) for a in man['assets']);man['research_response_saved']='evidencia/chatgpt-investigacion.txt';man['method_limits']='No se dispone de web.run en el subagente; verificación por navegador real y HTTP/API primarios. Un lote adicional API recibió429; se detuvo y una consulta única posterior funcionó, sin elusión.'
(base/'manifest.json').write_text(json.dumps(man,ensure_ascii=False,indent=2))
photo=[a for a in man['assets'] if a['kind']=='photograph_real'];rows=(len(photo)+2)//3
canvas=Image.new('RGB',(1500,350*rows),(242,242,242));dr=ImageDraw.Draw(canvas)
for n,a in enumerate(photo):
 im=Image.open(base/a['file']).convert('RGB');im.thumbnail((480,300));x=(n%3)*500+(500-im.width)//2;y=(n//3)*350;canvas.paste(im,(x,y));dr.text(((n%3)*500+10,y+307),a['id']+' · '+a['title_short'],fill='black')
canvas.save(base/'contacto-transporte.jpg',quality=90)
generated=[a for a in man['assets'] if a['kind']=='generated_conceptual'];canvas=Image.new('RGB',(1200,400*len(generated)),(240,240,240));dr=ImageDraw.Draw(canvas)
for n,a in enumerate(generated):
 im=Image.open(base/a['file']).convert('RGB');im.thumbnail((650,367));canvas.paste(im,(0,400*n));dr.text((670,400*n+50),a['id']+' · '+a['status'],fill='black');dr.text((670,400*n+80),'Conceptual · no evidencia del producto',fill='black')
canvas.save(base/'contacto-generadas.jpg',quality=90)
print(len(man['assets']),man['total_asset_bytes'])
