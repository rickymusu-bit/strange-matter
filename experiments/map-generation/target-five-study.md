# Esperimento 3: obiettivo di circa cinque destinazioni per lancio

## Metodo
Stesso input multi-catalogo di 7.756 oggetti + Sole dell'esperimento precedente, D8, fattore 1.000 al, 100/150 nodi, tolleranza ±225/300 al, cinque repliche per configurazione (semi 100–104). 40 nuove generazioni con due varianti e 20 ripetizioni dell'algoritmo bilanciato di riferimento per misurare la distribuzione dei gradi. Nessun fallback procedurale.

Le due varianti mantengono l'espansione incrementale e il 20% di budget per riparazione, ma premiano l'aggiunta di alternative fino a cinque, penalizzano l'eccesso di collegamenti ai gusci esistenti e ai nuovi nodi, e rafforzano il peso del deficit di categoria (quote sperimentali invariate). Variante moderata: penalità 1, peso quota 4; forte: penalità 2,5, peso quota 6. Penalità extra per superamento del conteggio target di categoria. Codice in [target-five-benchmark.mjs](target-five-benchmark.mjs), [target-five-reference.mjs](target-five-reference.mjs). Esecuzione Node.js, senza dipendenze esterne.

Metriche: copertura (almeno una destinazione), grado medio, percentuale delle coppie nodo-faccia con 4–6 alternative (intervallo sperimentale, non regola), percentuale con esattamente cinque, errore assoluto medio rispetto a cinque, incluse coppie vuote. Risultati per replica: [nuove varianti](target-five-runs.csv), [riferimento](target-five-reference-runs.csv), [aggregati delle varianti](target-five-summary.csv).

## Risultati medi

| Nodi | Margine al | Metodo | Copertura | Alternative medie | 4–6 alternative | Errore assoluto medio |
|---:|---:|---|---:|---:|---:|---:|
|100|225|Riferimento|97,53%|3,99|40,25%|2,09|
|100|225|Moderata|95,88%|3,84|39,25%|2,16|
|100|225|Forte|95,82%|3,65|40,08%|2,08|
|100|300|Riferimento|98,38%|4,64|36,80%|2,28|
|100|300|Moderata|97,40%|4,59|38,13%|2,21|
|100|300|Forte|95,23%|4,21|35,43%|2,29|
|150|225|Riferimento|98,25%|4,93|35,28%|2,38|
|150|225|Moderata|97,30%|4,60|35,32%|2,36|
|150|225|Forte|94,75%|4,20|35,80%|2,30|
|150|300|Riferimento|99,05%|5,55|30,87%|2,76|
|150|300|Moderata|97,13%|5,30|31,65%|2,65|
|150|300|Forte|96,27%|5,00|31,27%|2,64|

Tutte le varianti riducono la copertura rispetto al riferimento per pari configurazione. Il miglioramento della distribuzione delle alternative è marginale; una media prossima a cinque non garantisce cinque alternative per singolo lancio. La variante forte 150/300 ha media 4,999 ma solo 31,27% di coppie con 4–6 alternative, contro 30,87% del riferimento; perde 2,78 punti percentuali di copertura. Non adottare automaticamente le nuove euristiche.

Il bilanciamento delle categorie non è risolto: nel grafo di riferimento 150/300, pulsar 73,2 su 149 destinazioni non solari; variante forte 74,4, moderata 75,4. Aumentare il peso delle quote non basta a contrastare l'euristica di copertura e la distribuzione del campione.

Tempi medi delle nuove varianti, esclusa la costruzione delle nuove righe dell'indice: 52,2–96,2 ms; cache condivisa tra repliche, non benchmark browser.

## Possibili passi successivi (non approvati)
- Mantenere il generatore di riferimento per ora; 150 nodi ±225 al (4,93 alternative medie e 98,25% di copertura) oppure ±300 al (5,55 e 99,05%) restano compromessi plausibili.
- Separare con una fase di ottimizzazione locale a scambi di nodi la copertura minima, il bilanciamento delle categorie e la distribuzione del grado; non accettare scambi che facciano scendere la copertura sotto una soglia stabilita.
- In alternativa, distinguere destinazioni geometricamente raggiungibili e destinazioni presentate. Un tetto di cinque mostrate conserva la copertura, ma non crea alternative dove mancano. Sul riferimento 150/300, un semplice min(grado,5) produrrebbe 3,89 alternative medie mostrate, 56,07% delle coppie con esattamente cinque e 66,35% con quattro o cinque. Non è stato implementato un filtro di gioco, né deciso se limitare la visibilità.
- La garanzia di evitare due salti nel vuoto consecutivi richiede ancora il meccanismo separato di fallback; non è verificata da questo studio.

Limiti: campione incompleto e storico, cinque repliche per configurazione, niente incertezze delle distanze, niente simulazione dei turni o valutazione della difficoltà reale. Risultati descrittivi, nessun test inferenziale. Nessuna modifica al generatore di riferimento; le varianti sono sperimentali.
