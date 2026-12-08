# SUONOLIBERO — prima versione PWA

Questa cartella contiene una prima versione installabile come web app (PWA), con interfaccia responsive per iPhone e Android.

## Cosa funziona
- Navigazione Home / Esplora / Preferiti / Plus
- Ricerca dimostrativa e selezione dei generi
- Manifest e service worker per installazione e uso offline della struttura
- Icone app generate per il progetto

## Cosa NON è ancora attivo
- Nessun brano viene riprodotto
- Nessun catalogo musicale collegato
- Nessuna pubblicità, registrazione, abbonamento o pagamento
- Le schermate contengono contenuti dimostrativi

Prima di aggiungere musica e monetizzazione bisogna ottenere licenze che autorizzino streaming, distribuzione tramite app e uso commerciale/pubblicitario. Non caricare brani commerciali senza autorizzazione.

## Pubblicazione gratuita iniziale
Puoi ospitare la PWA su un servizio statico gratuito (ad esempio GitHub Pages o Cloudflare Pages). Per pubblicarla sugli store ufficiali serviranno in seguito gli account sviluppatore e le relative tariffe.

## File
- `index.html`: struttura
- `style.css`: grafica
- `app.js`: navigazione e ricerca demo
- `manifest.webmanifest`: impostazioni PWA
- `sw.js`: cache offline
- `icons/`: icone
