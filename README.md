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

Ved næste udgivelse skal app-version i index.html sættes til 4. Appen tjekker ved åbning, tilbagevenden og genetableret internetforbindelse.

## Version 3
Klokken vises i toppen og ved redigering af noter. Nye noter viser oprettelsestidspunktet. Ældre noter viser seneste lagring.
