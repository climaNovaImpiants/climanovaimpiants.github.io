CLIMANOVA - STRUTTURA DEL SITO
================================

File e cartelle:
- index.html        -> Homepage
- servizi.html       -> Pagina servizi dettagliata
- chi-siamo.html      -> Pagina chi siamo
- contatti.html       -> Pagina contatti (form + FAQ + mappa)
- css/style.css       -> Foglio di stile condiviso (mobile-friendly)
- js/script.js        -> Menu mobile, FAQ, evidenziazione pagina attiva, form
- assets/images/      -> Metti qui la tua immagine ac-home.jpg (usata come sfondo hero in index.html)

NOTA IMMAGINE:
Il file assets/images/ac-home.jpg non era tra i file caricati, quindi la cartella
è vuota. Aggiungi la tua immagine con questo nome esatto (o aggiorna il percorso
in css/style.css, alla riga della classe .hero) per vedere lo sfondo della hero.
Senza immagine, la hero mostrerà comunque il gradiente blu di sfondo.

COME APRIRE:
Apri semplicemente index.html in un browser. I link di navigazione (Home, Servizi,
Chi siamo, Contatti) portano alle rispettive pagine, tutte collegate tra loro tramite
la stessa barra di navigazione e lo stesso footer.

MOBILE:
- Sotto 800px il menu diventa un pannello a tendina con icona hamburger (☰).
- Card, step, statistiche e form si impilano automaticamente su schermi piccoli.
- Testi e bottoni si ridimensionano con clamp() per restare leggibili su ogni schermo.
