# Web App Mensa Universitaria

Applicazione web responsive creata per la simulazione e consumazione dei pasti della mensa universitaria, pronta per essere ospitata su **GitHub Pages**.

## Funzionalità
- **Schermata 1 (Registrazione pasto)**:
  - Header con pulsante `< Back` arancione e titolo centrato.
  - Card scura con foto profilo circolare (`foto.jpg`), nome **CHRISTIAN RAGUSA**, numero di matricola e istruzioni.
  - Pulsante verde **Consuma pasto** (stessa larghezza della barra originale e altezza raddoppiata, senza barra di caricamento).
  - Barra di navigazione inferiore con le sezioni *Ristorante*, *Prenota Pasto* e *Storico pasti*.

- **Schermata 2 (Pasto confermato)**:
  - Header con pulsante `< Back` arancione (permette di tornare indietro e ripetere il test) e titolo.
  - Sezione superiore scura con foto profilo, nome, spunta verde circolare e scritta *Pasto confermato*.
  - Sezione inferiore chiara con la dicitura *Pasto completo*, la sede *CITTADELLA-5*.
  - **Data e orario esatti del click** calcolati al secondo (`DD/MM/YYYY HH:mm:ss`).
  - **Codice di verifica casuale** racchiuso nel bollino nero, sempre composto da 2 cifre e 2 lettere (es. `67QB`).

## Come caricare e attivare su GitHub Pages
1. Crea un nuovo repository su GitHub (es. `mensa-app`).
2. Carica i file presenti in questa cartella (`index.html`, `style.css`, `app.js`, `foto.jpg`).
3. Vai nelle impostazioni del repository su GitHub: **Settings** -> **Pages**.
4. Sotto **Build and deployment** > **Source**, seleziona `Deploy from a branch`.
5. Scegli il branch `main` (o `master`) e la cartella `/ (root)`, poi clicca **Save**.
6. Entro pochi istanti il tuo sito sarà online all'indirizzo `https://<tuo-username>.github.io/<nome-repo>/`.

## Come personalizzare la foto
- Puoi sostituire direttamente il file `foto.jpg` nella cartella con la tua foto personale prima di fare il push su GitHub.
- In alternativa, aprendo il sito da browser, puoi anche cliccare sulla foto per selezionarne una nuova al volo dal tuo dispositivo per provarla in anteprima.

## Modalità Schermo Intero (senza barra di ricerca del browser)

Abbiamo integrato il supporto completo sia per **Android (Chrome)** che per **iPhone (iOS Safari / Chrome)**:

- **Su Android (Chrome)**:
  - Clicca sull'icona **⛶** in alto a destra nella barra di navigazione: il browser entrerà immediatamente in vero **schermo intero OS**, nascondendo la barra degli indirizzi e la barra di stato.
  - In alternativa, puoi premere i tre puntini del browser e toccare **"Installa app"** o **"Aggiungi a schermata Home"** per avviarla come app standalone nativa.

- **Su iPhone (iOS Safari / Chrome)**:
  - Apple non consente alle normali pagine web di nascondere la barra degli indirizzi tramite script; il metodo ufficiale e perfetto di iOS è:
    1. Apri il link su Safari e tocca in basso l'icona di **Condivisione** (il quadrato con la freccia in alto ⎋).
    2. Scorri e tocca **"Aggiungi alla schermata Home"** ➕.
    3. Tocca **Aggiungi** in alto a destra.
    4. Cliccando l'icona creata sulla schermata Home dell'iPhone, l'app si aprirà in modalità **standalone a tutto schermo al 100%, senza alcuna barra di ricerca o barra di navigazione del browser** (come una vera app di sistema).
  - Cliccando sull'icona **⛶** in alto a destra direttamente dall'iPhone apparirà una guida a schermo con questi stessi passaggi.

