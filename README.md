# Min Hverdag

Mobilvenlig, dansksproget webapp med noter, kalender og indkøbsliste.

## Udgiv med GitHub Pages
1. Opret et nyt repository.
2. Udpak ZIP-filen og upload filerne til repositoryets rod.
3. Vælg Settings > Pages > Deploy from a branch.
4. Vælg main og /(root), og tryk Save.
5. Åbn det publicerede link i Safari på iPhone.
6. Brug Del > Føj til hjemmeskærm.

Ingen server, API-nøgle eller installation af pakker kræves. Koden er HTML, CSS og JavaScript.

Data gemmes lokalt i browseren med localStorage. De er ikke synkroniseret eller gemt i GitHub og kan gå tabt, hvis browserdata slettes. GitHub Pages-siden kan være offentligt tilgængelig; gem ikke personlige oplysninger eller API-nøgler i repositoryet.

Denne version har ikke login, AI-integration, iPhone-kalendersynkronisering eller pushnotifikationer.

## Version 2
Angiv antal i hele styk fra 1 til 9999. Ældre varer vises som 1 stk. Tryk på blyanten for at rette antallet. Et tryk på varen markerer hele rækken som købt.

Ved næste udgivelse skal app-version i index.html sættes til 5. Appen tjekker ved åbning, tilbagevenden og genetableret internetforbindelse.

## Version 3
Klokken vises i toppen og ved redigering af noter. Nye noter viser oprettelsestidspunktet. Ældre noter viser seneste lagring.

## Version 4
Min dag viser dagens aftaler, de resterende indkøb og de tre senest gemte noter. Tryk på profilbogstavet for at ændre navn og tema. Brug tegnestiften til at fastgøre noter, og søg i både titel og tekst. Plus og minus ændrer antallet fra 1 til 9999. Kalenderen viser ISO-ugenumre og danske helligdage.

Ved opdatering på GitHub Pages kan du nøjes med at erstatte index.html fra version 3. Behold samme webadresse og enhed for at bevare adgang til lokalt gemte data. ZIP-filen indeholder kun appen og ingen personlige data.
