import fs from 'node:fs/promises';
import path from 'node:path';
import { FileBlob, Presentation, PresentationFile } from '@oai/artifact-tool';
import { finalizePresentation, applyPresentationChartFont } from '/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations/container_tools/artifact_tool_utils.mjs';

const ROOT='/Users/caballero/Documents/AWS-Hackaton';
const C=path.join(ROOT,'.local/final-convergence-20261016/C');
const SKILL='/Users/caballero/.codex/plugins/cache/openai-primary-runtime/presentations/26.1013.11914/skills/presentations';
const PY='/Users/caballero/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3';
process.env.RUNTIME_NODE_MODULES='/Users/caballero/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules';
const P={ink:'#19332C',dark:'#102D25',green:'#08795F',mint:'#8BDFC0',pale:'#EAF5F0',white:'#FFFFFF',grey:'#52655E',line:'#CFDBD5',amber:'#8A5318'};
const FONT='Arial', W=1280,H=720;
const REV=process.env.PITCH_REV||'r1';
const TYPE=process.argv[2]||'A';
const sources={
  case:'https://d78v2swml9yu2.cloudfront.net/api/challenges/c1/download?key=bb-assets-c1-presentation.pptx (diapositivas 5–7). Copia local íntegra y hash en Presentación/FUENTES.md, O04.',
  rules:'https://dxt5re7ypebh7.cloudfront.net/workshops/Breaking_Barriers_ProcesoEvaluacion.pptx (diapositivas 3–4), 15-10-2026. Innovación25, impacto25, factibilidad20, escalabilidad15, presentación y UX15. GenAI AWS excluyente.',
  history:'main@94a4e1d:docs/historical-web-validation.md. Ensayos documentados de la rama histórica integrada, no nueva medición de este pitch. 20/20 entregas, 13,530784 kWh. Dos vehículos, capacidad útil 24 kWh, SoC inicial 60 %, reserva 2,4 kWh, respaldo 0,2 kWh/km. Política estándar, semilla 0, presupuesto del solver 5 s. Ann Arbor. Máximo de entregas probado; óptimo energético exacto no probado.',
  solver:'main@94a4e1d:docs/solver-repair.md. Código v8 integrado. Regresión sintética, semilla de instancia 101, semilla del solver 0, un hilo, 20 s, sin LLM. Casos completos de desarrollo: 0/6 antes y 6/6 después. Holdout clustered, semilla 202: 39/40. Par sintético con llamadas reales Bedrock, 60 s: estándar 62,678266 kWh; adaptativo 62,735580 kWh; 16/16 ambos. Una sola pareja, sin conclusión causal.',
  llm:'main@94a4e1d:docs/solver-repair.md, sección Comparación final con LLM real. Dos consultas AWS Bedrock aplicadas a los 5,555 s y 26,871 s. us.openai.gpt-5.6-luna low, región us-east-1. Primera cobertura a los 1,315 s, antes de la primera respuesta. Inferencia acumulada 9,145 s, solapada con búsqueda. Cambios de etapas terminadas quedan inactivos.',
  model:'Presentación/MODELO-MATEMATICO.md (antecedente9f03027) y código vigente main@94a4e1d:docs/model.md,docs/solver-repair.md,src/ev_routing/route_solver.py,route_resources.py,llm_head.py. Ver formulación y límites por fase.',
  transfer:'main@94a4e1d:docs/historical-web-validation.md,docs/benchmark-evidence.md,docs/main-integration-validation.md. Propuesta de piloto y transferencia, no acuerdo con CASE ni despliegue productivo.',
  fresh:'Ejecución nueva de B, 16-10-2026. Base 94a4e1d9fbaab94756b731661a30afb588a03061. Archivo .local/final-convergence-20261016/B/results/road-competition-execution.json. run_id 6018e0f3-7d95-4ceb-93f2-baa9ba977807. Competition, Ann Arbor, 20 locales y 60 cargadores, dos vehículos, 24 kWh, SoC 60 %, reserva 2,4 kWh, consumo supuesto 0,2 kWh/km, margen 0 %. Estándar, sin AWS, semilla 0, un hilo, presupuesto 10 s. 20/20 entregas, 14,862896927466371 kWh, 74,31448463733186 km. Mínima batería 2,8800273554548754 kWh. Cota energética 12,58485110246041 kWh, gap 15,327064677385824 %, terminación por tiempo. Validación vial y de batería favorable. Solver 10,2188 s; petición /solve 136,0461 s; preparación fría 272,5507 s. Estos intervalos se informan por separado, no como latencia de 10 s de extremo a extremo.',
  literature:'Antecedentes: Desaulniers et al.(2016), doi:10.1287/opre.2016.1535; Ropke & Pisinger(2006),doi:10.1287/trsc.1050.0135; Adriaensen et al.(2022),doi:10.1613/jair.1.13922; Ye et al.(2024),arxiv.org/abs/2402.01145; Zafar & Bayhan(2025),doi:10.1109/CPE-POWERENG63314.2025.11027311. Profundidad de lectura y demás referencias: Presentación/INVESTIGACION-ACADEMICA.md. No se afirma primacía.',
};
let assets={};
try {assets=JSON.parse(await fs.readFile(path.join(C,'assets/manifest.json'),'utf8'));}catch{}
const p=Presentation.create({slideSize:{width:W,height:H}});
const assetNotes=new WeakMap();
let activeNum=0;

function text(s,v,x,y,w,h,size=26,color=P.ink,bold=false,extra={}){
  const z=s.shapes.add({geometry:'textbox',name:v.slice(0,55),position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});
  z.text=v;
  z.text.style={typeface:FONT,fontSize:size,color,bold,autoFit:'none',wrap:'square',verticalAlignment:'top',insets:0,...extra};
  return z;
}
function box(s,x,y,w,h,fill=P.pale,stroke='none',radius=0){
  return s.shapes.add({geometry:'rect',position:{left:x,top:y,width:w,height:h},fill,line:{fill:stroke,width:stroke==='none'?0:1.5},borderRadius:radius});
}
function line(s,x,y,w,h=0,color=P.line,width=1.5){
  return s.shapes.add({geometry:'line',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:color,width,style:'solid'}});
}
function connect(s,a,b,color=P.green,side='right',to='left'){
  return s.shapes.connect(a,b,{kind:'straight',fromSide:side,toSide:to,line:{fill:color,width:2.5,style:'solid'},tail:{type:'triangle',width:'sm',length:'sm'}});
}
function diagramNode(s,label,x,y,w,h,{fill=P.pale,color=P.ink,size=28}={}){
  const b=box(s,x,y,w,h,fill,P.line,0);
  text(s,label,x+16,y+18,w-32,h-28,size,color,true,{alignment:'center',verticalAlignment:'middle'});
  return b;
}
function note(s,txt,src=[]){
  s.speakerNotes.text=`ZMD Mobility, Grupo 13. Pitch ${TYPE}, base de producto 94a4e1d9fbaab94756b731661a30afb588a03061.\n${txt}\n\nFuentes y alcance:\n${src.map(k=>sources[k]||k).join('\n\n')}\n\n${(assetNotes.get(s)||[]).join('\n')}\n\nDuración de trabajo: 5 minutos, modular a 3 y 7. No es duración oficial confirmada.`;
}
function slide(title,{dark=false,backup=false,kicker=null}={}){
  const s=p.slides.add();s.background.fill=dark?P.dark:P.white;
  activeNum++;
  if(backup)s.hidden=true;
  if(kicker)text(s,kicker,64,36,1100,28,18,dark?P.mint:P.green,true);
  if(title)text(s,title,64,kicker?78:58,1140,118,48,dark?P.white:P.ink,true);
  text(s,String(activeNum).padStart(2,'0'),1174,665,42,26,16,dark?P.mint:P.grey,false,{alignment:'right'});
  return s;
}
async function img(s,key,x,y,w,h,fit='contain'){
  const a=assets[key];if(!a?.path)return false;
  const bytes=await fs.readFile(a.path);
  s.images.add({blob:bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),contentType:a.path.endsWith('.jpg')?'image/jpeg':'image/png',alt:a.alt||key,position:{left:x,top:y,width:w,height:h},fit});
  assetNotes.set(s,[...(assetNotes.get(s)||[]),`Captura real: ${a.original}. SHA256 original: ${a.original_sha256}. Recorte: ${JSON.stringify(a.crop)}. run_id: ${a.run_id}. ${a.scope}.`]);
  return true;
}
async function logo(s,dark=false,x=64,y=54,w=250){
  const lp=path.join(ROOT,'.local/memoria-hackaton/11-identidad/zmd-mobility-v1/png',dark?'logo-inverse-1088.png':'logo-1088.png');
  const bytes=await fs.readFile(lp);
  s.images.add({blob:bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),contentType:'image/png',alt:'ZMD Mobility',position:{left:x,top:y,width:w,height:w*64/272},fit:'contain'});
}
function foot(s,v,{dark=false,y=620}={}){
  text(s,v,64,y,1060,50,19,dark?P.mint:P.grey);
}
function columns(s,items,{y=230,gap=50,w=342,x=64,head=30,body=26}={}){
  items.forEach((it,i)=>{const xx=x+i*(w+gap);text(s,it[0],xx,y,w,64,head,P.green,true);text(s,it[1],xx,y+80,w,260,body,P.ink);});
}
function table(s,values,x,y,w,h,widths){
  const tb=s.tables.add({rows:values.length,columns:values[0].length,left:x,top:y,width:w,height:h,values,columnWidths:widths});
  tb.borders.assign({fill:P.line,width:1,style:'solid'});
  for(let r=0;r<values.length;r++) for(let c=0;c<values[0].length;c++){
    const cell=tb.getCell(r,c);cell.fill=r===0?P.dark:(r%2?P.white:P.pale);
    cell.text.style={typeface:FONT,fontSize:r===0?22:23,color:r===0?P.white:P.ink,bold:r===0};
  }
  tb.cells.block({row:0,column:0,rowCount:values.length,columnCount:values[0].length}).assign({margins:{left:14,right:14,top:10,bottom:10},anchor:'center'});
  return tb;
}
function chart(s,type,cfg){
  const ch=s.charts.add(type,{chartFill:P.white,plotAreaFill:P.white,chartLine:{fill:'none',width:0},plotAreaLine:{fill:'none',width:0},...cfg});
  applyPresentationChartFont(ch,{fontFamily:FONT});return ch;
}
async function cover(title,subtitle){
  const s=slide('',{dark:true});
  await logo(s,true,64,54,285);
  text(s,title,64,220,1110,230,68,P.white,true);
  text(s,subtitle,68,493,1075,100,29,P.mint);
  text(s,'Grupo 13   /   AWS Breaking Barriers Chile 2026',68,637,1080,30,20,P.white);
  note(s,'Abrir con la decisión operacional. Presentar al equipo y el desafío, sin asumir clientes o pilotos existentes.',['case','rules']);
}
function engineDiagram(s,{y=240,withLLM=true}={}){
  const a=diagramNode(s,'Datos y\nsupuestos',64,y,215,115);
  const b=diagramNode(s,'Búsqueda\nmatemática',348,y,250,115);
  const c=diagramNode(s,'Comprobación\nindependiente',668,y,250,115);
  const d=diagramNode(s,'Plan\nrevisable',986,y,230,115,{fill:P.dark,color:P.white});
  connect(s,a,b);connect(s,b,c);connect(s,c,d);
  text(s,'Calles, flota,\nconsumo y servicios',64,y+143,215,90,24);
  text(s,TYPE==='A'?'Rutas candidatas\ny cotas del modelo':'BPC + ALNS\n+ búsqueda memética',348,y+143,270,90,24);
  text(s,'Batería, retorno,\nrecargas y entregas',668,y+143,270,90,24);
  text(s,'Mapa, estados\ny exportación',986,y+143,230,90,24);
  if(withLLM){
    const ll=diagramNode(s,'AWS Bedrock\nEstrategia de búsqueda',343, y-152,260,100,{fill:P.dark,color:P.white,size:24});
    connect(s,ll,b,P.green,'bottom','top');
  }
}
function timelineLLM(s,{compact=false}={}){
  text(s,'2 decisiones Bedrock aplicadas',64,210,1130,70,43,P.green,true);
  const yy=324;
  text(s,'Primera propuesta',64,yy,490,60,32,P.ink,true);
  text(s,'Momento del controlador: 5,555 s',64,yy+62,510,44,23,P.grey);
  text(s,'Más columnas y esfuerzo de reparación.\nSolo cambian los controles todavía activos.',64,yy+125,475,140,27);
  text(s,'Respuesta al estancamiento',704,yy,500,82,30,P.ink,true);
  text(s,'Momento del controlador: 26,871 s',704,yy+62,510,44,23,P.grey);
  text(s,'Ajusta pricing, épocas y recombinación.\nEl motor valida cada propuesta.',704,yy+125,480,140,27);
  line(s,625,yy+8,0,240,P.line);
  foot(s,'Ensayo sintético documentado, 16 clientes y 60 s. Dos llamadas reales a AWS. Sin mejora energética en ese par.',{y:612});
}
async function backup(){
  let s=slide('Objetivo y restricciones',{backup:true,kicker:'RESPALDO TÉCNICO'});
  text(s,'1',64,223,85,100,72,P.green,true);
  text(s,'Maximizar entregas',160,230,970,60,38,P.ink,true);
  text(s,'2',64,340,85,100,72,P.green,true);
  text(s,'Minimizar energía, manteniendo esas entregas',160,351,1020,88,36,P.ink,true);
  text(s,'Salida y retorno al depósito. Servicio único. Batería y reserva en cada tramo.\nRecarga parcial en estaciones compatibles. Ventanas y jornada, si se configuran.',64,480,1120,125,27);
  foot(s,'La factibilidad corresponde a los datos y al modelo. Capacidad útil y reserva son supuestos del escenario.');
  note(s,'No mezclar los pesos de la rúbrica con los objetivos del solver. La segunda fase fija el cumplimiento de la primera. El objetivo de energía neta de batería incluye la recarga y batería final. No garantiza consumo real ni ventanas no configuradas.',['case','model']);

  s=slide('Pricing, cotas y gap',{backup:true,kicker:'RESPALDO TÉCNICO'});
  const aa=diagramNode(s,'Maestro\nselecciona rutas',64,207,316,107);
  const bb=diagramNode(s,'Pricing\nbusca otra ruta útil',482,207,316,107);
  const cc=diagramNode(s,'Cortes y branching\nrefuerzan la búsqueda',900,207,316,107,{size:26});
  connect(s,aa,bb);connect(s,bb,cc);
  text(s,'Incumbente',64,369,330,50,30,P.green,true);
  text(s,'Con el cumplimiento fijado,\nuna solución factible aporta\nuna cota superior de energía.',64,422,340,156,25);
  text(s,'Cota global válida',461,369,360,50,30,P.green,true);
  text(s,'El pool restringido por sí solo\nno certifica todas las rutas.',461,422,348,130,25);
  text(s,'Gap energético',879,369,340,50,30,P.green,true);
  text(s,'|U − L| / max(|U|, 10⁻¹⁰)\nMeta configurada: 0,5 %.',879,422,340,130,25);
  foot(s,'Pricing interrumpido no prueba ausencia de columnas. Un gap positivo tolerado no es óptimo exacto.');
  note(s,'ALNS destruye y repara órdenes para producir incumbentes. La población memética combina órdenes y mejora localmente. El sub-SCIP recombina un pool, cuya cota no se traslada al problema global. El pricing usa recursos continuos de batería/tiempo; no hay un máximo artificial H. Puede agotarse en la raíz. Certificados separados para entregas y energía.',['model','solver','literature']);

  s=slide('LLM: mecanismo probado, ventaja pendiente',{backup:true,kicker:'RESPALDO TÉCNICO'});
  table(s,[
    ['Par sintético, 60 s','Estándar','Con Bedrock'],
    ['Entregas','16/16','16/16'],
    ['Energía neta','62,678266 kWh','62,735580 kWh'],
    ['Gap energético','31,036 %','31,099 %'],
    ['Decisiones LLM aplicadas','0','2'],
  ],64,190,1152,318,[536,308,308]);
  text(s,'El LLM observa el progreso y propone JSON autorizado.\nFísica, objetivos, tolerancias y certificados permanecen en el motor.',64,535,1135,90,27);
  foot(s,'Una pareja, sin conclusión general. La cobertura completa ocurrió antes de la primera respuesta.',{y:640});
  note(s,'Par final v8 documentado en solver-repair.md. Misma instancia, semilla 0, un hilo y 60 s. Ejecuciones secuenciales. Inferencia acumulada 9,145 s, solapada con la búsqueda. El adaptativo usó 0,057314 kWh más. No atribuir la reparación de cobertura al LLM. Propuestas tardías o inactivas se registran y no cuentan como cambio efectivo.',['llm','solver']);

  s=slide('Diferenciación y continuidad',{backup:true,kicker:'RESPALDO TÉCNICO'});
  text(s,'Antecedentes',64,205,510,58,33,P.green,true);
  text(s,'BPC para EVRP (2016)\nALNS (2006)\nConfiguración dinámica (2022)\nLLM y ruteo eléctrico (2025)',64,285,520,230,28);
  text(s,'Aporte aplicado de ZMD',674,205,530,58,33,P.green,true);
  text(s,'Control acotado dentro del motor.\nPerfiles de batería y checker independiente.\nInterfaz y archivos trazables para CASE.',674,285,530,230,28);
  line(s,610,216,0,298,P.line);
  foot(s,'Próximo piloto: operador y tarea definidos, referencia comparable, red/energía válidas y responsable de continuidad.');
  note(s,'No se afirma que ZMD inventó BPC, ALNS, configuración ni la primera integración LLM/EVRP. LLM4MIP aporta materiales MIT adaptados con atribución. No hay cliente comercial ni piloto acordado. Transferencia pendiente: custodio de datos y red, responsable de operación, cuenta AWS, costo medido y mantenimiento.',['literature','transfer']);
}
async function buildA(){
  await cover('Entregar y volver\ncon energía','Planificación de flotas eléctricas para el desafío CASE');
  let s=slide('Una decisión útil para CASE');
  text(s,'2',64,206,240,110,84,P.green,true);
  text(s,'Leaf 2013\n60 % de carga inicial',68,318,285,105,28);
  text(s,'20',446,206,275,110,84,P.green,true);
  text(s,'locales\npor atender',450,318,285,105,28);
  text(s,'60',832,206,275,110,84,P.green,true);
  text(s,'cargadores\ncomo opciones',836,318,320,105,28);
  text(s,'Cada entrega debe encajar en una ruta que pueda regresar al depósito.',64,489,1110,104,36,P.ink,true);
  foot(s,'Instancia pública en Ann Arbor, Michigan. CASE es la institución del desafío, sin piloto comercial acreditado.');
  note(s,'CASE desarrolla electromovilidad y propone una decisión de planificación de rutas/recargas. Presentar estos números como instancia pública, nunca población beneficiada ni flota entrevistada. Dos vehículos pueden estar disponibles sin ambos necesitar entregas.',['case','rules']);

  s=slide('Del dato al plan revisable');
  engineDiagram(s,{y:262,withLLM:false});
  text(s,'El operador puede revisar qué se atendió y con qué supuestos.',64,510,1110,80,33,P.ink,true);
  foot(s,'CSV/JSON y edición de ubicaciones. Históricos opcionales, cobertura declarada y consumo supuesto donde falta soporte.');
  note(s,'Las funcionalidades actuales de 94a4e1d incluyen editor, históricos y resumen. Las etapas están implementadas, pero una corrida simple puede terminar antes de ejecutar todos los algoritmos. Si se abre la app, usar solo un resultado real identificado.',['model','history','transfer']);

  s=slide('20 entregas. Rutas comprobadas',{dark:true});
  text(s,'20/20',64,221,550,150,112,P.mint,true);
  text(s,'entregas en el caso público',68,388,525,58,31,P.white,true);
  text(s,'14,863 kWh',68,475,535,65,48,P.white,true);
  text(s,'energía neta estimada del plan',68,546,540,48,25,P.mint);
  if(!(await img(s,'map',660,185,556,413))){
    text(s,'Calles y batería\ncomprobadas',692,228,515,136,42,P.white,true);
    text(s,'Máximo de entregas probado.\nÓptimo energético exacto\nno probado en este ensayo.',692,406,493,150,29,P.mint);
  }
  text(s,'Máximo de entregas probado. Gap de energía: 15,327 %.',660,607,555,49,21,P.mint);
  foot(s,'Ann Arbor. Consumo supuesto 0,2 kWh/km. Estándar, sin AWS. Cierre por tiempo.',{dark:true,y:664});
  note(s,'Ejecución nueva del frente B, con captura y resultado nativo del mismo run_id. Mostrarla como resultado guardado. El consumo es supuesto, no un histórico EV ni una medición en vehículos. La energía no alcanzó el gap objetivo de 0,5 %. La preparación y validación demoraron varios minutos bajo carga, por lo que el pitch no depende de repetirlas en vivo.',['fresh']);

  s=slide('GenAI con una tarea concreta');
  timelineLLM(s);
  note(s,'Cambiar de evidencia deliberadamente: esta diapositiva es otro ensayo sintético, no el caso público anterior. Bedrock sirve al supervisor de búsqueda. Dos decisiones aplicadas acreditan integración funcional. Ninguna cifra demuestra mejora causal.',['llm','solver','rules']);

  s=slide('Medir el beneficio, conservar los límites');
  text(s,'Hoy podemos revisar',64,211,530,64,34,P.green,true);
  text(s,'Entregas y retorno.\nBatería, recarga y consumo estimado.\nEstados, cotas y origen de los datos.',64,304,520,235,29);
  text(s,'El piloto debe medir',682,211,528,64,34,P.green,true);
  text(s,'Tiempo para preparar y revisar un plan.\nErrores que detecta el operador.\nEnergía frente a una referencia equivalente.',682,304,526,235,29);
  line(s,627,226,0,321,P.line);
  foot(s,'Beneficiario propuesto: equipos que planifican flotas eléctricas. Ahorro de CO₂, costos y tiempo operacional aún no medido.');
  note(s,'Impacto social pesa 25 %. La propuesta identifica operador y decisión, pero no existe estudio con usuarios ni resultado ambiental. Presentar el objetivo de facilitar adopción como potencial. No convertir 20 locales en número de personas beneficiadas.',['case','rules','transfer']);

  s=slide('Un piloto que CASE pueda continuar');
  text(s,'Código común,\nentradas reemplazables',64,214,565,175,43,P.green,true);
  text(s,'La demostración usa Ann Arbor.\nOtra flota necesita su propia red,\nconsumo y configuración.',64,414,540,163,29);
  text(s,'01   Escenario y responsable',712,213,490,58,29,P.ink,true);
  text(s,'02   Prueba con operadores',712,328,490,58,29,P.ink,true);
  text(s,'03   Cuenta AWS y costo medido',712,443,490,90,29,P.ink,true);
  foot(s,'Prototipo local. Sin autenticación ni servicio productivo. La escala y los costos requieren medición.');
  note(s,'Hay ensayos documentados de 20/20 y una variante de 25/25 con distinta flota, energía y parámetros. No se comparan como ahorro. La campaña de evidencia está implementada, pero su plan no es un resultado ejecutado. Una propuesta transferible exige datos, red, dependencias y mantenimiento acordado con CASE.',['transfer','history']);

  s=slide('',{dark:true});await logo(s,true,64,48,280);
  text(s,'El siguiente paso:\nprobar una operación\ncon CASE',64,209,1115,250,62,P.white,true);
  text(s,'Validar utilidad con un operador y una referencia comparable.',68,505,1110,78,31,P.mint);
  text(s,'Diego Caballero   Producto y UX\nDaniel Hermosilla y Lucas Zulueta   Optimización y backend',68,621,1098,61,21,P.white);
  note(s,'Petición concreta: validar con CASE una tarea operativa, acordar datos y responsable. Es una propuesta, no una reunión, piloto o convenio ya confirmado. Cerrar a los cinco minutos. Las cuatro diapositivas siguientes son respaldo oculto.',['transfer']);
}

async function buildB(){
  await cover('Buscar buenas rutas.\nSaber qué está probado','Tecnología del planificador eléctrico para CASE');
  let s=slide('La batería se respeta en cada tramo');
  chart(s,'line',{
    position:{left:50,top:205,width:735,height:360},
    categories:['Salida','Tras el tramo 1','Tras el tramo 2'],
    series:[
      {name:'Primero regenerar',values:[6,10,6],smooth:false,line:{fill:P.green,width:4},marker:{symbol:'circle',size:9,fill:P.green}},
      {name:'Primero consumir',values:[6,2,8],smooth:false,line:{fill:'#BC6429',width:4},marker:{symbol:'circle',size:9,fill:'#BC6429'}},
    ],
    lineOptions:{smooth:false},hasLegend:true,legend:{position:'bottom',textStyle:{fontSize:22,fill:P.ink}},
    xAxis:{textStyle:{fontSize:20,fill:P.ink},line:{fill:P.line,width:1}},
    yAxis:{min:0,max:10,majorUnit:2,title:{text:'Batería (kWh)',textStyle:{fontSize:22,fill:P.ink}},textStyle:{fontSize:20,fill:P.ink},majorGridlines:{fill:P.line,width:1}},
  });
  text(s,'Mismo saldo de tramos.\nDistinta batería final.',839,223,365,141,35,P.ink,true);
  text(s,'La saturación y el orden\ncambian la energía efectiva.\nLa reserva se revisa por tramo.',839,407,365,172,27);
  foot(s,'Ejemplo didáctico del modelo. Capacidad 10 kWh, salida 6 kWh, reserva 1 kWh. Consumos [−6,+4] y [+4,−6].');
  note(s,'Ejemplo didáctico, no medición de un vehículo. Al regenerar primero se satura en 10 kWh y acaba en 6 kWh. Al consumir primero baja a 2 kWh y termina en 8 kWh. Ambos recorridos respetan la reserva de 1 kWh. El saldo de tramos es el mismo, pero la energía efectiva cambia.',['model']);

  s=slide('Primero entregas, después energía');
  text(s,'1',64,202,85,107,82,P.green,true);
  text(s,'Cobertura',174,216,458,60,41,P.ink,true);
  text(s,'Buscar el máximo de\nentregas factibles.',174,292,448,110,28);
  text(s,'2',64,430,85,110,82,P.green,true);
  text(s,'Energía',174,442,459,60,41,P.ink,true);
  text(s,'Reducir consumo sin\nperder esas entregas.',174,516,450,110,28);
  await img(s,'map',704,194,510,378);
  text(s,'Ann Arbor: 20/20 entregas comprobadas',704,590,515,55,25,P.green,true);
  foot(s,'Resultado guardado de 94a4e1d. Consumo supuesto. 14,863 kWh, gap energético 15,327 %, cierre por tiempo.',{y:662});
  note(s,'Objetivo lexicográfico, no una suma de puntajes. El arreglo reciente evita que una reparación energética pierda cobertura. El checker vuelve a validar ruta y física. La captura es una ejecución nueva del caso público, no la regresión sintética que aparece más adelante. No se promete óptimo en todas las corridas.',['model','solver','fresh']);

  s=slide('Rutas, heurísticas y cotas');
  engineDiagram(s,{y:287,withLLM:false});
  text(s,'Heurísticas encuentran candidatos. Las cotas delimitan su calidad.',64,186,1135,67,31,P.green,true);
  foot(s,'ALNS y búsqueda memética producen incumbentes. Pricing, cortes y branching sostienen la búsqueda por rutas.',{y:625});
  note(s,'BPC no enumera todas las rutas a priori. El pricing usa duales y recursos para aportar rutas útiles. ALNS destruye/repara, memética combina y mejora, sub-SCIP ensambla pool. El estado de cada etapa es observable, pero un caso fácil puede terminar sin todas.',['model','literature']);

  s=slide('Un supervisor LLM con límites');
  const a=diagramNode(s,'Estado de\nla búsqueda',64,245,260,124);
  const b=diagramNode(s,'AWS Bedrock\npropuesta JSON',437,245,323,124,{fill:P.dark,color:P.white});
  const c=diagramNode(s,'Validación y\naplicación local',876,245,340,124);
  connect(s,a,b);connect(s,b,c);
  text(s,'Observa progreso,\nincumbente y cotas.',64,404,295,94,26);
  text(s,'Elige esfuerzo y\nopciones permitidas.',437,404,323,94,26);
  text(s,'Descarta cambios inválidos,\ntardíos o inactivos.',876,404,340,100,26);
  foot(s,'La IA no cambia física, objetivos, tolerancias ni certificados. El motor mantiene su política válida si AWS falla.');
  note(s,'No genera ni ejecuta código arbitrario. Consulta asíncrona; únicamente hilo del solver toca SCIP. Revisión aplicada versus respuesta recibida son diferentes. Un fallback sin llamada efectiva no acredita por sí solo GenAI.',['llm','model','rules']);

  s=slide('Lo que prueba un resultado');
  text(s,'20/20',64,210,530,125,88,P.green,true);
  text(s,'Máximo de entregas probado',64,342,570,80,34,P.ink,true);
  text(s,'Calles, retorno y batería\npasan la comprobación.',64,451,565,125,30);
  text(s,'15,327 %',733,210,470,109,65,P.green,true);
  text(s,'Gap de energía',735,329,470,64,34,P.ink,true);
  text(s,'Plan: 14,863 kWh\nCota global: 12,585 kWh\nBúsqueda detenida por tiempo',735,430,470,163,27);
  line(s,657,224,0,329,P.line);
  foot(s,'Ejecución guardada en Ann Arbor. Consumo supuesto 0,2 kWh/km, estándar, sin AWS. Energía sin óptimo exacto probado.',{y:625});
  note(s,'El resultado del caso público demuestra cobertura y factibilidad bajo su modelo energético. La segunda fase conserva un incumbente y una cota global válida, sin cerrar el gap objetivo de 0,5 %. La interfaz mantiene esta diferencia para que el operador no confunda plan factible y óptimo. La regresión de construcción de rutas queda en el respaldo 13.',['fresh','model']);

  s=slide('La siguiente prueba debe ser comparable');
  table(s,[['Par sintético, 16 clientes, 60 s','Estándar','Adaptativo'],['Entregas','16/16','16/16'],['Energía','62,678 kWh','62,736 kWh'],['Decisiones AWS','0','2']],64,198,1152,261,[550,301,301]);
  text(s,'El mecanismo funciona. Este par no demuestra ventaja.',64,493,1140,62,34,P.green,true);
  text(s,'La siguiente evaluación compara estándar, reglas locales y LLM\ncon las mismas entradas, presupuesto y múltiples semillas.',64,564,1120,76,27);
  note(s,'La energía del adaptativo es 0,057314 kWh mayor (aproximadamente 0,09 %). No generalizar ventaja ni desventaja a partir de un par. Diseñar la comparación antes de mirar los resultados. Incluir fallos, presupuesto total, costo y generalización. La campaña implementada no equivale a resultados medidos.',['llm','solver','transfer']);

  s=slide('',{dark:true});await logo(s,true,64,48,280);
  text(s,'Innovación que\nse puede auditar',64,222,1110,190,68,P.white,true);
  text(s,'Próximo piloto con CASE: tiempo de tarea, errores y costo.\nOtra flota requiere su red y su modelo de consumo.',68,463,1100,106,31,P.mint);
  text(s,'Mismo motor en 16, 24 y 40 clientes sintéticos. Un caso nuevo quedó en 39/40.',68,583,1100,31,21,P.white);
  text(s,'Diego Caballero   Producto y UX\nDaniel Hermosilla y Lucas Zulueta   Optimización y backend',68,621,1100,61,21,P.white);
  note(s,'No afirmar invención de BPC, ALNS o LLM aplicado a EVRP. Aporte aplicado: perfiles, límites de control, comprobador, interfaz y registros. La transferencia requiere datos y red, modelo energético, operador, cuenta AWS, costos y mantenimiento. La utilidad y el impacto operacional siguen pendientes de piloto.',['literature','case','transfer']);
}

async function buildC(){
  await cover('Del caso al plan\nen una sola herramienta','Una demostración para quien planifica flotas en el desafío CASE');
  let s=slide('Preparar la operación');
  if(!(await img(s,'prepare',500,172,716,448))){
    text(s,'Ubicaciones',64,222,520,72,40,P.green,true);
    text(s,'Depósito, clientes y cargadores.\nCSV o caso público.',64,326,510,130,31);
    text(s,'Configuración',686,222,520,72,40,P.green,true);
    text(s,'Flota, batería y consumo.\nHistórico opcional.',686,326,510,130,31);
  }else{
    text(s,'Caso público\nAnn Arbor',64,207,390,120,43,P.green,true);
    text(s,'2 vehículos\n20 entregas\n60 cargadores',64,374,380,170,32);
  }
  foot(s,'SoC inicial 60 %. Capacidad útil y reserva se declaran como supuestos. El histórico conserva cobertura y respaldo.');
  note(s,'Demo de 35 s: abrir el caso público precargado. Identificar Ann Arbor, 20 clientes, 60 cargadores, dos vehículos y supuestos. Esta ejecución usa consumo supuesto 0,2 kWh/km. La carga de históricos es una capacidad opcional del producto, no la fuente energética de este resultado.',['case','fresh']);

  s=slide('Editar y confirmar el escenario');
  if(!(await img(s,'editor',64,180,755,429))){
    const a=diagramNode(s,'Cambio de\nubicación',64,252,283,128);
    const b=diagramNode(s,'Confirmación\ndel borrador',496,252,284,128);
    const c=diagramNode(s,'Nuevo\ncálculo',933,252,283,128,{fill:P.dark,color:P.white});
    connect(s,a,b);connect(s,b,c);
  }else{
    text(s,'La edición exige\nconfirmar y\nrecalcular',862,240,350,176,36,P.green,true);
    text(s,'El plan anterior deja\nde representar la\nnueva entrada.',862,461,350,133,27);
  }
  foot(s,'Funcionalidad integrada en 94a4e1d. La secuencia de demo debe comprobar el estado vigente del resultado.');
  note(s,'Mostrar el editor sin alterar el resultado preparado. Cancelar el borrador o usar una copia del escenario. Un cambio confirmado invalida la correspondencia del plan anterior. Usar una captura real identificada si la interacción no está verificada para la demo.',['transfer']);

  s=slide('Calcular y revisar el plan');
  if(!(await img(s,'result',470,184,746,407))){
    text(s,'20/20',64,211,550,135,98,P.green,true);
    text(s,'entregas comprobadas',68,379,530,75,32);
    text(s,'14,863 kWh estimados',68,497,600,66,41,P.ink,true);
  }else{
    text(s,'20/20',64,219,350,91,73,P.green,true);
    text(s,'entregas comprobadas',64,324,380,61,28);
    text(s,'14,863 kWh',64,422,380,64,40,P.ink,true);
    text(s,'Gap de energía\n15,327 %',64,514,380,94,29);
  }
  foot(s,'Resultado guardado de 94a4e1d. Ann Arbor. Consumo supuesto 0,2 kWh/km. Estándar, sin AWS. Cierre por tiempo.');
  note(s,'Abrir el resultado real exportado, anunciándolo como ejecución guardada. Esta demostración no depende de repetir preparación y validación, que demoraron varios minutos en el equipo bajo carga. La cifra de 20/20 y 14,862896927 kWh corresponde al run_id de la captura, estándar sin AWS. Máximo de entregas probado; óptimo energético no probado.',['fresh']);

  s=slide('Abrir una ruta y entenderla');
  if(!(await img(s,'route',64,177,848,459))){
    text(s,'Salida',64,213,250,62,37,P.green,true);
    text(s,'Batería inicial',64,297,310,85,29);
    text(s,'Visitas y batería',467,213,400,92,37,P.green,true);
    text(s,'Orden y batería\nen cada parada',467,327,370,117,29);
    text(s,'Retorno',971,213,245,62,37,P.green,true);
    text(s,'Reserva final',971,297,245,100,29);
  }else{
    text(s,'Cada parada\nconserva su\ncontexto',952,234,267,173,34,P.green,true);
    text(s,'Orden de visita,\nbatería y recarga,\nsi existe.',952,464,260,125,26);
  }
  note(s,'Demo de 45 s: abrir un vehículo y una parada del run_id guardado. Mostrar SoC y retorno. Este caso público usa dos rutas activas y ninguna recarga. Para enseñar recarga, usar un caso sintético nativo identificado como otra ejecución. El mapa puede depender de internet; la lista conserva la información.',['model','fresh']);

  s=slide('Ver qué hizo la IA');
  timelineLLM(s,{compact:true});
  note(s,'Ensayo AWS separado, con 16 clientes sintéticos. Presentar su registro documentado o una nueva ejecución identificada. Este no es el caso público de 20 clientes con consumo supuesto. Bedrock ajusta estrategias de búsqueda y conserva la física. Dos decisiones aplicadas acreditan el mecanismo, sin ahorro demostrado.',['llm','solver','rules']);

  s=slide('Compartir un resultado trazable');
  if(!(await img(s,'summary',516,176,700,428))){
    const a=diagramNode(s,'Plan y\nsupuestos',64,235,294,122);
    const b=diagramNode(s,'Resumen\nimprimible',494,235,294,122);
    const c=diagramNode(s,'Resultado\nnativo',922,235,294,122,{fill:P.dark,color:P.white});
    connect(s,a,b);connect(s,b,c);
  }else{
    text(s,'Resumen\npara revisar',64,232,390,132,42,P.green,true);
    text(s,'JSON nativo\npara auditar',64,430,390,129,35);
  }
  foot(s,'Mismo pipeline: variante documentada de 25 entregas, 3 vehículos y otros supuestos. Otra flota necesita su red y energía.');
  note(s,'Mostrar el resumen y la exportación sin imprimir ni enviar a terceros. La exportación vial necesita el GraphML del servidor para reproducirse. Acordar con CASE datos, red, licencias, responsable, cuenta AWS, costo y mantenimiento. La variante documentada de 25 entregas usó tres vehículos y supuestos diferentes; no es comparación energética con el caso original.',['transfer','history']);

  s=slide('',{dark:true});await logo(s,true,64,48,280);
  text(s,'El siguiente paso:\nprobarlo con CASE',64,230,1130,205,65,P.white,true);
  text(s,'Medir cuánto ayuda a preparar, revisar\ny explicar una operación real.',68,480,1090,100,33,P.mint);
  text(s,'Diego Caballero   Producto y UX\nDaniel Hermosilla y Lucas Zulueta   Optimización y backend',68,621,1100,61,21,P.white);
  note(s,'Cerrar a los cinco minutos. No existe medición de usabilidad, tiempo operacional, costo, CO₂ o impacto social. Se propone un piloto con operador y referencia comparable. No prometer despliegue productivo ni atención a flotas de cualquier tamaño.',['case','transfer']);
}

function regressionBackup(){
  const s=slide('Construcción de rutas: regresión comparada',{backup:true,kicker:'RESPALDO TÉCNICO'});
  chart(s,'bar',{
    position:{left:55,top:225,width:747,height:345},categories:['C16','C24','C40','X16','X24','X40'],
    series:[{name:'Antes',values:[15,21,12,11,17,12],fill:'#ADBDB5'},{name:'Reparado',values:[16,24,40,16,24,40],fill:P.green}],
    barOptions:{direction:'column',grouping:'clustered',gapWidth:75},
    hasLegend:true,legend:{position:'bottom',textStyle:{fontSize:22,fill:P.ink}},
    xAxis:{textStyle:{fontSize:20,fill:P.ink},line:{fill:P.line,width:1}},
    yAxis:{min:0,max:40,majorUnit:10,title:{text:'Entregas',textStyle:{fontSize:22,fill:P.ink}},textStyle:{fontSize:19,fill:P.ink},majorGridlines:{fill:P.line,width:1}},
    dataLabels:{showValue:true,position:'outEnd',textStyle:{fontSize:19,fill:P.ink}},
  });
  text(s,'6/6',852,237,350,93,72,P.green,true);
  text(s,'casos completos\nen la regresión',852,342,348,100,28,P.ink,true);
  text(s,'Sin LLM.\nCaso nuevo: 39/40.\nGap de energía > 0,5 %.',852,475,348,139,25);
  foot(s,'Desarrollo sintético, 20 s por caso. C = clustered, X = crossed. Ningún caso cerró el gap objetivo.',{y:637});
  note(s,'Cobertura acumulada: antes 88/160, ahora 160/160. Casos completos: de 0/6 a 6/6. Esta mejora procede de cambios del solver sin LLM. Misma semilla de instancia 101, semilla del solver 0, un hilo y 20 s. Es una comparación de regresión, no una evaluación estadística. En el holdout de semilla 202, clustered obtuvo 39/40 y crossed 40/40. Las pruebas no garantizan éxito universal ni óptimo energético.',['solver']);
}

if(TYPE==='A')await buildA();
else if(TYPE==='B')await buildB();
else if(TYPE==='C')await buildC();
else throw new Error('A,B,C only');
await backup();
if(TYPE==='B')regressionBackup();
const names={A:'Pitch-A-Impacto',B:'Pitch-B-Innovacion',C:'Pitch-C-Demo'};
const stem=names[TYPE];
const buildDir=path.join(C,'build',REV);const renderDir=path.join(C,'renders',`${TYPE}-${REV}`);
await fs.mkdir(buildDir,{recursive:true});await fs.mkdir(renderDir,{recursive:true});
const draft=path.join(buildDir,`${stem}.pptx`);
await(await PresentationFile.exportPptx(p)).save(draft);
await fs.writeFile(path.join(buildDir,`${stem}.json`),JSON.stringify(p.toProto()));
const final=path.join(C,'validated',REV,`${stem}.pptx`);
await fs.mkdir(path.dirname(final),{recursive:true});
const result=await finalizePresentation({
  workspaceDir:C,candidatePath:draft,finalPath:final,
  pythonExecutable:PY,integrityValidatorPath:path.join(SKILL,'container_tools/inspect_presentation_package_integrity.py'),
  layoutValidatorPath:path.join(SKILL,'container_tools/inspect_presentation_layout_geometry.py'),
  layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry','--validate-heading-fit',...(TYPE==='B'?[7,11]:[11]).flatMap(n=>['--require-native-table-slide',String(n)])],
  explicitTotalSlideCount:TYPE==='B'?13:12,requiredNativeTableOwnerSlides:TYPE==='B'?[7,11]:[11],
  requiredNativeChartOwnerSlides:TYPE==='B'?[2,13]:[],
  materializeLiteralChartWorkbooks:TYPE==='B',
  nativeChartTargetApplication:'portable',
  fontPolicy:{basis:'design',families:[FONT]},
  verifyArtifactToolImport:true,
  receiptPath:path.join(buildDir,`${stem}.validation.json`),
});
if(!process.env.SKIP_RENDER){
  const rendered=await PresentationFile.importPptx(await FileBlob.load(final));
  for(const [i,s] of rendered.slides.items.entries()){
    const image=await rendered.export({slide:s,format:'png',scale:1.5});
    await fs.writeFile(path.join(renderDir,`slide-${String(i+1).padStart(2,'0')}.png`),new Uint8Array(await image.arrayBuffer()));
  }
}
console.log(JSON.stringify({final,renderDir,sha256:result.finalSha256,bytes:result.byteCount,slideCount:p.slides.items.length}));
