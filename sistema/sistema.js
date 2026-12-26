'use strict';
const $=q=>document.querySelector(q),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,WA='59162219607',CLAVE='lavolea-2';
const COL={libre:'#4be08a',juega:'#59b8ff',pronto:'#ffd23f',debe:'#ff5a4d'};
const COSAS=[['Agua',8],['Isotónica',15],['Tubo de pelotas',35],['Alquiler de paleta',15],['Cerveza',18],['Hamburguesa',35]];
const el=(t,p={},...h)=>{const e=document.createElement(t);for(const k in p)k=='c'?e.style.setProperty('--c',p[k]):k in e?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...h);return e};
const hs=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),bs=n=>'Bs\u00a0'+n.toLocaleString('es-BO');
const tarifa=(ini,d)=>Math.round((ini>=1080?100:70)*d/60);
// ---------- turnos de ejemplo
const AHORA=20*60+51;
function ejemplo(){let id=1;const R=[],T=(c,ini,d,nom,pag,ped=[])=>{const b={id:id++,c,ini,fin:ini+d,nom,ped,pag:0,medio:''};if(pag){b.pag=total(b);b.medio=pag}R.push(b)};
 const N=['Ale','Majo','Tomi','Caro','Beto','Luci','Fer','Dani','Gabo','Pame','Rami','Nati','Joaco','Vane','Edu'];
 let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let c=0;c<5;c++){let m=480+(c%3)*30;while(m<1140){const d=az()<.6?60:90;if(m+d<=1170&&az()<.62)T(c,m,d,N[Math.floor(az()*N.length)],az()<.5?'QR':'Efectivo',az()<.5?[[Math.floor(az()*4),1+Math.floor(az()*3)]]:[]);m+=d+(az()<.4?30:0)}}
 T(0,1170,90,'Nico','QR',[[0,2]]);T(0,1260,90,'Majo');T(1,1200,90,'Caro',0,[[1,3],[2,1]]);T(1,1290,90,'Rami');T(2,1290,90,'Seba');T(3,1230,90,'Diego','Efectivo',[[3,2]]);T(3,1320,60,'Pame');T(4,1230,60,'Beto',0,[[4,4],[5,2]]);T(4,1320,60,'Tomi');
 return{R,W:[{nom:'Rodrigo',ini:1290},{nom:'Vane',ini:1290},{nom:'Edu',ini:1260}],id}}
const total=b=>tarifa(b.ini,b.fin-b.ini)+b.ped.reduce((s,[i,q])=>s+COSAS[i][1]*q,0),debe=b=>Math.max(0,total(b)-b.pag);
let D;try{D=JSON.parse(localStorage.getItem(CLAVE))}catch{}
if(!D||!Array.isArray(D.R)||!Array.isArray(D.W))D=ejemplo();
const guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch{}};
let t=AHORA,anda=!quieto,sel=null;
const actual=(c,m=t)=>D.R.find(b=>b.c==c&&b.ini<=m&&b.fin>m),sigue=c=>D.R.filter(b=>b.c==c&&b.ini>t).sort((a,b)=>a.ini-b.ini)[0];
const estado=c=>{const b=actual(c);if(!b){const s=sigue(c);return{e:'libre',t:'Libre',s:s?'hasta '+hs(s.ini):'hasta el cierre'}}const f=b.fin-t;return f<=10?{e:'pronto',b,t:f+' min',s:b.nom+(debe(b)?', debe':'')}:debe(b)?{e:'debe',b,t:'Debe',s:`${b.nom}, ${bs(debe(b))}`}:{e:'juega',b,t:f+' min',s:b.nom}};
// ---------- avisos
function avisa(txt,c,...bot){const a=el('div',{className:'av',c},el('p',{textContent:txt}),el('button',{className:'x',textContent:'×','aria-label':'Cerrar aviso',onclick:()=>a.remove()}));bot.forEach(([n,f])=>a.append(el('button',{className:'b v',textContent:n,onclick:()=>{a.remove();f()}})));const z=$('#avisos');z.append(a);while(z.children.length>2)z.firstChild.remove();if(!bot.length)setTimeout(()=>a.remove(),4000)}
const wa=(m,n='')=>window.open(`https://wa.me/${n}?text=${encodeURIComponent(m)}`,'_blank','noopener');
const diez=b=>wa(`¡Hola, ${b.nom}! Quedan ${Math.max(1,b.fin-t)} minutos de tu turno en la cancha ${b.c+1}.${debe(b)?` Te falta pagar ${bs(debe(b))}.`:''} ¡Gracias por venir a La Volea!`);
const libreEn=(c,i,f,no)=>!D.R.some(b=>b.id!=no&&b.c==c&&b.ini<f&&b.fin>i);
// ---------- pantalla
const ETS=[0,1,2,3,4].map(c=>{const b=el('button',{className:'et',onclick:()=>elige(c)},el('span',{className:'g',textContent:c+1}),el('span'),el('i'));$('#et').append(b);return b});
[0,1,2,3,4].forEach(c=>$('#cinta').prepend(el('div',{className:'f',id:'f'+c,style:`top:${c*12.8}px`})));
function cinta(){for(let c=0;c<5;c++){const f=$('#f'+c);f.replaceChildren(...D.R.filter(b=>b.c==c).map(b=>{const i=el('i');i.style.left=(b.ini-480)/9.6+'%';i.style.width=`calc(${(b.fin-b.ini)/9.6}% - 1px)`;if(b.ini<=t&&debe(b))i.style.background=COL.debe;else if(b.ini<=t&&b.fin>t)i.style.background=COL.juega;return i}))}}
let firma='';
function pinta(todo){$('#hh').textContent=hs(t);$('#hora').value=t;$('#hora').setAttribute('aria-valuetext',hs(t));$('#pausa').textContent=anda?'II':'▶';$('#pausa').setAttribute('aria-label',anda?'Parar el reloj':'Hacer correr el reloj');
 const es=ETS.map((b,c)=>{const s=estado(c);b.style.setProperty('--c',COL[s.e]);b.children[1].textContent=s.t;b.children[2].textContent=s.s;b.setAttribute('aria-label',`Cancha ${c+1}: ${s.t}, ${s.s}`);return s});
 $('#lista').replaceChildren(...es.map((s,c)=>el('button',{className:'fila',c:COL[s.e],onclick:()=>elige(c)},el('span',{className:'n g',textContent:c+1}),el('span',{},el('b',{textContent:s.b?s.b.nom:'Libre'}),s.b?`Quedan ${s.b.fin-t} min`:s.s),el('b',{textContent:s.b&&debe(s.b)?bs(debe(s.b)):s.b?'Pagado':''}))));
 document.querySelectorAll('[data-a=espera]').forEach(b=>b.textContent=`Lista de espera (${D.W.length})`);cinta();
 const k=sel==null?'':sel+es[sel].e+(es[sel].b?.id||'');if(todo||k!=firma)hoja();else if(sel!=null&&es[sel].b)$('#queda').textContent=quedan(es[sel].b);firma=k;if(window.mapaEstado)mapaEstado(es.map(s=>s.e))}
const quedan=b=>`${hs(b.ini)} a ${hs(b.fin)}, quedan ${b.fin-t} min`;
function elige(c){sel=c;pinta(true);$('#hoja').scrollTop=0;if(window.enfoca)enfoca()}
function cierra(){const c=sel;sel=null;pinta(true);if(window.enfoca)enfoca();if(c!=null)ETS[c].focus({preventScroll:true})}
function hoja(){const H=$('#hoja');H.classList.toggle('on',sel!=null);if(sel==null)return;const s=estado(sel),b=s.b,y=H.scrollTop;
 const cab=el('div',{className:'cab',c:COL[s.e]},el('span',{className:'n g',textContent:sel+1}),el('div',{},el('h2',{textContent:b?b.nom:'Cancha libre'}),el('p',{id:'queda',textContent:b?quedan(b):s.s[0].toUpperCase()+s.s.slice(1)})),el('button',{className:'x',textContent:'×','aria-label':'Cerrar',onclick:cierra}));
 const h=[cab];
 if(b){const d=debe(b),L=(a,p)=>el('div',{},el('span',{textContent:a}),el('span',{textContent:p}));
  h.push(el('div',{className:'cuenta'},L('Cancha, '+(b.fin-b.ini)+' min',bs(tarifa(b.ini,b.fin-b.ini))),...b.ped.map(([i,q])=>L(`${q} × ${COSAS[i][0]}`,bs(q*COSAS[i][1]))),...(b.pag?[L('Ya pagó'+(b.medio?' ('+b.medio+')':''),'− '+bs(b.pag))]:[]),el('div',{className:'tot'},el('span',{textContent:d?'Falta pagar':'Cuenta pagada'}),el('b',{className:'g',textContent:bs(d)}))));
  if(d)h.push(el('div',{className:'acc'},...['Efectivo','QR'].map(m=>el('button',{className:'b v',textContent:'Cobrar '+m.toLowerCase().replace('qr','QR'),onclick:()=>{b.pag+=d;(b.cob??=[]).push([m,d]);b.medio=m;guarda();pinta(true);avisa(`${b.nom} pagó ${bs(d)} en ${m=='QR'?'QR':'efectivo'}.`,COL.libre)}}))));
  h.push(el('p',{className:'tit',textContent:'Sumar a la cuenta'}),el('div',{className:'suma'},...COSAS.map(([n,p],i)=>el('button',{textContent:`${n}, ${bs(p)}`,onclick:()=>{const e=b.ped.find(x=>x[0]==i);e?e[1]++:b.ped.push([i,1]);guarda();pinta(true)}}))));
  h.push(el('div',{className:'acc'},el('button',{className:'b t todo',textContent:'Avisar cuánto falta por WhatsApp',onclick:()=>diez(b)}),el('button',{className:'b l todo',textContent:'Cancelar este turno',onclick:()=>cancela(b)})));
 }else h.push(nuevo(sel,Math.min(1380,Math.ceil(t/30)*30)));
 const n=D.R.filter(x=>x.c==sel&&x.ini>t).sort((a,z)=>a.ini-z.ini);
 if(n.length)h.push(el('p',{className:'tit',textContent:'Después'}),...n.map(x=>el('div',{className:'fila',c:'#e9d7b5'},el('span',{className:'n g',textContent:sel+1}),el('span',{},el('b',{textContent:x.nom}),`${hs(x.ini)} a ${hs(x.fin)}`),el('button',{className:'b l',textContent:'Cancelar',onclick:()=>cancela(x)}))));
 H.replaceChildren(...h);H.scrollTop=y}
function nuevo(c,ini){const nom=el('input',{type:'text',maxLength:30,autocomplete:'off'}),hi=el('select'),du=el('select'),mal=el('p',{className:'mal',hidden:true,role:'alert'});
 for(let m=Math.floor(t/30)*30;m<=1380;m+=30)if(m>=480)hi.append(new Option(hs(m),m,false,m==ini));[60,90,120].forEach(d=>du.append(new Option(d+' min',d)));
 return el('form',{onsubmit:e=>{e.preventDefault();const n=nom.value.trim(),i=+hi.value,f=i+ +du.value;const er=!n?'Escribí el nombre de quien reserva.':f>1440?'El club cierra a las 24:00.':!libreEn(c,i,f)?'Se cruza con otro turno. Probá otra hora o menos tiempo.':'';mal.textContent=er;mal.hidden=!er;if(er)return;D.R.push({id:D.id++,c,ini:i,fin:f,nom:n,ped:[],pag:0,medio:''});guarda();pinta(true);avisa(`Turno anotado: ${n}, cancha ${c+1}, ${hs(i)}.`,COL.libre)}},el('label',{},'¿A nombre de quién?',nom),el('div',{className:'dos'},el('label',{},'Empieza',hi),el('label',{},'Dura',du)),mal,el('div',{className:'acc'},el('button',{className:'b v todo',textContent:'Anotar turno'})))}
function cancela(b){const i=D.R.indexOf(b);if(i<0)return;D.R.splice(i,1);guarda();pinta(true);
 const w=D.W.filter(w=>w.ini>=b.ini&&w.ini<b.fin&&w.ini+60<=1440&&libreEn(b.c,w.ini,w.ini+60))[0],vuelve=['Deshacer',()=>{if(libreEn(b.c,b.ini,b.fin)){D.R.push(b);guarda();pinta(true)}else avisa('Ya hay otro turno en ese lugar.',COL.debe)}];
 if(w)avisa(`Se liberó la cancha ${b.c+1}. ${w.nom} espera para las ${hs(w.ini)}.`,COL.pronto,['Darle el turno a '+w.nom,()=>{if(!libreEn(b.c,w.ini,w.ini+60))return avisa('Ya hay otro turno en ese lugar.',COL.debe);D.W.splice(D.W.indexOf(w),1);D.R.push({id:D.id++,c:b.c,ini:w.ini,fin:w.ini+60,nom:w.nom,ped:[],pag:0,medio:''});guarda();pinta(true);avisa(`Listo: ${w.nom}, cancha ${b.c+1}, ${hs(w.ini)}.`,COL.libre,['Avisarle por WhatsApp',()=>wa(`¡Hola, ${w.nom}! Se liberó la cancha ${b.c+1} a las ${hs(w.ini)} y es tuya. ¿La confirmás?`)])}],vuelve);
 else avisa(`Turno de ${b.nom} cancelado.`,COL.pronto,vuelve)}
// ---------- caja y espera
const dlg=$('#dlg'),abre=(tit,...h)=>{dlg.replaceChildren(el('div',{className:'dl'},el('header',{},el('h2',{textContent:tit}),el('button',{className:'x',textContent:'×','aria-label':'Cerrar',onclick:()=>dlg.close()})),...h));if(!dlg.open)dlg.showModal()};
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
function cuentas(){let ef=0,qr=0;const v={};D.R.forEach(b=>{let r=b.pag;(b.cob||[]).forEach(([m,n])=>{m=='QR'?qr+=n:ef+=n;r-=n});b.medio=='QR'&&!b.cob?qr+=r:b.primero=='QR'?qr+=r:ef+=r;if(b.ini<=t)b.ped.forEach(([i,q])=>v[i]=(v[i]||0)+q)});const f=D.R.filter(b=>b.ini<=t&&debe(b)),m=Object.entries(v).sort((a,b)=>b[1]-a[1])[0];return{ef,qr,tot:ef+qr,f,falta:f.reduce((s,b)=>s+debe(b),0),n:D.R.filter(b=>b.ini<=t).length,m:m?`${COSAS[m[0]][0]} (${m[1]})`:'Nada todavía'}}
function caja(){const k=cuentas(),L=(a,p)=>el('div',{},el('span',{textContent:a}),el('b',{textContent:p}));
 abre('Caja de hoy',el('b',{className:'g gran',textContent:bs(k.tot)}),el('div',{className:'cuenta'},L('Efectivo',bs(k.ef)),L('QR',bs(k.qr)),L('Turnos jugados o en juego',k.n),L('Lo más vendido',k.m),el('div',{className:'tot'},el('span',{textContent:'Falta cobrar'}),el('b',{className:'g',textContent:bs(k.falta)}))),
 ...k.f.map(b=>el('button',{className:'fila',c:COL.debe,onclick:()=>{dlg.close();t=Math.min(Math.max(t,b.ini),b.fin-1);elige(b.c)}},el('span',{className:'n g',textContent:b.c+1}),el('span',{},el('b',{textContent:b.nom}),`${hs(b.ini)} a ${hs(b.fin)}`),el('b',{textContent:bs(debe(b))}))),
 el('div',{className:'acc'},el('button',{className:'b v todo',textContent:'Mandar el resumen por WhatsApp',onclick:()=>wa(`Caja de La Volea, ${hs(t)}\nTotal: ${bs(k.tot)}\nEfectivo: ${bs(k.ef)}\nQR: ${bs(k.qr)}\nTurnos: ${k.n}\nLo más vendido: ${k.m}\nFalta cobrar: ${bs(k.falta)}${k.f.map(b=>`\n- ${b.nom}, cancha ${b.c+1}: ${bs(debe(b))}`).join('')}\n(muestra con datos inventados)`)}),el('button',{className:'b l',textContent:'Volver al ejemplo',onclick:()=>{D=ejemplo();t=AHORA;sel=null;guarda();dlg.close();pinta(true);enfoca?.()}}),el('button',{className:'b t',textContent:'Quiero este sistema',onclick:()=>wa('¡Hola! Vi la muestra del sistema de La Volea y lo quiero para mi club.',WA)})),
 el('p',{style:'margin-top:12px',textContent:'Es una muestra: lo que anotás se guarda solo en este aparato.'}))}
function espera(){const nom=el('input',{type:'text',maxLength:30,autocomplete:'off'}),h=el('select');for(let m=Math.max(480,Math.ceil(t/30)*30);m<=1380;m+=30)h.append(new Option(hs(m),m));
 abre('Lista de espera',...D.W.slice().sort((a,b)=>a.ini-b.ini).map(w=>{const c=[0,1,2,3,4].find(c=>w.ini>=t&&libreEn(c,w.ini,w.ini+60));return el('div',{className:'fila',c:c==null?'#e9d7b5':COL.libre},el('span',{className:'n g',textContent:c==null?'…':c+1}),el('span',{},el('b',{textContent:w.nom}),`Quiere a las ${hs(w.ini)}. ${w.ini<t?'Ya pasó.':c==null?'Todo lleno.':'Hay lugar.'}`),c==null?el('button',{className:'b l',textContent:'Quitar',onclick:()=>{D.W.splice(D.W.indexOf(w),1);guarda();pinta();espera()}}):el('button',{className:'b v',textContent:'Darle',onclick:()=>{D.W.splice(D.W.indexOf(w),1);D.R.push({id:D.id++,c,ini:w.ini,fin:w.ini+60,nom:w.nom,ped:[],pag:0,medio:''});guarda();pinta(true);espera()}}))}),...(D.W.length?[]:[el('p',{textContent:'Nadie espera. Anotá a quien se quede sin cancha.'})]),
 el('form',{style:'margin-top:14px',onsubmit:e=>{e.preventDefault();const n=nom.value.trim();if(!n||!h.value)return nom.focus();D.W.push({nom:n,ini:+h.value});guarda();pinta();espera()}},el('div',{className:'dos'},el('label',{},'Nombre',nom),el('label',{},'Hora',h)),el('div',{className:'acc'},el('button',{className:'b t todo',textContent:'Anotar en la espera'}))))}
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>b.dataset.a=='caja'?caja():espera());
addEventListener('keydown',e=>{if(e.key=='Escape'&&!dlg.open&&sel!=null)cierra()});
$('#hora').oninput=e=>{t=Math.min(1439,+e.target.value);anda=false;pinta()};$('#pausa').onclick=()=>{anda=!anda;pinta()};
// el reloj de la muestra: un minuto cada tres segundos
const minuto=()=>{if(t>=1439){anda=false;return pinta()}t++;pinta();D.R.filter(b=>b.fin-t==10&&b.ini<t).forEach(b=>avisa(`Faltan 10 minutos en la cancha ${b.c+1}${debe(b)?` y ${b.nom} debe ${bs(debe(b))}`:` (${b.nom})`}.`,COL.pronto,['Avisarle por WhatsApp',()=>diez(b)]))};
setInterval(()=>{if(anda&&!document.hidden&&!dlg.open)minuto()},3000);

// ---------- el club en fotos reales: cada vista tiene su foto y las esquinas de sus canchas (en píxeles de la foto original)
// esquinas: [ancho0 largo0, ancho1 largo0, ancho1 largo1, ancho0 largo1]
const FOTO=window.FOTO||{},VIS={
 nc:{src:'noche-cel.webp',y0:250,w:1798,h:2950,alto:.085,c:[[[533,1040],[533,1397],[1322,1393],[1318,1035]],[[533,1483],[533,1870],[1325,1870],[1322,1478]],[[533,1957],[530,2330],[1328,2325],[1325,1955]],[[928,738],[928,962],[1306,955],[1306,738]],[[524,738],[530,966],[910,962],[908,738]]]},
 dc:{src:'dia-cel.webp',y0:250,w:1798,h:2950,alto:.085,c:[[[318,1165],[318,1632],[1294,1622],[1290,1148]],[[318,1728],[318,2196],[1298,2184],[1294,1716]],[[334,2322],[336,2756],[1302,2748],[1300,2318]],[[800,780],[804,1066],[1284,1060],[1282,776]],[[300,784],[310,1076],[772,1068],[766,780]]]},
 na:{src:'noche.webp',y0:0,w:3200,h:1798,alto:.17,c:[[[1230,825],[1515,733],[1965,1067],[1635,1218]],[[1560,722],[1815,635],[2290,910],[2022,1037]],[[1850,628],[2070,553],[2555,782],[2338,883]],[[935,905],[1155,850],[1325,1030],[1105,1118]],[[1118,1130],[1342,1040],[1565,1268],[1322,1382]]]},
 da:{src:'dia.webp',y0:0,w:3200,h:1798,alto:.17,c:[[[1360,1020],[1790,1018],[1920,1495],[1300,1500]],[[1905,1017],[2242,1015],[2630,1483],[2030,1490]],[[2400,1015],[2722,1010],[3280,1470],[2745,1475]],[[1005,1022],[1240,1022],[1235,1220],[945,1220]],[[895,1225],[1205,1222],[1170,1520],[800,1525]]]}};
// jugadores recortados de una foto real: x en la tira, ancho, alto, pie y altura del cuerpo
const JU=[[0,228,204,172,176,165],[228,248,196,205,172,160],[476,348,284,264,262,250],[824,300,208,206,186,185]];
(()=>{const cv=$('#mapa'),g=cv.getContext('2d',{alpha:false}),ti=new Image();ti.src=FOTO['jug.webp']||'jug.webp';
// de la cancha (0 a 1 de ancho y de largo) a la foto, con la perspectiva real
const persp=([a,b,c,d])=>{const x=a[0]-b[0]+c[0]-d[0],y=a[1]-b[1]+c[1]-d[1],p=b[0]-c[0],q=d[0]-c[0],r=b[1]-c[1],s=d[1]-c[1],k=p*s-q*r,G=(x*s-q*y)/k,H=(p*y-x*r)/k;return(u,v)=>{const w=G*u+H*v+1;return[((b[0]-a[0]+G*b[0])*u+(d[0]-a[0]+H*d[0])*v+a[0])/w,((b[1]-a[1]+G*b[1])*u+(d[1]-a[1]+H*d[1])*v+a[1])/w]}};
for(const v of Object.values(VIS)){v.p=v.c.map(persp);v.k=null}
const trae=v=>{if(!v.im){v.im=new Image();v.im.onload=()=>{v.ok=1;sucio=1;document.body.dataset.listo=1};v.im.src=FOTO[v.src]||v.src}};
let an=1,al=1,dp=1,sucio=1,E=[],es=0,ab=null,ult=0,nn=null,sal=1;
const oscuro=()=>t>=1125?1:0,vista=n=>VIS[(n?'n':'d')+(an>al?'a':'c')];
// adónde tiene que ir la cámara: la cancha elegida, o todas, en el hueco que dejan los paneles
function meta(v){let r=an,a=70,b=$('.dia').offsetTop-6;const H=$('#hoja'),pc=an>=900,ho=an>al;if(pc)r=an-412;else if(sel!=null){if(ho){r=an-H.offsetWidth;b=al}else b=al-H.offsetHeight}
 const P=sel==null?v.c.flat():v.c[sel],X=P.map(p=>Math.min(p[0],v.w)),Y=P.map(p=>p[1]-v.y0),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),m=sel==null?.95:.84;
 let k=Math.min(r*m/(x1-x0),Math.max(90,b-a)*m/(y1-y0));
 let x=r/2-(x0+x1)/2*k,y=(a+b)/2-(y0+y1)/2*k;const by=sel!=null&&!pc&&!ho?b+26:pc||ho?al:b,bx=sel!=null&&!pc&&ho?r+26:pc?r:an;
 const ent=(p,l,f)=>l>=f?Math.min(0,Math.max(f-l,p)):(f-l)/2;return[ent(x,v.w*k,bx),ent(y,v.h*k,by),k]}
window.enfoca=()=>{an=innerWidth;al=innerHeight;sucio=1};
const aj=()=>{enfoca();dp=Math.min(devicePixelRatio||1,an<900?2:1.5);cv.width=an*dp;cv.height=al*dp;for(const v of Object.values(VIS))v.k=null;trae(vista(oscuro()))};addEventListener('resize',aj);
window.mapaEstado=e=>{E=e;sucio=1};
const traza=(v,c)=>{g.beginPath();v.c[c].forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]-v.y0));g.closePath()};
function pintaVista(v,a,s){const[x,y,k]=v.k,ba=quieto?0:Math.sin(s*.35)*3,bb=quieto?0:Math.cos(s*.27)*2.5;v.x=x+ba;v.y=y+bb;
 g.setTransform(dp*k,0,0,dp*k,v.x*dp,v.y*dp);g.globalAlpha=a;const z=7/k;g.drawImage(v.im,-z,-z,v.w+2*z,v.h+2*z);
 // si se llega a ver el borde de la foto, se pierde en lo oscuro
 const bo=(x0,y0,x1,y1)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'#070b0d');q.addColorStop(1,'#070b0d00');g.fillStyle=q;g.fillRect(-z-2/k,-z-2/k,v.w+2*z+4/k,v.h+2*z+4/k)},F=70/k;if(v.x>0)bo(-z,0,F,0);if(v.y>0)bo(0,-z,0,F);if(v.x+v.w*k<an)bo(v.w+z,0,v.w-F,0);if(v.y+v.h*k<al)bo(0,v.h+z,0,v.h-F);
 E.forEach((e,c)=>{const col=COL[e],late=quieto?1:e=='debe'||e=='pronto'?.65+.35*Math.sin(s*4):1,el=sel==c;traza(v,c);g.fillStyle=col;g.globalAlpha=a*(e=='juega'?.05:.2)*late;g.fill();g.strokeStyle=col;g.lineJoin='round';for(const[w,o]of[[13,.16],[7,.3],[el?4:2.6,1]]){g.lineWidth=w/k;g.globalAlpha=a*o*(o==1?1:late);g.stroke()}});
 if(ti.complete&&ti.naturalWidth)E.forEach((e,c)=>{if(e=='libre'||sel!=null&&sel!=c)return;const P=v.p[c],f=c*1.7,so=c>2,N=so?[[0,.5,.2],[2,.5,.8]]:[[0,.28,.32],[1,.74,.17],[2,.72,.7],[3,.26,.85]],q=quieto?.35:s*.55+f,ph=q%1,go=Math.floor(q)%N.length,T=so?[0,1]:[0,2,1,3],pos=N.map(([j,u,l],i)=>[u+(quieto?0:Math.sin(s*1.1+i*2+f)*.11),l+(quieto?0:Math.cos(s*.8+i*1.6+f)*.045)]);
  const esc=l=>{const A=P(0,l),B=P(1,l);return Math.hypot(A[0]-B[0],A[1]-B[1])*(so?1.5:1)};
  // el que está más atrás se dibuja primero
  N.map((n,i)=>[n,P(...pos[i]),i]).sort((A,B)=>A[1][1]-B[1][1]).forEach(([[j,,l],[px,py],i])=>{const[sx,w,h,fx,fy,cu]=JU[v.alto>.1&&j==1?0:j],m=esc(l)*(v.alto*(v.alto>.1?1.05:2.0))/cu,sa=quieto?0:Math.abs(Math.sin(s*5+i*1.3+f))*3*m;py-=v.y0;g.globalAlpha=a;if(j==3){g.globalAlpha=a*.35;g.fillStyle='#000';g.beginPath();g.ellipse(px-22*m,py,62*m,17*m,0,0,7);g.fill();g.globalAlpha=a}g.drawImage(ti,sx,0,w,h,px-fx*m,py-fy*m-sa,w*m,h*m)});
  const A=pos[T[go]],B=pos[T[(go+1)%N.length]],[bx,by]=P(A[0]+(B[0]-A[0])*ph,A[1]+(B[1]-A[1])*ph),r=Math.max(1.7/k,esc(.5)*.011);g.globalAlpha=a;g.fillStyle='#e6ff4a';g.beginPath();g.arc(bx,by-v.y0-Math.sin(ph*Math.PI)*esc(.5)*.16,r,0,7);g.fill()})}
const medio=(v,c,u=.5,l=.5)=>{const[x,y]=v.p[c](u,l),[,,k]=v.k;return[x*k+v.x,(y-v.y0)*k+v.y]};
const activa=()=>{const v=vista(nn>.5);return v.ok&&v.k?v:null};
function cuadro(n){requestAnimationFrame(cuadro);if(document.hidden||dlg.open&&!sucio||n-ult<(an<900?30:15))return;const dt=Math.min(.06,(n-ult)/1000),s=n/1000;ult=n;if(quieto&&!sucio)return;
 const o=oscuro(),q=quieto?1:1-Math.pow(.004,dt);trae(vista(o));if(nn==null||!vista(1-o).ok)nn=o;if(vista(o).ok){nn+=(o-nn)*(quieto?1:1-Math.pow(.05,dt));if(Math.abs(o-nn)<.01)nn=o}
 sucio=0;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#070b0d';g.fillRect(0,0,cv.width,cv.height);
 for(const[v,a]of[[vista(0),1],[vista(1),nn]]){if(!v.ok||!a||v==vista(0)&&nn==1)continue;const m=meta(v);if(!v.k)v.k=quieto?m:[m[0]-an*.09,m[1]-al*.09,m[2]*1.18];else v.k=v.k.map((x,i)=>x+(m[i]-x)*q);pintaVista(v,a,s)}
 const v=activa();if(v)ETS.forEach((e,c)=>{const[x,y]=medio(v,c);e.style.visibility=sel!=null&&an<900||sel==c?'hidden':'visible';e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`})}
const dentro=(P,x,y)=>{let d=false;for(let i=0,j=3;i<4;j=i++){const[a,b]=P[i],[c,e]=P[j];if(b>y!=e>y&&x<(c-a)*(y-b)/(e-b)+a)d=!d}return d};
cv.onpointerdown=e=>ab=[e.clientX,e.clientY];cv.onpointerup=e=>{const v=activa();if(!v||!ab||Math.hypot(e.clientX-ab[0],e.clientY-ab[1])>10)return;const k=v.k[2],x=(e.clientX-v.x)/k,y=(e.clientY-v.y)/k+v.y0,c=v.c.findIndex(P=>dentro(P,x,y));c>=0?elige(c):sel!=null&&cierra()};
window.enP=c=>medio(activa(),c,.5,.86);
aj();requestAnimationFrame(cuadro)})();
pinta(true);
