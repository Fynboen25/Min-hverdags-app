# Min Hverdag · 8

Fra version 6 eller 7 skal du kun erstatte index.html. Behold sw.js og de øvrige filer.

Pak ZIP-filen ud. Ved opgradering fra version 5 lægges index.html og sw.js i samme mappe som den eksisterende manifest.json og icon.png på GitHub Pages. Behold samme adresse og hjemmeskærmsapp. Åbn appen med internet efter udgivelsen, så offlinefilerne hentes. Brug HTTPS. En lokal HTML-fil kan ikke aktivere offlinefunktionen. Ved næste udgivelse øges app-version i index.html.

## Updates
Tryk på Updates i menulinjen for at se din version. Tryk på en tidligere version for at læse om ændringerne. En prik viser, at du har fået en ny version. Prikken forsvinder, når du åbner fanen. Historikken kan også læses offline.

Appen søger efter nye versioner ved åbning, når du vender tilbage, og når enheden kommer online. Tryk på Tjek for nyt for at søge med det samme.

### Når du udgiver en ny version
Giv hver udgivelse et nyt heltal. Ved næste udgivelse skal du ændre `app-version` fra 8 til 9 øverst i `index.html`. Find så `const releaseNotes={` og indsæt en linje lige under den. Behold de gamle linjer. Her er et eksempel, hvor du skal tilpasse teksten til dine ændringer.

```js
9:{title:'Ny funktion',text:'Skriv her, hvad der er ændret, og hvor man finder det.'},
```

Gem og upload `index.html`. Fanen viser automatisk den nyeste version øverst. Hvis du kun hæver nummeret, husker hver enhed de versioner, der er åbnet på den. Beskrivelserne i filen giver alle brugere hele historikken, også hvis de har sprunget en version over.

## På telefonen
- Under tandhjulet kan du vælge navn, foto, farve, tekststørrelse og startside. Flyt et kort op med pilen. Et skjult kort skjuler også fanen. Sol og måne skifter stadig tema.
- Under Økonomi skifter du måned med pilene eller trykker på månedsnavnet for at vælge måned og år. Vælg Sæt budget eller Ret budget. Brug komma til øre. Tryk på en post for at redigere den, se bilag eller slette den. Faste udgifter og abonnementer tæller månedligt fra start til og med evt. slutmåned. Fjern en post med Slet, eller stop en serie med slutmåned. Ret opsparingsmål manuelt. Opsparing tæller ikke som forbrug. Betalinger vises på Min dag op til syv dage før. Betalingsdage efter månedens sidste dag vises den sidste dag.
- Kalenderen viser serier fra startdatoen. En dato, der mangler i en måned, springes over. Ret og slet gælder hele serien. Hent kalender (.ics) giver en kopi i lokal tid. Gentagen import kan give dubletter. Kortlinket sender adressen til Apple Kort, når du trykker.
- Stryg mod højre for at redigere eller venstre for at slette. Fortryd gælder seneste sletning indtil appen genindlæses. Vibration kræver browserstøtte.
- Notifikationer i baggrunden, automatisk synkronisering, widgets, valg af hjemmeskærmsikon og Face ID er ikke med.

## Privatliv
Data og kvitteringsfotos gemmes i browserens begrænsede lager. En lokal kopi oprettes ved dagens første ændring, hvis der er plads. Den kan gå tabt sammen med appen eller blive fjernet ved pladsmangel. Ved lagerfejl skal du eksportere før du lukker appen. Brug Indstillinger → Sikkerhedskopi → Hent kopi. Gem JSON-filen privat uden for appen. Den er ikke krypteret. Upload aldrig den fil til GitHub. Indlæs kun dine egne kopier. En gendannelse erstatter dine aktuelle data. Tag en kopi inden du sletter appen eller rydder browserdata.
