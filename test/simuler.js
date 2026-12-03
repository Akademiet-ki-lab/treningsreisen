// Balansetest: kjør med `node spill/test/simuler.js`
const INN = require("../js/innhold.nb.js");
const M = require("../js/motor.js");

const strategier = {
  "God plan (varierer, hviler, øker gradvis)": {
    uker: [
      { okter: ["rolig", "fartslek", "rolig", "hvile"], oppvarming: "kort" },
      { okter: ["rolig", "fartslek", "sykkel", "hvile"], oppvarming: "kort" },
      { okter: ["fartslek", "lang", "rolig", "hvile"], oppvarming: "kort" },
      { okter: ["fartslek", "rolig", "lang", "hvile"], oppvarming: "kort" }
    ]
  },
  "God plan med intervall og grundig oppvarming": {
    uker: [
      { okter: ["rolig", "fartslek", "sykkel", "hvile"], oppvarming: "kort" },
      { okter: ["rolig", "intervall", "sykkel", "hvile"], oppvarming: "grundig" },
      { okter: ["fartslek", "lang", "rolig", "hvile"], oppvarming: "kort" },
      { okter: ["rolig", "intervall", "lang", "hvile"], oppvarming: "grundig" }
    ]
  },
  "Hardkjører (4 intervaller, ingen oppvarming)": {
    uker: Array(4).fill({ okter: ["intervall", "intervall", "intervall", "intervall"], oppvarming: "ingen" })
  },
  "Sofa (nesten ingen trening)": {
    uker: Array(4).fill({ okter: ["hvile", "hvile", "rolig", "hvile"], oppvarming: "kort" })
  },
  "Samme tur hver gang (ingen progresjon)": {
    uker: Array(4).fill({ okter: ["rolig", "rolig", "rolig", "hvile"], oppvarming: "kort" })
  },
  "Bare svømming og ballspill (ingen løping)": {
    uker: Array(4).fill({ okter: ["sykkel", "ball", "sykkel", "hvile"], oppvarming: "kort" })
  }
};

function kjor(navn, strategi, nivaa, svarRiktig) {
  const st = M.nyttSpill({ alias: "test", navn: "Test", avatar: "x", nivaa });
  const rng = () => 0.5;
  M.cooper(st, rng);
  const rader = [];
  for (let u = 1; u <= INN.antallUker; u++) {
    st.uke = u;
    const plan = strategi.uker[u - 1];
    const v = M.vurderUke(st, plan);
    M.brukUke(st, v);
    M.velgSporsmal(st, u, 3, rng).forEach(sp => {
      const idx = svarRiktig ? sp.valg.findIndex(x => x.riktig) : sp.valg.findIndex(x => !x.riktig);
      M.svar(st, sp, idx);
    });
    rader.push(`u${u}: form ${st.form}, mot ${st.motivasjon}, risiko ${st.risiko}${v.skade ? " SKADE" : ""} (plan ${v.antallOk}/7)`);
  }
  const resultat = M.lop(st);
  console.log(`\n${navn} | nivå ${nivaa} | svar ${svarRiktig ? "riktige" : "feil"}`);
  rader.forEach(r => console.log("  " + r));
  console.log(`  => ${resultat}, poeng: kunnskap ${st.poengKunnskap}, plan ${st.poengPlan}, resultat ${st.poengResultat}, totalt ${M.totalPoeng(st)}`);
}

Object.keys(strategier).forEach(n => kjor(n, strategier[n], 1, true));
console.log("\n--- Samme god plan, men alle spørsmål feil ---");
kjor("God plan", strategier["God plan (varierer, hviler, øker gradvis)"], 1, false);

// Strukturkontroller
let feil = 0;
INN.sporsmal.forEach(q => {
  if (!q.valg[q.riktig]) { console.log("Mangler riktig svar:", q.id); feil++; }
  if (new Set(q.valg).size !== q.valg.length) { console.log("Dobbelt valg:", q.id); feil++; }
});
[1, 2, 3, "test1", "test2", 4].forEach(u => {
  [1, 2, 3].forEach(n => {
    const st = M.nyttSpill({ alias: "t", navn: "t", avatar: "x", nivaa: n });
    const antall = M.velgSporsmal(st, u, 3, Math.random).length;
    console.log(`uke ${u}, nivå ${n}: ${antall} spørsmål`);
  });
});
console.log(feil ? `\n${feil} feil` : "\nStrukturkontroll OK");
