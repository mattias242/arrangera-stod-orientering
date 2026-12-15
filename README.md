# Arrangera orientering

Stöd för orienteringsklubbar som arrangerar tävlingar. Varje funktionär ser sina uppgifter före, under och efter tävlingen. Tävlingsledaren ser hur långt förberedelserna har kommit, skickar meddelanden på tävlingsdagen och får rapporterna nästan färdigskrivna efteråt.

Öppen källkod under [MPL 2.0](LICENSE). Appen är klubbarnas eget verktyg. Den är inte Svenska Orienteringsförbundets och utger sig inte för att vara det.

**Status:** utkast inför första piloten, Stenungsunds OK:s tävling i april 2027.

## Vad appen gör

- **Checklistor per roll:** tävlingsledare, tävlingskontrollant, banläggare, bankontrollant, kartansvarig, tävlingsadministration, sekretariat, start, mål och tidtagning, resultat och speaker, marknad och kommunikation, arena, parkering, servering, sjukvård, markägarkontakt, miljö och vilt samt växling vid stafett. Uppgifterna bygger på SOFT:s fyra checklistor (2024-02-28) och de funktionsguider som Snättringe SK delar i SOFT:s filarea. Varje uppgift har ett förfallodatum räknat från tävlingsdagen.
- **Rätt roller för rätt tävling:** närtävling, distriktstävling eller nationell tävling, sprint, medel, lång, stafett eller natt, skog eller stad samt antal startande. Bankontrollanten föreslås till exempel inte vid närtävling, och växlingsansvarig finns bara vid stafett.
- **Klubbens system:** arrangören väljer kartprogram (OCAD, OpenOrienteering Mapper), banläggningsprogram (Condes, Purple Pen, OCAD) och tävlingsadministration (MeOS, OLA). Uppgifterna följer valet.
- **Beredskap:** totalt, per fas och per roll. Visar det som är försenat och det som förfaller inom 14 dagar.
- **Tävlingsdagen:** meddelanden till alla eller till en roll, brådskande meddelanden, Ja/Nej-frågor (till exempel "Är alla löpare i mål?") och snabbknappar för saknad kontroll och skadad löpare.
- **Efteråt:** händelselogg, utkast till tävlingsledarrapport och tack till markägare, samt AAR (lärdomar) från funktionärerna.
- **Läs på:** under checklistan finns direktlänkar till SOFT:s regler, anvisningar och guider för de roller som visas, till exempel sprintreglerna för banläggaren vid sprint.
- **Källor:** varje uppgift visar sin källa. Förbundets dokument hänvisas via ett källregister med den gällande utgåvan. Det som inte är regelkrav märks som klubbens förslag.

Gjord för låg digital vana: inga konton, stora knappar, få steg. Allt går att skriva ut, och papperet följer med som reserv.

## Kom igång

Kräver Node 22.5 eller senare.

```sh
npm install      # en gång
npm test         # alla tester och kontroll att varje scenario har ett test
npm run dev      # http://localhost:8787
```

Öppna sidan, tryck **Skapa klubbrum**, skapa tävlingen och dela inbjudningslänken med funktionärerna. Den som har länken är med.

Den som skapar klubbrummet blir klubbens administratör och får en egen **adminlänk** under Klubbrum. Bara med den går det att ändra klubbinfo (klubbens namn, hemort, kontakt och standardval som OCAD och MeOS). Alla andra ser klubbinfo men kan inte ändra den.

Appen kan köras på Cloudflare, Supabase, ett vanligt webbhotell med PHP eller en egen server med Docker. Se [docs/DRIFT.md](docs/DRIFT.md).

## Anpassa för din klubb

Orienteringspaketet är data, inte kod. Det ligger i [packs/orientering/pack.yaml](packs/orientering/pack.yaml) och är skrivet på svenska:

```yaml
uppgifter:
  mal:
    - { fas: före, dagar: -7, text: Testa stämplingsutrustning och utläsning, källa: anv }
```

Ändra eller lägg till uppgifter och kör `npm run packs`. Lägg nya uppgifter sist i listan och ta aldrig bort någon. Skriv `utgången: true` i stället. Se [CONTRIBUTING.md](CONTRIBUTING.md).

## Integrationer

Eventor, MeOS, OCAD och klubbens medlemssystem (till exempel WeUnite och Idrottsarenan) används som vanligt vid sidan av appen. I dag påminner appen bara om stegen, som att importera anmälningar från Eventor till MeOS. Riktiga kopplingar byggs först efter piloten. De byggs då bara via öppna API:er med klubbens egen nyckel, och inga anrop eller ingen skrapning sker utan medgivande.

## Pilot

Stenungsunds OK, april 2027. Papper och app körs parallellt, och papperet är facit. Se [docs/PILOT-ORIENTERING-2027.md](docs/PILOT-ORIENTERING-2027.md).

## Förhållande till ramverket

Appen bygger på det sportneutrala ramverket [arrangera-stod-foreningar](https://github.com/mattias242/arrangera-stod-foreningar). Där finns hela beskrivningen av skalet, datamodellen och API:t.

```sh
git remote add upstream https://github.com/mattias242/arrangera-stod-foreningar.git   # en gång
git fetch upstream && git merge upstream/main                                         # hämta ramverkets nyheter
```

- **Orienteringsspecifikt** stannar här: paketet, kopplingar till MeOS, OCAD och Eventor samt klubbanpassningar.
- **Generella förbättringar** (`core/`, `store/`, `ui/`, `worker/`) görs helst i ramverket och hämtas hit. Görs de här först förs de tillbaka i små commits.

## Arbetssätt och bidrag

Små steg, scenarier i Gherkin på svenska, TDD med `node:test` och trunk based med många små commits. `npm test` ska vara grönt före varje commit. Se [AGENTS.md](AGENTS.md) och [CONTRIBUTING.md](CONTRIBUTING.md).

Bidrag från andra orienteringsklubbar är välkomna: checklistor, erfarenheter från egna tävlingar och rättelser mot förbundets anvisningar.

## Licens

[MPL 2.0](LICENSE). Bygg gärna egna anpassningar i egna filer. Förbättringar av de befintliga filerna delas tillbaka.
