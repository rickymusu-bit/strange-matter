# Esperimento 2: generazione multi-catalogo

## Campione e riproducibilità

Input: [multicatalog-input.csv](multicatalog-input.csv), 7.756 oggetti + Sistema solare: 3.865 stelle HYG, 1.343 sistemi planetari NASA, 2.408 pulsar ATNF, 69 binarie X con BH confermato o probabile (classi A/B), 71 resti di supernova Ranasinghe & Leahy. Coordinate eliocentriche galattiche in anni luce. Fonti, versioni, criteri di campionamento e limiti in [multicatalog-input-sources.md](multicatalog-input-sources.md).

Non è il catalogo completo di Gaia né un campione statisticamente rappresentativo della Via Lattea. Non si aggiungono oggetti procedurali per riempire i gusci vuoti. Mancano cross-identificazioni sistematiche tra categorie e propagazione delle incertezze sulle distanze.

Codice: [multicatalog-benchmark.mjs](multicatalog-benchmark.mjs), eseguibile con Node.js senza dipendenze esterne: `node multicatalog-benchmark.mjs`. Output individuali: [multicatalog-runs.csv](multicatalog-runs.csv); aggregati: [multicatalog-summary.csv](multicatalog-summary.csv). Esempio del grafo a 250 nodi, ±300 al, seed 0, algoritmo bilanciato: [nodi](multicatalog-example-nodes.csv), [archi](multicatalog-example-edges.csv), 5.957 archi non orientati con etichetta della faccia del dado.

## Protocollo

D8, moltiplicatore 1.000 al, margini ±150/225/300 al, target 100/150/250 nodi incluso il Sole. Cinque repliche per combinazione (semi 100–104). 90 grafi in totale: 45 baseline, 45 bilanciati; tutti raggiungono il target.

- Baseline: BFS, ordine delle facce randomizzato, fino a due nuovi candidati uniformi per guscio. Si includono tutti gli archi geometricamente validi, anche verso nodi preesistenti.
- Bilanciato: BFS, riuso degli archi esistenti, due destinazioni come obiettivo iniziale per guscio, 20% del budget riservato alla riparazione dei gusci con copertura scarsa. Per ogni selezione si esamina un campione fino a otto candidati per categoria. Punteggio: copertura dei gusci già presenti (priorità a zero, uno o due collegamenti), varietà dei gusci del nuovo nodo, penalità per aggiunte a gusci con almeno cinque alternative, deficit rispetto a quote sperimentali, varietà locale e novità angolare. Quote obiettivo: stelle 15%, sistemi planetari 35%, pulsar 25%, BH 12%, SNR 13%. Non sono requisiti definitivi. L'euristica usa la categoria come proxy per l'interesse, non un punteggio scientifico o ludico individuale. Nessun limite rigido a cinque archi.
- Indice: righe di adiacenza calcolate su richiesta confrontando distanze con tutto il campione, memorizzate in Uint8Array e riutilizzate tra repliche dello stesso margine. Non è un k-d tree e non è progettato per miliardi di sorgenti.
- Copertura = percentuale di coppie (nodo, faccia) con almeno una destinazione. Alternative medie = grado medio per coppia, inclusi i gusci vuoti. Copertura completa per nodo = tutti e otto gli esiti con almeno una destinazione. Mixed = almeno due categorie tra le destinazioni di una coppia. Non si tratta di frequenze di gioco osservate: non sono state simulate traiettorie o scelte dei giocatori.
- Statistiche descrittive su cinque repliche, non test inferenziali. Il tempo è quello dell'ambiente JS sperimentale, con cache condivisa, non del browser finale.

## Risultati medi

| Nodi | Margine al | Copertura baseline | Copertura bilanciato | Alternative medie bilanciato | 3–5 alternative bilanciato | Nodi copertura completa bilanciato |
|---:|---:|---:|---:|---:|---:|---:|
|100|150|84,30%|95,10%|3,17|46,33%|71,40%|
|100|225|88,43%|97,53%|3,99|46,53%|83,80%|
|100|300|92,43%|98,38%|4,64|39,35%|89,80%|
|150|150|88,70%|96,02%|3,87|44,90%|76,00%|
|150|225|91,85%|98,25%|4,93|37,82%|89,33%|
|150|300|94,42%|99,05%|5,55|31,97%|93,87%|
|250|150|92,54%|97,46%|4,99|34,88%|82,40%|
|250|225|94,23%|98,50%|5,91|30,26%|91,12%|
|250|300|96,21%|98,19%|6,58|27,21%|89,60%|

Massima copertura media: 150 nodi ±300 al, 99,05%, range 98,50–99,33%, deviazione standard campionaria 0,33 punti percentuali; 93,87% dei nodi con copertura completa, 90,35% delle coppie con almeno due alternative, 31,97% con 3–5, 45,33% con oltre cinque. Copertura per faccia: 95,20%; 98,80%; 99,60%; 99,73%; 99,87%; 99,60%; 100%; 99,60%. Il risultato 1 è il più critico. Le coppie prive di candidati anche nell'intero campione valgono 0,70% (sottoinsieme dello 0,95% di gusci vuoti del grafo).
Per 100 nodi ±225 al, 97,525% di copertura, 3,99 alternative medie e 46,525% delle coppie con 3–5 alternative; è il compromesso più vicino a quattro alternative medie, ma non garantisce il range a ogni lancio. Per 150 nodi ±225 al, 98,25% e 4,93 alternative medie.

### Composizione del grafo a 150 nodi, ±300 al (media, escluso Sole)

| Categoria | Baseline | Bilanciato | Quota sperimentale |
|---|---:|---:|---:|
|Stelle|44,4|12,8|15%|
|Sistemi planetari|35,0|37,0|35%|
|Pulsar|67,0|73,2|25%|
|BH|1,0|10,2|12%|
|SNR|1,6|15,8|13%|

Il bilanciamento migliora la presenza di BH/SNR (2,6 → 26,0 nodi medi) e riduce le stelle. Tuttavia, le pulsar sono ancora il 49,1% dei nodi non solari e le quote desiderate non vengono raggiunte. Le quote vanno rese più efficaci, compatibilmente con copertura e disponibilità di oggetti. La percentuale di coppie con almeno due categorie in questo caso sale dal 73,42% al 77,87%.

### Performance

- 150/±300 bilanciato: 107,2 ms medi di generazione senza il costo delle nuove righe dell'indice; 156 ms medi inclusa costruzione delle righe mancanti (range 123–175 ms), cache condivisa.
- Intero esperimento: tempi per grafo inclusa indicizzazione incrementale 122–321 ms, media 213,88 ms, su entrambe le varianti.
- Righe indice costruite (costo cumulativo su 30 grafi per margine): 1.597/3.170 ms a ±150; 1.581/3.133 ms a ±225; 1.646/2.934 ms a ±300. Questi non sono tempi di inizializzazione di una singola partita a cache fredda.
- Non è stato misurato il download o il parsing dei cataloghi, né il rendering 3D.

## Conclusioni
1. Il grafo su dati reali multi-catalogo è fattibile; l'euristica bilanciata supera la baseline sulla copertura in tutte le configurazioni testate.
2. Più nodi e più tolleranza non garantiscono copertura monotonicamente crescente: cambiano le destinazioni selezionate e l'estensione del grafo. Con ±300, 150 nodi superano 250 nodi su questo campione. 
3. I target 100/±225 e 150/±225–300 sono candidati per ulteriori test; nessun parametro è confermato come regola.
4. Occorrono dati più completi per le categorie rare, migliore controllo delle quote e un limite di alternative mostrabili o un obiettivo di grado più stringente, da decidere senza alterare le regole del guscio.
5. Restano da testare affidabilità a cache fredda, distanze incerte, deduplicazione tra categorie, percorrenza su più turni, ritorno e garanzia di non avere due salti nel vuoto consecutivi. Il fallback procedurale non è implementato in questo benchmark. 
