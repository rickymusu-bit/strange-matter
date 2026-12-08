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
- La partita si articola in due fasi con dinamiche differenti: andata e ricerca; ritorno.
- In questa fase della progettazione si definisce soltanto l'andata e ricerca. Le dinamiche del ritorno e la condizione esatta di conclusione della partita sono ancora da definire.

### 1.4 Mappa galattica
- La mappa deve basarsi su un database di oggetti celesti reali della Via Lattea, utilizzandone identità e posizioni astronomiche reali.
- La mappa contiene un ampio sottoinsieme degli oggetti catalogati, molto più piccolo del totale; non si intende riprodurre tutti gli oggetti della Via Lattea.
- La selezione è intenzionalmente non rappresentativa delle abbondanze astronomiche: privilegia la varietà delle destinazioni. Gli esopianeti devono essere favoriti rispetto alle stelle ordinarie; categorie rare o peculiari, come buchi neri, pulsar e supernove, devono essere fortemente sovrarappresentate rispetto alla loro frequenza naturale.
- La selezione deve mantenere le posizioni astronomiche reali degli oggetti scelti.
- La navigazione si svolge lungo direzioni scelte dai giocatori, con possibilità di incontrare più corpi celesti durante uno stesso viaggio.
- Per la rappresentazione grafica si producono in anticipo asset tridimensionali di base, poi adattati rapidamente per rappresentare lo specifico corpo celeste raggiunto.
- La scelta dei cataloghi, dei dati utilizzabili e della rappresentazione delle proprietà ignote resta aperta.

### 1.5 Tecnologia confermata
- Three.js è la libreria scelta per la rappresentazione grafica tridimensionale nel browser.

### 1.6 Fase di andata e ricerca

#### Turno e navigazione
1. Il giocatore lancia un dado.
2. Il risultato, moltiplicato per un fattore di conversione, determina la distanza massima percorribile nel turno, espressa in anni luce. Tale autonomia rappresenta il carburante disponibile per il viaggio. Il fattore non deve necessariamente essere unitario: ad esempio, 1.000 anni luce per punto del dado. Il valore esatto non è ancora stabilito.
3. Il giocatore sceglie una direzione e inizia il viaggio.
4. Prima di esaurire l'autonomia può incontrare uno o più corpi celesti. A ciascun incontro può decidere se fermarsi oppure proseguire.
5. In determinate circostanze o grazie a potenziamenti della navicella è possibile sbirciare le tappe successive prima di decidere.
6. È possibile tornare indietro, consumando carburante anche per il tragitto a ritroso.
7. Una volta scelto il corpo celeste, il giocatore affronta una domanda di fisica. Solo una risposta corretta permette di esplorare il corpo celeste e ricavarne risorse.

- Il motore deve supportare dadi virtuali con numeri di facce differenti (per esempio D4, D5, D6 e D8). Le modalità di accesso ai dadi non sono ancora stabilite.
- L'autonomia disponibile limita la distanza totale percorsa, compresi gli eventuali tratti a ritroso.

#### Esplorazione e potenziamenti
- L'esplorazione di un corpo celeste permette di ottenere risorse.
- Le risorse possono essere impiegate per costruire potenziamenti della navicella.
- La capacità di anticipare informazioni sulle tappe successive può essere uno degli effetti dei potenziamenti.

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
- Come si sceglie una direzione nello spazio tridimensionale? Le direzioni corrispondono a collegamenti tra corpi celesti, a rotte predefinite o a navigazione libera?
- Come si determina quali corpi celesti vengono incontrati lungo una direzione scelta? In uno spazio tridimensionale continuo non è garantito che una direzione arbitraria passi per la posizione di un oggetto astronomico.
- Come vengono selezionati, assegnati o sbloccati i diversi dadi? Calibrare il fattore di conversione (esempio non definitivo: 1.000 anni luce per punto) rispetto alla densità degli oggetti selezionati e alla durata desiderata della partita.
- Che cosa succede se non si incontra alcun corpo celeste entro l'autonomia? È possibile concludere un turno nello spazio interstellare?
- Il carburante non usato si perde a fine turno, si conserva oppure si gestisce in altro modo?
- Dopo una risposta errata è possibile ripartire utilizzando l'autonomia residua oppure termina il turno? L'esplorazione può essere ritentata in un turno successivo?
- Quali informazioni sono normalmente visibili nella mappa e quali sono invece scoperte soltanto durante il viaggio o mediante potenziamenti? Distinguere il catalogo reale sottostante dalle informazioni accessibili ai giocatori.

### 2.4 Esplorazione, risorse e potenziamenti
- Selezione, difficoltà e valutazione delle domande di fisica.
- Tipi e quantità di risorse, modalità di raccolta, disponibilità e possibilità di esaurimento.
- Regole per visitare più volte uno stesso corpo celeste o per esplorarlo da parte di squadre diverse.
- Tipologie, costi, requisiti e momenti di costruzione o attivazione dei potenziamenti.
- Eventuali danni, riparazioni, distruzione, rientro in gioco e perdita di risorse o potenziamenti.
- Se il sistema di carte viene mantenuto: modalità di pesca, composizione dei mazzi, limiti della mano, scarti, finestre di utilizzo e priorità tra effetti concorrenti.

### 2.5 Strange matter, ritorno e conclusione
- Natura, quantità e distribuzione della strange matter; modalità di ricerca, individuazione, recupero e trasporto.
- Se il passaggio dalla ricerca al ritorno avviene separatamente per ogni equipaggio oppure per tutti contemporaneamente.
- Regole della fase di ritorno, eventuale perdita o trasferimento della strange matter.
- Condizione di fine partita, condizione di vittoria, durata, limiti temporali, turni finali e pareggi.
- Se vengono mantenuti i campioni scientifici come componente distinta: tipologie, valori, informazioni disponibili prima della valutazione, modalità di consegna e valutazione.
- Eventuali risorse economiche e loro funzione.

### 2.6 Dati astronomici e implementazione
- Individuare i cataloghi astronomici adatti e verificare copertura, licenze, coordinate, distanze, incertezze e dati fisici disponibili. Non presumere che tutti gli oggetti della Via Lattea siano catalogati o che tutte le loro proprietà siano note.
- Definire dimensioni del sottoinsieme, quote o pesi per categoria, criteri spaziali di selezione e se l'estrazione avvenga una volta sola oppure a ogni partita. La varietà ha priorità sulla rappresentatività statistica; calibrare congiuntamente la distribuzione spaziale e il fattore di conversione dei dadi per garantire la percorribilità della mappa.
- Chiarire l'inclusione dei quasar, proposti tra gli oggetti rari: sono nuclei galattici attivi extragalattici, non destinazioni interne alla Via Lattea. Chiarire anche se per supernove si intendano esplosioni attive, eventi storici o resti di supernova, distinguendo epoca del gioco e dati osservativi.
- Definire scala della mappa e rappresentazione delle proprietà mancanti o incerte, distinguendo dati reali da elementi inventati per il gioco.
- Definire le categorie di asset di base, i parametri grafici adattabili e la procedura di generazione delle varianti.
- Architettura multiplayer e resto dello stack tecnologico non ancora approvati; Three.js è già confermato per la grafica 3D.

## 3. Metodo di progettazione

- Registrare progressivamente le regole dettate e confermate dal progettista, organizzandole per argomento.
- Tenere le questioni irrisolte, le ambiguità e i conflitti separate dalle regole confermate.
- Segnalare le incongruenze quando emergono senza decidere autonomamente come risolverle.
- Fornire consigli e proposte solo su richiesta; mantenere le risposte concise e senza elaborazioni non richieste.
- Aggiornare questo documento con il versionamento nativo di Git, senza numeri di versione nel nome del file.
