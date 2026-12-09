# Strange Matter — Documento di progettazione

## 1. Regole confermate

### 1.1 Ambientazione e obiettivo
- Il gioco riguarda navi generazionali in missione per trovare un nuovo pianeta ospitale per la vita umana.
- Tutte le navi partono dal Sistema solare.
- La nave che trova un pianeta ospitale vince.
- La distruzione di una nave comporta l'eliminazione del giocatore o della squadra che la controlla.
- Il precedente obiettivo di recuperare un oggetto, riportarlo alla base e sottrarlo agli avversari è superato. Non è prevista una fase di ritorno nella nuova struttura.

### 1.2 Partecipanti e tecnologia
- Gioco competitivo a turni, utilizzabile da browser, destinato anche alle lezioni di fisica.
- Restano validi, salvo modifica esplicita, il massimo di cinque squadre, un dispositivo per squadra e un dispositivo per il docente/game master (sei dispositivi complessivi).
- Mappa tridimensionale con Three.js e sistemi planetari visitabili. Mantenere identità e posizioni astronomiche reali dei sistemi catalogati.
- Gli oggetti non visitabili non sono tappe ordinarie. L'eventuale presenza di ostacoli astronomici e i loro effetti vanno ridefiniti per le nuove meccaniche.

### 1.3 Navigazione
- Per ogni posizione corrente si determina l'insieme dei sistemi stellari che costituiscono le possibili prossime destinazioni.
- Le destinazioni sono ordinate per distanza crescente dalla posizione corrente.
- Si lancia un D8. Il risultato seleziona la destinazione corrispondente al suo rango: 1 indica la più vicina, 8 l'ottava più vicina.
- Il risultato determina la destinazione, non un raggio di salto. Il precedente modello del guscio sferico e del fattore di conversione tra facce del dado e anni luce è superato.
- La nave deve ottenere l'autorizzazione al viaggio rispondendo a una domanda di fisica.

### 1.4 Risorse, sopravvivenza ed esplorazione
- All'arrivo in un sistema stellare, la nave deve procurarsi risorse per la manutenzione, la sopravvivenza e il carburante dei motori.
- Per essere autorizzato a estrarre risorse, il giocatore deve rispondere a una domanda di fisica.
- Le risorse e la sopravvivenza della nave sono elementi centrali della partita.
- È possibile che una nave venga distrutta: in questo caso il giocatore è eliminato, a differenza del regolamento precedente.
- La scoperta di un pianeta ospitale comporta la vittoria, non l'assegnazione di un bonus in un sistema di punteggio composito.

## 2. Questioni da chiarire

### 2.1 Mappa e destinazioni
- Definire l'insieme delle destinazioni candidabili: gli otto sistemi più vicini dell'intera mappa, oppure gli otto più vicini tra quelli non ancora visitati, entro determinati limiti o altri criteri.
- Stabilire se un sistema già visitato possa essere raggiunto di nuovo, inclusa la base; definire il comportamento quando rimangono meno di otto destinazioni valide.
- Una selezione locale per prossimità può generare cicli, regioni chiuse e collegamenti non reciproci. La nuova generazione va verificata in termini di raggiungibilità di un pianeta ospitale secondo le regole del D8; la connettività dei precedenti grafi a gusci non costituisce una validazione.
- Stabilire se la mappa è condivisa e se la scoperta o la raccolta da parte di un giocatore incida sulle possibilità degli altri.
- Stabilire il ruolo di fenomeni pericolosi durante il viaggio e l'eventuale introduzione di oggetti planetari non catalogati.

### 2.2 Risorse e costi
- Definire tipi, quantità iniziali, consumo di risorse durante viaggio e permanenza, costi in funzione della distanza e modalità di estrazione.
- Definire se le risorse sono limitate ed esauribili e se il giocatore può scegliere quanto e quali risorse raccogliere.
- Definire criteri di danneggiamento e distruzione, incluse eventuali possibilità di riparazione e recupero quando una risorsa scarseggia.
- Definire eventuali potenziamenti compatibili con il nuovo D8 fisso; quelli del dado e del rilevatore precedenti non sono confermati nel nuovo regolamento.
- Evitare che la somma di fallimenti alle domande e carenza di risorse generi una spirale negativa inevitabile.

### 2.3 Domande di fisica e sequenza del turno
- Stabilire se viaggio ed estrazione richiedano due verifiche distinte o se una domanda possa autorizzare entrambe le operazioni, e in quale momento si lanci il dado.
- Definire gli effetti di una risposta errata: perdita del turno, possibilità di riprovare, consumo di risorse o altre conseguenze.
- Definire la selezione delle domande, difficoltà, tempi e gestione delle risposte da parte del game master.

### 2.4 Pianeti ospitali e vittoria
- Definire il significato di «ospitale per la vita umana», il numero di pianeti idonei, la loro distribuzione e come vengono individuati.
- Distinguere le proprietà astronomiche osservate dalle condizioni di abitabilità simulate: l'idoneità alla colonizzazione nel gioco non deve essere presentata come un fatto accertato del catalogo reale.
- Stabilire se l'arrivo nel sistema è sufficiente per la scoperta o se occorre un'ulteriore verifica/esplorazione.
- Definire la conclusione se tutti i giocatori sono eliminati e se si può verificare uno stallo.
- Considerare il tempo di inattività delle squadre eliminate in un contesto di classe.

## 3. Proposte da valutare (non ancora approvate)

- Favorire l'esplorazione di sistemi non visitati per ridurre i viaggi ripetitivi, verificando comunque che le destinazioni siano raggiungibili e che nessun giocatore rimanga senza alternative.
- Distinguere tre risorse essenziali: carburante, riserve vitali e materiali di manutenzione; associare a ciascuna un consumo e una modalità di recupero.
- Conservare l'eliminazione come esito grave, bilanciando risorse iniziali e conseguenze degli errori affinché una squadra non venga esclusa troppo presto.
- Fare in modo che le decisioni di gestione delle risorse abbiano un peso strategico, perché il D8 determina automaticamente la prossima destinazione.

## 4. Stato di implementazione e archivio

- Il prototipo Three.js e GitHub Pages esistenti utilizzano ancora le meccaniche precedenti. Questa revisione documentale non modifica il codice o l'anteprima.
- I cataloghi, il campione di sistemi planetari, le coordinate e gli asset di base restano riutilizzabili. La generazione dei collegamenti e il simulatore di partite vanno riprogettati per il D8 a ranghi, la sopravvivenza, l'eliminazione e la scoperta di pianeti ospitali.
- [Regolamento precedente completo](https://github.com/rickymusu-bit/strange-matter/blob/163e21439dd7ac5360cc8c3436380e2fa196f63b/docs/game-design.md): conserva la lore della strange matter, i gusci sferici, le regole di recupero dal vuoto, il rilevatore, gli upgrade dei dadi, l'inseguimento e il punteggio. Questi elementi sono storici e non vanno applicati automaticamente al nuovo gioco.
- [Studi sulla generazione delle mappe](../experiments/map-generation/README.md) e [simulazione planetaria precedente](../experiments/map-generation/planet-game-study.md): risultati riferiti alle vecchie regole, non validazioni del nuovo modello.
- Il nome del repository rimane Strange Matter finché non sarà deciso altrimenti.

## 5. Metodo di progettazione

- Registrare le regole confermate separatamente dalle questioni aperte e dalle proposte.
- Segnalare incongruenze e conflitti; non trasformare proposte in requisiti senza approvazione.
- Fornire consigli su richiesta e mantenere le risposte concise.
- Conservare la cronologia mediante il versionamento nativo di Git.
