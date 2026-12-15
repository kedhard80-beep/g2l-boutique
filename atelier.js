// Atelier « Conçois ton bracelet » : configurateur de bracelet en perles sur mesure.
(function(){
const G=()=>window.G2L;
const fr=()=>G().lang()==='fr';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Couleurs de perles : [nom FR, nom EN, couleur]
const COL=[['Blanc nacré','Pearl white','#f3efe6'],['Noir','Black','#222226'],['Rouge','Red','#c62a2a'],['Bordeaux','Burgundy','#7a1f30'],['Rose poudré','Powder pink','#e8b4b2'],['Corail','Coral','#ee7656'],['Orange','Orange','#f0862a'],['Jaune soleil','Sun yellow','#f2c230'],['Vert émeraude','Emerald','#1c8a5b'],['Vert sauge','Sage','#9cb59b'],['Turquoise','Turquoise','#27b0ae'],['Bleu roi','Royal blue','#2150c0'],['Bleu nuit','Midnight blue','#1d2c4c'],['Violet','Purple','#6c3fa2'],['Lavande','Lavender','#b8a5d8'],['Doré','Gold','#c9a24a'],['Argenté','Silver','#b8bcc3'],['Marron','Brown','#7a4b2b'],['Beige','Beige','#d9c4a1'],['Gris perle','Pearl grey','#b3afab']];
// Catalogue réel (atelier-catalogue.json) : perles et breloques en vraies photos
const CAT={perles:[],breloques:[],matieres:{}},PH={};let catOK=false;
const isC=c=>typeof c==='string';const PB=id=>CAT.perles.find(p=>p.id===id);const BR=id=>CAT.breloques.find(p=>p.id===id);
const pn=o=>o?(fr()?o.nom:(o.nom_en||o.nom)):'';const ph=src=>PH[src]||src;
const hexOf=c=>isC(c)?((PB(c)||{}).couleur||'#b9a58a'):(COL[c]||COL[0])[2];
const ckey=c=>/^\d+$/.test(c)?+c:c;
const cn=i=>isC(i)?(PB(i)?pn(PB(i)):i):COL[i]?COL[i][fr()?0:1]:'';
const chName=id=>BR(id)?pn(BR(id)):(CH[id]?lab(CH[id]):id);
function loadCat(cb){if(catOK){cb&&cb();return}fetch('atelier-catalogue.json?v='+(window.G2L_V||'')).then(r=>r.json()).then(j=>{Object.assign(CAT,j);catOK=true;cb&&cb();
 // photos en data URL pour que l'image envoyée à Laetitia les contienne
 [...CAT.perles,...CAT.breloques].forEach(o=>{fetch(o.photo).then(r=>r.blob()).then(b=>new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b)})).then(d=>{PH[o.photo]=d}).catch(()=>{})})}).catch(()=>{})}
const TYPES={simple:['Bracelet simple','Single bracelet'],double:['Double tour','Double wrap'],triple:['Triple tour','Triple wrap'],enfant:['Bracelet enfant','Kids bracelet'],cheville:['Chevillère','Anklet'],rasdecou:['Ras-de-cou','Choker'],collier:['Collier','Necklace'],taille:['Perles de taille','Waist beads'],couple:['Bracelets de couple','Couple bracelets'],boucles:['Boucles d’oreilles','Earrings'],bague:['Bague en perles','Beaded ring'],sac:['Bijou de sac','Bag charm']};
// k : rings (tours), pair (2 bracelets), strand (pendants) ; n : nombre de tours ou de pendants ; mes : ce qu'on mesure
const TM={simple:{k:'rings',n:1,min:12,max:22,def:17,mes:['tour de poignet','wrist size']},double:{k:'rings',n:2,min:12,max:22,def:17,mes:['tour de poignet','wrist size']},triple:{k:'rings',n:3,min:12,max:22,def:17,mes:['tour de poignet','wrist size']},enfant:{k:'rings',n:1,min:10,max:15,def:13,mes:['tour de poignet','wrist size']},cheville:{k:'rings',n:1,min:20,max:28,def:24,mes:['tour de cheville','ankle size']},rasdecou:{k:'rings',n:1,min:30,max:42,def:35,mes:['tour de cou','neck size']},collier:{k:'rings',n:1,min:40,max:70,def:45,mes:['longueur','length']},taille:{k:'rings',n:1,min:60,max:120,def:80,mes:['tour de taille','waist size']},couple:{k:'pair',n:2,min:12,max:22,def:17,mes:['tour de poignet','wrist size']},boucles:{k:'strand',n:2,min:2,max:8,def:4,mes:['longueur de chaque boucle','length of each earring']},bague:{k:'rings',n:1,min:5,max:7.5,def:5.5,mes:['tour de doigt','finger size']},sac:{k:'strand',n:1,min:8,max:20,def:12,mes:['longueur','length']}};
const tm=s=>TM[s.t]||TM.simple;
const FIN={facette:['Facettées brillantes','Faceted, shiny',0],mat:['Mates givrées','Frosted matte',0],pierre:['Pierres naturelles','Natural stones',1500],nacre:['Nacrées','Pearly',500]};
const MOT={uni:['Uni','Plain'],alterne:['Alterné','Alternating'],bandes:['Par bandes','Stripes'],degrade:['Dégradé','Gradient'],centre:['Perle centrale','Centre piece'],aleatoire:['Mélange libre','Free mix']};
const SP={none:['Sans','None'],or:['Dorés','Gold'],argent:['Argentés','Silver']};
const CH={none:['Sans','None'],coeur:['Cœur','Heart'],etoile:['Étoile','Star'],trefle:['Trèfle','Clover'],initiale:['Initiale','Initial']};
const FIL={elastique:['Fil élastique transparent','Clear stretch cord','#e9e4dc',1.6],cire:['Fil ciré (coton)','Waxed cotton cord','#6b4a2e',3.2],nylon:['Fil nylon tressé','Braided nylon thread','#f3efe8',2.2],cable:['Fil câblé acier','Steel beading wire','#a9adb4',1.8],memoire:['Fil à mémoire de forme','Memory wire','#9ea3aa',2]};
const FE={aucun:['Sans fermoir (nœud caché)','No clasp (hidden knot)'],coulissant:['Nœud coulissant ajustable','Adjustable sliding knot'],mousqueton:['Fermoir mousqueton','Lobster clasp'],aimante:['Fermoir aimanté','Magnetic clasp']};
// fermoirs possibles selon le fil
const FEOK={elastique:['aucun'],cire:['coulissant','mousqueton'],nylon:['mousqueton','aimante'],cable:['mousqueton','aimante'],memoire:['aucun']};
const CL=FE;
const INSP=[['Côte d’Ivoire',"Côte d'Ivoire",{c:[6,0,8],m:'bandes'}],['Aurore','Aurora',{c:[4,19,12],m:'aleatoire',f:'facette'}],['Lagon','Lagoon',{c:[10,0],m:'alterne',sp:'argent'}],['Ébène','Ebony',{c:[1,15],m:'centre',f:'mat',sp:'or'}],['Passion','Passion',{c:[2,1],m:'alterne',f:'mat'}],['Soleil','Sunshine',{c:[7,6,2],m:'degrade'}]];
const lab=o=>o[fr()?0:1];
const LS={bois:['Bois naturel','Natural wood'],blanc:['Blanc nacré','Pearly white'],or:['Dorées','Gold']};
const LF={rond:['Rondes','Round'],cube:['Cubes (dés)','Cubes (dice)']};
const DEF={lf:'rond',ls:'bois',dl:'standard',t:'simple',w:17,s:8,f:'facette',c:['oeil-tigre','amethyste'],m:'alterne',sp:'or',ch:'none',n:'',fil:'elastique',fe:'aucun',o:{},r:7};
let S=null,brush=null,fromLink=false;

const enc=s=>btoa(unescape(encodeURIComponent(JSON.stringify(s)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=c=>{try{return JSON.parse(decodeURIComponent(escape(atob(c.replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return null}};
const clean=s=>{const d=Object.assign({},DEF,s||{});d.c=(Array.isArray(d.c)?d.c:[]).map(x=>isC(x)&&/^[a-z0-9-]{1,40}$/.test(x)?x:Number(x)).filter(i=>isC(i)||COL[i]).slice(0,4);if(!d.c.length)d.c=[0];if(!TYPES[d.t])d.t='simple';if(!FIN[d.f])d.f='facette';if(!MOT[d.m])d.m='uni';if(!SP[d.sp])d.sp='none';if(!DL[d.dl])d.dl='standard';if(!LF[d.lf])d.lf='rond';if(d.ch==='trefle')d.ch='fleur-perle';if(d.ch==='initiale'||!/^[a-z0-9-]{1,40}$/.test(d.ch))d.ch='none';if(!LS[d.ls])d.ls='bois';if(d.cl==='coulissant'&&!s.fil){d.fil='cire';d.fe='coulissant'}if(!FIL[d.fil])d.fil='elastique';if(!FEOK[d.fil].includes(d.fe))d.fe=FEOK[d.fil][0];delete d.cl;d.s=[6,8,10].includes(+d.s)?+d.s:8;{const M=TM[d.t];d.w=Math.max(M.min,Math.min(M.max,+d.w||M.def))}if(TM[d.t].k==='strand')d.fe='aucun';d.n=String(d.n||'').toUpperCase().replace(/[^A-ZÀ-ÖØ-Ý0-9♥ ]/g,'').slice(0,10);d.o=d.o&&typeof d.o==='object'?d.o:{};return d};
const store=()=>{try{localStorage.setItem('g2l-atelier',JSON.stringify(S))}catch(e){}};

// Nombre de perles et séquence
function count(s){const M=tm(s);let n=M.k==='strand'?Math.max(3,Math.round(s.w*10/s.s)):s.t==='bague'?Math.max(8,Math.round(s.w*10/s.s)):Math.max(12,Math.round((s.w+1)*10/s.s));const k=s.c?s.c.length:1;if(s.m==='alterne'&&k>1)n=Math.round(n/k)*k;return n}
function rnd(seed){let x=seed*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}}
function seq(s){
 const N=count(s),k=s.c.length,R=rnd(s.r||7),mid=(N-1)/2,nr=tm(s).n,all=[];
 for(let ring=0;ring<nr;ring++){const off=ring*N;
  const beads=[];for(let j=0;j<N;j++){const i=off+j;let ci;const d=Math.abs(j-mid)/(N/2);
   switch(s.m){case'alterne':ci=s.c[j%k];break;case'bandes':ci=s.c[Math.floor(j/3)%k];break;case'degrade':ci=s.c[Math.min(k-1,Math.floor(d*k))];break;case'centre':ci=Math.abs(j-mid)<=1?(s.c[Math.abs(j-mid)<.6&&k>2?2:1]??s.c[0]):s.c[0];break;case'aleatoire':ci=s.c[Math.floor(R()*k)];break;default:ci=s.c[0]}
   if(s.o[i]!=null&&COL[s.o[i]])ci=+s.o[i];beads.push({k:'b',c:ci,i,ring})}
  // lettres du prénom au centre du premier tour
  const L=ring===0?[...s.n]:[];if(L.length){const st=Math.round(mid-(L.length-1)/2);L.forEach((ch,j)=>{if(beads[st+j])beads[st+j]={k:'l',ch,i:off+st+j,ring}})}
  // intercalaires : de part et d'autre du centre et aux quarts
  if(s.sp!=='none'){const half=L.length?Math.ceil(L.length/2)+0.5:1.5;const cut=[mid-half,mid+half,N*0.25-0.5,N*0.75-0.5].map(x=>Math.floor(x)+1);beads.forEach((b,j)=>{if(cut.includes(j))all.push({k:'s',ring});all.push(b)})}else all.push(...beads)}
 return all}
// Tarifs : modifiables dans config.js (bloc « atelier »)
const DL={standard:['Standard','Standard'],rapide:['Rapide','Fast'],express:['Express','Express']};
const TDEF={delai:{standard:{jours:'7 à 10 jours',pct:0},rapide:{jours:'3 à 5 jours',pct:20},express:{jours:'24 à 48 h',pct:50}},base:{simple:1500,double:2500,triple:3500,enfant:1200,cheville:1500,rasdecou:3000,collier:4000,taille:4000,couple:3000,boucles:2000,bague:1500,sac:2000},perle:{facette:80,mat:70,pierre:150,nacre:100},taille:{6:0.8,8:1,10:1.3},couleur:{'Doré':40,'Argenté':40},lettre:150,lettreCube:200,intercalaire:100,breloque:{coeur:1000,etoile:1000,trefle:1000,initiale:1500},fil:{elastique:200,cire:300,nylon:300,cable:500,memoire:700},fermoir:{aucun:0,coulissant:500,mousqueton:600,aimante:1000},motif:{uni:0,alterne:0,bandes:0,degrade:300,centre:200,aleatoire:0},arrondi:100};
function TAR(){const c=(window.G2L_CONFIG&&window.G2L_CONFIG.atelier)||{};const o={};for(const k in TDEF)o[k]=typeof TDEF[k]==='object'?Object.assign({},TDEF[k],c[k]||{}):(c[k]!=null?+c[k]:TDEF[k]);return o}
function breakdown(s){const T=TAR(),f=fr(),it=seq(s),rows=[];const per=(+T.perle[s.f]||0)*(+T.taille[s.s]||1);
 rows.push([lab(TYPES[s.t])+(f?' (montage)':' (making)'),+T.base[s.t]||0]);
 const nb={};it.forEach(b=>{if(b.k==='b')nb[b.c]=(nb[b.c]||0)+1});
 Object.keys(nb).map(ckey).forEach(c=>{if(isC(c)){const p=PB(c);rows.push([`${nb[c]} ${f?'perles':'beads'} ${cn(c).toLowerCase()} (${s.s} mm)`,Math.round(nb[c]*(p?+p.prix:per)*(+T.taille[s.s]||1))]);return}const sup=+T.couleur[COL[c][0]]||0;rows.push([`${nb[c]} ${f?'perles':'beads'} ${cn(+c).toLowerCase()} (${s.s} mm, ${lab(FIN[s.f]).toLowerCase()})`,Math.round(nb[c]*(per+sup))])});
 const nl=it.filter(b=>b.k==='l').length;if(nl)rows.push([`${nl} ${f?'perles-lettres':'letter beads'} ${lab(LF[s.lf]).toLowerCase()}`,nl*(s.lf==='cube'?(+T.lettreCube||+T.lettre):+T.lettre)]);
 const ns=it.filter(b=>b.k==='s').length;if(ns)rows.push([`${ns} ${f?'intercalaires':'spacers'} ${lab(SP[s.sp]).toLowerCase()}`,ns*T.intercalaire]);
 if(s.ch!=='none'){const q=tm(s).k==='rings'?1:tm(s).n;rows.push([(q>1?q+' ':'')+(f?(q>1?'breloques ':'Breloque '):(q>1?'charms ':'Charm '))+chName(s.ch).toLowerCase(),q*(BR(s.ch)?+BR(s.ch).prix:(+T.breloque[s.ch]||0))])}
 rows.push([lab(FIL[s.fil]),(+T.fil[s.fil]||0)*tm(s).n]);if(+T.fermoir[s.fe])rows.push([lab(FE[s.fe]),+T.fermoir[s.fe]]);
 if(+T.motif[s.m])rows.push([(f?'Motif ':'Pattern ')+lab(MOT[s.m]).toLowerCase(),+T.motif[s.m]]);
 const D=T.delai[s.dl]||{};const pc=+D.pct||0;if(pc){const sub=rows.reduce((a,r)=>a+r[1],0);rows.push([`${f?'Délai':'Lead time'} ${lab(DL[s.dl]).toLowerCase()} (${D.jours||''}) +${pc} %`,Math.round(sub*pc/100)])}
 return rows.filter(r=>r[1]>0)}
function price(s){const T=TAR();const sum=breakdown(s).reduce((a,r)=>a+r[1],0);const ar=Math.max(1,T.arrondi||1);return Math.ceil(sum/ar)*ar}

// Couleurs utilitaires
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(h,t,a)=>{const c=hx(h),d=hx(t);return'#'+c.map((v,i)=>Math.round(v+(d[i]-v)*a).toString(16).padStart(2,'0')).join('')};
function grad(ci,f){const b=COL[ci][2],id=`g${ci}${f}`;
 const st=f==='mat'?[[0,mix(b,'#ffffff',.28)],[.55,b],[1,mix(b,'#000000',.18)]]:f==='nacre'?[[0,'#ffffff'],[.3,mix(b,'#ffffff',.45)],[.75,b],[1,mix(b,'#000000',.22)]]:[[0,mix(b,'#ffffff',.6)],[.35,mix(b,'#ffffff',.12)],[.7,b],[1,mix(b,'#000000',.4)]];
 return `<radialGradient id="${id}" cx="35%" cy="30%" r="75%">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`}

// Dessin SVG du bracelet (vue de dessus)
const TEX={};const texSrc=f=>TEX[f]||('img/perles/'+f+'.png');
function loadTex(cb){let n=0;const K=Object.keys(FIN).concat('bois'),N=K.length;K.forEach(f=>{if(TEX[f]){if(++n===N)cb&&cb();return}fetch('img/perles/'+f+'.png').then(r=>r.blob()).then(b=>new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.readAsDataURL(b)})).then(d=>{TEX[f]=d}).catch(()=>{}).finally(()=>{if(++n===N)cb&&cb()})})}
// Relief réaliste : ombre portée sur l'établi, ombrage sphérique, reflet de lumière
const REAL=`<linearGradient id="cubeL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#2a1808" stop-opacity=".35"/></linearGradient><filter id="dsh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="1.4" dy="2.2" stdDeviation="1.3" flood-color="#2b1a0c" flood-opacity=".5"/></filter><filter id="bl1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="bl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".7"/></filter><radialGradient id="shd" cx="38%" cy="32%" r="72%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#1a0f05" stop-opacity=".28"/><stop offset="1" stop-color="#1a0f05" stop-opacity=".55"/></radialGradient><radialGradient id="rim" cx="70%" cy="78%" r="40%"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
function under(x,y,r){return `<ellipse cx="${(x+r*.28).toFixed(1)}" cy="${(y+r*.38).toFixed(1)}" rx="${(r*.98).toFixed(1)}" ry="${(r*.9).toFixed(1)}" fill="#2b1a0c" opacity=".38" filter="url(#bl1)"/><ellipse cx="${(x+r*.1).toFixed(1)}" cy="${(y+r*.16).toFixed(1)}" rx="${(r*.9).toFixed(1)}" ry="${(r*.86).toFixed(1)}" fill="#1c1008" opacity=".45" filter="url(#bl2)"/>`}
function over(x,y,r,f){const k=f==='mat'||f==='bois'?.45:f==='pierre'?.7:1;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.97).toFixed(1)}" fill="url(#shd)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.97).toFixed(1)}" fill="url(#rim)"/><ellipse cx="${(x-r*.36).toFixed(1)}" cy="${(y-r*.42).toFixed(1)}" rx="${(r*(f==='mat'||f==='bois'?.34:.22)).toFixed(1)}" ry="${(r*(f==='mat'||f==='bois'?.24:.14)).toFixed(1)}" transform="rotate(-35 ${(x-r*.36).toFixed(1)} ${(y-r*.42).toFixed(1)})" fill="#fff" opacity="${(.85*k).toFixed(2)}" filter="url(#bl2)"/>`}
function t_hook(M,x,top,s){return s.t==='sac'?`<g filter="url(#dsh)"><circle cx="${x}" cy="${top}" r="13" fill="none" stroke="url(#gold)" stroke-width="2.6"/><ellipse cx="${x}" cy="${top+18}" rx="3.2" ry="5" fill="none" stroke="url(#gold)" stroke-width="2"/></g>`:`<g filter="url(#dsh)"><path d="M${x} ${top+14} V${top+4} C${x} ${top-10} ${x+16} ${top-10} ${x+16} ${top+2} C${x+16} ${top+12} ${x+12} ${top+18} ${x+8} ${top+24}" fill="none" stroke="url(#gold)" stroke-width="2"/><circle cx="${x}" cy="${top+15}" r="2.6" fill="url(#gold)"/></g>`}
function svg(s,opt={}){
 const items=seq(s),M=tm(s);const W=opt.size||400,C=W/2;
 const groups=Array.from({length:M.n},(_,q)=>items.filter(b=>b.ring===q));
 const RAD=[[.68],[.66,.46],[.68,.53,.38]][M.k==='rings'?M.n-1:0],CAP=[.12,.088,.07][M.k==='rings'?M.n-1:0];
 const rings=M.k==='rings'?groups.map((g,q)=>({g,cx:C,cy:C,R:C*RAD[q],cap:C*CAP,clasp:q===0,charm:q===0})):M.k==='pair'?groups.map((g,q)=>({g,cx:q?C*1.5:C*.5,cy:C,R:C*.4,cap:C*.085,clasp:true,charm:true})):[];
 const used=new Set();items.forEach(b=>b.k==='b'&&!isC(b.c)&&used.add(b.c));
 let defs=REAL+[...used].map(c=>grad(c,s.f)).join('')+`<radialGradient id="goldR" cx="38%" cy="32%" r="80%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#e3be62"/><stop offset=".75" stop-color="#b8892f"/><stop offset="1" stop-color="#7d5c1c"/></radialGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a6"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#8f6d24"/></linearGradient><linearGradient id="silv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9bdc4"/><stop offset="1" stop-color="#7d828a"/></linearGradient><filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter><pattern id="speck" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".9" fill="#000" opacity=".22"/><circle cx="6.5" cy="7" r=".7" fill="#fff" opacity=".35"/><circle cx="7" cy="2" r=".5" fill="#000" opacity=".18"/></pattern>`;
 let body='',n=0,maxY=0;
 const put=(b,x,y,r,deg,dl)=>{
   if(b.k==='b'&&isC(b.c)){const p=PB(b.c);body+=`<g class="bd" data-i="${b.i}" ${dl}>${under(x,y,r)}${p?`<image href="${ph(p.photo)}" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${(2*r).toFixed(1)}" height="${(2*r).toFixed(1)}"/>`:`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${hexOf(b.c)}"/>`}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.97).toFixed(1)}" fill="url(#shd)" opacity=".6"/></g>`}
   else if(b.k==='b'){const X=x.toFixed(1),Y=y.toFixed(1),rr=r.toFixed(1),d=(2*r).toFixed(1);body+=`<g class="bd" data-i="${b.i}" ${dl}>${under(x,y,r)}<g style="isolation:isolate"><circle cx="${X}" cy="${Y}" r="${(r*.97).toFixed(1)}" fill="${COL[b.c][2]}"/><image href="${texSrc(s.f)}" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${d}" height="${d}" transform="rotate(${s.f==='facette'?(b.i*47)%360:s.f==='pierre'?((b.i*37)%50)-25:0} ${X} ${Y})" style="mix-blend-mode:hard-light"/></g>${over(x,y,r,s.f)}</g>`}
   else if(b.k==='l'&&s.lf==='cube'){const X=x.toFixed(1),Y=y.toFixed(1),L=s.ls,z=r*1.78,h=z/2,rx=(z*.16).toFixed(1),id='cq'+b.i,X0=(x-h).toFixed(1),Y0=(y-h).toFixed(1),Z=z.toFixed(1);const fill=L==='bois'?`<image href="${texSrc('bois')}" x="${(x-z*.7).toFixed(1)}" y="${(y-z*.7).toFixed(1)}" width="${(z*1.4).toFixed(1)}" height="${(z*1.4).toFixed(1)}" preserveAspectRatio="xMidYMid slice"/>`:`<rect x="${X0}" y="${Y0}" width="${Z}" height="${Z}" fill="${L==='or'?'#c99b3c':'#f3efe7'}"/><image href="${texSrc('mat')}" x="${(x-z*.7).toFixed(1)}" y="${(y-z*.7).toFixed(1)}" width="${(z*1.4).toFixed(1)}" height="${(z*1.4).toFixed(1)}" style="mix-blend-mode:hard-light" opacity="${L==='or'?1:.6}"/>`;const ink=L==='bois'?'#3a200c':L==='or'?'#4d3208':'#1b1815',fs=(z*.6).toFixed(1),ty=(y+z*.21).toFixed(1);
    body+=`<g class="bd" data-i="${b.i}" ${dl}><g transform="rotate(${(deg-90).toFixed(1)} ${X} ${Y})"><rect x="${(x-h+z*.12).toFixed(1)}" y="${(y-h+z*.16).toFixed(1)}" width="${Z}" height="${Z}" rx="${rx}" fill="#24150a" opacity=".42" filter="url(#bl1)"/><clipPath id="${id}"><rect x="${X0}" y="${Y0}" width="${Z}" height="${Z}" rx="${rx}"/></clipPath><g clip-path="url(#${id})" style="isolation:isolate">${fill}<rect x="${X0}" y="${Y0}" width="${Z}" height="${Z}" fill="url(#cubeL)"/></g><rect x="${X0}" y="${Y0}" width="${Z}" height="${Z}" rx="${rx}" fill="none" stroke="rgba(60,40,20,.28)" stroke-width=".6"/><g font-family="Jost,Arial,sans-serif" font-weight="700" font-size="${fs}" text-anchor="middle"><text x="${X}" y="${(+ty+.7).toFixed(1)}" fill="#fff" opacity="${L==='bois'?.35:.5}">${esc(b.ch)}</text><text x="${X}" y="${ty}" fill="${ink}" opacity="${L==='bois'?.82:.92}">${esc(b.ch)}</text></g></g></g>`}
   else if(b.k==='l'){const X=x.toFixed(1),Y=y.toFixed(1),d=(2*r).toFixed(1),L=s.ls;const base=L==='bois'?`<image href="${texSrc('bois')}" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${d}" height="${d}" transform="rotate(${(b.i*53)%360} ${X} ${Y})"/>`:`<g style="isolation:isolate"><circle cx="${X}" cy="${Y}" r="${(r*.97).toFixed(1)}" fill="${L==='or'?'#c99b3c':'#f1ece2'}"/><image href="${texSrc(L==='or'?'facette':'nacre')}" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${d}" height="${d}" style="mix-blend-mode:hard-light"/></g>`;const ink=L==='bois'?'#3a200c':L==='or'?'#4d3208':'#1b1815',fs=(r*1.05).toFixed(1),ty=(y+r*.37).toFixed(1);body+=`<g class="bd" data-i="${b.i}" ${dl}>${under(x,y,r)}${base}${over(x,y,r,L==='bois'?'bois':L==='or'?'facette':'nacre')}<g transform="rotate(${(deg-90).toFixed(1)} ${X} ${Y})" font-family="Jost,Arial,sans-serif" font-weight="700" font-size="${fs}" text-anchor="middle"><text x="${X}" y="${(+ty+.7).toFixed(1)}" fill="#fff" opacity="${L==='bois'?.35:.5}">${esc(b.ch)}</text><text x="${X}" y="${ty}" fill="${ink}" opacity="${L==='bois'?.82:.92}">${esc(b.ch)}</text></g></g>`}
   else{const g=s.sp==='or'?'gold':'silv';body+=`<g ${dl} class="bd" filter="url(#dsh)"><g transform="rotate(${deg.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"><rect x="${(x-r*.2).toFixed(1)}" y="${(y-r*.78).toFixed(1)}" width="${(r*.4).toFixed(1)}" height="${(r*1.56).toFixed(1)}" rx="${(r*.16).toFixed(1)}" fill="url(#${g})"/>${[-.45,0,.45].map(q=>`<circle cx="${x.toFixed(1)}" cy="${(y+q*r).toFixed(1)}" r="${(r*.11).toFixed(1)}" fill="#fff" opacity=".95" filter="url(#bl2)"/><circle cx="${x.toFixed(1)}" cy="${(y+q*r).toFixed(1)}" r="${(r*.05).toFixed(1)}" fill="#fff"/>`).join('')}</g></g>`}
 };
 rings.forEach((RG,ri)=>{const ring=RG.g,R=RG.R,cx0=RG.cx,cy0=RG.cy;const gap=(RG.clasp&&s.fe!=='aucun')?1.3:0;const bu=ring.reduce((a,b)=>a+(b.k==='s'?.38:1),0);const units=bu+gap;const step=2*Math.PI/units;const r=Math.min(R*step/2*0.93,RG.cap);
  let a=Math.PI/2+(bu/2)*step-(ring[0]&&ring[0].k==='s'?.19:.5)*step;
  const fc=FIL[s.fil];body+=s.fil==='elastique'?`<circle cx="${cx0}" cy="${cy0}" r="${R}" fill="none" stroke="#bfb7ab" stroke-opacity=".55" stroke-width="${fc[3]}"/>`:s.fil==='nylon'?`<circle cx="${cx0}" cy="${cy0}" r="${R}" fill="none" stroke="#d8d1c6" stroke-width="${fc[3]}" stroke-dasharray="2 1.2"/>`:s.fil==='cable'?`<circle cx="${cx0}" cy="${cy0}" r="${R}" fill="none" stroke="url(#silv)" stroke-width="${fc[3]}"/>`:s.fil==='memoire'?`<circle cx="${cx0}" cy="${cy0}" r="${R}" fill="none" stroke="url(#silv)" stroke-width="${fc[3]}"/><circle cx="${cx0}" cy="${cy0}" r="${R+3}" fill="none" stroke="url(#silv)" stroke-width="1.4" stroke-dasharray="40 300"/>`:`<circle cx="${cx0}" cy="${cy0}" r="${R}" fill="none" stroke="${fc[2]}" stroke-width="${fc[3]}"/>`;
  ring.forEach((b,j)=>{const u=b.k==='s'?.38:1;if(j>0){const pu=ring[j-1].k==='s'?.38:1;a-=(pu/2+u/2)*step}const x=cx0+R*Math.cos(a),y=cy0+R*Math.sin(a),deg=a*180/Math.PI;const dl=opt.anim?`style="animation-delay:${(n++)*12}ms"`:'';
   put(b,x,y,r,deg,dl);
  });
  if(RG.charm&&s.ch!=='none'&&BR(s.ch)){const o=BR(s.ch),cx=cx0,k=Math.max(C*0.24,Math.min(r*3.4,C*0.28)),hh=k*(+o.ratio||1),top=cy0+R+r*0.62,y0=top+k*0.2;
   body+=`<g class="charm"><ellipse cx="${cx}" cy="${(top+k*.08).toFixed(1)}" rx="${(k*.11).toFixed(1)}" ry="${(k*.16).toFixed(1)}" fill="none" stroke="url(#gold)" stroke-width="1.8" filter="url(#dsh)"/><image href="${ph(o.photo)}" x="${(cx-k/2).toFixed(1)}" y="${y0.toFixed(1)}" width="${k.toFixed(1)}" height="${hh.toFixed(1)}" filter="url(#dsh)"/></g>`;maxY=Math.max(maxY,y0+hh+4)}
 });
 if(M.k==='strand'){groups.forEach((g,q)=>{const x0=M.n===2?(q?C*1.36:C*.64):C,top=C*.2;const avail=W*.62;const bu=g.reduce((a,b)=>a+(b.k==='s'?.38:1),0);const r=Math.min(C*.075,avail/(2*bu));
  // crochet d'oreille ou anneau porte-clés, en métal doré
  body+=t_hook(M,x0,top,s);let y=top+(s.t==='sac'?34:26);body+=`<path d="M${x0} ${top+(s.t==='sac'?26:14)} V${(y+bu*2*r).toFixed(1)}" stroke="${FIL[s.fil][2]}" stroke-width="1.2" opacity=".8"/>`;
  g.forEach((b,j)=>{const u=b.k==='s'?.38:1;y+=u*r;const dl=opt.anim?`style="animation-delay:${(n++)*12}ms"`:'';put(b,x0,y,r,90,dl);y+=u*r});
  if(s.ch!=='none'&&BR(s.ch)){const o=BR(s.ch),k=Math.max(C*.2,r*3),hh=k*(+o.ratio||1);body+=`<image href="${ph(o.photo)}" x="${(x0-k/2).toFixed(1)}" y="${(y+2).toFixed(1)}" width="${k.toFixed(1)}" height="${hh.toFixed(1)}" filter="url(#dsh)"/>`;y+=hh+2}
  maxY=Math.max(maxY,y+4)})}
 rings.filter(RG=>RG.clasp).forEach(RG=>{const R=RG.R,y0=RG.cy-R,cx=RG.cx;
  if(s.fe==='coulissant')body+=`<g filter="url(#dsh)"><rect x="${cx-11}" y="${y0-8}" width="22" height="16" rx="4" fill="${FIL[s.fil][2]}" stroke="#3e2a18" stroke-width=".8"/>${[-6,-2,2,6].map(q=>`<path d="M${cx+q} ${y0-8} v16" stroke="#3e2a18" stroke-opacity=".45" stroke-width="1"/>`).join('')}<path d="M${cx-11} ${y0+2} q-6 10 -2 18 M${cx+11} ${y0+2} q6 10 2 18" stroke="${FIL[s.fil][2]}" stroke-width="2.4" fill="none"/></g>`;
  else if(s.fe==='mousqueton')body+=`<g filter="url(#dsh)"><ellipse cx="${cx-6}" cy="${y0}" rx="7" ry="4.6" fill="none" stroke="url(#gold)" stroke-width="2.6"/><path d="M${cx+1} ${y0} h4" stroke="url(#gold)" stroke-width="2"/><circle cx="${cx+9}" cy="${y0}" r="3.6" fill="none" stroke="url(#gold)" stroke-width="2"/></g>`;
  else if(s.fe==='aimante')body+=`<g filter="url(#dsh)"><rect x="${cx-10}" y="${y0-5}" width="20" height="10" rx="5" fill="url(#gold)" stroke="#8f6d24" stroke-width=".8"/><path d="M${cx} ${y0-5} v10" stroke="#8f6d24" stroke-width="1"/></g>`;});
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${maxY>W-4?`${-(maxY-W+6)/2} 0 ${W+maxY-W+6} ${W+maxY-W+6}`:`0 0 ${W} ${W}`}" width="100%" class="${opt.anim?'anim':''}" role="img" aria-label="${fr()?'Aperçu du bracelet':'Bracelet preview'}"><defs>${defs}</defs>${body}</svg>`}

// Bande « ordre d'enfilage » (pour Laetitia)
function strip(s,max=999){const it=seq(s).slice(0,max);return it.map((b,j)=>b.k==='b'&&isC(b.c)?`<i title="${esc(cn(b.c))}" style="background:${hexOf(b.c)} url(${PB(b.c)?PB(b.c).photo:''}) center/cover"></i>`:b.k==='b'?`<i title="${esc(cn(b.c))}" style="background:${COL[b.c][2]} url(${texSrc(S.f)}) center/cover;background-blend-mode:hard-light"></i>`:b.k==='l'?`<i class="lt">${esc(b.ch)}</i>`:`<i class="sp ${S.sp}"></i>`).join('')}
function runs(s){const out=[];seq(s).forEach(b=>{const name=b.k==='b'?cn(b.c):b.k==='l'?(fr()?'lettre ':'letter ')+b.ch:(fr()?'intercalaire':'spacer');const last=out[out.length-1];if(last&&last[0]===name&&b.k==='b')last[1]++;else out.push([name,1])});return out.map(([n,q])=>q>1?`${n} ×${q}`:n).join(', ')}
function desc(s){const f=fr();const N=count(s)*tm(s).n;const L=[];
 L.push(`${lab(TYPES[s.t])} · ${lab(tm(s).mes)} ${s.w} cm`);
 L.push(`${N} ${f?'perles de':'beads,'} ${s.s} mm · ${lab(FIN[s.f]).toLowerCase()}`);
 L.push(`${f?'Couleurs':'Colours'} : ${s.c.map(cn).join(', ')} · ${f?'motif':'pattern'} ${lab(MOT[s.m]).toLowerCase()}`);
 if(s.sp!=='none')L.push(`${f?'Intercalaires':'Spacers'} : ${lab(SP[s.sp]).toLowerCase()}`);
 if(s.ch!=='none')L.push(`${f?'Breloque':'Charm'} : ${chName(s.ch).toLowerCase()}`);
 if(s.n)L.push(`${f?'Prénom en perles':'Name in beads'} : « ${s.n} » (${lab(LF[s.lf]).toLowerCase()}, ${lab(LS[s.ls]).toLowerCase()})`);
 L.push(`${f?'Fil':'Cord'} : ${lab(FIL[s.fil]).toLowerCase()} · ${lab(FE[s.fe]).toLowerCase()}`);
 {const D=TAR().delai[s.dl]||{};L.push(`${f?'Délai':'Lead time'} : ${lab(DL[s.dl])}${D.jours?' · '+D.jours:''}`)}
 if(Object.keys(s.o).length)L.push(f?`Retouches perle par perle : ${Object.keys(s.o).length}`:`Bead-by-bead edits: ${Object.keys(s.o).length}`);
 return L}

// Image récapitulative (PNG) pour WhatsApp
async function image(s){await new Promise(r=>loadTex(r));const cv=document.createElement('canvas');cv.width=1080;cv.height=1650;const x=cv.getContext('2d');
 x.fillStyle='#fbf8f3';x.fillRect(0,0,1080,1650);x.fillStyle='#f2ebe0';x.fillRect(0,0,1080,150);
 x.fillStyle='#a8864a';x.font='600 46px "Cormorant Garamond",Georgia,serif';x.textAlign='center';x.fillText(fr()?'Bracelet sur mesure · G2L Services':'Custom bracelet · G2L Services',540,92);
 const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(s,{size:400}));const im=new Image();await new Promise((ok,ko)=>{im.onload=ok;im.onerror=ko;im.src=src});try{const bg=new Image();await new Promise((ok,ko)=>{bg.onload=ok;bg.onerror=ko;bg.src='img/atelier-bois.jpg'});x.save();x.beginPath();x.roundRect?x.roundRect(200,165,680,680,36):x.rect(200,165,680,680);x.clip();x.drawImage(bg,200,165,680,680);x.restore()}catch(e){}x.drawImage(im,240,190,600,600);
 // bande d'enfilage
 const it=seq(s);const per=Math.min(30,it.length);const bw=Math.min(32,960/per);let px=60,py=800;x.textAlign='left';x.fillStyle='#7a726a';x.font='500 24px Jost,Arial,sans-serif';x.fillText(fr()?"Ordre d'enfilage":'Stringing order',60,py-14);
 it.forEach((b,j)=>{if(j&&j%per===0){px=60;py+=bw+10}const cx=px+bw/2,cy=py+bw/2;if(b.k==='b'){const g=x.createRadialGradient(cx-bw*.15,cy-bw*.18,1,cx,cy,bw/2);g.addColorStop(0,mix(hexOf(b.c),'#ffffff',.55));g.addColorStop(.6,hexOf(b.c));g.addColorStop(1,mix(hexOf(b.c),'#000000',.3));x.fillStyle=g;x.beginPath();x.arc(cx,cy,bw/2-1,0,7);x.fill()}else if(b.k==='l'){x.fillStyle='#fff';x.strokeStyle='#bdb5a6';x.fillRect(px+1,py+1,bw-2,bw-2);x.strokeRect(px+1,py+1,bw-2,bw-2);x.fillStyle='#2a2622';x.font=`600 ${bw*.55}px Jost,Arial`;x.textAlign='center';x.fillText(b.ch,cx,cy+bw*.2);x.textAlign='left'}else{x.fillStyle=s.sp==='or'?'#c9a24a':'#b9bdc4';x.fillRect(cx-3,py+3,6,bw-6)}px+=bw});
 // descriptif
 let ty=py+bw+60;x.fillStyle='#3b3733';x.font='500 30px Jost,Arial,sans-serif';desc(s).forEach(l=>{x.fillText(l,60,ty);ty+=44});
 x.fillStyle='#7a726a';x.font='400 24px Jost,Arial,sans-serif';breakdown(s).forEach(([l,v])=>{x.fillText(l+' : '+G().fmt(v),60,ty);ty+=34});ty+=10;x.fillStyle='#a8864a';x.font='600 40px Jost,Arial,sans-serif';x.fillText((fr()?'Prix : ':'Price: ')+G().fmt(price(s)),60,ty+16);
 return new Promise(r=>cv.toBlob(r,'image/png'))}

function link(s){return G().BASE+'#atelier-'+enc(s)}
function waText(s){const f=fr();return `${f?'Bonjour Laetitia, voici le bracelet que j’ai conçu dans l’atelier G2L':'Hello Laetitia, here is the bracelet I designed in the G2L workshop'} :\n• ${desc(s).join('\n• ')}\n${f?'Ordre d’enfilage':'Stringing order'} : ${runs(s)}\n${f?'Détail du prix':'Price details'} :\n${breakdown(s).map(([l,v])=>`   - ${l} : ${G().fmt(v)}`).join('\n')}\n${f?'Prix total':'Total price'} : ${G().fmt(price(s))}\n${f?'Voir le bracelet en image':'See the bracelet'} : ${link(s)}`}

// Vue
function chip(group,val,label,on){return `<button type="button" class="opt ${on?'on':''}" data-set="${group}" data-v="${esc(val)}">${label}</button>`}
function view(code){
 fromLink=false;let s=null;if(code){s=dec(code);if(s)fromLink=true}
 if(!s){try{s=JSON.parse(localStorage.getItem('g2l-atelier'))}catch(e){}}
 S=clean(s);brush=null;const f=fr();
 return `<div class="w atelier"><a class="aback" href="#boutique">← ${f?'Retour à la boutique':'Back to the shop'}</a>
 ${fromLink?`<div class="recu"><b>${f?'Modèle reçu':'Design received'}</b> ${f?'Voici le bracelet tel qu’il a été conçu, avec l’ordre d’enfilage perle par perle.':'Here is the bracelet exactly as designed, with the bead-by-bead stringing order.'}</div>`:''}
 <div class="head" style="margin:18px auto 26px"><span class="kick">${f?'Nouveau · Atelier':'New · Workshop'}</span><h1 style="font-size:clamp(36px,5vw,56px)">${f?'Conçois ton bracelet':'Design your bracelet'}</h1><p>${f?'Choisis tes perles, tes couleurs et ton motif. Tu vois ton bracelet se composer en direct, puis Laetitia le monte à la main.':'Pick your beads, colours and pattern. Watch your bracelet come together live, then Laetitia strings it by hand.'}</p></div>
 <div class="atl"><div class="prev"><div class="stage" id="stage"></div><div class="pbar"><div><small>${f?'Prix de ce bracelet':'This bracelet’s price'}</small><b id="aprice"></b></div><div id="acount"></div></div><details class="pdet"><summary>${f?'Voir le détail du prix':'See price details'}</summary><div class="pdl"></div></details><div class="strip"></div>
  ${acts()}</div>
 <div class="opts2">
  <section><h3><b>1</b>${f?'Le modèle':'The style'}</h3><div class="row2">${Object.keys(TYPES).map(k=>chip('t',k,lab(TYPES[k]),S.t===k)).join('')}</div>
   <label for="aw"><span id="wl" class="cap"></span> : <b id="wv"></b></label><input type="range" id="aw" min="${tm(S).min}" max="${tm(S).max}" step="${tm(S).max>30?1:0.5}" value="${S.w}"><p class="tip">${f?'Mesurez avec un mètre ruban ou une ficelle, sans serrer.':'Measure with a tape or a string, without tightening.'}</p></section>
  <section><h3><b>2</b>${f?'Les perles':'The beads'}</h3><div class="row2">${[6,8,10].map(v=>chip('s',v,v+' mm',S.s===v)).join('')}</div><div class="fins">${Object.keys(FIN).map(k=>`<button type="button" class="fin ${S.f===k?'on':''}" data-set="f" data-v="${k}"><span class="mbx" data-f="${k}">${pile(S.c.find(x=>!isC(x))??2,k)}</span>${lab(FIN[k])}<small>${G().fmt(TAR().perle[k]||0)} / ${fr()?'perle':'bead'}</small></button>`).join('')}</div></section>
  <section><h3><b>3</b>${f?'Les couleurs':'The colours'} <small>${f?'(jusqu’à 4, dans l’ordre)':'(up to 4, in order)'}</small></h3><div class="sel" id="sel"></div><button type="button" class="btn galbtn" data-gal="1">${f?'Voir toutes les perles':'See all beads'} <span id="galn"></span></button><p class="tip" style="margin:4px 0 10px">${f?'Pierres naturelles, cristal, verre, perles africaines, bois, perles d’eau douce… en vraies photos. Ou choisissez une couleur ci-dessous :':'Natural stones, crystal, glass, African beads, wood, pearls… in real photos. Or pick a colour below:'}</p><div class="pal" id="pal"></div>
   <p class="tip">${f?'Inspirations :':'Ideas:'}</p><div class="row2">${INSP.map((p,i)=>`<button type="button" class="opt" data-insp="${i}">${lab(p)}</button>`).join('')}</div></section>
  <section><h3><b>4</b>${f?'Le motif':'The pattern'}</h3><div class="row2">${Object.keys(MOT).map(k=>chip('m',k,lab(MOT[k]),S.m===k)).join('')}</div><button type="button" class="opt" id="shuf" ${S.m==='aleatoire'?'':'hidden'}>🎲 ${f?'Nouveau mélange':'New mix'}</button></section>
  <section><h3><b>5</b>${f?'Les finitions':'The finishing touches'}</h3>
   <p class="lbl">${f?'Intercalaires (rondelles strass)':'Spacers (rhinestone rondelles)'}</p><div class="row2">${Object.keys(SP).map(k=>chip('sp',k,lab(SP[k]),S.sp===k)).join('')}</div>
   <p class="lbl">${f?'Breloque (vraies breloques)':'Charm (real charms)'}</p><div class="chs" id="chs"></div>
   <label for="an">${f?'Prénom ou mot en perles-lettres (facultatif)':'Name or word in letter beads (optional)'}</label><input id="an" maxlength="10" value="${esc(S.n)}" placeholder="${f?'AWA, MAMAN…':'AWA, MUM…'}" autocomplete="off"><p class="lbl">${f?'Forme des perles-lettres':'Letter bead shape'}</p><div class="row2">${Object.keys(LF).map(k=>chip('lf',k,lab(LF[k])+' · '+G().fmt(k==='cube'?(+TAR().lettreCube||+TAR().lettre):+TAR().lettre),S.lf===k)).join('')}</div><p class="lbl">${f?'Matière des perles-lettres':'Letter bead material'}</p><div class="row2">${Object.keys(LS).map(k=>chip('ls',k,lab(LS[k]),S.ls===k)).join('')}</div>
   </section>
  <section><h3><b>6</b>${f?'Le fil et le fermoir':'Cord and clasp'}</h3><p class="tip" style="margin-top:0">${f?'Le fil sur lequel Laetitia enfile vos perles.':'The cord Laetitia strings your beads on.'}</p><div class="fils">${Object.keys(FIL).map(k=>`<button type="button" class="fil ${S.fil===k?'on':''}" data-set="fil" data-v="${k}"><span class="cord ${k}"></span>${lab(FIL[k])}<small>${G().fmt(TAR().fil[k]||0)}</small></button>`).join('')}</div>
   <p class="lbl">${f?'Fermoir':'Clasp'}</p><div class="row2" id="fes"></div></section>
  <section><h3><b>7</b>${f?'Le délai de conception et livraison':'Making and delivery time'}</h3><p class="tip" style="margin-top:0">${f?'Plus le délai est court, plus Laetitia doit tout arrêter pour vous : le prix augmente.':'The shorter the time, the more Laetitia must prioritise your piece: the price goes up.'}</p><div class="dls" id="dls"></div></section>
  <section><h3><b>8</b>${f?'Retouche perle par perle':'Bead-by-bead touch-up'}</h3><p class="tip" style="margin-top:0">${f?'Choisissez une couleur, puis touchez une perle sur l’aperçu pour la changer.':'Pick a colour, then tap a bead on the preview to change it.'}</p><div class="pal" id="brush"></div><button type="button" class="opt" id="unbrush">${f?'Effacer mes retouches':'Clear my edits'}</button></section>
 <section class="mobacts"><h3><b>9</b>${f?'Je valide mon bracelet':'I confirm my bracelet'}</h3><p class="mtot"></p><div class="pdl"></div><div class="strip"></div>${acts()}</section>
 </div></div></div>`}

function gal(){const f=fr();const M=CAT.matieres||{};const mats=['all',...Object.keys(M)];const cur=gal.f||'all';
 const list=CAT.perles.filter(p=>cur==='all'||p.matiere===cur);
 return `<div class="galbox" role="dialog" aria-modal="true" aria-label="${f?'Toutes les perles':'All beads'}"><div class="galhd"><div><h3>${f?'Toutes nos perles':'All our beads'}</h3><p>${f?'Touchez une perle pour l’ajouter à votre bracelet (4 sortes maximum).':'Tap a bead to add it to your bracelet (up to 4 kinds).'}</p></div><button type="button" class="btn" data-close="1">${f?'Terminé':'Done'}</button></div>
 <div class="row2 galf">${mats.map(m=>`<button type="button" class="opt ${cur===m?'on':''}" data-galf="${m}">${m==='all'?(f?'Toutes':'All'):esc(lab(M[m]))} <small>${m==='all'?CAT.perles.length:CAT.perles.filter(p=>p.matiere===m).length}</small></button>`).join('')}</div>
 <div class="galg">${list.map(p=>{const k=S.c.indexOf(p.id);return `<button type="button" class="gp ${k>=0?'on':''}" data-cat="${esc(p.id)}"><span class="gimg"><img src="${p.photo}" alt="" loading="lazy">${k>=0?`<em>${k+1}</em>`:''}</span><b>${esc(pn(p))}</b><small>${esc(lab((M[p.matiere])||[p.matiere,p.matiere]))} · ${esc(p.taille||'')}</small><i>${G().fmt(+p.prix)} / ${f?'perle':'bead'}</i></button>`}).join('')}</div></div>`}
function drawGal(){const g=$('#galov');if(g&&!g.hidden)g.innerHTML=gal()}
function acts(){const f=fr();return `<div class="acts2"><button class="btn full" type="button" data-act="add">${G().t('add')}</button><button class="btn wa full" type="button" data-act="send">${G().icons.wa}${f?'Envoyer mon modèle à Laetitia':'Send my design to Laetitia'}</button><div class="mini"><button type="button" class="btn line" data-act="img">${f?'Télécharger l’image':'Download image'}</button><button type="button" class="btn line" data-act="link">${f?'Copier le lien':'Copy link'}</button></div></div>`}
function pile(i,f=S.f){const c=COL[i][2],P=[[17,34,10],[39,36,10],[28,18,10],[46,14,8],[12,13,8]];let g='';P.forEach(([x,y,r],k)=>{g+=under(x,y,r)+`<g style="isolation:isolate"><circle cx="${x}" cy="${y}" r="${r*.97}" fill="${c}"/><image href="${texSrc(f)}" x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" transform="rotate(${k*67} ${x} ${y})" style="mix-blend-mode:hard-light"/></g>`+over(x,y,r,f)});return `<svg viewBox="0 0 56 50" aria-hidden="true"><defs>${REAL}</defs>${g}</svg>`}
function bead(i,on,attr){return `<button type="button" class="sw box ${on?'on':''}" ${attr} title="${esc(cn(i))}" aria-label="${esc(cn(i))}">${pile(i)}${on&&typeof on==='number'?`<em>${on}</em>`:''}<span>${esc(cn(i))}</span></button>`}
function draw(anim){const f=fr();$('#stage').innerHTML=svg(S,{anim});$('#aprice').textContent=G().fmt(price(S));const det=breakdown(S).map(([l,v])=>`<div><span>${esc(l)}</span><span>${G().fmt(v)}</span></div>`).join('')+`<div class="tot"><span>${f?'Total':'Total'}</span><span>${G().fmt(price(S))}</span></div>`;document.querySelectorAll('.atelier .pdl').forEach(e=>e.innerHTML=det);document.querySelectorAll('.atelier .mtot').forEach(e=>e.textContent=(f?'Prix de votre bracelet : ':'Your bracelet price: ')+G().fmt(price(S)));const N=count(S)*tm(S).n;$('#acount').textContent=`${N} ${f?'perles':'beads'} · ${S.s} mm`;document.querySelectorAll('.atelier .strip').forEach(e=>e.innerHTML=`<p>${f?'Ordre d’enfilage':'Stringing order'}</p><div>${strip(S)}</div>`);
 $('#sel').innerHTML=`<span class="lbl">${fr()?'Mes perles :':'My beads:'}</span>`+S.c.map((c,k)=>`<button type="button" class="sb" data-rm="${k}" title="${esc(fr()?'Retirer':'Remove')}"><span style="background:${hexOf(c)}${isC(c)&&PB(c)?` url(${PB(c).photo}) center/cover`:''}"></span>${esc(cn(c))} <em>×</em></button>`).join('');
 $('#dls').innerHTML=Object.keys(DL).map(k=>{const D=TAR().delai[k]||{};return `<button type="button" class="dlc ${S.dl===k?'on':''}" data-set="dl" data-v="${k}"><b>${lab(DL[k])}</b><span>${esc(D.jours||'')}</span><small>${+D.pct?'+'+D.pct+' %':(fr()?'Prix normal':'Normal price')}</small></button>`}).join('');
 $('#galn').textContent=CAT.perles.length?`(${CAT.perles.length})`:'';
 $('#chs').innerHTML=[`<button type="button" class="chc ${S.ch==='none'?'on':''}" data-set="ch" data-v="none"><span class="ci none">—</span>${fr()?'Sans':'None'}</button>`].concat(CAT.breloques.map(o=>`<button type="button" class="chc ${S.ch===o.id?'on':''}" data-set="ch" data-v="${esc(o.id)}"><span class="ci"><img src="${o.photo}" alt=""></span>${esc(pn(o))}<small>${G().fmt(+o.prix)}</small></button>`)).join('');
 drawGal();
 document.querySelectorAll('.mbx').forEach(e=>e.innerHTML=pile(S.c.find(x=>!isC(x))??2,e.dataset.f));$('#pal').innerHTML=COL.map((_,i)=>bead(i,S.c.includes(i)?S.c.indexOf(i)+1:false,`data-col="${i}"`)).join('');
 $('#brush').innerHTML=COL.map((_,i)=>bead(i,brush===i,`data-br="${i}"`)).join('');
 {const M=tm(S),aw=$('#aw');aw.min=M.min;aw.max=M.max;aw.step=M.max>30?1:0.5;aw.value=S.w;$('#wl').textContent=lab(M.mes)}$('#wv').textContent=S.w+' cm';
 $('#fes').innerHTML=Object.keys(FE).map(k=>{const ok=FEOK[S.fil].includes(k);return `<button type="button" data-set="fe" data-v="${k}" title="${ok?'':esc(fr()?'Touchez pour passer à un fil compatible':'Tap to switch to a compatible cord')}" class="opt ${S.fe===k?'on':''} ${ok?'':'alt'}">${lab(FE[k])}${+TAR().fermoir[k]?' · +'+G().fmt(TAR().fermoir[k]):''}</button>`}).join('')+`<p class="tip" style="width:100%;margin:2px 0 0">${(()=>{const f=fr();const hint={elastique:f?'Le fil élastique s’enfile sans fermoir : un nœud caché dans une perle. Touchez un autre fermoir pour passer à un fil compatible.':'Stretch cord needs no clasp: a knot hidden in a bead. Tap another clasp to switch to a compatible cord.',memoire:f?'Le fil à mémoire de forme tient seul autour du poignet, sans fermoir.':'Memory wire holds on its own, no clasp needed.',cire:f?'Avec le fil ciré : nœud coulissant ajustable ou mousqueton.':'With waxed cord: sliding knot or lobster clasp.',nylon:f?'Avec le fil nylon : mousqueton ou fermoir aimanté.':'With nylon thread: lobster or magnetic clasp.',cable:f?'Avec le fil câblé : mousqueton ou fermoir aimanté.':'With steel wire: lobster or magnetic clasp.'};return hint[S.fil]})()}</p>`;document.querySelectorAll('[data-set]').forEach(b=>b.classList.toggle('on',String(S[b.dataset.set])===b.dataset.v));
 const sh=$('#shuf');if(sh)sh.hidden=S.m!=='aleatoire';$('#stage').classList.toggle('painting',brush!=null);store()}
const $=q=>document.querySelector(q);
function init(){const root=$('.atelier');if(!root)return;draw(true);loadCat(()=>{if($('.atelier'))draw()});loadTex(()=>{if($('.atelier'))draw()});
 root.addEventListener('click',async e=>{const t=e.target.closest('button,g.bd');if(!t)return;
  if(t.dataset.set){const k=t.dataset.set;let v=t.dataset.v;if(k==='s')v=+v;const struct=['t','s'].includes(k);if(k==='t'){const M=TM[v];if(S.w<M.min||S.w>M.max||TM[S.t].mes[0]!==M.mes[0])S.w=M.def;if(M.k==='strand')S.fe='aucun';else if(S.fe==='aucun'&&!FEOK[S.fil].includes('aucun'))S.fe=FEOK[S.fil][0]}if(k==='fe'&&!FEOK[S.fil].includes(v)){const nf=Object.keys(FEOK).find(x=>FEOK[x].includes(v));if(nf){S.fil=nf;G().toast((fr()?'Fil choisi : ':'Cord: ')+lab(FIL[nf]))}}S[k]=v;if(k==='fil'&&!FEOK[v].includes(S.fe))S.fe=FEOK[v][0];if(struct)S.o={};draw(struct);return}
  if(t.dataset.gal){let g=$('#galov');if(!g){g=document.createElement('div');g.id='galov';g.className='galov';document.querySelector('.atelier').appendChild(g)}g.hidden=false;document.body.classList.add('noscroll');g.innerHTML=gal();return}
  if(t.dataset.close){const g=$('#galov');if(g)g.hidden=true;document.body.classList.remove('noscroll');return}
  if(t.dataset.galf){gal.f=t.dataset.galf;drawGal();return}
  if(t.dataset.cat){const id=t.dataset.cat;if(S.c.includes(id)){if(S.c.length>1)S.c=S.c.filter(x=>x!==id)}else{S.c=S.c.concat(id).slice(-4)}draw();return}
  if(t.dataset.rm!=null){if(S.c.length>1){S.c.splice(+t.dataset.rm,1);draw()}return}
  if(t.dataset.col!=null){const i=+t.dataset.col;if(S.c.includes(i)){if(S.c.length>1)S.c=S.c.filter(x=>x!==i)}else{S.c=S.c.concat(i).slice(-4)}draw();return}
  if(t.dataset.insp!=null){const p=INSP[+t.dataset.insp][2];Object.assign(S,{f:S.f,sp:'none'},p);S.o={};draw(true);return}
  if(t.dataset.br!=null){const i=+t.dataset.br;brush=brush===i?null:i;draw();return}
  if(t.id==='unbrush'){S.o={};brush=null;draw();return}
  if(t.id==='shuf'){S.r=Math.floor(Math.random()*9999);S.o={};draw(true);return}
  if(t.matches('g.bd')&&brush!=null&&t.dataset.i!=null){S.o[t.dataset.i]=brush;draw();return}
  if(t.dataset.act==='add'){let thumb='';await new Promise(r=>loadTex(r));try{const cv=document.createElement('canvas');cv.width=cv.height=240;const im=new Image();await new Promise((ok,ko)=>{im.onload=ok;im.onerror=ko;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(S,{size:400}))});const x=cv.getContext('2d');x.fillStyle='#f2ebe0';x.fillRect(0,0,240,240);x.drawImage(im,0,0,240,240);thumb=cv.toDataURL('image/jpeg',.8)}catch(err){}
   G().addCustom({id:'brc-'+Date.now(),brc:JSON.parse(JSON.stringify(S)),price:price(S),q:1,img:thumb,desc:desc(S).join(' · '),link:link(S)});return}
  if(t.dataset.act==='send'){const txt=waText(S);let shared=false;try{const blob=await image(S);const file=new File([blob],'bracelet-g2l.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:txt});shared=true}}catch(err){if(err&&err.name==='AbortError')return}
   if(!shared){const u=G().wa(txt);window.open(u,'_blank')||(location.href=u)}return}
  if(t.dataset.act==='img'){const blob=await image(S);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bracelet-g2l.png';document.body.appendChild(a);a.click();a.remove();return}
  if(t.dataset.act==='link'){const u=link(S);(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>G().toast(G().t('copied')),()=>prompt('',u));return}
 });
 $('#aw').oninput=e=>{S.w=+e.target.value;S.o={};draw()};
 $('#an').oninput=e=>{S.n=clean({n:e.target.value}).n;draw()};
}
window.Atelier={view,init,svg:(s,o)=>svg(clean(s),o)};
})();
