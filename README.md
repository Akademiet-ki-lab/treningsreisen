# Treningsreisen

Et læringsspill i kroppsøving for videregående skole (vg1–vg3). Eleven er trener for en karakter som skal løpe 5 km uten å gå, og lærer grunnleggende treningslære ved å planlegge treningsuker, svare på spørsmål og se konsekvensene av valgene sine.

Spillet kjører i nettleseren (mobil, nettbrett og PC) og trenger ingen installasjon eller innlogging.

## Dette dekker prototypen

- Treningsplanlegging, oppvarming og utholdenhet
- Fire ukers reise med Coopertest i starten og midtveis, og løpsdag til slutt
- Tre nivåer (vg1, vg2, vg3) som styrer spørsmål og hvor mye hjelp eleven får
- Alias og lokal poengliste (lagres kun i nettleseren på enheten)

Spillreglene om form, motivasjon og skaderisiko er en forenklet spillmodell og ikke en treningsanbefaling.

## Kjøre lokalt

Åpne `index.html` i en nettleser. Det er ingen byggesteg.

## Struktur

| Fil | Innhold |
|---|---|
| `index.html` | Siden |
| `style.css` | Utseende |
| `js/innhold.nb.js` | Alle tekster og spørsmål (bokmål). Nye språk legges til som egne filer. |
| `js/motor.js` | Spillreglene (uten nettleserkode, kan testes i Node) |
| `js/app.js` | Skjermer og interaksjon |
| `test/simuler.js` | Balansetest. Kjør `node test/simuler.js` |

## Kilder og lisens

Faglig innhold bygger på fagstoff fra [NDLA](https://ndla.no) (lisens CC BY-NC-SA 4.0). Spørsmålene er laget med egne ord, og hvert spørsmål lenker til kildeartikkelen. Se [LICENSE.md](LICENSE.md).
