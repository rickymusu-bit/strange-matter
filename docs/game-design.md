# Strange Matter — Documento di progettazione

Documento in evoluzione. Le regole confermate sono distinte dalle questioni aperte; le proposte non approvate non costituiscono requisiti. In caso di modifica, prevale la decisione esplicita più recente.

## 1. Regole e requisiti confermati

### 1.1 Identità e ambientazione
- Gioco da tavolo digitale competitivo, utilizzabile da browser e destinato anche alle lezioni di fisica. È un progetto distinto da Labirinto, diventato un RPG roguelike con una componente trivia.
- Ambientazione di fantascienza soft: esplorazione della Via Lattea mediante navicelle spaziali.
- Grafica tridimensionale low-poly, con stelle, pianeti, corpi celesti e tecnologia spaziale. Non è richiesto un realismo scientifico rigoroso per l'ambientazione.
- Nomi, temi ed effetti delle carte devono essere coerenti con l'ambientazione spaziale.

### 1.2 Partecipanti e dispositivi
- Partita a turni tra squadre, con un dispositivo per squadra e un dispositivo del docente nel ruolo di game master.
- È previsto un massimo di cinque dispositivi per la componente giocatori; resta da chiarire se il dispositivo del game master rientri nel limite complessivo.
- Ogni squadra può vedere il tabellone e la propria mano di carte, ma non le mani delle altre squadre.

### 1.3 Tabellone e movimento
- Tabellone costituito da un percorso chiuso suddiviso in caselle, con una base di partenza.
- Il percorso si sviluppa nelle tre dimensioni, con variazioni di quota e possibilità di avvolgimenti, sovrapposizioni e loop; non deve essere necessariamente piatto.
- Il movimento usa dadi virtuali. Il gioco deve supportare dadi con diversi numeri di facce, inclusi D4, D5, D6 e D8 a titolo di esempio.

### 1.4 Domande, carte ed effetti
- Quando una squadra termina il movimento su una casella, deve rispondere a una domanda di fisica.
- Una risposta corretta permette di ottenere carte da conservare nella propria mano e utilizzare quando opportuno per attivare effetti.
- Le caselle possono avere effetti positivi o negativi.
- L'effetto della casella resta nascosto fino a quando la squadra ha risposto alla domanda.

### 1.5 Esplorazione, campioni e punteggio
- L'obiettivo è esplorare la Via Lattea per trovare campioni o oggetti di valore per la ricerca scientifica.
- I reperti devono essere riportati alla base per essere valutati.
- Vince la squadra con la maggiore somma del valore dei campioni consegnati e valutati.
- Una navicella può essere distrutta durante il viaggio. La distruzione comporta la perdita dei campioni a bordo, ma non l'eliminazione della squadra dalla partita.

## 2. Questioni da chiarire

### 2.1 Fine della partita
- La condizione di terminazione non è ancora stabilita.
- In precedenza era stata ipotizzata la ricerca e il rientro alla base di un oggetto unico come evento conclusivo. La decisione più recente riapre la questione: non considerare questa ipotesi una regola confermata.
- Sono ancora da stabilire durata, eventuali limiti temporali e gestione dei turni finali.

### 2.2 Partecipanti e game master
- Il limite di cinque dispositivi comprende oppure esclude quello del docente?
- Quali informazioni e quali controlli sono disponibili al game master?

### 2.3 Movimento e tabellone
- Come vengono resi disponibili, selezionati o assegnati i diversi dadi?
- Come si effettua il rientro alla base: basta attraversarla o occorre fermarvisi esattamente?
- Il movimento è unidirezionale, bidirezionale o consente altre scelte di percorso?
- Dopo la prima rivelazione, una casella rimane scoperta per tutti, soltanto per la squadra che l'ha visitata oppure torna coperta?
- Gli effetti delle caselle sono persistenti, consumabili o variabili nel corso della partita?
- Come si gestiscono gli effetti che causano ulteriori spostamenti o arrivi su altre caselle?

### 2.4 Domande e carte
- Numero di carte ottenute, modalità di pesca, composizione dei mazzi, limiti della mano e regole di scarto.
- Momenti in cui le carte sono utilizzabili, eventuali reazioni nei turni altrui e priorità tra effetti concorrenti.
- Conseguenze di una risposta errata oltre alla mancata acquisizione delle carte; in particolare, se e come incide sulla risoluzione dell'effetto della casella.
- Selezione, difficoltà e valutazione delle domande di fisica.

### 2.5 Campioni e navicelle
- Tipologie, distribuzione, disponibilità e valore dei reperti; modalità di raccolta e valutazione alla base.
- Se il valore dei campioni è noto prima della consegna.
- Sistema di danni, riparazioni, distruzione e rientro in gioco.
- Che cosa accade alle carte e alle eventuali altre risorse quando una navicella viene distrutta.
- Eventuali risorse economiche e loro funzione: non sono una componente confermata del punteggio finale, che è basato sul valore dei reperti.
- Gestione degli eventuali pareggi.

### 2.6 Implementazione
- Motore grafico, architettura multiplayer e stack tecnologico non ancora approvati.
- Modalità di costruzione dei tabelloni, eventuale generazione procedurale, asset e direzione artistica di dettaglio ancora da definire.

## 3. Metodo di progettazione

- Registrare progressivamente le regole dettate e confermate dal progettista, organizzandole per argomento.
- Tenere le questioni irrisolte, le ambiguità e i conflitti separate dalle regole confermate.
- Segnalare le incongruenze quando emergono senza decidere autonomamente come risolverle.
- Fornire consigli e proposte solo su richiesta; mantenere le risposte concise e senza elaborazioni non richieste.
- Aggiornare questo documento con il versionamento nativo di Git, senza numeri di versione nel nome del file.
