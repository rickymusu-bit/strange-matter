# Strange Matter — Documento di progettazione

Documento in evoluzione. Le regole confermate sono distinte dalle questioni aperte; le proposte non approvate non costituiscono requisiti. In caso di modifica, prevale la decisione esplicita più recente. Le regole precedenti la cui compatibilità con il nuovo impianto è incerta sono conservate nella sezione 2, in attesa di chiarimento.

## 1. Regole e requisiti confermati

### 1.1 Identità e ambientazione
- Gioco da tavolo digitale competitivo, utilizzabile da browser e destinato anche alle lezioni di fisica. È un progetto distinto da Labirinto, diventato un RPG roguelike con una componente trivia.
- Ambientazione di fantascienza soft, in un futuro in cui l'umanità ha colonizzato il Sistema solare.
- L'umanità è divisa in popoli che abitano pianeti, lune o insediamenti in orbita, tutti all'interno del Sistema solare.
- I giocatori scelgono uno di questi popoli. I popoli partecipano a spedizioni con equipaggi diretti nella Via Lattea per cercare la strange matter e riportarla in salvo nel Sistema solare.
- Grafica tridimensionale low-poly, con stelle, pianeti, corpi celesti e tecnologia spaziale. Non è richiesto un realismo scientifico rigoroso per la componente fantascientifica.

### 1.2 Partecipanti e dispositivi
- Partita a turni tra un massimo di cinque squadre giocanti, con un dispositivo per squadra, più un dispositivo del docente nel ruolo di game master: massimo sei dispositivi complessivi.
- Ogni squadra può vedere il terreno di gioco. La visibilità delle eventuali mani di carte, se il sistema di carte viene mantenuto, resta privata per ciascuna squadra.

### 1.3 Obiettivo e struttura della partita
- L'obiettivo delle spedizioni è trovare la strange matter e riportarla in salvo nel Sistema solare.
- La prima fase è una caccia al tesoro: la posizione della fonte di strange matter è determinata casualmente dopo la generazione della mappa.
- La partita si articola in due fasi con dinamiche differenti: andata e ricerca; ritorno.
- In questa fase della progettazione si definisce soltanto l'andata e ricerca. Le dinamiche del ritorno e la condizione esatta di conclusione della partita sono ancora da definire.

### 1.4 Mappa galattica
- La mappa deve basarsi su un database di oggetti celesti reali della Via Lattea, utilizzandone identità e posizioni astronomiche reali.
- La mappa contiene un ampio sottoinsieme degli oggetti catalogati, molto più piccolo del totale; non si intende riprodurre tutti gli oggetti della Via Lattea.
- La selezione è intenzionalmente non rappresentativa delle abbondanze astronomiche: privilegia la varietà delle destinazioni. Gli esopianeti devono essere favoriti rispetto alle stelle ordinarie; categorie rare o peculiari, come buchi neri, pulsar e supernove, devono essere fortemente sovrarappresentate rispetto alla loro frequenza naturale.
- La selezione deve mantenere le posizioni astronomiche reali degli oggetti scelti.
- Nelle zone prive di destinazioni catalogate è possibile introdurre oggetti non catalogati, generati proceduralmente e appartenenti a categorie astronomiche fisicamente plausibili ma difficili da osservare o identificare a distanza. Le loro posizioni e proprietà individuali sono inventate per il gioco, non dati osservativi. Esempi indicati dal progettista: pianeti erranti (FFP, free-floating planets) e asteroidi interstellari.
- Il sottoinsieme deve essere selezionato anche in funzione della navigabilità: ridurre la probabilità che un guscio sferico corrispondente a un possibile lancio del dado sia privo di destinazioni, senza alterare le posizioni reali degli oggetti.
- Per ogni singola combinazione nodo-esito del dado, sono ugualmente accettabili da una a cinque destinazioni disponibili. Evitare i gusci vuoti e quelli con più di cinque destinazioni. Cinque è il massimo desiderato, non un valore medio da raggiungere. Resta valida la regola di recupero dal vuoto.
- La navigazione si svolge mediante salti quantistici verso destinazioni poste in un guscio sferico, definito dal risultato del dado e centrato sulla posizione attuale della navicella.
- Per la rappresentazione grafica si producono in anticipo asset tridimensionali di base, poi adattati rapidamente per rappresentare lo specifico corpo celeste raggiunto.
- La scelta dei cataloghi, dei dati utilizzabili e della rappresentazione delle proprietà ignote resta aperta.

#### Fonte della strange matter
- Dopo la generazione della mappa galattica, inserire un unico corpo celeste immaginario, con un nome astronomicamente plausibile, in una posizione casuale non troppo vicina al Sistema solare.
- Questo corpo celeste è la fonte della strange matter e deve avere una rappresentazione grafica distinta da quella di tutti gli altri oggetti.
- L'inserimento deve essere compatibile con le regole del salto quantistico: la fonte deve essere raggiungibile attraverso il grafo di gioco. La soglia minima di distanza e il criterio di campionamento delle posizioni ammissibili restano da definire.

### 1.5 Tecnologia confermata
- Three.js è la libreria scelta per la rappresentazione grafica tridimensionale nel browser.

### 1.6 Fase di andata e ricerca

#### Motore a entanglement quantistico (ambientazione)
- Le navicelle dispongono di uno speciale motore in entanglement quantistico con i dadi. Nel racconto del gioco, il lancio del dado costituisce una misurazione quantistica che determina la ramificazione in un universo parallelo nel quale il motore dispone dell'autonomia corrispondente al risultato.
- Questa è una tecnologia immaginaria di fantascienza soft, da descrivere nella guida del gioco senza presentarla come una conseguenza accertata della fisica reale.
- Una volta attivato, il motore quantistico non può essere fermato prima di aver completato il salto.
- I motori convenzionali della navicella consentono di coprire lo scarto residuo, dell'ordine delle centinaia di anni luce, tra il punto di arrivo del salto e un corpo celeste.

#### Turno e navigazione
1. Il giocatore lancia un dado.
2. Il risultato, moltiplicato per un fattore di conversione, determina il raggio nominale del salto quantistico, espresso in anni luce (esempio non definitivo: 1.000 anni luce per punto del dado).
3. Le destinazioni selezionabili sono gli oggetti celesti situati approssimativamente alla distanza nominale dal punto di partenza del salto: un guscio sferico centrato sulla posizione attuale della navicella, con una tolleranza radiale dell'ordine delle centinaia di anni luce.
4. Il giocatore sceglie la direzione del salto sulla base degli indizi disponibili nel gioco, che dipendono dalle abilità della navicella. Quando sono disponibili destinazioni raggiungibili, la scelta conduce a una di esse; il motore quantistico percorre la distanza nominale e i motori convenzionali coprono lo scarto necessario a raggiungere l'oggetto.
5. Una volta raggiunto il corpo celeste, il giocatore affronta una domanda di fisica. Solo una risposta corretta permette di esplorare il corpo celeste e ricavarne risorse.
- Giustificazione narrativa delle domande: il computer di bordo, prima di autorizzare la raccolta di campioni sul corpo celeste, verifica che chi richiede l'accesso sia uno scienziato. Pone una domanda di fisica come verifica delle competenze, analoga a un CAPTCHA; la risposta corretta autorizza la raccolta.
- Se il guscio sferico non contiene alcuna destinazione, la navicella finisce nel vuoto cosmico nella direzione scelta dal giocatore. Il turno corrente termina senza esplorazione; non si perde il turno successivo.
- Al turno successivo il giocatore lancia normalmente un dado e può effettuare un nuovo salto dalla posizione raggiunta nel vuoto, scegliendo in funzione del risultato e degli indizi disponibili.
- Non sono ammessi due salti consecutivi nel vuoto cosmico per la stessa navicella. Il meccanismo che garantisce questa regola è ancora da definire.

- Indicando con d il risultato del dado, k il fattore di conversione, R = k × d il raggio nominale, Δ la tolleranza e D la distanza reale di un oggetto dalla posizione di partenza, il criterio geometrico è |D − R| ≤ Δ.
- Il motore deve supportare dadi virtuali con numeri di facce differenti (per esempio D4, D5, D6 e D8). Le modalità di accesso ai dadi non sono ancora stabilite.
- Il salto non è un budget di distanza spendibile liberamente: le destinazioni molto più vicine del raggio nominale non sono raggiungibili mediante quel salto.

#### Esplorazione e potenziamenti
- L'esplorazione di un corpo celeste permette di ottenere risorse.
- Le risorse possono essere impiegate per costruire potenziamenti della navicella.
- Gli indizi per la scelta della direzione dipendono dalle abilità della navicella; natura, dettaglio e modalità di acquisizione di tali abilità sono da definire.

## 2. Questioni da chiarire

### 2.1 Compatibilità con le regole precedenti
- Il precedente tabellone a percorso chiuso, suddiviso in caselle con loop, dislivelli e sovrapposizioni, non è direttamente conciliabile con la nuova navigazione per direzioni su una mappa basata sulle posizioni reali dei corpi celesti. Occorre stabilire se abbandonarlo oppure mantenerne alcuni elementi.
- La precedente ricompensa delle risposte corrette era costituita da carte private giocabili al bisogno; ora la risposta corretta abilita l'esplorazione e l'ottenimento di risorse per potenziare la navicella. Occorre stabilire se carte e risorse coesistano o se il sistema di potenziamenti sostituisca le carte. Se mantenute, le carte devono avere temi ed effetti coerenti con l'ambientazione spaziale e le mani restano private.
- In precedenza le caselle avevano effetti positivi o negativi, nascosti fino alla risposta. Occorre stabilire se questi effetti esistano ancora in corrispondenza dei corpi celesti e come interagiscano con il requisito della risposta corretta.
- La precedente condizione di vittoria era la somma del valore scientifico dei campioni consegnati e valutati alla base. Occorre chiarire se rimanga valida, se sia subordinata al recupero della strange matter oppure se venga sostituita da una nuova condizione di vittoria.
- La precedente regola della distruzione della navicella prevedeva la perdita dei campioni a bordo senza eliminazione del giocatore. La regola resta da armonizzare con la nuova struttura in due fasi, con le risorse e con il trasporto della strange matter.

### 2.2 Popoli, equipaggi e game master
- Quali sono i popoli selezionabili e quali sono le loro caratteristiche? Sono selezionabili da più squadre?
- Ogni popolo dispone di un equipaggio distinto? Le spedizioni partono dallo stesso luogo oppure dai rispettivi insediamenti?
- Quali informazioni e quali controlli sono disponibili al game master?

### 2.3 Navigazione e autonomia
- Come vengono selezionati, assegnati o sbloccati i diversi dadi? Calibrare il fattore di conversione (esempio non definitivo: 1.000 anni luce per punto) e la tolleranza radiale (ordine delle centinaia di anni luce) rispetto alla densità degli oggetti selezionati e alla durata desiderata della partita.
- Definire il meccanismo che impedisce due salti consecutivi nel vuoto, anche quando il nuovo lancio genera un guscio senza oggetti selezionati. Le destinazioni di ripiego possono includere oggetti non catalogati generati proceduralmente, in particolare pianeti erranti (FFP) e asteroidi interstellari. Chiarire se il ripiego si applichi già al primo guscio vuoto o soltanto al successivo e se l'estrazione richieda la consueta risposta corretta. Ulteriori categorie proposte, non ancora approvate: comete e planetesimi interstellari, nane brune fredde, nane bianche fredde, buchi neri isolati e stelle di neutroni inattive. I pianeti erranti non sono intrinsecamente inosservabili: alcuni sono rilevabili tramite microlensing gravitazionale o osservazioni infrarosse; la distinzione rilevante è tra oggetti catalogati e non catalogati.
- La precedente possibilità di fermarsi lungo il viaggio, proseguire dopo un incontro o tornare indietro utilizzando il carburante residuo non è direttamente compatibile con un salto quantistico non interrompibile. Chiarire se e come queste possibilità sopravvivano attraverso i motori convenzionali o salti successivi.
- Definire funzionamento, limiti e costi dei motori convenzionali; stabilire se la tolleranza sia simmetrica e se possa essere modificata dai potenziamenti.
- Dopo una risposta errata termina il turno? L'esplorazione può essere ritentata in un turno successivo?
- Definire gli indizi associati alle direzioni, le abilità della navicella che li rendono disponibili e il grado di conoscenza delle destinazioni prima del salto. Armonizzare la precedente possibilità di sbirciare le tappe successive con il nuovo sistema.
- Distinguere il catalogo reale sottostante dalle informazioni accessibili ai giocatori.

### 2.4 Esplorazione, risorse e potenziamenti
- Selezione, difficoltà e valutazione delle domande di fisica.
- Tipi e quantità di risorse, modalità di raccolta, disponibilità e possibilità di esaurimento.
- Regole per visitare più volte uno stesso corpo celeste o per esplorarlo da parte di squadre diverse.
- Tipologie, costi, requisiti e momenti di costruzione o attivazione dei potenziamenti.
- Eventuali danni, riparazioni, distruzione, rientro in gioco e perdita di risorse o potenziamenti.
- Se il sistema di carte viene mantenuto: modalità di pesca, composizione dei mazzi, limiti della mano, scarti, finestre di utilizzo e priorità tra effetti concorrenti.

### 2.5 Strange matter, ritorno e conclusione
- Natura e quantità della strange matter, modalità di individuazione, recupero e trasporto dalla fonte unica confermata.
- Definire la distanza minima della fonte dal Sistema solare e l'eventuale distanza minima in numero di salti; verificare che l'inserimento mantenga la navigabilità e non introduca gusci con troppe destinazioni.
- Stabilire quando la rappresentazione distintiva della fonte diventa visibile ai giocatori: mostrarne immediatamente posizione e aspetto sulla mappa globale potrebbe vanificare la componente di ricerca. Definire gli indizi e le abilità necessarie per individuarla.
- Se il passaggio dalla ricerca al ritorno avviene separatamente per ogni equipaggio oppure per tutti contemporaneamente.
- Regole della fase di ritorno, eventuale perdita o trasferimento della strange matter.
- Condizione di fine partita, condizione di vittoria, durata, limiti temporali, turni finali e pareggi.
- Se vengono mantenuti i campioni scientifici come componente distinta: tipologie, valori, informazioni disponibili prima della valutazione, modalità di consegna e valutazione.
- Eventuali risorse economiche e loro funzione.

### 2.6 Dati astronomici e implementazione

#### Algoritmo incrementale della mappa (proposta del progettista da validare)
- Quarto esperimento: ottimizzazione locale a scambi di nodi su 20 grafi. Per 100 nodi, D8, fattore 1.000 al e tolleranza ±225 al, i gusci con 1–5 destinazioni passano dal 73,75% al 95,025%, i vuoti dal 2,475% allo 0,45% e quelli con più di cinque dal 23,775% al 4,525%. Il grafo resta connesso; migliora il bilanciamento globale, diminuisce la varietà locale misurata come gusci con almeno due categorie. Non è garantito il rispetto dell'intervallo in ogni guscio né l'uscita dal vuoto. [Studio e codice](../experiments/map-generation/local-swap-study.md). Parametri sperimentali.
- Terzo esperimento: 40 grafi con nuove penalità per l'eccesso di alternative e maggiore peso delle quote, più 20 repliche di riferimento. Le varianti riducono la copertura e migliorano solo marginalmente la concentrazione attorno a cinque; mantenere per ora il riferimento come candidato sperimentale. La successiva precisazione del progettista rende superato l'obiettivo di concentrare il grado attorno a cinque: il criterio è ora da una a cinque alternative, senza penalizzare i gusci con una o due destinazioni; evitare zero e più di cinque. [Studio sull'obiettivo di cinque alternative](../experiments/map-generation/target-five-study.md).
- Secondo studio sperimentale: 90 grafi su 7.756 oggetti catalogati (HYG, NASA Exoplanet Archive, ATNF, BHXRB combinato, resti di supernova). La variante bilanciata con 150 nodi, D8, 1.000 al per punto e ±300 al raggiunge copertura media 99,05%; con 100 nodi e ±225 al raggiunge 97,53% e 3,99 alternative medie. La composizione rimane sbilanciata verso le pulsar. Parametri sperimentali, non regole confermate. [Relazione, codice e risultati](../experiments/map-generation/multicatalog-study.md).
- Partire dal Sistema solare. Per ogni risultato possibile dei dadi, cercare nel catalogo gli oggetti entro il relativo guscio sferico, centrato sul nodo corrente, con raggio pari al risultato per il fattore di conversione (esempio 1.000 anni luce) e il margine di sicurezza previsto.
- Selezionare alcuni candidati di ogni guscio, privilegiando la varietà delle categorie e l'interesse dei singoli oggetti; ripetere l'espansione dai nodi selezionati fino a raggiungere un numero target di corpi celesti.
- Mantenere le coordinate astronomiche reali dei nodi catalogati; i nodi non catalogati possono essere generati proceduralmente secondo le regole già definite.

#### Miglioramenti proposti, non ancora approvati
- Usare una coda di espansione in ampiezza (BFS), identificativi univoci e riutilizzare i nodi già selezionati che ricadono in altri gusci. Calcolare tutti i collegamenti validi anche tra nodi già presenti, senza imporre una struttura ad albero.
- Bilanciare i candidati considerando interesse scientifico/ludico, rarità rispetto alle quote desiderate, varietà locale e globale, distribuzione angolare e capacità di coprire altri gusci ancora vuoti. Dare priorità alla navigabilità rispetto all'aggiunta di nuovi nodi ridondanti.
- Dopo il raggiungimento del target, verificare per ogni nodo e ogni esito ammesso il numero di destinazioni disponibili; correggere i nodi terminali mediante sostituzioni o aggiunte mirate, rispettando la regola che impedisce due salti consecutivi nel vuoto. Definire obiettivi numerici di copertura e limite di nodi; valutare la distribuzione delle alternative per ciascun lancio con priorità alla riduzione dei gusci vuoti e di quelli con più di cinque, senza penalizzare i gusci con una o due alternative; verificare anche la raggiungibilità del Sistema solare e delle regioni di interesse in funzione delle future regole di ritorno.
- Importare e normalizzare offline i cataloghi in coordinate cartesiane galattiche coerenti, in anni luce, conservando identificativi, provenienza e incertezze. Usare un indice spaziale (es. k-d tree) per le query nei gusci; non scaricare necessariamente l'intero catalogo Gaia e non interrogare servizi esterni durante la partita.
- Trattare i pianeti appartenenti allo stesso sistema come destinazioni locali di un unico nodo di salto, per non confondere più oggetti pressoché coincidenti con alternative galattiche distinte.
- Cataloghi candidati da verificare/importare: Gaia EDR3/DR3 con distanze Bailer-Jones (https://cdsarc.cds.unistra.fr/viz-bin/cat/I/352), NASA Exoplanet Archive (https://exoplanetarchive.ipac.caltech.edu/), ATNF Pulsar Catalogue (https://heasarc.gsfc.nasa.gov/W3Browse/all/atnfpulsar.html), Green e SNRcat per resti di supernova (https://www.mrao.cam.ac.uk/surveys/snrs/ e https://snrcat.physics.umanitoba.ca/), BlackCAT per buchi neri in binarie X (https://www.sc.eso.org/~jcorral/BlackCAT/), VizieR e SIMBAD per integrazione e identificazione. Verificare disponibilità e qualità delle distanze e condizioni di riutilizzo.
- Benchmark preliminare eseguito: 80 grafi su cataloghi sintetici e 40 su un campione reale storico di 1.343 sistemi planetari. Con D8, fattore 1.000 al, 250 nodi e tolleranza ±300 al, copertura media del 99,06% sui dati reali con l'algoritmo ottimizzato, contro 98,22% con quello semplice. La copertura delle categorie rare e la garanzia di uscita dal vuoto non sono ancora validate. Metodi e risultati in [Studio preliminare](../experiments/map-generation/README.md). I parametri sono sperimentali, non regole confermate.


- Individuare i cataloghi astronomici adatti e verificare copertura, licenze, coordinate, distanze, incertezze e dati fisici disponibili. Non presumere che tutti gli oggetti della Via Lattea siano catalogati o che tutte le loro proprietà siano note.
- Definire dimensioni del sottoinsieme, quote o pesi per categoria, criteri spaziali di selezione e se l'estrazione avvenga una volta sola oppure a ogni partita. La varietà ha priorità sulla rappresentatività statistica; calibrare congiuntamente la distribuzione spaziale, il fattore di conversione dei dadi e la tolleranza per ridurre la frequenza dei gusci vuoti. Definire un criterio quantitativo di copertura dei possibili esiti del dado e verificare la navigabilità anche ai margini della mappa e dalle posizioni nel vuoto; distinguere la riduzione probabilistica dei gusci vuoti dalla garanzia che due salti nel vuoto non possano verificarsi consecutivamente.
- Chiarire l'inclusione dei quasar, proposti tra gli oggetti rari: sono nuclei galattici attivi extragalattici, non destinazioni interne alla Via Lattea. Chiarire anche se per supernove si intendano esplosioni attive, eventi storici o resti di supernova, distinguendo epoca del gioco e dati osservativi.
- Definire scala della mappa e rappresentazione delle proprietà mancanti o incerte, distinguendo dati reali da elementi inventati per il gioco. Definire inoltre la distribuzione, le categorie, le proprietà e la persistenza degli oggetti non catalogati generati nelle zone vuote.
- Definire le categorie di asset di base, i parametri grafici adattabili e la procedura di generazione delle varianti.
- Architettura multiplayer e resto dello stack tecnologico non ancora approvati; Three.js è già confermato per la grafica 3D.

## 3. Metodo di progettazione

- Registrare progressivamente le regole dettate e confermate dal progettista, organizzandole per argomento.
- Tenere le questioni irrisolte, le ambiguità e i conflitti separate dalle regole confermate.
- Segnalare le incongruenze quando emergono senza decidere autonomamente come risolverle.
- Fornire consigli e proposte solo su richiesta; mantenere le risposte concise e senza elaborazioni non richieste.
- Aggiornare questo documento con il versionamento nativo di Git, senza numeri di versione nel nome del file.
