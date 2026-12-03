// Spillregler. Ingen nettleserkode her, slik at logikken kan testes i Node.
(function (rot) {
  "use strict";

  var INN = rot.INNHOLD || require("./innhold.nb.js");
  var OKTER = INN.okter;
  var ANTALL_DAGER = 4;

  var OPPVARMING_RISIKO = {
    hard: { ingen: 10, kort: 3, grundig: -2 },
    middels: { ingen: 6, kort: 0, grundig: -1 },
    lett: { ingen: 3, kort: 0, grundig: -1 }
  };

  function klem(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sum(liste, f) { return liste.reduce(function (s, x) { return s + f(x); }, 0); }

  function blande(liste, rng) {
    var a = liste.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nyttSpill(valg) {
    return {
      alias: valg.alias,
      navn: valg.navn,
      avatar: valg.avatar,
      nivaa: valg.nivaa,
      uke: 1,
      form: 15,
      motivasjon: 70,
      risiko: 10,
      skadet: false,
      forrigeBelastning: 4,
      forrigeSignatur: "",
      poengKunnskap: 0,
      poengPlan: 0,
      poengResultat: 0,
      brukte: [],
      historikkPlan: [],
      coopertester: [],
      historikk: []
    };
  }

  function tilgjengeligeOkter(st) {
    return st.skadet ? ["hvile", "sykkel"] : Object.keys(OKTER);
  }

  function vurderUke(st, plan) {
    var okter = plan.okter.map(function (id) { return OKTER[id]; });
    var trene = okter.filter(function (o) { return o.id !== "hvile"; });
    var n = trene.length;
    var belastning = sum(okter, function (o) { return o.belastning; });
    var harde = okter.filter(function (o) { return o.hard; }).length;
    var lop = okter.filter(function (o) { return o.lop; }).length;
    var typer = {};
    trene.forEach(function (o) { typer[o.id] = true; });
    var antallTyper = Object.keys(typer).length;
    var signatur = plan.okter.slice().sort().join(",");

    var mult = 1;
    var risikoTillegg = 0;
    var motTillegg = 0;
    var noter = [];
    var skadet = st.skadet;

    // Hyppighet og kontinuitet
    var hyppOk = skadet || n >= 2;
    if (!hyppOk) { mult *= 0.4; }
    noter.push({ id: "hyppighet", ok: hyppOk });

    // Variasjon
    var varOk = skadet || antallTyper >= 2;
    if (!varOk && n >= 2) { motTillegg -= 6; }
    noter.push({ id: "variasjon", ok: varOk });

    // Spesifisitet
    var spesOk = skadet || lop >= 1;
    if (!spesOk) { mult *= 0.5; }
    noter.push({ id: "spesifisitet", ok: spesOk, variant: skadet ? "skadet" : null });

    // Progresjon
    var progOk = true;
    var progVariant = "ok";
    if (skadet) {
      progVariant = "skadet";
    } else if (belastning - st.forrigeBelastning > 4) {
      progOk = false; progVariant = "for_mye"; risikoTillegg += 8; mult *= 0.7;
    } else if (belastning < st.forrigeBelastning - 1) {
      progOk = false; progVariant = "for_lite"; mult *= 0.7;
    } else if (st.uke >= 3 && st.forrigeSignatur === signatur) {
      progOk = false; progVariant = "stagnasjon"; mult *= 0.5;
    }
    noter.push({ id: "progresjon", ok: progOk, variant: progVariant });

    // Restitusjon
    var restOk = n <= 3;
    if (!restOk) { risikoTillegg += 8; mult *= 0.6; }
    noter.push({ id: "restitusjon", ok: restOk });

    // Harde og lette økter
    var grense = st.uke <= 2 ? 1 : 2;
    var hardeOk = harde <= grense;
    if (!hardeOk) { risikoTillegg += 6 * (harde - grense); mult *= 0.7; }
    noter.push({ id: "harde", ok: hardeOk });

    // Oppvarming
    var hardest = trene.length ? Math.max.apply(null, trene.map(function (o) { return o.belastning; })) : 0;
    var niva = hardest >= 4 ? "hard" : hardest >= 3 ? "middels" : "lett";
    var oppv = plan.oppvarming || "ingen";
    var oppvOk = true;
    var oppvVariant = "ok";
    if (n > 0) {
      risikoTillegg += OPPVARMING_RISIKO[niva][oppv];
      oppvOk = niva === "hard" ? oppv === "grundig" : oppv !== "ingen";
      if (oppvOk && niva === "hard") { oppvVariant = "ok_hard"; }
      if (!oppvOk) { oppvVariant = "feil"; }
    }
    noter.push({ id: "oppvarming", ok: oppvOk, variant: oppvVariant });

    var antallOk = noter.filter(function (x) { return x.ok; }).length;
    var motFaktor = klem(st.motivasjon / 50, 0.6, 1);
    var formGevinst = sum(trene, function (o) { return o.form; }) * mult * motFaktor * (1 - st.form / 250);
    formGevinst = Math.round(formGevinst);

    var nyRisiko = klem(Math.round(st.risiko * 0.5 + sum(okter, function (o) { return o.risiko; }) + risikoTillegg), 0, 100);
    var nyMot = klem(Math.round(st.motivasjon + sum(okter, function (o) { return o.motivasjon; }) + motTillegg + (antallOk >= 6 ? 3 : 0)), 0, 100);
    var nyForm = klem(st.form + formGevinst, 0, 100);
    var skade = nyRisiko >= 70;
    if (skade) {
      nyForm = klem(st.form - 3, 0, 100);
      nyMot = klem(nyMot - 15, 0, 100);
      nyRisiko = 35;
    }

    return {
      noter: noter,
      antallOk: antallOk,
      planPoeng: antallOk * 4,
      belastning: belastning,
      signatur: signatur,
      nyForm: nyForm,
      nyMot: nyMot,
      nyRisiko: nyRisiko,
      skade: skade,
      oppvarmingNiva: niva
    };
  }

  function brukUke(st, v) {
    st.historikk.push({
      uke: st.uke,
      fra: { form: st.form, motivasjon: st.motivasjon, risiko: st.risiko },
      til: { form: v.nyForm, motivasjon: v.nyMot, risiko: v.nyRisiko }
    });
    st.form = v.nyForm;
    st.motivasjon = v.nyMot;
    st.risiko = v.nyRisiko;
    st.forrigeBelastning = v.belastning;
    st.forrigeSignatur = v.signatur;
    st.poengPlan += v.planPoeng;
    st.skadet = v.skade;
  }

  function velgSporsmal(st, uke, antall, rng) {
    rng = rng || Math.random;
    var pool = INN.sporsmal.filter(function (q) {
      return q.uke === uke && q.trinn <= st.nivaa && st.brukte.indexOf(q.id) === -1;
    });
    pool = blande(pool, rng).sort(function (a, b) {
      var ap = a.trinn === st.nivaa ? 1 : 0;
      var bp = b.trinn === st.nivaa ? 1 : 0;
      return bp - ap || b.trinn - a.trinn;
    });
    return pool.slice(0, antall).map(function (q) {
      var valg = q.valg.map(function (tekst, i) { return { tekst: tekst, riktig: i === q.riktig }; });
      return {
        id: q.id, uke: q.uke, trinn: q.trinn, bit: q.bit, kilde: q.kilde,
        scenario: q.scenario, sporsmal: q.sporsmal, forklaring: q.forklaring,
        valg: blande(valg, rng)
      };
    });
  }

  function svar(st, sp, valgtIndex) {
    var riktig = !!sp.valg[valgtIndex].riktig;
    var poeng = riktig ? INN.poengPerTrinn[sp.trinn] : 0;
    st.brukte.push(sp.id);
    st.poengKunnskap += poeng;
    var motEndring = riktig ? 1 : -2;
    st.motivasjon = klem(st.motivasjon + motEndring, 0, 100);
    return { riktig: riktig, poeng: poeng, motEndring: motEndring };
  }

  function cooper(st, rng) {
    rng = rng || Math.random;
    var meter = Math.round(1150 + st.form * 17 + (rng() - 0.5) * 80);
    st.coopertester.push({ uke: st.uke, meter: meter });
    return meter;
  }

  function lop(st) {
    var resultat;
    if (!st.skadet && st.form >= 60 && st.risiko < 70 && st.motivasjon >= 35) {
      resultat = "seier";
    } else if (st.form >= 35) {
      resultat = "nesten";
    } else {
      resultat = "tap";
    }
    st.poengResultat = INN.poengResultat[resultat];
    return resultat;
  }

  function totalPoeng(st) {
    return st.poengKunnskap + st.poengPlan + st.poengResultat;
  }

  var MOTOR = {
    nyttSpill: nyttSpill,
    tilgjengeligeOkter: tilgjengeligeOkter,
    vurderUke: vurderUke,
    brukUke: brukUke,
    velgSporsmal: velgSporsmal,
    svar: svar,
    cooper: cooper,
    lop: lop,
    totalPoeng: totalPoeng,
    ANTALL_DAGER: ANTALL_DAGER
  };

  rot.MOTOR = MOTOR;
  if (typeof module !== "undefined" && module.exports) { module.exports = MOTOR; }
})(typeof window !== "undefined" ? window : globalThis);
