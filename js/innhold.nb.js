// Innhold (bokmål). Alle tekster som vises til eleven ligger her, slik at andre språk kan legges til senere.
// Spørsmålene er laget fra kunnskapsbanken (se "bit" for id og "kilde" for NDLA-artikkelen).
(function (rot) {
  "use strict";

  var NDLA = {
    planlegging: "https://ndla.no/nb/r/kroppsoving-vg1/treningsprinsipper/3cffa9e7ea",
    hvorfor: "https://ndla.no/nb/r/kroppsoving-vg1/hvorfor-planlegge-trening/736377dc50",
    hvordan: "https://ndla.no/nb/r/kroppsoving-vg1/hvordan-planlegge-trening/50dd36fdc2",
    testing: "https://ndla.no/nb/r/kroppsoving-vg1/testing/a84404d471",
    mal: "https://ndla.no/nb/r/kroppsoving-vg1/malsetting-og-motivasjon/e54c4806f5",
    hvaOpp: "https://ndla.no/nb/r/kroppsoving-vg1/hva-er-oppvarming/6abc055b38",
    hvorforOpp: "https://ndla.no/nb/r/kroppsoving-vg1/hvorfor-er-oppvarming-viktig/09d85d2c9a",
    hvordanOpp: "https://ndla.no/nb/r/kroppsoving-vg1/hvordan-varme-opp/30ffb83d0b",
    hvaUth: "https://ndla.no/nb/r/kroppsoving-vg3/hva-er-utholdenhet/53db8fe310",
    hvorforUth: "https://ndla.no/nb/r/kroppsoving-vg3/hvorfor-trene-utholdenhet/dbcbe00713",
    hvordanUth: "https://ndla.no/nb/r/kroppsoving-vg3/hvordan-gjennomfore-utholdenhetstrening/0d2329dc02"
  };

  var INNHOLD = {
    spraak: "nb",
    spillnavn: "Treningsreisen",
    antallUker: 4,
    poengPerTrinn: { 1: 10, 2: 15, 3: 20 },
    poengResultat: { seier: 100, nesten: 50, tap: 10 },

    nivaaer: [
      { id: 1, navn: "Nybegynner", tekst: "Vg1: Rolf gir deg tips underveis." },
      { id: 2, navn: "Viderekommen", tekst: "Vg2: Rolf gir tips hvis du ber om det." },
      { id: 3, navn: "Ekspert", tekst: "Vg3: Du planlegger helt selv." }
    ],

    avatarer: ["🧑‍🎤", "🧑‍🚀", "🧑‍🍳", "🧑‍🎨", "🦊", "🐻"],

    okter: {
      rolig: {
        id: "rolig", navn: "Rolig joggetur", emoji: "🏃",
        beskrivelse: "Rolig tempo hele veien.",
        belastning: 2, hard: false, lop: true, form: 5, risiko: 2, motivasjon: 0, hardhet: 1,
        dagtekst: [
          "{navn} jogger rolig og hilser på en hund. Hunden hilser tilbake, mest fordi den er interessert i matpakka.",
          "Rolig tur gjennom nabolaget. Rolf sykler ved siden av og roper «FANTASTISK!» ved hvert gatehjørne."
        ]
      },
      lang: {
        id: "lang", navn: "Lang og rolig tur", emoji: "🌲",
        beskrivelse: "Lengre økt i rolig tempo.",
        belastning: 3, hard: false, lop: true, form: 6, risiko: 4, motivasjon: -2, hardhet: 2,
        dagtekst: [
          "Lang tur i skogen. {navn} lover seg selv at neste bakke er den siste. Den var ikke det.",
          "Mye skog, mye tid til å tenke. {navn} tenker mest på pizza."
        ]
      },
      fartslek: {
        id: "fartslek", navn: "Fartslek", emoji: "⚡",
        beskrivelse: "Skift tempo etter følelsen: raskt til neste tre, rolig til neste skilt.",
        belastning: 3, hard: false, lop: true, form: 7, risiko: 5, motivasjon: 2, hardhet: 2,
        dagtekst: [
          "Fartslek! {navn} sprinter til en lyktestolpe, blir tom for luft og småjogger til neste. Rolf noterer: «Kreativ tolkning.»",
          "Rask til benkene, rolig til postkassa. En eldre dame på sykkel forbikjører {navn}. Fartslek er ikke alltid fart."
        ]
      },
      intervall: {
        id: "intervall", navn: "Intervaller", emoji: "🔥",
        beskrivelse: "Harde drag med rolige pauser mellom dem.",
        belastning: 4, hard: true, lop: true, form: 9, risiko: 9, motivasjon: -4, hardhet: 3,
        dagtekst: [
          "Intervaller. Hardt drag, rolig pause, hardt drag. {navn} har sett ansiktet sitt i en vindusrute og angrer.",
          "Rolf roper «TRE TIL!» som om det var VM-finale. Det er det ikke. Det er tirsdag."
        ]
      },
      sykkel: {
        id: "sykkel", navn: "Sykkel- eller svømmetur", emoji: "🚴",
        beskrivelse: "Annen aktivitet som gir variasjon.",
        belastning: 2, hard: false, lop: false, form: 3, risiko: 1, motivasjon: 4, hardhet: 1,
        dagtekst: [
          "{navn} sykler langs fjorden og blir forbikjørt av en pensjonist på el-sykkel. Utsikten er fin likevel.",
          "Svømming! {navn} svømmer 10 lengder og konkluderer med at vann er vått."
        ]
      },
      ball: {
        id: "ball", navn: "Ballspill med kompisene", emoji: "⚽",
        beskrivelse: "Moro og bevegelse sammen med andre.",
        belastning: 2, hard: false, lop: false, form: 3, risiko: 3, motivasjon: 7, hardhet: 2,
        dagtekst: [
          "Ballspill i parken. {navn} scorer på eget mål og feirer likevel. Motivasjonen er høy.",
          "Fotball med gutta. Truls spiller keeper og snakker mest om pizza. Mistenkelig."
        ]
      },
      hvile: {
        id: "hvile", navn: "Hviledag", emoji: "🛋️",
        beskrivelse: "Kroppen bygger seg opp igjen.",
        belastning: 0, hard: false, lop: false, form: 0, risiko: -8, motivasjon: 1, hardhet: 0,
        dagtekst: [
          "Hviledag. {navn} ligger på sofaen og kaller det «treningsrelatert aktivitet».",
          "Hvile, mat og søvn. Rolf sender melding: «Hviledager er også treningsdager. Ikke tull.»"
        ]
      }
    },

    oppvarming: {
      ingen: {
        id: "ingen", navn: "Hopp over", emoji: "⏩",
        beskrivelse: "«Jeg har hastverk, jeg bare løper.»"
      },
      kort: {
        id: "kort", navn: "Kort oppvarming", emoji: "🚶",
        beskrivelse: "Litt rolig jogg og noen svinger med armene."
      },
      grundig: {
        id: "grundig", navn: "Grundig oppvarming", emoji: "🔥",
        beskrivelse: "Gradvis økende jogg med de store muskelgruppene, så øvelser som passer til løping, for eksempel drilløvelser og noen raske drag."
      }
    },

    // Forklaringer som vises etter hver uke. "bit" viser til kunnskapsbanken.
    noter: {
      hyppighet: {
        tittel: "Hyppighet og kontinuitet", bit: "pla-04",
        ok: "Du trente regelmessig. Jevn trening uke etter uke er viktigere enn mye trening i en kort periode.",
        feil: "Du trente for lite denne uka. Regelmessig trening gjennom uka, for eksempel to–tre økter, gir mer enn bare en enkeltøkt."
      },
      variasjon: {
        tittel: "Variasjon", bit: "pla-03",
        ok: "Fin variasjon! Ulike økter hjelper deg å tåle trening, unngå skader og holde motivasjonen oppe.",
        feil: "Samme type økt hele uka blir ensidig. Variasjon hjelper deg å tåle trening og holde motivasjonen oppe."
      },
      spesifisitet: {
        tittel: "Spesifisitet", bit: "pla-05",
        ok: "Du løp nok til at kroppen blir god på nettopp løping.",
        feil: "Ingen løping denne uka. Du blir god på det du trener på, så løping må være med når målet er å løpe.",
        skadet: "Skadeuke: Rolf lar deg slippe rene løpeøkter."
      },
      progresjon: {
        tittel: "Progresjon", bit: "pla-04",
        ok: "Belastningen økte passe fra forrige uke.",
        for_mye: "Belastningen økte for mye fra forrige uke. Du bør øke gradvis og ikke alt på en gang.",
        for_lite: "Belastningen gikk ned fra forrige uke. For å få framgang må du øke belastningen gradvis.",
        stagnasjon: "Du gjorde de samme øktene som forrige uke. Når kroppen har tilpasset seg, stopper framgangen opp, og du må øke belastningen gradvis.",
        skadet: "Skadeuke: Rolf lar deg ta det rolig."
      },
      restitusjon: {
        tittel: "Hvile og restitusjon", bit: "pla-01",
        ok: "Du la inn hvile. Kroppen bygger seg opp igjen under restitusjon, med hvile, mat og søvn.",
        feil: "Ingen hviledag. Jo mer du trener, desto mer restitusjon trenger du."
      },
      harde: {
        tittel: "Harde og lette økter", bit: "pla-02",
        ok: "Fin veksling mellom harde og mindre harde økter.",
        feil: "For mange harde økter. Du bør veksle mellom harde og mindre harde økter."
      },
      oppvarming: {
        tittel: "Oppvarming", bit: "opp-06",
        ok_hard: "Grundig oppvarming før den harde økta. Jo høyere intensitet, desto viktigere er god oppvarming.",
        ok: "Du varmet opp. Det gir en gradvis overgang fra hvile til arbeid.",
        feil: "Du hoppet over eller forkortet oppvarmingen. Jo høyere intensitet i hoveddelen, desto viktigere er god oppvarming."
      }
    },

    kart: {
      uker: ["Uke 1", "Uke 2", "Uke 3", "Uke 4"],
      ikoner: ["🌲", "⚡", "💓", "🎯"],
      mal: "Løpet",
      malIkon: "🏁",
      start: "Start",
      aria: "Kart over reisen. Du er på: "
    },

    tips: [
      "Start i det små, og øk gradvis. Ikke alt på en gang.",
      "Tren regelmessig, uke etter uke.",
      "Veksle mellom harde og mindre harde økter.",
      "Du blir god på det du trener på.",
      "Variasjon holder motivasjonen oppe.",
      "Hvile og restitusjon er en del av treningen.",
      "Varm opp, og mer jo hardere økta er."
    ],

    tekst: {
      tittel: "Treningsreisen",
      undertittel: "Kan du trene karakteren din fram til 5 km uten å gå?",
      spill: "Start reisen",
      fortsett: "Fortsett reisen",
      poengliste: "Poengliste",
      om: "Om spillet og kildene",
      tilbake: "Tilbake",
      neste: "Neste",
      alias: "Alias",
      aliasHjelp: "Velg et kallenavn (2–16 tegn). Ikke bruk ekte navn.",
      karakternavn: "Navn på karakteren din",
      velgAvatar: "Velg karakter",
      velgNivaa: "Velg nivå",
      skadetUke: "{navn} er skadet og restituerer. Denne uka er det bare hvile og lett sykling.",
      skadeTekst: "Aj! {navn} fikk en skade. Rolf: «Nå må kroppen få tid. Neste uke blir rolig.» Starter du for hardt, for fort, uten nok hvile og oppvarming, øker risikoen for skade.",
      aliasFeil: "Aliaset må være 2–16 tegn.",
      navnFeil: "Gi karakteren et navn (maks 16 tegn).",
      planTittel: "Planlegg uka",
      planHjelp: "Velg fire økter. Trykk på en dag, og så på en økt. Du kan alltid legge inn hviledager.",
      dag: "Dag",
      velg: "Velg",
      rolfTips: "Rolfs tips",
      visTips: "Spør Rolf om tips",
      oppvTittel: "Oppvarming",
      oppvHjelp: "Hvordan varmer du opp før uka? Rolf følger med.",
      ukaGar: "Uka går",
      underveis: "Underveis i uka",
      sjekkSvar: "Se svaret",
      riktig: "Riktig!",
      feil: "Ikke helt.",
      lesMer: "Les mer hos NDLA",
      ukeResultat: "Slik gikk uka",
      form: "Form",
      motivasjon: "Motivasjon",
      risiko: "Skaderisiko",
      poeng: "Poeng",
      nesteUke: "Neste uke",
      tilLopet: "Til løpsdagen",
      testTittel: "Coopertest",
      testStart: "Start testen",
      tidligere: "Forrige test",
      lopsdag: "Løpsdagen!",
      spillIgjen: "Spill igjen",
      lagret: "Poengene dine er lagret på denne enheten.",
      tomPoengliste: "Ingen poeng ennå. Spill gjennom reisen for å komme på listen.",
      poenglisteMerknad: "Listen vises bare på denne enheten.",
      slettPoeng: "Slett listen",
      kilder: "Kilder",
      omTekst: [
        "Treningsreisen er et læringsspill i kroppsøving, laget for å øve på grunnleggende treningslære.",
        "Innholdet bygger på fagstoff fra NDLA (lisens CC BY-NC-SA 4.0). Spørsmålene er laget med egne ord.",
        "Spillet er forenklet. Reglene om form, motivasjon og skaderisiko er en spillmodell og ikke en treningsanbefaling for ekte trening."
      ]
    },

    historie: {
      intro: [
        { hvem: "📖", tekst: "Det startet med en uheldig kveld. {navn} hadde sagt til Truls at hen kunne løpe 5 kilometer uten å gå." },
        { hvem: "😏", tekst: "Truls: «Hva med en pizza på at du ikke klarer det? Bygdeløpet er om fire uker.»" },
        { hvem: "😬", tekst: "{navn} har ikke løpt siden gymtimen i fjor. Men et løfte er et løfte, og pizza er pizza." },
        { hvem: "🧢", tekst: "Heldigvis dukker Trener Rolf opp. Pensjonert fotballtrener. Kommenterer alt som om det var en VM-finale. «Jeg hjelper deg! Men vi gjør det riktig, {navn}. Først en test.»" }
      ],
      uke: {
        1: {
          tittel: "Uke 1: Kom i gang",
          tekst: "Rolf: «Vi starter i det små. Du blir ikke i form på én dag. Og ikke på én uke heller, for den saks skyld.»"
        },
        2: {
          tittel: "Uke 2: Mer fart",
          tekst: "Rolf: «Nå begynner vi å snakke om tempo. Men husk å varme opp, ellers ender vi i første bakke.»"
        },
        3: {
          tittel: "Uke 3: Puls og kontroll",
          tekst: "Rolf har fått seg en pulsklokke og er veldig fornøyd. «Nå kan jeg se alt du gjør. ALT.»"
        },
        4: {
          tittel: "Uke 4: Siste uke før løpet",
          tekst: "Truls har begynt å øve på hva han skal si når han vinner pizzaen. Rolf mumler noe om VM-finale."
        }
      },
      testStart: "Rolf: «Vi må vite hvor du står. Coopertest! Så langt du klarer på 12 minutter.»",
      testMidt: "Rolf: «Halvveis! Ny test, så ser vi om treningen har virket.»",
      lopsdag: "Løpsdagen er her. Det er litt tåke, noen klapper, og Truls står ved målstreken med en pizzameny."
    },

    lop: {
      seier: {
        tittel: "MÅL! Uten å gå!",
        tekst: "{navn} løper over målstreken uten å ha gått et eneste skritt. Truls må spandere pizza. Rolf gråter litt, men sier det er pollen."
      },
      nesten: {
        tittel: "Nesten helt i mål",
        tekst: "{navn} kom i mål, men måtte gå noen strekninger. Truls ser fornøyd ut. «Pizza på meg likevel,» sier han. Rolf: «Vi var så nære.»"
      },
      tap: {
        tittel: "Dette gikk tungt",
        tekst: "Benene sa stopp lenge før målstreken. Truls får pizza. Rolf: «Nå vet vi hva vi skal gjøre bedre. Det er også treningslære.»"
      },
      skadet: " (Skaden fra uke 4 gjorde det vanskelig.)"
    },

    sporsmal: [
      // ---------- Uke 1 ----------
      {
        id: "u1-pla11", uke: 1, trinn: 1, bit: "pla-11", kilde: NDLA.mal,
        scenario: "Rolf tar fram en tavle. «Vi skriver opp to mål. A: {navn} skal løpe 5 km uten å gå. B: {navn} skal trene tre økter i uka.»",
        sporsmal: "Hva er hva?",
        valg: [
          "A er et prestasjonsmål, B er et aktivitetsmål.",
          "A er et aktivitetsmål, B er et prestasjonsmål.",
          "Begge er prestasjonsmål.",
          "Begge er aktivitetsmål."
        ],
        riktig: 0,
        forklaring: "Et prestasjonsmål handler om å bli bedre i noe, som å løpe en bestemt distanse. Et aktivitetsmål handler om å komme i gang med eller holde ved like trening, for eksempel tre økter i uka."
      },
      {
        id: "u1-pla02", uke: 1, trinn: 1, bit: "pla-02", kilde: NDLA.planlegging,
        scenario: "{navn} er skikkelig motivert og vil løpe en time, så hardt som mulig, hver eneste dag fra i morgen.",
        sporsmal: "Hva sier Rolf?",
        valg: [
          "Start rolig og øk bare én ting om gangen: varighet, intensitet eller hyppighet.",
          "Perfekt! Jo hardere og oftere, desto bedre.",
          "Øk lengde, hardhet og antall økter samtidig, da går det raskest.",
          "Hvile er for amatører. Tren uten pauser."
        ],
        riktig: 0,
        forklaring: "Du bør ikke øke varighet, intensitet og hyppighet samtidig. Kroppen trenger også mat, hvile og søvn etter trening, og jo mer du trener, desto mer restitusjon trenger du."
      },
      {
        id: "u1-pla07", uke: 1, trinn: 1, bit: "pla-07", kilde: NDLA.hvorfor,
        scenario: "Truls: «Planlegging? Man løper bare når man har lyst!»",
        sporsmal: "Hva er et godt argument for å planlegge treningen?",
        valg: [
          "Det gjør det mer sannsynlig at du gjennomfører treningen og når målet, og treningen blir mindre tilfeldig.",
          "Da slipper du å hvile.",
          "Det er bare nødvendig for toppidrettsutøvere.",
          "En plan gjør at du aldri trenger å teste deg."
        ],
        riktig: 0,
        forklaring: "En plan gjør treningen mindre tilfeldig, kan hjelpe motivasjonen og kan redusere risikoen for skader."
      },
      {
        id: "u1-uth01", uke: 1, trinn: 1, bit: "uth-01", kilde: NDLA.hvaUth,
        scenario: "Rolf: «5 kilometer er langvarig arbeid. Musklene må få nok oksygen hele veien.»",
        sporsmal: "Hva kalles evnen til å holde på med langvarig arbeid der musklene hele tiden får nok oksygen?",
        valg: [
          "Aerob utholdenhet",
          "Anaerob utholdenhet",
          "Eksplosiv styrke",
          "Bevegelighet"
        ],
        riktig: 0,
        forklaring: "Aerob utholdenhet er evnen til å holde på med langvarig arbeid med forholdsvis høy intensitet, slik at musklene får nok oksygen. Alle kan trene den opp gjennom regelmessig aktivitet."
      },
      {
        id: "u1-pla12", uke: 1, trinn: 2, bit: "pla-12", kilde: NDLA.mal,
        scenario: "Rolf vil dele opp reisen i delmål, ett for hver uke.",
        sporsmal: "Hvorfor er delmål (kortsiktige mål) lurt?",
        valg: [
          "De gjør det lettere å nå det store målet, og de er motiverende fordi du ser framgang underveis.",
          "De erstatter det store målet, så du slipper å ha et.",
          "De gjør at du kan hoppe over testing.",
          "De er bare nyttige for dem som aldri har trent."
        ],
        riktig: 0,
        forklaring: "Kortsiktige mål fungerer som delmål på veien. De gjør det lettere å nå det langsiktige målet og er motiverende fordi du ser framgang underveis."
      },
      {
        id: "u1-pla08", uke: 1, trinn: 3, bit: "pla-08", kilde: NDLA.hvordan,
        scenario: "Rolf: «Jeg lager en periodeplan for de fire ukene og en øktplan for onsdagens tur.»",
        sporsmal: "Hva er forskjellen på periodeplan og øktplan?",
        valg: [
          "Periodeplanen går over flere uker og er mindre detaljert. Øktplanen er en detaljert oppskrift på én treningstime.",
          "Periodeplanen gjelder én økt, øktplanen gjelder flere måneder.",
          "De er det samme med ulike navn.",
          "Periodeplanen er mer detaljert enn øktplanen."
        ],
        riktig: 0,
        forklaring: "En periodeplan går over flere uker og har med målsetting, treningsform, treningsmetode, varighet og intensitet. En øktplan er en detaljert, skriftlig oppskrift på én treningstime."
      },

      // ---------- Test (start og midt) ----------
      {
        id: "t1-pla10", uke: "test1", trinn: 1, bit: "pla-10", kilde: NDLA.testing,
        scenario: "Rolf peker på en stoppeklokke. «Vi skal ha en Coopertest!»",
        sporsmal: "Hva går Coopertesten ut på?",
        valg: [
          "Å løpe så langt du klarer på 12 minutter.",
          "Å løpe 20 meter gjentatte ganger i takt med lydsignaler.",
          "Å hoppe så høyt du kan og måle høyden.",
          "Å løpe 3000 meter på tid."
        ],
        riktig: 0,
        forklaring: "I Coopertest løper du så langt du klarer på 12 minutter. Beep-testen går ut på å løpe 20 meter i takt med lydsignaler, og i 3000 meter måler du tiden."
      },
      {
        id: "t2-pla10", uke: "test2", trinn: 1, bit: "pla-10", kilde: NDLA.testing,
        scenario: "Rolf: «Vi tester oss igjen. Husk at vi testet i starten.»",
        sporsmal: "Hvorfor tester man gjerne i starten og slutten av en treningsperiode?",
        valg: [
          "For å se om du har forbedret deg.",
          "For å finne ut hvem som er best i gruppa.",
          "For å slippe å trene mellom testene.",
          "Fordi testene bare virker to ganger."
        ],
        riktig: 0,
        forklaring: "Testing i starten og slutten av en treningsperiode viser om du har forbedret deg og er en måte å kontrollere treningen på."
      },
      {
        id: "t2-pla06", uke: "test2", trinn: 2, bit: "pla-06", kilde: NDLA.planlegging,
        scenario: "Rolf noterer resultatet i treningsdagboka. «Kontroll må til!»",
        sporsmal: "Hva handler kontroll av treningen om?",
        valg: [
          "Å sjekke jevnlig, opp mot målet, om du er på vei i riktig retning, for eksempel med tester, pulsklokke og treningsdagbok.",
          "Å tvinge seg selv til å trene hver dag.",
          "Å la andre bestemme treningen din.",
          "Å bare trene når man føler seg i form."
        ],
        riktig: 0,
        forklaring: "Kontroll handler om å sjekke jevnlig, opp mot målet ditt, om du er på vei i riktig retning. Det kan gjøres med pulsklokke, tester og treningsdagbok."
      },
      {
        id: "t2-pla09", uke: "test2", trinn: 3, bit: "pla-09", kilde: NDLA.testing,
        scenario: "Rolf: «Coopertesten er en standardisert test av aerob utholdenhet, og målet ditt er 5 km.»",
        sporsmal: "Hva betyr det at en test er valid?",
        valg: [
          "Den måler den egenskapen du faktisk vil forbedre.",
          "Den gjennomføres likt hver gang, så du kan stole på resultatet.",
          "Den tar bare 12 minutter.",
          "Den er utført av en profesjonell trener."
        ],
        riktig: 0,
        forklaring: "En valid test måler den egenskapen du vil forbedre. En reliabel test gjennomføres likt hver gang slik at du kan stole på resultatet. Det er to ulike krav."
      },

      // ---------- Uke 2 ----------
      {
        id: "u2-opp01", uke: 2, trinn: 1, bit: "opp-01", kilde: NDLA.hvaOpp,
        scenario: "{navn}: «Må jeg virkelig varme opp? Kan jeg ikke bare starte?»",
        sporsmal: "Hva er oppvarmingens jobb?",
        valg: [
          "Å gi en gradvis overgang fra hvile til arbeid og forberede kroppen.",
          "Å gjøre deg så sliten at hovedøkta føles lettere.",
          "Å erstatte hovedøkta når du er lat.",
          "Å gjøre den hardeste delen først."
        ],
        riktig: 0,
        forklaring: "Oppvarming er aktiviteter du gjør før hovedaktiviteten, og den skal gi en gradvis overgang fra hvile til arbeid."
      },
      {
        id: "u2-opp03", uke: 2, trinn: 1, bit: "opp-03", kilde: NDLA.hvaOpp,
        scenario: "Rolf viser to oppvarminger. Den første bruker de store musklene i bein og overkropp og øker intensiteten gradvis. Den andre varmer opp leddene og musklene du skal bruke i hovedaktiviteten, og bruker relevant utstyr.",
        sporsmal: "Hvilken er generell og hvilken er spesiell oppvarming?",
        valg: [
          "Den første er generell, den andre er spesiell.",
          "Den første er spesiell, den andre er generell.",
          "Begge er generell oppvarming.",
          "Begge er spesiell oppvarming."
        ],
        riktig: 0,
        forklaring: "Generell oppvarming bruker de store muskelgruppene og øker intensiteten gradvis. Spesiell oppvarming tilpasses hovedaktiviteten."
      },
      {
        id: "u2-opp05", uke: 2, trinn: 1, bit: "opp-05", kilde: NDLA.hvorforOpp,
        scenario: "Truls: «Hvis du varmer opp, kan du ikke bli skadet!»",
        sporsmal: "Hva stemmer?",
        valg: [
          "Oppvarming kan forebygge skader fordi muskler, bindevev og sener blir smidigere, men det er ingen garanti.",
          "Oppvarming gir full garanti mot skader.",
          "Oppvarming har ingen betydning for skaderisikoen.",
          "Oppvarming gjør senene stivere, så de tåler mer."
        ],
        riktig: 0,
        forklaring: "Når blodsirkulasjonen øker under oppvarming, blir muskler, bindevev og sener smidigere. Derfor kan oppvarming forebygge skader, men den fjerner ikke risikoen."
      },
      {
        id: "u2-opp10", uke: 2, trinn: 2, bit: "opp-10", kilde: NDLA.hvordanOpp,
        scenario: "I dag er det intervaller. Rolf spør hva slags spesiell oppvarming som passer til utholdenhetstrening.",
        sporsmal: "Hva passer best?",
        valg: [
          "Løping eller drilløvelser, gjerne med en pulsdel.",
          "Knebøy med stang og armhevinger.",
          "Balltekniske øvelser med volleyball.",
          "Ingen oppvarming. Intervallene er oppvarming nok."
        ],
        riktig: 0,
        forklaring: "Til utholdenhet brukes løping eller drilløvelser og gjerne en pulsdel. Til styrketrening brukes en bevegelsesevnedel og en styrkedel, og til ballspill brukes koordinasjons- og balltekniske øvelser."
      },
      {
        id: "u2-opp06", uke: 2, trinn: 2, bit: "opp-06", kilde: NDLA.hvorforOpp,
        scenario: "Rolf: «Intervaller er en hard økt.»",
        sporsmal: "Hvordan bør oppvarmingen være sammenlignet med en vanlig rolig tur?",
        valg: [
          "Lengre og grundigere. Jo høyere intensitet i hoveddelen, desto viktigere er god oppvarming.",
          "Like kort som alltid.",
          "Kortere, siden du skal trene hardt uansett.",
          "Den kan sløyfes hvis du er motivert."
        ],
        riktig: 0,
        forklaring: "Store hastighetsendringer på muskler, sener og bindevev kan gi strekk hvis du ikke har varmet opp skikkelig. Bruk lengre tid på oppvarming før harde økter og konkurranse."
      },
      {
        id: "u2-uth09", uke: 2, trinn: 2, bit: "uth-09", kilde: NDLA.hvordanUth,
        scenario: "Rolf foreslår intervaller i uka.",
        sporsmal: "Hva er intervalltrening?",
        valg: [
          "Arbeidsperioder med høy intensitet som veksler med pauser med lav intensitet.",
          "Én lang økt med nokså jevn intensitet uten pauser.",
          "Å løpe like hardt hele tiden til du stuper.",
          "Å bytte mellom sykling og svømming hver uke."
        ],
        riktig: 0,
        forklaring: "Intervalltrening er arbeidsperioder med høy intensitet som veksler med pauser med lav intensitet. Sammenhengende arbeid foregår lenge uten pause og med nokså jevn intensitet."
      },

      // ---------- Uke 3 ----------
      {
        id: "u3-pla03", uke: 3, trinn: 1, bit: "pla-03", kilde: NDLA.planlegging,
        scenario: "{navn} er lei av den samme runden hver dag.",
        sporsmal: "Hva kan variasjon i treningen bidra til?",
        valg: [
          "Tåle hard trening, unngå skader, unngå å gå lei og holde motivasjonen oppe.",
          "At framgangen stopper, fordi kroppen blir forvirret.",
          "At du slipper restitusjon.",
          "At du bare kan trene én ting, men oftere."
        ],
        riktig: 0,
        forklaring: "Variasjon hjelper deg å tåle hard trening, unngå skader, unngå å gå lei, holde motivasjonen oppe og unngå ensidighet. Du kan variere underlag, treningsform, metode og øvelser."
      },
      {
        id: "u3-pla05", uke: 3, trinn: 1, bit: "pla-05", kilde: NDLA.planlegging,
        scenario: "{navn} har lyst til å bare svømme hele uka, for det er gøy. Målet er fortsatt å løpe 5 km.",
        sporsmal: "Hva sier spesifisitetsprinsippet?",
        valg: [
          "Du blir god på det du trener på, så for å bli god til å løpe må du løpe.",
          "All trening gir like god effekt på alt.",
          "Du blir best på det du aldri trener.",
          "Du skal trene så variert som mulig og aldri gjøre det samme to ganger."
        ],
        riktig: 0,
        forklaring: "Du må velge treningsformer og metoder som trener de egenskapene du vil bli god i. Variasjon er fint, men løping må være med når målet er å løpe."
      },
      {
        id: "u3-pla01", uke: 3, trinn: 1, bit: "pla-01", kilde: NDLA.planlegging,
        scenario: "{navn} er støl og lurer på om hviledagen er bortkastet.",
        sporsmal: "Når bygger kroppen seg opp igjen og blir i bedre form?",
        valg: [
          "Under restitusjon etter belastningen, med hvile, mat og søvn.",
          "Mens du trener, jo hardere desto bedre.",
          "Bare når du aldri hviler.",
          "Aldri. Formen blir bedre av seg selv, uansett."
        ],
        riktig: 0,
        forklaring: "Formen brytes ned under belastning og bygges opp igjen under restitusjon, til et nivå over utgangspunktet. Både belastning og restitusjon er nødvendig."
      },
      {
        id: "u3-uth11", uke: 3, trinn: 2, bit: "uth-11", kilde: NDLA.hvordanUth,
        scenario: "Rolf viser hvordan du måler pulsen manuelt: to fingre på hovedpulsåra i halsen. {navn} teller 36 slag på 30 sekunder.",
        sporsmal: "Hva er pulsen per minutt?",
        valg: ["72", "36", "18", "108"],
        riktig: 0,
        forklaring: "Tell slag i 30 sekunder og gang med 2. Pulsklokke gir en sikrere og jevnere måling, særlig med pulsbelte."
      },
      {
        id: "u3-uth10", uke: 3, trinn: 2, bit: "uth-10", kilde: NDLA.hvordanUth,
        scenario: "Rolf måler pulsen din hver morgen før du står opp.",
        sporsmal: "Hvilken puls kan du påvirke med regelmessig utholdenhetstrening?",
        valg: [
          "Hvilepulsen, som går ned fordi hjertet blir sterkere og får økt slagvolum.",
          "Makspulsen, som blir høyere jo bedre trent du er.",
          "Begge to, like mye.",
          "Ingen av dem."
        ],
        riktig: 0,
        forklaring: "Makspulsen synker med alderen og er ikke trenbar. Hvilepulsen kan påvirkes med aerob utholdenhetstrening."
      },
      {
        id: "u3-uth12", uke: 3, trinn: 3, bit: "uth-12", kilde: NDLA.hvordanUth,
        scenario: "{navn} vil bli bedre raskt og vurderer å øke både lengden og hardheten på øktene.",
        sporsmal: "Hva er hovedregelen når du øker treningen?",
        valg: [
          "Øk lengden på økta først, og tren deretter mer intenst.",
          "Øk intensiteten først. Lengden kan vente.",
          "Øk begge samtidig for best effekt.",
          "Tren bare hardt og aldri lenge."
        ],
        riktig: 0,
        forklaring: "Hovedregelen er å øke lengden på økta først og deretter trene mer intenst. 10–15 minutter er bedre enn ingenting."
      },
      {
        id: "u3-uth02", uke: 3, trinn: 3, bit: "uth-02", kilde: NDLA.hvordanUth,
        scenario: "Rolf: «Rolig langkjøring skal ligge i en bestemt intensitetssone.»",
        sporsmal: "Hvilken sone, og hvor mye av makspulsen (HFmax)?",
        valg: [
          "i1–i2, 60–82,5 % av HFmax",
          "i3–i4, 82,5–92,5 % av HFmax",
          "i3–i5, 82,5–97,5 % av HFmax",
          "i6–i8, nær makspuls"
        ],
        riktig: 0,
        forklaring: "Rolig langkjøring ligger i i1–i2 (60–82,5 % av HFmax). Hurtig langkjøring og fartslek ligger i i3–i4 (82,5–92,5 %). Langintervaller ligger i i3–i5, og anaerobe korte tempointervaller i i6–i8."
      },

      // ---------- Uke 4 ----------
      {
        id: "u4-pla04", uke: 4, trinn: 1, bit: "pla-04", kilde: NDLA.planlegging,
        scenario: "{navn} har løpt den samme rolige runden i flere uker, og forbedringen har stoppet opp.",
        sporsmal: "Hvorfor?",
        valg: [
          "Kroppen har tilpasset seg belastningen. Treningen må endres, og belastningen økes gradvis, for at framgangen skal fortsette.",
          "Kroppen blir dårligere av å trene regelmessig.",
          "Man kan bare bli bedre i tre uker, så er det slutt.",
          "Treningen betyr ingenting. Det er bare flaks."
        ],
        riktig: 0,
        forklaring: "Progresjon betyr at du øker belastningen gradvis. Trener du det samme over lang tid, stopper framgangen opp fordi kroppen har tilpasset seg."
      },
      {
        id: "u4-uth06", uke: 4, trinn: 1, bit: "uth-06", kilde: NDLA.hvorforUth,
        scenario: "Truls: «Hvorfor bry seg om utholdenhet? Jeg skal jo ikke bli proff!»",
        sporsmal: "Hva sier Rolf?",
        valg: [
          "Mye i hverdagen stiller krav til utholdenhet, og god utholdenhet gir bedre opplevelse av aktivitetene og velvære.",
          "Utholdenhet er bare viktig for toppidrettsutøvere.",
          "Utholdenhet gjør deg dårligere i alle idretter.",
          "Utholdenhet har ingenting med helse å gjøre."
        ],
        riktig: 0,
        forklaring: "Å sykle til skolen, gå tur eller danse stiller krav til utholdenhet. God utholdenhet er grunnlaget for en positiv livsstil og følelse av velvære."
      },
      {
        id: "u4-opp04", uke: 4, trinn: 1, bit: "opp-04", kilde: NDLA.hvordanOpp,
        scenario: "Løpsdagen nærmer seg. Rolf vil planlegge oppvarmingen.",
        sporsmal: "Hva er lurt å tenke på først?",
        valg: [
          "Planlegg hovedaktiviteten først og vurder deretter hva slags oppvarming du trenger. Bruk enkle, kjente øvelser.",
          "Velg oppvarming først og tilpass løpet etterpå.",
          "Velg helt nye, vanskelige øvelser for å imponere.",
          "Hopp over planleggingen og håp på det beste."
        ],
        riktig: 0,
        forklaring: "Oppvarmingen skal passe til det du skal gjøre etterpå. Velg enkle, kjente øvelser som er lette å organisere, og start rolig."
      },
      {
        id: "u4-uth07", uke: 4, trinn: 2, bit: "uth-07", kilde: NDLA.hvorforUth,
        scenario: "Etter fire uker har {navn} merket at hjertet slår roligere i hvile.",
        sporsmal: "Hva er en av tilpasningene til regelmessig utholdenhetstrening?",
        valg: [
          "Et sterkere hjerte med økt slagvolum og lavere hvilepuls.",
          "Færre kapillærer i musklene.",
          "Dårligere lungefunksjon.",
          "Høyere hvilepuls."
        ],
        riktig: 0,
        forklaring: "Utholdenhetstrening gir bedre lungefunksjon, bedre blodsirkulasjon, et sterkere hjerte med økt slagvolum, lavere hvilepuls og flere kapillærer i musklene."
      },
      {
        id: "u4-uth04", uke: 4, trinn: 2, bit: "uth-04", kilde: NDLA.hvaUth,
        scenario: "Siste 200 meter spurter {navn} så hardt at oksygentilførselen ikke strekker til.",
        sporsmal: "Hva slags utholdenhet brukes i en kort, intens spurt?",
        valg: [
          "Anaerob utholdenhet",
          "Aerob utholdenhet",
          "Bevegelighet",
          "Koordinasjon"
        ],
        riktig: 0,
        forklaring: "Anaerob utholdenhet er evnen til å utføre kortvarig, intenst arbeid der oksygentilførselen ikke strekker til. Kroppen lager da energi uten oksygen."
      },
      {
        id: "u4-uth05", uke: 4, trinn: 3, bit: "uth-05", kilde: NDLA.hvaUth,
        scenario: "Truls: «Beina dine er stive fordi melkesyra har hopet seg opp! Alle vet det.»",
        sporsmal: "Hva er mest riktig å svare?",
        valg: [
          "Opphopning av laktat har tradisjonelt blitt brukt som forklaring, men sannsynligvis er det andre årsaker som er avgjørende.",
          "Det er helt sikkert at melkesyre er eneste årsak til stive muskler.",
          "Laktat finnes ikke i kroppen.",
          "Stive muskler skyldes bare at du ikke har varmet opp."
        ],
        riktig: 0,
        forklaring: "Når oksygentilførselen er for liten, dannes laktat. Opphopning av laktat har vanligvis blitt brukt som forklaring på stive muskler, men sannsynligvis er andre årsaker avgjørende."
      }
    ]
  };

  rot.INNHOLD = INNHOLD;
  if (typeof module !== "undefined" && module.exports) { module.exports = INNHOLD; }
})(typeof window !== "undefined" ? window : globalThis);
