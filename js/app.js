// Skjermer og interaksjon. Spillreglene ligger i motor.js, tekster i innhold.nb.js.
(function () {
  "use strict";

  const INN = window.INNHOLD;
  const M = window.MOTOR;
  const T = INN.tekst;
  const app = document.getElementById("app");
  const LAGRING = "treningsreisen.lagring.v1";
  const POENG = "treningsreisen.poeng.v1";

  let st = null;
  let ui = {};

  /* ---------- Hjelpefunksjoner ---------- */

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const fyll = tekst => esc(tekst).replace(/\{navn\}/g, "<strong>" + esc(st ? st.navn : "") + "</strong>");
  const tilfeldig = liste => liste[Math.floor(Math.random() * liste.length)];

  function lagre(nokkel, verdi) { try { localStorage.setItem(nokkel, JSON.stringify(verdi)); } catch (e) { /* ingen lagring tilgjengelig */ } }
  function hent(nokkel) { try { const v = localStorage.getItem(nokkel); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function slett(nokkel) { try { localStorage.removeItem(nokkel); } catch (e) { /* ingen lagring tilgjengelig */ } }

  // behold = true: tegn samme skjerm på nytt uten å hoppe til toppen eller animere inn på nytt
  function vis(html, behold) {
    const y = window.scrollY;
    app.classList.toggle("uten-anim", !!behold);
    app.innerHTML = html;
    animer();
    if (behold) {
      window.scrollTo(0, y);
      return;
    }
    window.scrollTo(0, 0);
    const mal = app.querySelector("h1, h2");
    if (mal) {
      mal.setAttribute("tabindex", "-1");
      mal.focus({ preventScroll: true });
    }
  }

  // Starter små animasjoner etter at skjermen er tegnet: figuren går på kartet og målere fylles.
  function animer() {
    const figur = app.querySelector(".figur[data-til-left]");
    const maalere = app.querySelectorAll(".fyll[data-til]");
    if (!figur && !maalere.length) { return; }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (figur) {
        figur.style.left = figur.dataset.tilLeft;
        figur.style.top = figur.dataset.tilTop;
      }
      maalere.forEach(f => { f.style.width = f.dataset.til + "%"; });
    }));
  }

  // fra: valgfri startverdi. Da fylles måleren fra "fra" til "verdi" når skjermen vises.
  function maaler(navn, verdi, type, fra) {
    const animert = typeof fra === "number";
    return '<div class="maaler ' + type + '"><span class="maaler-navn">' + esc(navn) + '</span>' +
      '<div class="stolpe" role="img" aria-label="' + esc(navn) + ": " + verdi + ' av 100"><div class="fyll" style="width:' + (animert ? fra : verdi) + '%"' + (animert ? ' data-til="' + verdi + '"' : "") + '></div></div>' +
      '<span class="maaler-verdi">' + verdi + '</span></div>';
  }

  /* ---------- Reisekart ---------- */

  // Posisjoner i en tegning på 340 x 230. Indeks 0 er start, 1-4 er ukene og 5 er løpet.
  const PUNKT = [[22, 200], [82, 168], [140, 120], [205, 128], [255, 84], [305, 40]];
  const STI = "M22 200 C 45 198, 60 172, 82 168 S 120 130, 140 120 S 185 135, 205 128 S 238 96, 255 84 S 285 52, 305 40";

  function posisjon(i) {
    return "left:" + (PUNKT[i][0] / 340 * 100).toFixed(1) + "%;top:" + (PUNKT[i][1] / 230 * 100).toFixed(1) + "%";
  }

  // fra og til er punkter på kartet. Figuren går fra "fra" til "til" når skjermen vises.
  function kartHtml(fra, til) {
    const K = INN.kart;
    let noder = '<div class="node node-start" style="' + posisjon(0) + '"><span class="ikon" aria-hidden="true">🏠</span><span class="navn">' + esc(K.start) + '</span></div>';
    for (let i = 1; i <= 5; i++) {
      const status = i < til ? "ferdig" : i === til ? "na" : "frem";
      const ikon = i === 5 ? K.malIkon : K.ikoner[i - 1];
      const navn = i === 5 ? K.mal : K.uker[i - 1];
      noder += '<div class="node ' + status + '" style="' + posisjon(i) + '"><span class="ikon" aria-hidden="true">' + ikon + '</span><span class="navn">' + esc(navn) + '</span></div>';
    }
    const na = til === 5 ? K.mal : K.uker[til - 1];
    const tilPos = posisjon(til).split(";");
    return '<div class="kart" role="img" aria-label="' + esc(K.aria + na) + '">' +
      '<svg viewBox="0 0 340 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<circle cx="40" cy="36" r="17" fill="#ffd33d" stroke="#1b1b1b" stroke-width="2"/>' +
      '<path d="M0 160 Q 60 118 120 165 T 240 150 T 340 138 V230 H0Z" fill="#9fd37f" opacity=".6"/>' +
      '<path d="M0 192 Q 80 150 160 192 T 340 176 V230 H0Z" fill="#86c566" opacity=".85"/>' +
      '<path d="' + STI + '" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>' +
      '<path d="' + STI + '" stroke="#c9a56b" stroke-width="4" stroke-dasharray="2 11" fill="none" stroke-linecap="round"/></svg>' +
      noder +
      '<span class="truls" aria-hidden="true">😏🍕</span>' +
      '<div class="figur" style="' + posisjon(fra) + '" data-til-left="' + tilPos[0].split(":")[1] + '" data-til-top="' + tilPos[1].split(":")[1] + '">' +
      '<span class="figur-i" aria-hidden="true">' + esc(st.avatar) + '</span></div></div>';
  }

  function konfetti() {
    const farger = ["#ff6a2b", "#ffd33d", "#2aa876", "#1b1b1b", "#ff4d63"];
    let h = '<div class="konfetti" aria-hidden="true">';
    for (let i = 0; i < 44; i++) {
      h += '<i style="left:' + Math.round(Math.random() * 100) + "%;background:" + farger[i % farger.length] +
        ";animation-delay:" + (Math.random() * 0.9).toFixed(2) + "s;--dx:" + Math.round((Math.random() - 0.5) * 160) + 'px"></i>';
    }
    return h + "</div>";
  }

  function hud(visMaalere) {
    const total = M.totalPoeng(st);
    return '<header class="hud">' +
      '<div class="hud-rad"><span class="hud-avatar" aria-hidden="true">' + esc(st.avatar) + '</span>' +
      '<span class="hud-navn">' + esc(st.navn) + '</span>' +
      '<span class="hud-uke">Uke ' + Math.min(st.uke, INN.antallUker) + ' av ' + INN.antallUker + '</span>' +
      '<span class="hud-poeng">⭐ ' + total + '</span></div>' +
      (visMaalere
        ? '<div class="maalere">' + maaler(T.form, st.form, "form") + maaler(T.motivasjon, st.motivasjon, "mot") + maaler(T.risiko, st.risiko, "risiko") + '</div>'
        : "") +
      '</header>';
  }

  function boble(hvem, tekst) {
    return '<div class="boble"><span class="boble-hvem" aria-hidden="true">' + hvem + '</span><p>' + fyll(tekst) + '</p></div>';
  }

  function endring(fra, til, lavtErBra) {
    const d = til - fra;
    const tegn = d > 0 ? "▲ +" + d : d < 0 ? "▼ " + d : "–";
    const bra = lavtErBra ? d < 0 : d > 0;
    const darlig = lavtErBra ? d > 0 : d < 0;
    return '<span class="endring ' + (bra ? "opp" : darlig ? "ned" : "likt") + '">' + tegn + '</span>';
  }

  /* ---------- Startskjerm og oppsett ---------- */

  function skjermStart() {
    st = null;
    const harLagring = !!hent(LAGRING);
    vis('<section class="kort start">' +
      '<div class="logo" aria-hidden="true"><span class="logo-løper">🏃</span><span class="logo-pizza">🍕</span></div>' +
      '<h1>' + esc(T.tittel) + '</h1>' +
      '<p class="under">' + esc(T.undertittel) + '</p>' +
      '<div class="knapper">' +
      '<button class="knapp stor" data-handling="oppsett">' + esc(T.spill) + '</button>' +
      (harLagring ? '<button class="knapp" data-handling="fortsett">' + esc(T.fortsett) + '</button>' : "") +
      '<button class="knapp sekundaer" data-handling="poengliste">' + esc(T.poengliste) + '</button>' +
      '<button class="knapp lenke" data-handling="om">' + esc(T.om) + '</button>' +
      '</div></section>');
  }

  function skjermOm() {
    const url = {};
    INN.sporsmal.forEach(q => { url[q.kilde] = true; });
    const lenker = Object.keys(url).map(u => '<li><a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(u.replace("https://", "")) + '</a></li>').join("");
    vis('<section class="kort">' +
      '<h2>' + esc(T.om) + '</h2>' +
      T.omTekst.map(t => '<p>' + esc(t) + '</p>').join("") +
      '<h3>' + esc(T.kilder) + '</h3><ul class="kildeliste">' + lenker + '</ul>' +
      '<div class="knapper"><button class="knapp" data-handling="start">' + esc(T.tilbake) + '</button></div></section>');
  }

  function skjermOppsett() {
    ui.avatar = ui.avatar || INN.avatarer[0];
    ui.nivaa = ui.nivaa || 1;
    vis('<section class="kort">' +
      '<h2>Lag karakteren din</h2>' +
      '<label for="alias">' + esc(T.alias) + '</label>' +
      '<input id="alias" type="text" maxlength="16" autocomplete="off" value="' + esc(ui.alias || "") + '" aria-describedby="aliasHjelp">' +
      '<p class="hjelp" id="aliasHjelp">' + esc(T.aliasHjelp) + '</p>' +
      '<label for="navn">' + esc(T.karakternavn) + '</label>' +
      '<input id="navn" type="text" maxlength="16" autocomplete="off" value="' + esc(ui.navn || "") + '">' +
      '<p class="skjemafeil" id="oppsettFeil" role="alert"></p>' +
      '<fieldset><legend>' + esc(T.velgAvatar) + '</legend><div class="avatarer">' +
      INN.avatarer.map(a => '<button type="button" class="avatar' + (a === ui.avatar ? " valgt" : "") + '" data-handling="avatar" data-verdi="' + esc(a) + '" aria-pressed="' + (a === ui.avatar) + '">' + esc(a) + '</button>').join("") +
      '</div></fieldset>' +
      '<fieldset><legend>' + esc(T.velgNivaa) + '</legend><div class="nivaaer">' +
      INN.nivaaer.map(n => '<button type="button" class="nivaa' + (n.id === ui.nivaa ? " valgt" : "") + '" data-handling="nivaa" data-verdi="' + n.id + '" aria-pressed="' + (n.id === ui.nivaa) + '"><strong>' + esc(n.navn) + '</strong><span>' + esc(n.tekst) + '</span></button>').join("") +
      '</div></fieldset>' +
      '<div class="knapper"><button class="knapp stor" data-handling="startReise">' + esc(T.spill) + '</button>' +
      '<button class="knapp lenke" data-handling="start">' + esc(T.tilbake) + '</button></div></section>');
  }

  function startReise() {
    const alias = document.getElementById("alias").value.trim();
    const navn = document.getElementById("navn").value.trim();
    ui.alias = alias; ui.navn = navn;
    const feil = document.getElementById("oppsettFeil");
    if (alias.length < 2 || alias.length > 16) { feil.textContent = T.aliasFeil; return; }
    if (navn.length < 1 || navn.length > 16) { feil.textContent = T.navnFeil; return; }
    st = M.nyttSpill({ alias: alias, navn: navn, avatar: ui.avatar, nivaa: ui.nivaa });
    ui.introIdx = 0;
    skjermIntro();
  }

  /* ---------- Historie og Coopertest ---------- */

  function skjermIntro() {
    const i = ui.introIdx;
    const s = INN.historie.intro[i];
    const siste = i === INN.historie.intro.length - 1;
    vis(hud(false) + '<section class="kort">' + boble(s.hvem, s.tekst) +
      '<div class="knapper"><button class="knapp stor" data-handling="introNeste">' + esc(siste ? "Til første test" : T.neste) + '</button></div></section>');
  }

  function skjermTest(type) {
    ui.testType = type;
    const tekst = type === "test1" ? INN.historie.testStart : INN.historie.testMidt;
    vis(hud(false) + '<section class="kort"><h2>' + esc(T.testTittel) + '</h2>' + boble("🧢", tekst) +
      '<div class="knapper"><button class="knapp stor" data-handling="startTest">' + esc(T.testStart) + '</button></div></section>');
  }

  function startTest() {
    const type = ui.testType;
    const liste = M.velgSporsmal(st, type, type === "test1" ? 1 : 2);
    kjorSporsmal(liste, visTestResultat);
  }

  function visTestResultat() {
    const meter = M.cooper(st);
    const forrige = st.coopertester.length > 1 ? st.coopertester[st.coopertester.length - 2].meter : null;
    let sammenlign = "";
    if (forrige !== null) {
      const d = meter - forrige;
      sammenlign = '<p class="sammenlign">' + esc(T.tidligere) + ": " + forrige + " m. " +
        (d > 0 ? "Du har løpt " + d + " meter lenger!" : d < 0 ? "Du løp " + (-d) + " meter kortere denne gangen." : "Likt resultat.") + '</p>';
    }
    vis(hud(false) + '<section class="kort"><h2>' + esc(T.testTittel) + '</h2>' +
      '<p class="stort-tall">' + meter + ' m</p><p>på 12 minutter</p>' + sammenlign +
      boble("🧢", forrige === null ? "Der har vi utgangspunktet. Nå trener vi, og så tester vi igjen. Det er sånn man kontrollerer at treningen virker." : "Der ser vi hva treningen har gjort. Nå justerer vi planen for de to siste ukene.") +
      '<div class="knapper"><button class="knapp stor" data-handling="etterTest">' + esc(T.neste) + '</button></div></section>');
  }

  /* ---------- Uke: start, plan, oppvarming ---------- */

  function skjermUkeStart() {
    lagre(LAGRING, st);
    const u = INN.historie.uke[st.uke];
    ui.plan = [null, null, null, null];
    ui.aktiv = 0;
    ui.oppv = null;
    vis(hud(true) + '<section class="kort"><h2>' + esc(u.tittel) + '</h2>' + kartHtml(st.uke - 1, st.uke) + boble("🧢", u.tekst) +
      (st.skadet ? '<p class="advarsel">🩹 ' + fyll(T.skadetUke) + '</p>' : "") +
      '<div class="knapper"><button class="knapp stor" data-handling="tilPlan">' + esc(T.planTittel) + '</button></div></section>');
  }

  function tipsHtml() {
    const liste = '<ul class="tips">' + INN.tips.map(t => '<li>' + esc(t) + '</li>').join("") + '</ul>';
    if (st.nivaa === 1) { return '<section class="tipsboks"><h3>🧢 ' + esc(T.rolfTips) + '</h3>' + liste + '</section>'; }
    if (st.nivaa === 2) { return '<details class="tipsboks"><summary>🧢 ' + esc(T.visTips) + '</summary>' + liste + '</details>'; }
    return "";
  }

  function hardhetPrikker(n) {
    return "●".repeat(n) + "○".repeat(3 - n);
  }

  function skjermPlan(behold) {
    const tilgjengelig = M.tilgjengeligeOkter(st);
    const forrige = st.historikkPlan.length ? '<p class="forrige">Forrige uke: ' +
      st.historikkPlan.map(id => INN.okter[id].emoji).join(" ") + '</p>' : "";
    const dager = ui.plan.map((id, i) =>
      '<button class="dag' + (i === ui.aktiv ? " aktiv" : "") + (id ? " fylt" : "") + '" data-handling="dag" data-i="' + i + '" aria-label="' + esc(T.dag) + " " + (i + 1) + (id ? ": " + esc(INN.okter[id].navn) : ": ikke valgt") + '">' +
      '<span class="dag-nr">' + esc(T.dag) + " " + (i + 1) + '</span><span class="dag-ikon">' + (id ? INN.okter[id].emoji : "❔") + '</span></button>').join("");
    const kort = Object.keys(INN.okter).map(id => {
      const o = INN.okter[id];
      const av = tilgjengelig.indexOf(id) === -1;
      return '<button class="okt" data-handling="okt" data-id="' + id + '"' + (av ? " disabled" : "") + '>' +
        '<span class="okt-ikon" aria-hidden="true">' + o.emoji + '</span>' +
        '<span class="okt-tekst"><strong>' + esc(o.navn) + '</strong><span>' + esc(o.beskrivelse) + '</span></span>' +
        '<span class="okt-hardhet" title="Hardhet" aria-label="Hardhet ' + o.hardhet + ' av 3">' + hardhetPrikker(o.hardhet) + '</span></button>';
    }).join("");
    const ferdig = ui.plan.every(Boolean);
    vis(hud(true) + '<section class="kort"><h2>' + esc(T.planTittel) + '</h2>' +
      (st.skadet ? '<p class="advarsel">🩹 ' + fyll(T.skadetUke) + '</p>' : "") +
      '<p>' + esc(T.planHjelp) + '</p>' + forrige +
      '<div class="dager">' + dager + '</div>' +
      '<div class="okter">' + kort + '</div>' +
      tipsHtml() +
      '<div class="knapper"><button class="knapp stor" data-handling="tilOppvarming"' + (ferdig ? "" : " disabled") + '>' + esc(T.oppvTittel) + '</button></div></section>', behold);
  }

  function skjermOppvarming() {
    const kort = Object.keys(INN.oppvarming).map(id => {
      const o = INN.oppvarming[id];
      return '<button class="okt" data-handling="oppv" data-id="' + id + '"><span class="okt-ikon" aria-hidden="true">' + o.emoji + '</span>' +
        '<span class="okt-tekst"><strong>' + esc(o.navn) + '</strong><span>' + esc(o.beskrivelse) + '</span></span></button>';
    }).join("");
    vis(hud(true) + '<section class="kort"><h2>' + esc(T.oppvTittel) + '</h2>' + boble("🧢", T.oppvHjelp) +
      '<div class="okter">' + kort + '</div></section>');
  }

  /* ---------- Uka går, spørsmål, resultat ---------- */

  function skjermUkeforlop() {
    const dager = ui.plan.map((id, i) => {
      const o = INN.okter[id];
      return '<li style="animation-delay:' + (i * 0.35) + 's"><span class="dag-ikon">' + o.emoji + '</span><div><strong>' + esc(T.dag) + " " + (i + 1) + ": " + esc(o.navn) + '</strong><p>' + fyll(tilfeldig(o.dagtekst)) + '</p></div></li>';
    }).join("");
    vis(hud(false) + '<section class="kort"><h2>' + esc(T.ukaGar) + '</h2><ol class="forlop">' + dager + '</ol>' +
      '<div class="knapper"><button class="knapp stor" data-handling="ukeSporsmal">' + esc(T.underveis) + '</button></div></section>');
  }

  function kjorSporsmal(liste, ferdig) {
    ui.sp = { liste: liste, i: 0, ferdig: ferdig, besvart: false };
    if (!liste.length) { ferdig(); return; }
    skjermSporsmal();
  }

  function skjermSporsmal() {
    const sp = ui.sp;
    const q = sp.liste[sp.i];
    sp.besvart = false;
    const hvem = /^\{navn\}/.test(q.scenario) ? st.avatar : /^Truls/.test(q.scenario) ? "😏" : "🧢";
    const bokstaver = ["A", "B", "C", "D"];
    vis(hud(false) + '<section class="kort"><p class="teller">Spørsmål ' + (sp.i + 1) + " av " + sp.liste.length + '</p>' +
      boble(hvem, q.scenario) +
      '<h2 class="spm">' + fyll(q.sporsmal) + '</h2>' +
      '<div class="valg">' + q.valg.map((v, i) => '<button class="valg-knapp" data-handling="svar" data-i="' + i + '"><span class="bokstav">' + bokstaver[i] + '</span><span>' + fyll(v.tekst) + '</span></button>').join("") + '</div>' +
      '<div id="tilbakemelding" aria-live="polite"></div></section>');
  }

  function svarSporsmal(i) {
    const sp = ui.sp;
    if (sp.besvart) { return; }
    sp.besvart = true;
    const q = sp.liste[sp.i];
    const r = M.svar(st, q, i);
    const knapper = app.querySelectorAll(".valg-knapp");
    knapper.forEach((k, idx) => {
      k.disabled = true;
      if (q.valg[idx].riktig) { k.classList.add("riktig"); }
      else if (idx === i) { k.classList.add("feil"); }
    });
    document.getElementById("tilbakemelding").innerHTML =
      '<div class="tilbake ' + (r.riktig ? "riktig" : "feil") + '"><strong>' + (r.riktig ? "✅ " + esc(T.riktig) + " +" + r.poeng + " poeng" : "❌ " + esc(T.feil)) + '</strong>' +
      '<p>' + esc(q.forklaring) + '</p>' +
      '<a href="' + esc(q.kilde) + '" target="_blank" rel="noopener noreferrer">' + esc(T.lesMer) + '</a></div>' +
      '<div class="knapper"><button class="knapp stor" data-handling="spNeste">' + esc(T.neste) + '</button></div>';
    const knapp = app.querySelector('[data-handling="spNeste"]');
    if (knapp) { knapp.focus(); }
  }

  function spNeste() {
    const sp = ui.sp;
    if (sp.i < sp.liste.length - 1) { sp.i++; skjermSporsmal(); }
    else { sp.ferdig(); }
  }

  function notetekst(note) {
    const n = INN.noter[note.id];
    return (note.variant && n[note.variant]) || (note.ok ? n.ok : n.feil);
  }

  function endringsrad(navn, type, fra, til, lavtErBra) {
    return '<div class="endring-rad ' + type + '"><span class="e-navn">' + esc(navn) + '</span>' +
      '<div class="stolpe" role="img" aria-label="' + esc(navn) + ": fra " + fra + " til " + til + '"><div class="fyll" style="width:' + fra + '%" data-til="' + til + '"></div></div>' +
      '<strong>' + fra + " → " + til + '</strong>' + endring(fra, til, lavtErBra) + '</div>';
  }

  function skjermUkeResultat() {
    const v = ui.vurdering;
    const h = st.historikk[st.historikk.length - 1];
    const noter = v.noter.map(n => '<li class="' + (n.ok ? "ok" : "feil") + '"><span class="merke" aria-hidden="true">' + (n.ok ? "✅" : "⚠️") + '</span><div><strong>' + esc(INN.noter[n.id].tittel) + '</strong><p>' + esc(notetekst(n)) + '</p></div></li>').join("");
    const sisteUke = st.uke >= INN.antallUker;
    vis(hud(false) + '<section class="kort"><h2>' + esc(T.ukeResultat) + "</h2>" +
      '<div class="endringer">' +
      endringsrad(T.form, "form", h.fra.form, st.form, false) +
      endringsrad(T.motivasjon, "mot", h.fra.motivasjon, st.motivasjon, false) +
      endringsrad(T.risiko, "risiko", h.fra.risiko, st.risiko, true) + '</div>' +
      (v.skade ? '<p class="advarsel">🩹 ' + fyll(T.skadeTekst) + '</p>' : "") +
      '<ul class="noter">' + noter + '</ul>' +
      '<p class="poengrad">+' + v.planPoeng + ' planpoeng denne uka</p>' +
      '<div class="knapper"><button class="knapp stor" data-handling="nesteUke">' + esc(sisteUke ? T.tilLopet : T.nesteUke) + '</button></div></section>');
  }

  /* ---------- Løpsdag og avslutning ---------- */

  function skjermLop() {
    slett(LAGRING);
    vis(hud(true) + '<section class="kort"><h2>' + esc(T.lopsdag) + '</h2>' + kartHtml(4, 5) + boble("📣", INN.historie.lopsdag) +
      '<div class="knapper"><button class="knapp stor" data-handling="lop">Løp!</button></div></section>');
  }

  function skjermLopResultat() {
    const res = M.lop(st);
    const r = INN.lop[res];
    const total = M.totalPoeng(st);
    const liste = hent(POENG) || [];
    const post = { alias: st.alias, poeng: total, nivaa: st.nivaa, resultat: res, id: Date.now() };
    liste.push(post);
    liste.sort((a, b) => b.poeng - a.poeng);
    lagre(POENG, liste.slice(0, 50));
    ui.siste = post.id;
    const ikon = res === "seier" ? "🏆" : res === "nesten" ? "🥈" : "🍕";
    vis((res === "seier" ? konfetti() : "") + '<section class="kort resultat ' + res + '"><div class="stort-ikon" aria-hidden="true">' + ikon + '</div>' +
      '<h2>' + esc(r.tittel) + '</h2><p>' + fyll(r.tekst) + (st.skadet ? esc(INN.lop.skadet) : "") + '</p>' +
      '<div class="sluttmaalere">' + maaler(T.form, st.form, "form") + maaler(T.motivasjon, st.motivasjon, "mot") + '</div>' +
      '<table class="poengtabell"><tbody>' +
      '<tr><td>Kunnskapspoeng</td><td>' + st.poengKunnskap + '</td></tr>' +
      '<tr><td>Planpoeng</td><td>' + st.poengPlan + '</td></tr>' +
      '<tr><td>Løpsresultat</td><td>' + st.poengResultat + '</td></tr>' +
      '<tr class="sum"><td>Totalt, ' + esc(st.alias) + '</td><td>' + total + '</td></tr></tbody></table>' +
      '<p class="hjelp">' + esc(T.lagret) + '</p>' +
      '<div class="knapper"><button class="knapp stor" data-handling="poengliste">' + esc(T.poengliste) + '</button>' +
      '<button class="knapp" data-handling="start">' + esc(T.spillIgjen) + '</button></div></section>');
  }

  function skjermPoengliste() {
    const liste = (hent(POENG) || []).slice(0, 10);
    const rader = liste.map((p, i) => '<tr' + (p.id === ui.siste ? ' class="siste"' : "") + '><td>' + (i + 1) + '</td><td>' + esc(p.alias) + '</td><td>' + esc(INN.nivaaer[p.nivaa - 1].navn) + '</td><td>' + p.poeng + '</td></tr>').join("");
    vis('<section class="kort"><h2>' + esc(T.poengliste) + '</h2>' +
      (liste.length
        ? '<table class="poengliste"><thead><tr><th>#</th><th>' + esc(T.alias) + '</th><th>Nivå</th><th>' + esc(T.poeng) + '</th></tr></thead><tbody>' + rader + '</tbody></table>'
        : '<p>' + esc(T.tomPoengliste) + '</p>') +
      '<p class="hjelp">' + esc(T.poenglisteMerknad) + '</p>' +
      '<div class="knapper"><button class="knapp" data-handling="start">' + esc(T.tilbake) + '</button>' +
      (liste.length ? '<button class="knapp lenke" data-handling="slettPoeng">' + esc(T.slettPoeng) + '</button>' : "") + '</div></section>');
  }

  /* ---------- Handlinger ---------- */

  function planFerdigBygd() {
    st.historikkPlan = ui.plan.slice();
    ui.vurdering = M.vurderUke(st, { okter: ui.plan, oppvarming: ui.oppv });
    M.brukUke(st, ui.vurdering);
    skjermUkeforlop();
  }

  const handlinger = {
    start: skjermStart,
    om: skjermOm,
    poengliste: skjermPoengliste,
    oppsett: skjermOppsett,
    slettPoeng: function () { slett(POENG); skjermPoengliste(); },
    fortsett: function () {
      const l = hent(LAGRING);
      if (!l) { skjermStart(); return; }
      st = l;
      skjermUkeStart();
    },
    avatar: function (d, el) {
      ui.avatar = d.verdi;
      app.querySelectorAll(".avatar").forEach(k => { k.classList.toggle("valgt", k === el); k.setAttribute("aria-pressed", String(k === el)); });
    },
    nivaa: function (d, el) {
      ui.nivaa = Number(d.verdi);
      app.querySelectorAll(".nivaa").forEach(k => { k.classList.toggle("valgt", k === el); k.setAttribute("aria-pressed", String(k === el)); });
    },
    startReise: startReise,
    introNeste: function () {
      ui.introIdx++;
      if (ui.introIdx < INN.historie.intro.length) { skjermIntro(); } else { skjermTest("test1"); }
    },
    startTest: startTest,
    etterTest: function () { skjermUkeStart(); },
    tilPlan: function () { skjermPlan(false); },
    dag: function (d) { ui.aktiv = Number(d.i); skjermPlan(true); },
    okt: function (d) {
      ui.plan[ui.aktiv] = d.id;
      const neste = ui.plan.findIndex(x => !x);
      ui.aktiv = neste === -1 ? ui.aktiv : neste;
      skjermPlan(true);
    },
    tilOppvarming: skjermOppvarming,
    oppv: function (d) { ui.oppv = d.id; planFerdigBygd(); },
    ukeSporsmal: function () { kjorSporsmal(M.velgSporsmal(st, st.uke, 3), skjermUkeResultat); },
    svar: function (d) { svarSporsmal(Number(d.i)); },
    spNeste: spNeste,
    nesteUke: function () {
      if (st.uke >= INN.antallUker) { skjermLop(); return; }
      st.uke++;
      if (st.uke === 3) { skjermTest("test2"); } else { skjermUkeStart(); }
    },
    lop: skjermLopResultat
  };

  app.addEventListener("click", function (e) {
    const el = e.target.closest("[data-handling]");
    if (!el || el.disabled) { return; }
    const h = handlinger[el.dataset.handling];
    if (h) { h(el.dataset, el); }
  });

  skjermStart();
})();
