# Strange Matter — Documento di progettazione

Documento in evoluzione. Le regole confermate sono distinte dalle questioni aperte; le proposte non approvate non costituiscono requisiti. In caso di modifica, prevale la decisione esplicita più recente. La progettazione corrente è astratta: la lore di Strange Matter e le giustificazioni narrative precedenti sono sospese, non cancellate (sezione 4). Il nome del repository rimane invariato. Le denominazioni spaziali usate nel documento indicano i componenti meccanici o il prototipo attuale, non un vincolo narrativo definitivo.

## 1. Regole e requisiti confermati

### 1.1 Identità e metodo di progettazione
- Gioco da tavolo digitale competitivo, utilizzabile da browser e destinato anche alle lezioni di fisica. È un progetto distinto da Labirinto.
- Definire prima le meccaniche in astratto e solo in seguito attribuire loro un'ambientazione e motivazioni narrative. La lore della strange matter è sospesa.
- Mantenere per ora il modello tridimensionale, la mappa astronomica e la base del Sistema solare come elementi del prototipo e del sistema di navigazione; il loro significato narrativo potrà essere ridefinito.

### 1.2 Partecipanti e dispositivi
- Partita a turni tra un massimo di cinque squadre giocanti, con un dispositivo per squadra, più un dispositivo del docente nel ruolo di game master: massimo sei dispositivi complessivi.
- Ogni squadra può vedere il terreno di gioco. La visibilità delle eventuali mani di carte, se il sistema di carte viene mantenuto, resta privata per ciascuna squadra.

### 1.3 Obiettivo e struttura della partita
- Esiste un unico oggetto di missione da trovare e consegnare alla base (il Sistema solare nella mappa attuale). La natura dell'oggetto non è ancora stabilita.
- La partita comprende due fasi globali: ricerca dell'oggetto e ritorno/inseguimento.
- Nella prima fase tutti gli equipaggi cercano l'oggetto, la cui posizione viene determinata casualmente dopo la generazione della mappa, mentre accumulano risorse e migliorano le proprie capacità.
- Quando un equipaggio recupera e rimuove l'oggetto dalla sua sede originaria, inizia la seconda fase per tutti: il possessore deve riportarlo alla base; gli altri possono inseguirlo e tentare di sottrarglielo.
- La consegna dell'oggetto alla base completa la missione e assegna un elevato bonus di punti all'equipaggio che lo consegna. La vittoria complessiva è determinata dal punteggio totale, che comprende anche risorse accumulate, artefatti, macchine costruite e ulteriori componenti ancora da definire. Il recupero non implica automaticamente il primo posto. La gestione esatta della chiusura della partita (immediata o a fine round, ecc.) resta aperta.

### 1.4 Mappa galattica
- La mappa deve basarsi su un database di oggetti celesti reali della Via Lattea, utilizzandone identità e posizioni astronomiche reali.
- La mappa contiene un ampio sottoinsieme degli oggetti catalogati, molto più piccolo del totale; non si intende riprodurre tutti gli oggetti della Via Lattea.
- La selezione è intenzionalmente non rappresentativa delle abbondanze astronomiche: privilegia la varietà delle destinazioni. Gli esopianeti devono essere favoriti rispetto alle stelle ordinarie; categorie rare o peculiari, come buchi neri, pulsar e supernove, devono essere fortemente sovrarappresentate rispetto alla loro frequenza naturale.
- La selezione deve mantenere le posizioni astronomiche reali degli oggetti scelti.
- Nelle zone prive di destinazioni catalogate è possibile introdurre oggetti non catalogati, generati proceduralmente e appartenenti a categorie astronomiche fisicamente plausibili ma difficili da osservare o identificare a distanza. Le loro posizioni e proprietà individuali sono inventate per il gioco, non dati osservativi. Esempi indicati dal progettista: pianeti erranti (FFP, free-floating planets) e asteroidi interstellari.
- Il sottoinsieme deve essere selezionato anche in funzione della navigabilità: ridurre la probabilità che un guscio sferico corrispondente a un possibile lancio del dado sia privo di destinazioni, senza alterare le posizioni reali degli oggetti.
- Per ogni singola combinazione nodo-esito del dado, sono ugualmente accettabili da una a cinque destinazioni disponibili. Evitare i gusci vuoti e quelli con più di cinque destinazioni. Cinque è il massimo desiderato, non un valore medio da raggiungere. Resta valida la regola di recupero dal vuoto.
- La navigazione si svolge mediante salti verso destinazioni poste in un guscio sferico, definito dal risultato del dado e centrato sulla posizione attuale della navicella.
- Per la rappresentazione grafica si producono in anticipo asset tridimensionali di base, poi adattati rapidamente per rappresentare lo specifico corpo celeste raggiunto.
- La scelta dei cataloghi, dei dati utilizzabili e della rappresentazione delle proprietà ignote resta aperta.

#### Posizione dell'oggetto di missione
- Dopo la generazione della mappa, collocare l'oggetto unico in una posizione casuale sufficientemente lontana dalla base, raggiungibile mediante le regole del salto.
- La posizione esatta non è comunicata ai giocatori durante la ricerca; le indicazioni direzionali provengono dal rilevatore (sezione 1.7).
- La rappresentazione distintiva e la natura del luogo che ospita l'oggetto non sono più vincoli narrativi confermati. L'eventuale inserimento di un nuovo nodo, anziché utilizzare un nodo esistente, resta da decidere.

### 1.5 Tecnologia confermata
- Three.js è la libreria scelta per la rappresentazione grafica tridimensionale nel browser.

### 1.6 Fase di andata e ricerca

#### Modello astratto del salto
- Un salto ha raggio nominale determinato dal lancio del dado; non può essere interrotto per fermarsi a distanze arbitrarie.
- La tolleranza radiale permette di raggiungere destinazioni vicine alla superficie sferica nominale. La spiegazione narrativa precedente è sospesa.

#### Turno e navigazione
1. Il giocatore lancia un dado.
2. Il risultato, moltiplicato per un fattore di conversione, determina il raggio nominale del salto, espresso in anni luce nella mappa attuale (esempio non definitivo: 1.000 anni luce per punto del dado).
3. Le destinazioni selezionabili sono gli oggetti celesti situati approssimativamente alla distanza nominale dal punto di partenza del salto: un guscio sferico centrato sulla posizione attuale della navicella, con una tolleranza radiale dell'ordine delle centinaia di anni luce.
4. Il giocatore sceglie una destinazione raggiungibile in base alle indicazioni direzionali del proprio rilevatore e alle informazioni disponibili. Il salto rispetta il raggio nominale e la tolleranza stabilita.
5. Una volta raggiunto il corpo celeste, il giocatore affronta una domanda di fisica. Solo una risposta corretta permette di esplorare il corpo celeste e ricavarne risorse.
- La verifica delle competenze mediante domande di fisica resta una meccanica confermata; la sua giustificazione narrativa sarà definita successivamente.
- Se il guscio sferico non contiene alcuna destinazione, la navicella finisce nel vuoto cosmico nella direzione scelta dal giocatore. Il turno corrente termina senza esplorazione; non si perde il turno successivo.
- Al turno successivo il giocatore lancia normalmente un dado e può effettuare un nuovo salto dalla posizione raggiunta nel vuoto, scegliendo in funzione del risultato e degli indizi disponibili.
- Non sono ammessi due salti consecutivi nel vuoto cosmico per la stessa navicella. Il meccanismo che garantisce questa regola è ancora da definire.

- Indicando con d il risultato del dado, k il fattore di conversione, R = k × d il raggio nominale, Δ la tolleranza e D la distanza reale di un oggetto dalla posizione di partenza, il criterio geometrico è |D − R| ≤ Δ.
- Il motore di gioco supporta dadi virtuali con diversi numeri di facce (per esempio D4, D5, D6 e D8). Tutti iniziano con lo stesso dado base; i dadi successivi si ottengono mediante potenziamenti acquistati o costruiti usando le risorse accumulate. La progressione non è gratuita. Il dado iniziale, i costi e le modalità di utilizzo dei dadi sbloccati restano da stabilire.
- Il salto non è un budget di distanza spendibile liberamente: le destinazioni molto più vicine del raggio nominale non sono raggiungibili mediante quel salto.

#### Esplorazione e potenziamenti
- L'esplorazione di un corpo celeste permette di ottenere risorse.
- Le risorse possono essere impiegate per costruire potenziamenti della navicella.
- Le risorse consentono, tra gli altri potenziamenti, di migliorare il rilevatore direzionale e il sistema di salto (dadi).

### 1.7 Rilevatore direzionale e progressione
- Durante la ricerca ogni equipaggio dispone di un rilevatore (radar/telescopio nel prototipo), che fornisce un'indicazione approssimativa della direzione dell'oggetto di missione rispetto alla posizione corrente.
- Inizialmente il rilevatore è molto rumoroso e impreciso: l'indicazione è diffusa e non permette di conoscere subito la direzione esatta. Non deve rivelare le coordinate o il nome della destinazione che contiene l'oggetto.
- Accumulando risorse si possono ottenere potenziamenti del rilevatore che rendono progressivamente più precisa l'indicazione direzionale. Il modello matematico del rumore e i livelli di precisione sono requisiti di implementazione da definire e collaudare.
- Separatamente, le risorse permettono di ottenere dadi migliorati, modificando le possibilità di salto. La motivazione di un upgrade del motore resta una denominazione provvisoria, da adattare alla lore definitiva.

### 1.8 Ritorno e inseguimento
- Dopo la rimozione dell'oggetto dalla sede originaria, esso produce un segnale molto forte. Tutti gli equipaggi conoscono la direzione esatta dell'oggetto, indipendentemente dal livello del loro rilevatore.
- Il segnale segue la posizione effettiva dell'oggetto, anche quando cambia possessore. La regola conferma una direzione precisa, non necessariamente la distanza o le coordinate.
- Il possessore deve raggiungere la base il prima possibile e proteggersi dal furto; gli altri possono raggiungerlo e tentare di sottrargli l'oggetto. La modalità concreta di furto non è ancora stabilita.
- Il bonus di consegna spetta a chi porta effettivamente l'oggetto alla base, anche se non è chi lo ha trovato per primo.

## 2. Questioni da chiarire

### 2.1 Compatibilità con le regole precedenti
- Il precedente tabellone a percorso chiuso, suddiviso in caselle con loop, dislivelli e sovrapposizioni, non è direttamente conciliabile con la nuova navigazione per direzioni su una mappa basata sulle posizioni reali dei corpi celesti. Occorre stabilire se abbandonarlo oppure mantenerne alcuni elementi.
- La precedente ricompensa delle risposte corrette era costituita da carte private giocabili al bisogno; ora la risposta corretta abilita l'esplorazione e l'ottenimento di risorse per potenziare la navicella. Occorre stabilire se carte e risorse coesistano o se il sistema di potenziamenti sostituisca le carte. Se mantenute, le carte devono avere temi ed effetti coerenti con l'ambientazione spaziale e le mani restano private.
- In precedenza le caselle avevano effetti positivi o negativi, nascosti fino alla risposta. Occorre stabilire se questi effetti esistano ancora in corrispondenza dei corpi celesti e come interagiscano con il requisito della risposta corretta.
- Il precedente criterio di vittoria basato unicamente sul valore dei campioni scientifici è superato dal punteggio composito (sezione 1.3).
- La precedente regola della distruzione della navicella prevedeva la perdita dei campioni a bordo senza eliminazione del giocatore. Resta da armonizzare con le risorse, i potenziamenti e il possesso dell'oggetto di missione.

### 2.2 Equipaggi e game master
- Eventuali fazioni, differenziazioni iniziali degli equipaggi e loro giustificazione narrativa sono sospese. Le regole della dotazione iniziale comune dei dadi restano confermate.
- Definire le posizioni iniziali degli equipaggi e le eventuali differenze meccaniche di partenza.
- Quali informazioni e quali controlli sono disponibili al game master?

### 2.3 Navigazione e autonomia
- Definire il dado base, la sequenza e il costo degli upgrade, e se un dado nuovo sostituisca il precedente o si aggiunga ai dadi tra cui scegliere. Calibrare il fattore di conversione e la tolleranza rispetto a densità della mappa e durata della partita. Verificare che ogni livello di dado consenta una navigazione significativa, compreso il ritorno alla base: la connettività del grafo D8 non garantisce quella del dado iniziale.
- Definire il meccanismo che impedisce due salti consecutivi nel vuoto, anche quando il nuovo lancio genera un guscio senza oggetti selezionati. Le destinazioni di ripiego possono includere oggetti non catalogati generati proceduralmente, in particolare pianeti erranti (FFP) e asteroidi interstellari. Chiarire se il ripiego si applichi già al primo guscio vuoto o soltanto al successivo e se l'estrazione richieda la consueta risposta corretta. Ulteriori categorie proposte, non ancora approvate: comete e planetesimi interstellari, nane brune fredde, nane bianche fredde, buchi neri isolati e stelle di neutroni inattive. I pianeti erranti non sono intrinsecamente inosservabili: alcuni sono rilevabili tramite microlensing gravitazionale o osservazioni infrarosse; la distinzione rilevante è tra oggetti catalogati e non catalogati.
- Il precedente modello di viaggio interrompibile e carburante residuo è superato dal salto a distanza nominale; eventuali meccaniche aggiuntive di movimento restano da definire.
- Stabilire se la tolleranza sia simmetrica e se possa essere modificata dai potenziamenti.
- Dopo una risposta errata termina il turno? L'esplorazione può essere ritentata in un turno successivo?
- Definire modello di rumore del rilevatore, livelli di precisione, costi e visualizzazione; decidere quando aggiornare le misure e se più misure possano essere combinate. Misure indipendenti ripetibili dalla stessa posizione potrebbero essere mediate per aggirare gli upgrade; triangolare da posizioni diverse potrebbe essere una strategia voluta oppure un problema di bilanciamento.
- Stabilire quali altre informazioni sulle destinazioni sono visibili prima del salto, senza rivelare la posizione esatta dell'oggetto durante la ricerca.
- Distinguere il catalogo reale sottostante dalle informazioni accessibili ai giocatori.

### 2.4 Esplorazione, risorse e potenziamenti
- Selezione, difficoltà e valutazione delle domande di fisica.
- Tipi e quantità di risorse, modalità di raccolta, disponibilità e possibilità di esaurimento.
- Regole per visitare più volte uno stesso corpo celeste o per esplorarlo da parte di squadre diverse.
- Tipologie, costi, requisiti e momenti di costruzione o attivazione dei potenziamenti.
- Eventuali danni, riparazioni, distruzione, rientro in gioco e perdita di risorse o potenziamenti.
- Se il sistema di carte viene mantenuto: modalità di pesca, composizione dei mazzi, limiti della mano, scarti, finestre di utilizzo e priorità tra effetti concorrenti.

### 2.5 Oggetto, inseguimento, ritorno e conclusione
- Definire distanza minima dell'oggetto dalla base, eventuale numero minimo di salti, collocazione su nodo esistente o aggiuntivo; verificare la raggiungibilità con i diversi dadi e la possibilità di raggiungerlo senza un vantaggio eccessivo iniziale.
- Stabilire le condizioni di recupero dell'oggetto (incluso se richieda una risposta corretta), il momento esatto in cui si attiva il segnale e le informazioni aggiuntive eventualmente rivelate oltre alla direzione.
- Definire come raggiungere un altro equipaggio (coincidenza di nodo, distanza, intercettazione durante il movimento ecc.), come tentare il furto, risolvere difese, contese e cambi di possessore, e cosa accade se il possessore viene distrutto o perde l'oggetto. Il modello di salto discreto potrebbe rendere l'intercettazione difficile senza regole dedicate.
- Stabilire come il possessore rientra alla base (arrivo esatto o altra condizione) e se le regole di salto e di progressione cambiano nella seconda fase.
- Definire la chiusura della partita dopo la consegna, durata, limiti temporali, turni finali e pareggi.
- Definire le categorie di punteggio, i valori relativi (in particolare il bonus di consegna), la valutazione di risorse, artefatti e macchine, e se si contino solo le risorse residue oppure anche quelle spese in potenziamenti. Evitare doppi conteggi non intenzionali. L'obiettivo di consegna e la vittoria a punti sono distinti; il peso del bonus dovrà renderli coerenti.
- Eventuali campioni scientifici, crediti e ulteriori risorse: ruolo e valutazione ancora da definire.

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
- Requisiti di implementazione da affrontare: rilevatore con rumore e precisione progressiva, progressione dei dadi a risorse, oggetto di missione con stato e possessore, transizione globale dalla ricerca all'inseguimento, segnale direzionale esatto e calcolo finale dei punti. Non esporre al client durante la ricerca le coordinate segrete o dati da cui siano ricavabili direttamente. Il prototipo precedente ha dadi liberamente selezionabili e non implementa queste nuove regole.

## 3. Metodo di progettazione

- Registrare progressivamente le regole dettate e confermate dal progettista, organizzandole per argomento.
- Tenere le questioni irrisolte, le ambiguità e i conflitti separate dalle regole confermate.
- Segnalare le incongruenze quando emergono senza decidere autonomamente come risolverle.
- Fornire consigli e proposte solo su richiesta; mantenere le risposte concise e senza elaborazioni non richieste.
- Aggiornare questo documento con il versionamento nativo di Git, senza numeri di versione nel nome del file.

## 4. Lore sospesa (archivio, non requisiti correnti)

- Futuro di fantascienza soft: umanità divisa in popoli residenti su pianeti, lune e insediamenti orbitali del Sistema solare; spedizioni galattiche per recuperare la strange matter. Grafica low-poly con corpi celesti e tecnologia spaziale.
- L'oggetto di missione era la strange matter, proveniente da un corpo celeste immaginario con nome astronomicamente plausibile e aspetto distintivo; questa caratterizzazione non è più confermata.
- Il motore immaginario era in entanglement con il dado: il lancio era narrato come misurazione quantistica con ramificazione in un universo parallelo e autonomia corrispondente al risultato; motori convenzionali coprivano lo scarto radiale. Non è un'applicazione reale della fisica quantistica.
- Il computer di bordo verificava le competenze dello scienziato prima di autorizzare la raccolta, tramite una domanda di fisica analoga a un CAPTCHA. La giustificazione resta archiviata; il trivia continua a essere una meccanica confermata.
- Le motivazioni narrative saranno definite solo dopo la progettazione astratta. Il prototipo Three.js attuale non viene riscritto per questa sola sospensione della lore.
