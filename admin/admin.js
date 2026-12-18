// Tableau de bord G2L Services — Dame Gahuidi
// Toutes les données viennent de la base (aucun chiffre inventé). Droits contrôlés par la base (RLS).
(() => {
'use strict';
const CFG = window.G2L_SUPABASE || {};
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fcfa = n => Math.round(Number(n) || 0).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + ' FCFA';
const nb = n => (Number(n) || 0).toLocaleString('fr-FR').replace(/\s/g, '\u202f');
const jour = d => new Date(d).toLocaleDateString('fr-FR', {weekday:'short', day:'numeric', month:'short'});
const heure = d => new Date(d).toLocaleString('fr-FR', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'});
const img = p => !p ? '../icon-192.png' : /^(https?:|data:)/.test(p) ? p : '../' + p;
let tt; const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); };

const STATUTS = {en_attente:'En attente', prise_en_charge:'Prise en charge', en_livraison:'En cours de livraison', livree:'Livrée', annulee:'Annulée'};
const ETAPES = ['prise_en_charge', 'en_livraison', 'livree'];
const ETQ = {prise_en_charge:'Prise en charge', en_livraison:'En cours de livraison', livree:'Livrée'};
const RAYONS = {marinades:'Marinades', epices:'Épices', cubes:'Cubes naturels', poudres:'Assaisonnements en poudre', perles:'Bijoux et perles'};
const IC = {
  apercu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z"/></svg>',
  commandes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0"/></svg>',
  clients:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
  produits:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 3h8v3H8zM7 6h10l1 3v11H6V9z"/></svg>',
  visites:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="1.3"/><circle cx="5" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>',
  wa:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l1.4-4A8 8 0 1 1 9 19z"/></svg>'
};

if (!CFG.url || !CFG.cle || !window.supabase) {
  app.innerHTML = `<div class="login"><form><div class="marque"><span class="mono">G2L</span><div><b>G2L SERVICES</b><small>Tableau de bord</small></div></div><p>Le tableau de bord n'est pas encore relié à la base de la boutique.</p><p class="sous">Il sera actif dès que la base Supabase de la boutique sera branchée (fichier supabase-config.js).</p></form></div>`;
  return;
}
const sb = window.supabase.createClient(CFG.url, CFG.cle, {auth: {persistSession: true, storageKey: 'g2l-admin'}});
let moi = null;             // {user_id, email, nom, role}
let D = {commandes: [], produits: [], visites: [], equipe: []};
try { localStorage.setItem('g2l-equipe', '1'); } catch (e) {} // ses propres visites de la boutique ne sont pas comptées

/* ---------- Connexion ---------- */
function ecranConnexion(msg = '') {
  app.innerHTML = `<div class="login"><form id="fco" novalidate>
    <div class="marque"><span class="mono">G2L</span><div><b>G2L SERVICES</b><small>Tableau de bord</small></div></div>
    <h1>Bonjour</h1><p class="sous">Connectez-vous pour gérer la boutique.</p>
    <label for="em">E-mail</label><input id="em" type="email" autocomplete="username" required>
    <label for="mp">Mot de passe</label><input id="mp" type="password" autocomplete="current-password" required>
    <button class="btn plein" type="submit">Se connecter</button><p class="erreur" id="er">${esc(msg)}</p>
    <p style="text-align:center;margin:6px 0 0"><button type="button" id="oubli" style="background:none;border:0;color:var(--or);text-decoration:underline;text-underline-offset:3px;cursor:pointer;font-size:14.5px">Mot de passe oublié ?</button></p></form></div>`;
  $('#oubli').onclick = async () => {
    const em = $('#em').value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { $('#er').textContent = 'Tapez d’abord votre e-mail ci-dessus, puis cliquez sur « Mot de passe oublié ? ».'; $('#em').focus(); return; }
    $('#oubli').disabled = true;
    const {error} = await sb.auth.resetPasswordForEmail(em, {redirectTo: location.origin + location.pathname});
    $('#oubli').disabled = false;
    $('#er').style.color = error ? '' : 'var(--sauge2)';
    $('#er').textContent = error ? (/rate|seconds/i.test(error.message) ? 'Trop de demandes : réessayez dans quelques minutes.' : 'Erreur : ' + error.message) : 'Si ce compte existe, un e-mail vient d’être envoyé. Ouvrez-le et cliquez sur le lien pour choisir un nouveau mot de passe. (Un(e) assistant(e) peut aussi demander à la responsable de le changer dans « Plus ».)';
  };
  $('#fco').onsubmit = async e => {
    e.preventDefault(); const b = e.target.querySelector('button'); b.disabled = true; $('#er').textContent = '';
    const {error} = await sb.auth.signInWithPassword({email: $('#em').value.trim(), password: $('#mp').value});
    b.disabled = false;
    if (error) { $('#er').textContent = /invalid/i.test(error.message) ? 'E-mail ou mot de passe incorrect.' : error.message; return; }
    demarrer();
  };
}

async function demarrer() {
  const {data: {session}} = await sb.auth.getSession();
  if (!session) return ecranConnexion();
  const {data, error} = await sb.from('equipe').select('*').eq('user_id', session.user.id).maybeSingle();
  if (error || !data) { await sb.auth.signOut(); return ecranConnexion("Ce compte n'a pas accès au tableau de bord."); }
  moi = data;
  await charger();
  window.onhashchange = afficher;
  afficher();
}

async function charger() {
  const depuis = new Date(Date.now() - 90 * 864e5).toISOString();
  const [c, p, v] = await Promise.all([
    sb.from('commandes').select('*').order('cree_le', {ascending: false}).limit(1000),
    sb.from('produits').select('*').order('ordre').order('nom'),
    sb.from('visites').select('cree_le,visiteur,page,source,mobile').gte('cree_le', depuis).order('cree_le').limit(50000)
  ]);
  if (c.error || p.error || v.error) toast('Problème de chargement : ' + (c.error || p.error || v.error).message);
  D.commandes = c.data || []; D.produits = p.data || []; D.visites = v.data || [];
  if (moi.role === 'admin') { const e = await sb.from('equipe').select('*').order('cree_le'); D.equipe = e.data || []; }
}

/* ---------- Mise en page ---------- */
const enAttente = () => D.commandes.filter(c => c.statut === 'en_attente').length;
function cadre(cle, html) {
  const ong = [['apercu','Aperçu'],['commandes','Commandes'],['clients','Clients'],['produits','Produits'],['visites','Visites'],['plus','Plus']];
  app.innerHTML = `<header class="haut"><div class="w"><div class="marque" style="margin:0"><span class="mono">G2L</span><div><b>G2L SERVICES</b><small>Tableau de bord</small></div></div><button class="btn petit discret" id="rafr" type="button" aria-label="Actualiser">↻ Actualiser</button></div></header>
  <nav class="onglets">${ong.map(([k, l]) => `<a href="#${k}" class="${k === cle ? 'on' : ''}">${IC[k]}<span>${l}</span>${k === 'commandes' && enAttente() ? `<i>${enAttente()}</i>` : ''}</a>`).join('')}</nav>
  <main><div class="w">${html}</div></main>`;
  $('#rafr').onclick = async () => { $('#rafr').disabled = true; await charger(); afficher(); toast('À jour'); };
}
function afficher() {
  const h = (location.hash || '#apercu').slice(1).split('/');
  const V = {apercu, commandes, clients, produits, visites, plus};
  (V[h[0]] || apercu)(h[1]);
}

/* ---------- Aperçu ---------- */
function apercu() {
  const now = Date.now(), j7 = now - 7 * 864e5;
  const c7 = D.commandes.filter(c => new Date(c.cree_le) >= j7 && c.statut !== 'annulee');
  const ventes = D.commandes.filter(c => ETAPES.includes(c.statut) && new Date(c.cree_le) >= now - 30 * 864e5);
  const v7 = D.visites.filter(v => new Date(v.cree_le) >= j7);
  const att = D.commandes.filter(c => c.statut === 'en_attente');
  cadre('apercu', `<div class="titre"><h1>Bonjour ${esc(moi.nom || '')}</h1></div>
  <div class="tuiles">
    <a class="tuile or" href="#commandes" style="text-decoration:none;color:inherit"><span>En attente</span><b>${att.length}</b><small>commande${att.length > 1 ? 's' : ''} à traiter</small></a>
    <div class="tuile"><span>Commandes</span><b>${c7.length}</b><small>7 derniers jours</small></div>
    <div class="tuile"><span>Ventes confirmées</span><b style="font-size:24px">${fcfa(ventes.reduce((a, c) => a + c.total, 0))}</b><small>30 derniers jours</small></div>
    <a class="tuile" href="#visites" style="text-decoration:none;color:inherit"><span>Visiteurs</span><b>${new Set(v7.map(v => v.visiteur)).size}</b><small>7 derniers jours</small></a>
  </div>
  <h2>À traiter</h2>${att.length ? att.slice(0, 5).map(carteCmd).join('') + (att.length > 5 ? `<p><a href="#commandes">Voir les ${att.length} commandes en attente</a></p>` : '') : `<div class="bloc vide">Aucune commande en attente.${D.commandes.length ? '' : '<br>Les commandes passées sur la boutique apparaîtront ici.'}</div>`}`);
  lierCmd();
}

/* ---------- Commandes ---------- */
let filtreCmd = 'en_attente', rechCmd = '';
function carteCmd(c) {
  const tel = String(c.client_tel || '').replace(/\D/g, '');
  const msg = `Bonjour ${c.client_nom}, c'est Dame Gahuidi de G2L Services. Je vous confirme votre commande ${c.code} (${fcfa(c.total)}).`;
  return `<article class="cmd" data-id="${c.id}"><div class="l1"><span class="code">${esc(c.code)}</span><span class="statut ${c.statut}">${STATUTS[c.statut]}</span></div>
  <div class="date">${heure(c.cree_le)}</div>
  <div class="client"><b style="font-weight:500">${esc(c.client_nom)}</b>${c.client_tel ? ` · <a href="tel:${esc(c.client_tel)}">${esc(c.client_tel)}</a>` : ''}</div>
  ${c.adresse ? `<div class="date">📍 ${esc(c.adresse)}</div>` : ''}
  <ul>${(c.lignes || []).map(l => `<li>${esc(l.q)} × ${esc(l.nom)}${l.detail ? ` <small style="color:var(--doux)">(${esc(l.detail)})</small>` : ''} — ${fcfa(l.prix * l.q)}</li>`).join('')}</ul>
  <div class="l1"><span class="date">${c.paiement === 'momo' ? 'Mobile money' : 'Paiement à la livraison'}${c.remise ? ` · remise ${fcfa(c.remise)}` : ''}${c.parrain ? ` · parrain ${esc(c.parrain)}` : ''}</span><span class="tot">${fcfa(c.total)}</span></div>
  ${c.note ? `<p class="date" style="margin:6px 0 0">Note : ${esc(c.note)}</p>` : ''}
  ${c.statut === 'annulee' ? '' : `<div class="etapes">${ETAPES.map((k, i) => { const n = ETAPES.indexOf(c.statut); const fait = i <= n, act = i === n, suiv = i === n + 1; return `<button type="button" class="etape ${fait ? 'fait' : ''} ${act ? 'act' : ''} ${suiv ? 'suiv' : ''}" data-st="${k}" ${act ? 'disabled' : ''}><span>${fait ? '✓' : i + 1}</span>${ETQ[k]}</button>`; }).join('')}</div>`}
  <div class="actions">
    ${c.statut !== 'annulee' && c.statut !== 'livree' ? `<button class="btn petit discret" data-st="annulee">Annuler la commande</button>` : ''}
    ${c.statut !== 'en_attente' ? `<button class="btn petit discret" data-st="en_attente">Remettre en attente</button>` : ''}
    ${tel ? `<a class="btn petit wa" href="https://wa.me/${tel}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a>` : ''}
    <button class="btn petit discret" data-note>Note</button>
  </div></article>`;
}
function lierCmd() {
  app.querySelectorAll('.cmd').forEach(el => {
    const id = Number(el.dataset.id);
    el.querySelectorAll('[data-st]').forEach(b => b.onclick = async () => {
      if (b.dataset.st === 'annulee' && !confirm('Annuler cette commande ?')) return;
      b.disabled = true;
      const {error} = await sb.from('commandes').update({statut: b.dataset.st}).eq('id', id);
      if (error) { b.disabled = false; return toast('Erreur : ' + error.message); }
      D.commandes.find(c => c.id === id).statut = b.dataset.st; toast('Commande : ' + STATUTS[b.dataset.st]); afficher();
    });
    const n = el.querySelector('[data-note]'); if (n) n.onclick = async () => {
      const c = D.commandes.find(c => c.id === id); const t = prompt('Note (visible seulement par l’équipe) :', c.note || ''); if (t === null) return;
      const {error} = await sb.from('commandes').update({note: t.slice(0, 500)}).eq('id', id);
      if (error) return toast('Erreur : ' + error.message); c.note = t.slice(0, 500); afficher();
    };
  });
}
function commandes() {
  const cpt = k => k === 'toutes' ? D.commandes.length : D.commandes.filter(c => c.statut === k).length;
  const q = rechCmd.toLowerCase();
  const L = D.commandes.filter(c => (filtreCmd === 'toutes' || c.statut === filtreCmd) && (!q || [c.code, c.client_nom, c.client_tel, c.adresse].join(' ').toLowerCase().includes(q)));
  cadre('commandes', `<div class="titre"><h1>Commandes</h1></div>
  <div class="puces">${['toutes','en_attente','prise_en_charge','en_livraison','livree','annulee'].map(k => `<button type="button" data-f="${k}" class="${k === filtreCmd ? 'on' : ''}">${k === 'toutes' ? 'Toutes' : STATUTS[k]} (${cpt(k)})</button>`).join('')}</div>
  <input class="recherche" id="rq" type="search" placeholder="Chercher un nom, un numéro, un code…" value="${esc(rechCmd)}">
  ${L.length ? L.map(carteCmd).join('') : `<div class="bloc vide">${D.commandes.length ? 'Aucune commande ici.' : 'Aucune commande pour l’instant. Chaque commande envoyée depuis la boutique s’enregistre ici automatiquement.'}</div>`}`);
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filtreCmd = b.dataset.f; commandes(); });
  const r = $('#rq'); r.oninput = () => { rechCmd = r.value; clearTimeout(r.t); r.t = setTimeout(() => { commandes(); const x = $('#rq'); x.focus(); x.setSelectionRange(x.value.length, x.value.length); }, 300); };
  lierCmd();
}

/* ---------- Clients (calculés à partir des commandes) ---------- */
function clients() {
  const M = new Map();
  D.commandes.forEach(c => {
    const tel = String(c.client_tel || '').replace(/\D/g, '');
    const k = tel || 'n:' + c.client_nom.trim().toLowerCase();
    const x = M.get(k) || {nom: c.client_nom, tel: c.client_tel, adresse: c.adresse, n: 0, total: 0, der: c.cree_le};
    if (c.statut !== 'annulee') { x.n++; if (c.statut !== 'en_attente') x.total += c.total; }
    if (new Date(c.cree_le) > new Date(x.der)) x.der = c.cree_le;
    if (!x.adresse && c.adresse) x.adresse = c.adresse;
    M.set(k, x);
  });
  const L = [...M.values()].sort((a, b) => new Date(b.der) - new Date(a.der));
  cadre('clients', `<div class="titre"><h1>Clients</h1><span class="sous" style="margin:0">${L.length} client${L.length > 1 ? 's' : ''}</span></div>
  <input class="recherche" id="rc" type="search" placeholder="Chercher un client…">
  <div class="bloc" id="lc">${L.length ? '' : '<div class="vide">Les clients apparaîtront ici dès leur première commande.</div>'}</div>`);
  const dessine = q => {
    const F = L.filter(x => !q || (x.nom + ' ' + x.tel).toLowerCase().includes(q));
    if (L.length) $('#lc').innerHTML = F.map(x => {
      const tel = String(x.tel || '').replace(/\D/g, '');
      return `<div class="membre"><div><b style="font-weight:500">${esc(x.nom)}</b><br><small>${x.tel ? esc(x.tel) + ' · ' : ''}${x.n} commande${x.n > 1 ? 's' : ''} · ${fcfa(x.total)} payés · dernière le ${jour(x.der)}</small>${x.adresse ? `<br><small>📍 ${esc(x.adresse)}</small>` : ''}</div>${tel ? `<a class="btn petit wa" href="https://wa.me/${tel}" target="_blank" rel="noopener" aria-label="WhatsApp">${IC.wa}</a>` : ''}</div>`;
    }).join('') || '<div class="vide">Aucun client trouvé.</div>';
  };
  dessine(''); $('#rc').oninput = e => dessine(e.target.value.toLowerCase());
}

/* ---------- Produits ---------- */
const promoActive = p => p.prix_promo != null && p.prix_promo > 0 && p.prix_promo < p.prix && (!p.promo_fin || p.promo_fin >= new Date().toISOString().slice(0, 10));
let rayonP = '';
function produits(id) {
  if (id) return ficheProduit(id === 'nouveau' ? null : D.produits.find(p => p.id === id));
  const rs = [...new Set(D.produits.map(p => p.categorie))];
  const L = D.produits.filter(p => !rayonP || p.categorie === rayonP);
  const nPromo = D.produits.filter(promoActive).length;
  cadre('produits', `<div class="titre"><h1>Produits</h1></div>
  <a class="btn plein ajout" href="#produits/nouveau" style="margin:0 0 14px">＋ Ajouter un nouveau produit</a>
  <div class="puces"><button type="button" data-r="" class="${!rayonP ? 'on' : ''}">Tous (${D.produits.length})</button>${rs.map(r => `<button type="button" data-r="${esc(r)}" class="${r === rayonP ? 'on' : ''}">${esc(RAYONS[r] || r)}</button>`).join('')}</div>
  <div class="bloc" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b style="font-weight:500">Soldes et promotions</b><br><small style="color:var(--doux)">${nPromo ? nPromo + ' produit' + (nPromo > 1 ? 's' : '') + ' en promotion' : 'Aucune promotion en cours'}</small></div><button class="btn petit ligne" id="bpromo" type="button">Faire une promo</button></div>
  ${L.length ? `<div class="prods">${L.map(p => `<button type="button" class="prod ${p.actif ? '' : 'off'}" data-p="${esc(p.id)}"><img src="${esc(img(p.photo))}" alt="" loading="lazy"><div><div class="n">${esc(p.nom)}</div><div class="p">${promoActive(p) ? `<s>${fcfa(p.prix)}</s><b>${fcfa(p.prix_promo)}</b>` : p.prix ? fcfa(p.prix) : 'Prix à confirmer'}</div>${p.actif ? '' : '<span class="etq">Masqué</span> '}${promoActive(p) ? `<span class="etq promo">Promo${p.promo_fin ? ' jusqu’au ' + new Date(p.promo_fin).toLocaleDateString('fr-FR') : ''}</span>` : ''}</div></button>`).join('')}</div>` : '<div class="bloc vide">Aucun produit. Ajoutez le premier avec « + Ajouter ».</div>'}`);
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { rayonP = b.dataset.r; produits(); });
  app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => location.hash = 'produits/' + b.dataset.p);
  $('#bpromo').onclick = fenetrePromo;
  const fab = document.createElement('a'); fab.className = 'fab'; fab.href = '#produits/nouveau'; fab.setAttribute('aria-label', 'Ajouter un produit'); fab.textContent = '＋'; app.appendChild(fab);
}

// Photo : réduite sur le téléphone avant l'envoi (1400 px max, JPEG)
function reduire(fichier) {
  return new Promise((ok, ko) => {
    const u = URL.createObjectURL(fichier), im = new Image();
    im.onload = () => { const m = 1400, r = Math.min(1, m / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : ko(new Error('Photo illisible')), 'image/jpeg', .86); };
    im.onerror = () => ko(new Error('Photo illisible')); im.src = u;
  });
}
async function envoyerPhoto(fichier, id) {
  const b = await reduire(fichier);
  const chemin = `${id || 'produit'}-${Date.now()}.jpg`;
  const {error} = await sb.storage.from('produits').upload(chemin, b, {contentType: 'image/jpeg', upsert: false});
  if (error) throw error;
  return sb.storage.from('produits').getPublicUrl(chemin).data.publicUrl;
}
const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'produit';

function ficheProduit(p) {
  const neuf = !p; p = p || {id: '', categorie: rayonP || 'marinades', nom: '', type: '', prix: 0, prix_promo: null, promo_fin: null, photo: '', description: '', details: '', badge: '', actif: true, ordre: (D.produits.reduce((a, x) => Math.max(a, x.ordre), 0) + 1)};
  const rs = Object.assign({}, RAYONS); D.produits.forEach(x => rs[x.categorie] = rs[x.categorie] || x.categorie);
  let photo = p.photo;
  cadre('produits', `<div class="titre"><h1>${neuf ? 'Nouveau produit' : 'Modifier'}</h1><a class="btn petit discret" href="#produits">← Retour</a></div>
  <form class="bloc" id="fp" novalidate>
    <div class="photo-choix"><img id="ph" src="${esc(img(photo))}" alt=""><div><label class="btn petit ligne" style="margin:0;color:var(--or)">📷 ${photo ? 'Changer la photo' : 'Ajouter une photo'}<input type="file" id="fi" accept="image/*" hidden></label><p class="sous" style="margin:8px 0 0">Prise avec le téléphone ou choisie dans la galerie.</p></div></div>
    <label for="nom">Nom du produit</label><input id="nom" required maxlength="90" value="${esc(p.nom)}">
    <div class="deux"><div><label for="cat">Rayon</label><select id="cat">${Object.entries(rs).map(([k, l]) => `<option value="${esc(k)}" ${k === p.categorie ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div>
    <div><label for="typ">Type (petit texte)</label><input id="typ" maxlength="60" value="${esc(p.type)}" placeholder="ex. Marinade maison"></div></div>
    <div class="deux"><div><label for="px">Prix (FCFA)</label><input id="px" type="number" inputmode="numeric" min="0" step="50" value="${p.prix || ''}" placeholder="0 = à confirmer"></div>
    <div><label for="bd">Badge (facultatif)</label><input id="bd" maxlength="30" value="${esc(p.badge)}" placeholder="ex. Nouveau"></div></div>
    <label for="ds">Description</label><textarea id="ds" maxlength="1200">${esc(p.description)}</textarea>
    <label for="dt">Détails (facultatif) <small>— format « Contenance: 500 ml | Conservation: 1 mois »</small></label><input id="dt" maxlength="500" value="${esc(p.details)}">
    <h3 style="margin-top:20px">Promotion</h3>
    <div class="deux"><div><label for="pp">Prix soldé (FCFA)</label><input id="pp" type="number" inputmode="numeric" min="0" step="50" value="${p.prix_promo ?? ''}" placeholder="vide = pas de promo"></div>
    <div><label for="pf">Jusqu’au (inclus)</label><input id="pf" type="date" value="${esc(p.promo_fin || '')}"></div></div>
    <div class="deux" style="margin-top:8px">${[10, 20, 30].map(x => `<button type="button" class="btn petit discret" data-pct="${x}">−${x} %</button>`).join('')}<button type="button" class="btn petit discret" data-pct="0">Sans promo</button></div>
    <label class="inter"><span>Visible sur la boutique</span><input type="checkbox" id="ac" ${p.actif ? 'checked' : ''}></label>
    <p class="erreur" id="er"></p>
    <div class="bas"><button class="btn" type="submit">Enregistrer</button>${neuf ? '' : '<button class="btn discret" type="button" id="sup">Retirer le produit</button>'}</div>
  </form>`);
  $('#fi').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; $('#ph').style.opacity = .4; toast('Envoi de la photo…');
    try { photo = await envoyerPhoto(f, p.id || slug($('#nom').value)); $('#ph').src = photo; toast('Photo prête, pensez à enregistrer'); } catch (err) { toast('Erreur photo : ' + err.message); }
    $('#ph').style.opacity = 1;
  };
  app.querySelectorAll('[data-pct]').forEach(b => b.onclick = () => {
    const x = +b.dataset.pct, prix = +$('#px').value || 0;
    if (!x) { $('#pp').value = ''; $('#pf').value = ''; return; }
    if (!prix) return toast('Indiquez d’abord le prix normal');
    $('#pp').value = Math.round(prix * (1 - x / 100) / 50) * 50;
  });
  $('#fp').onsubmit = async e => {
    e.preventDefault(); const er = $('#er'); er.textContent = '';
    const nom = $('#nom').value.trim(); if (!nom) { er.textContent = 'Indiquez le nom du produit.'; return; }
    const prix = Math.max(0, Math.round(+$('#px').value || 0));
    const pp = $('#pp').value === '' ? null : Math.max(0, Math.round(+$('#pp').value));
    if (pp != null && prix && pp >= prix) { er.textContent = 'Le prix soldé doit être plus bas que le prix normal.'; return; }
    const row = {nom, categorie: $('#cat').value, type: $('#typ').value.trim(), prix, prix_promo: pp, promo_fin: pp == null ? null : ($('#pf').value || null), photo: photo || '', description: $('#ds').value.trim(), details: $('#dt').value.trim(), badge: $('#bd').value.trim(), actif: $('#ac').checked};
    const b = e.target.querySelector('[type=submit]'); b.disabled = true;
    let res;
    if (neuf) {
      let id = slug(nom), i = 2; while (D.produits.some(x => x.id === id)) id = slug(nom).slice(0, 46) + '-' + i++;
      res = await sb.from('produits').insert(Object.assign({id, ordre: p.ordre}, row)).select().single();
    } else res = await sb.from('produits').update(row).eq('id', p.id).select().single();
    b.disabled = false;
    if (res.error) { er.textContent = 'Erreur : ' + res.error.message; return; }
    const i = D.produits.findIndex(x => x.id === res.data.id); i >= 0 ? D.produits[i] = res.data : D.produits.push(res.data);
    toast(neuf ? 'Produit ajouté sur la boutique' : 'Modifications enregistrées'); location.hash = 'produits';
  };
  const s = $('#sup'); if (s) s.onclick = async () => {
    if (!confirm(`Retirer « ${p.nom} » de la boutique ?\n\nOK = le supprimer définitivement.\nAstuce : pour le cacher seulement, décochez « Visible sur la boutique ».`)) return;
    const {error} = await sb.from('produits').delete().eq('id', p.id);
    if (error) return toast('Erreur : ' + error.message);
    D.produits = D.produits.filter(x => x.id !== p.id); toast('Produit retiré'); location.hash = 'produits';
  };
}

function fenetrePromo() {
  const rs = [...new Set(D.produits.map(p => p.categorie))];
  const f = document.createElement('div'); f.className = 'feuille';
  f.innerHTML = `<div><div class="haut2"><h2 style="margin:0">Faire une promo</h2><button class="fermer" type="button" aria-label="Fermer">×</button></div>
  <p class="sous" style="margin-top:6px">Applique une réduction à tout un rayon. Les clients voient l’ancien prix barré.</p>
  <label for="pr">Rayon</label><select id="pr"><option value="*">Toute la boutique</option>${rs.map(r => `<option value="${esc(r)}">${esc(RAYONS[r] || r)}</option>`).join('')}</select>
  <div class="deux"><div><label for="pc">Réduction (%)</label><input id="pc" type="number" min="1" max="90" value="10" inputmode="numeric"></div>
  <div><label for="pd">Jusqu’au (inclus)</label><input id="pd" type="date"></div></div>
  <div class="bas"><button class="btn" id="pok" type="button">Appliquer</button><button class="btn discret" id="pstop" type="button">Arrêter les promos du rayon</button></div></div>`;
  document.body.appendChild(f);
  const fermer = () => f.remove(); f.querySelector('.fermer').onclick = fermer; f.onclick = e => { if (e.target === f) fermer(); };
  const appliquer = async pct => {
    const r = $('#pr').value, L = D.produits.filter(p => (r === '*' || p.categorie === r) && p.prix > 0);
    if (!L.length) return toast('Aucun produit avec un prix dans ce rayon');
    const fin = $('#pd').value || null;
    const res = await Promise.all(L.map(p => sb.from('produits').update(pct ? {prix_promo: Math.round(p.prix * (1 - pct / 100) / 50) * 50, promo_fin: fin} : {prix_promo: null, promo_fin: null}).eq('id', p.id).select().single()));
    const err = res.find(x => x.error); if (err) return toast('Erreur : ' + err.error.message);
    res.forEach(x => { const i = D.produits.findIndex(p => p.id === x.data.id); D.produits[i] = x.data; });
    fermer(); toast(pct ? `Promo −${pct} % appliquée à ${L.length} produit${L.length > 1 ? 's' : ''}` : 'Promos arrêtées'); produits();
  };
  $('#pok').onclick = () => { const x = Math.round(+$('#pc').value); if (!(x > 0 && x < 91)) return toast('Réduction entre 1 et 90 %'); appliquer(x); };
  $('#pstop').onclick = () => appliquer(0);
}

/* ---------- Visites ---------- */
let periodeV = 30;
function visites() {
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  const debut = new Date(auj.getTime() - (periodeV - 1) * 864e5);
  const V = D.visites.filter(v => new Date(v.cree_le) >= debut);
  const jours = [];
  for (let i = 0; i < periodeV; i++) { const d = new Date(debut.getTime() + i * 864e5); jours.push({d, vis: new Set(), pages: 0}); }
  V.forEach(v => { const t = new Date(v.cree_le); t.setHours(0, 0, 0, 0); const j = jours[Math.round((t - debut) / 864e5)]; if (j) { j.vis.add(v.visiteur); j.pages++; } });
  const visiteurs = new Set(V.map(v => v.visiteur)).size;
  const vAuj = jours[jours.length - 1].vis.size;
  const mob = V.length ? Math.round(100 * V.filter(v => v.mobile).length / V.length) : 0;
  const compte = (k, f = x => x) => { const m = {}; V.forEach(v => { const x = f(v[k]); if (x) m[x] = (m[x] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8); };
  const nomPage = h => { h = h || 'accueil'; if (h.startsWith('produit-')) { const p = D.produits.find(x => x.id === h.slice(8)); return p ? p.nom : 'Produit ' + h.slice(8); } if (h.startsWith('boutique-')) return 'Rayon ' + (RAYONS[h.slice(9)] || h.slice(9)); return ({accueil:'Accueil', panier:'Panier', coffret:'Coffret', quiz:'Quiz', merci:'Commande envoyée', boutique:'Boutique'})[h] || h; };
  const pages = compte('page', nomPage), sources = compte('source');
  cadre('visites', `<div class="titre"><h1>Visites</h1></div>
  <div class="puces">${[7, 30, 90].map(n => `<button type="button" data-n="${n}" class="${n === periodeV ? 'on' : ''}">${n} jours</button>`).join('')}</div>
  <div class="tuiles"><div class="tuile or"><span>Visiteurs</span><b>${nb(visiteurs)}</b><small>${periodeV} derniers jours</small></div>
  <div class="tuile"><span>Pages vues</span><b>${nb(V.length)}</b><small>${periodeV} derniers jours</small></div>
  <div class="tuile"><span>Aujourd’hui</span><b>${nb(vAuj)}</b><small>visiteur${vAuj > 1 ? 's' : ''}</small></div>
  <div class="tuile"><span>Sur téléphone</span><b>${V.length ? mob + ' %' : '—'}</b><small>des pages vues</small></div></div>
  <div class="bloc"><h3>Visiteurs par jour</h3>${V.length ? `<div class="graph" id="gr"></div>` : '<div class="vide">Pas encore de visite enregistrée sur cette période.<br>Le comptage démarre dès que la boutique est reliée à la base.</div>'}
  ${V.length ? `<details><summary>Voir le tableau jour par jour</summary><table><thead><tr><th>Jour</th><th class="n">Visiteurs</th><th class="n">Pages vues</th></tr></thead><tbody>${jours.slice().reverse().map(j => `<tr><td>${jour(j.d)}</td><td class="n">${j.vis.size}</td><td class="n">${j.pages}</td></tr>`).join('')}</tbody></table></details>` : ''}</div>
  ${V.length ? `<div class="bloc"><h3>Pages les plus vues</h3><table><tbody>${pages.map(([k, n]) => `<tr><td>${esc(k)}</td><td class="n">${n}</td></tr>`).join('')}</tbody></table></div>
  <div class="bloc"><h3>D’où viennent les visiteurs</h3>${sources.length ? `<table><tbody>${sources.map(([k, n]) => `<tr><td>${esc(k)}</td><td class="n">${n}</td></tr>`).join('')}</tbody></table>` : '<p class="sous" style="margin:0">Surtout en direct (lien partagé sur WhatsApp ou tapé à la main).</p>'}</div>` : ''}`);
  app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { periodeV = +b.dataset.n; visites(); });
  if (V.length) graphe($('#gr'), jours);
}
function graphe(el, jours) {
  const W = 640, H = 220, g = 34, b = 26, max = Math.max(1, ...jours.map(j => j.vis.size));
  const pas = Math.pow(10, Math.floor(Math.log10(max))), top = Math.ceil(max / pas) * pas || 1;
  const bw = (W - g - 6) / jours.length, larg = Math.max(2, Math.min(26, bw - 2));
  const y = v => H - b - (H - b - 10) * v / top;
  const ticks = [0, top / 2, top].filter((v, i, a) => a.indexOf(v) === i && Number.isInteger(v));
  const lab = jours.length <= 7 ? 1 : jours.length <= 30 ? 7 : 15;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Visiteurs par jour">
  ${ticks.map(t => `<line x1="${g}" x2="${W}" y1="${y(t)}" y2="${y(t)}" stroke="#ece5d9" stroke-width="1"/><text x="${g - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#7a726a">${t}</text>`).join('')}
  ${jours.map((j, i) => { const x = g + i * bw + (bw - larg) / 2, h = H - b - y(j.vis.size); return `<g data-i="${i}"><rect x="${g + i * bw}" y="0" width="${bw}" height="${H - b}" fill="transparent"/>${j.vis.size ? `<path d="M${x},${H - b} v${-(h - Math.min(4, h))} q0,-${Math.min(4, h)} ${Math.min(4, larg / 2)},-${Math.min(4, h)} h${larg - 2 * Math.min(4, larg / 2)} q${Math.min(4, larg / 2)},0 ${Math.min(4, larg / 2)},${Math.min(4, h)} V${H - b}z" fill="#a8864a"/>` : ''}${(jours.length - 1 - i) % lab === 0 ? `<text x="${g + i * bw + bw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#7a726a">${j.d.toLocaleDateString('fr-FR', {day: 'numeric', month: 'short'})}</text>` : ''}</g>`; }).join('')}
  </svg><div class="bulle"></div>`;
  const bulle = el.querySelector('.bulle'), svg = el.querySelector('svg');
  el.querySelectorAll('g[data-i]').forEach(gr => {
    const montre = () => { const j = jours[+gr.dataset.i], r = svg.getBoundingClientRect(), s = r.width / W; bulle.innerHTML = `<b>${jour(j.d)}</b><br>${j.vis.size} visiteur${j.vis.size > 1 ? 's' : ''} · ${j.pages} page${j.pages > 1 ? 's' : ''}`; bulle.style.left = Math.min(r.width - 70, Math.max(70, (g + (+gr.dataset.i + .5) * bw) * s)) + 'px'; bulle.style.top = y(j.vis.size) * s + 'px'; bulle.style.display = 'block'; };
    gr.addEventListener('mouseenter', montre); gr.addEventListener('click', montre);
  });
  svg.addEventListener('mouseleave', () => bulle.style.display = 'none');
}

/* ---------- Plus : compte et équipe ---------- */
function plus() {
  const admin = moi.role === 'admin';
  cadre('plus', `<div class="titre"><h1>Mon compte</h1></div>
  <div class="bloc"><b style="font-weight:500">${esc(moi.nom || moi.email)}</b><br><small style="color:var(--doux)">${esc(moi.email)} · ${admin ? 'Responsable' : 'Assistant(e)'}</small>
  <form id="fmp" style="margin-top:6px"><label for="nmp">Nouveau mot de passe</label><input id="nmp" type="password" minlength="8" autocomplete="new-password" placeholder="8 caractères minimum"><div class="bas"><button class="btn ligne" type="submit">Changer mon mot de passe</button><button class="btn discret" type="button" id="dec">Se déconnecter</button></div></form>
  <p style="margin:14px 0 0"><a href="../" target="_blank" rel="noopener">Ouvrir la boutique ↗</a></p></div>
  ${admin ? `<h2 style="margin-top:22px">Équipe</h2><p class="sous">Les assistant(e)s peuvent gérer les commandes et les produits. Seule la responsable gère l’équipe.</p>
  <div class="bloc">${D.equipe.map(m => `<div class="membre"><div><b style="font-weight:500">${esc(m.nom || m.email)}</b><br><small>${esc(m.email)} · ${m.role === 'admin' ? 'Responsable' : 'Assistant(e)'}</small></div>${m.user_id === moi.user_id ? '<small>vous</small>' : `<div style="display:flex;gap:6px"><button class="btn petit discret" data-mdp="${m.user_id}">Mot de passe</button><button class="btn petit discret" data-ret="${m.user_id}">Retirer</button></div>`}</div>`).join('')}</div>
  <form class="bloc" id="fadd" novalidate><h3>Ajouter un(e) assistant(e)</h3>
  <label for="an">Prénom</label><input id="an" maxlength="80" required>
  <label for="ae">E-mail</label><input id="ae" type="email" required autocomplete="off">
  <label for="ap">Mot de passe provisoire</label><input id="ap" type="text" minlength="8" required autocomplete="off" placeholder="8 caractères minimum">
  <label for="ar">Rôle</label><select id="ar"><option value="assistant">Assistant(e) : commandes et produits</option><option value="admin">Responsable : tout, y compris l’équipe</option></select>
  <p class="sous" style="margin:10px 0 0">Donnez-lui l’adresse du tableau de bord, son e-mail et ce mot de passe. Elle pourra le changer dans « Plus ».</p>
  <p class="erreur" id="aer"></p><button class="btn plein" type="submit">Créer l’accès</button></form>` : ''}`);
  $('#fmp').onsubmit = async e => { e.preventDefault(); const v = $('#nmp').value; if (v.length < 8) return toast('8 caractères minimum'); const {error} = await sb.auth.updateUser({password: v}); if (error) return toast('Erreur : ' + error.message); $('#nmp').value = ''; toast('Mot de passe changé'); };
  $('#dec').onclick = async () => { await sb.auth.signOut(); location.hash = ''; ecranConnexion(); };
  if (!admin) return;
  const equipe = async corps => { const {data, error} = await sb.functions.invoke('equipe', {body: corps}); if (error) { let m = error.message; try { m = (await error.context.json()).erreur || m; } catch (x) {} throw new Error(m); } return data; };
  $('#fadd').onsubmit = async e => {
    e.preventDefault(); const er = $('#aer'); er.textContent = ''; const b = e.target.querySelector('[type=submit]'); b.disabled = true;
    try { await equipe({action: 'ajouter', nom: $('#an').value.trim(), email: $('#ae').value.trim(), mot_de_passe: $('#ap').value, role: $('#ar').value}); await charger(); plus(); toast('Accès créé'); }
    catch (err) { er.textContent = err.message; b.disabled = false; }
  };
  app.querySelectorAll('[data-ret]').forEach(b => b.onclick = async () => { const m = D.equipe.find(x => x.user_id === b.dataset.ret); if (!confirm(`Retirer l’accès de ${m.nom || m.email} ?`)) return; try { await equipe({action: 'retirer', user_id: m.user_id}); await charger(); plus(); toast('Accès retiré'); } catch (err) { toast(err.message); } });
  app.querySelectorAll('[data-mdp]').forEach(b => b.onclick = async () => { const v = prompt('Nouveau mot de passe provisoire (8 caractères minimum) :'); if (!v) return; try { await equipe({action: 'mot_de_passe', user_id: b.dataset.mdp, mot_de_passe: v}); toast('Mot de passe changé'); } catch (err) { toast(err.message); } });
}

function ecranNouveauMdp() {
  app.innerHTML = `<div class="login"><form id="fnm" novalidate>
    <div class="marque"><span class="mono">G2L</span><div><b>G2L SERVICES</b><small>Tableau de bord</small></div></div>
    <h1>Nouveau mot de passe</h1><p class="sous">Choisissez votre nouveau mot de passe (8 caractères minimum).</p>
    <label for="n1">Nouveau mot de passe</label><input id="n1" type="password" autocomplete="new-password" minlength="8" required>
    <label for="n2">Le retaper</label><input id="n2" type="password" autocomplete="new-password" minlength="8" required>
    <button class="btn plein" type="submit">Enregistrer et entrer</button><p class="erreur" id="er"></p></form></div>`;
  $('#fnm').onsubmit = async e => {
    e.preventDefault(); const a = $('#n1').value, b = $('#n2').value;
    if (a.length < 8) { $('#er').textContent = '8 caractères minimum.'; return; }
    if (a !== b) { $('#er').textContent = 'Les deux mots de passe ne sont pas identiques.'; return; }
    const {error} = await sb.auth.updateUser({password: a});
    if (error) { $('#er').textContent = 'Erreur : ' + error.message + ' (le lien a peut-être expiré : redemandez-en un).'; return; }
    history.replaceState(null, '', location.pathname); toast('Mot de passe changé'); demarrer();
  };
}
const retourOubli = /type=recovery/.test(location.hash);
let enRecup = retourOubli;
sb.auth.onAuthStateChange(ev => {
  if (ev === 'PASSWORD_RECOVERY') { enRecup = true; ecranNouveauMdp(); }
  else if (ev === 'SIGNED_OUT') ecranConnexion();
});
if (retourOubli) setTimeout(() => { if (enRecup && !$('#fnm')) ecranNouveauMdp(); }, 1500);
else if (/error_description=/.test(location.hash)) { ecranConnexion('Le lien a expiré ou a déjà servi. Redemandez « Mot de passe oublié ».'); history.replaceState(null, '', location.pathname); }
else demarrer();
})();
