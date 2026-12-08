# Esperimento 4: ottimizzazione locale per 1–5 destinazioni

## Obiettivo

Per ogni coppia nodo-faccia del dado, 1–5 destinazioni sono ugualmente accettabili. Minimizzare separatamente gusci vuoti e gusci con più di cinque destinazioni. Conservare la connettività del grafo e la varietà. Cinque non è un valore medio da raggiungere.

## Protocollo

Stesso [campione multi-catalogo](multicatalog-input.csv) di 7.756 oggetti + Sole, stessa generazione incrementale bilanciata di riferimento, D8 e moltiplicatore 1.000 al. Target 100/150 nodi, tolleranza ±225/300 al, cinque repliche per configurazione (20 grafi). I grafi di partenza vengono rigenerati usando i semi dell'esperimento precedente; ottimizzazione con seme 1000–1004. Nessuna destinazione procedurale aggiunta.

Fase locale: fino a 180 iterazioni per grafo o 30 iterazioni consecutive senza miglioramenti. A ogni iterazione si esaminano fino a 12 nodi sostituibili (escluso il Sole), selezionati per contributo a gusci problematici, e un insieme di candidati non selezionati, privilegiando gusci vuoti e categorie sottorappresentate, oltre a candidati casuali. Si accetta il migliore scambio migliorativo tra quelli esaminati. Il numero di nodi rimane costante; si verifica la connessione di tutti i nodi al Sole e si impedisce che il numero di gusci vuoti superi quello del grafo di partenza.

Funzione obiettivo sperimentale: costo 5 per guscio vuoto; costo zero per 1–5 destinazioni; costo 1 + 0,12 × (grado − 5) sopra cinque. Aggiungere 1,5 volte la somma degli scostamenti assoluti dai conteggi di categoria obiettivo (quote del precedente studio: stelle 15%, sistemi planetari 35%, pulsar 25%, BH 12%, SNR 13%). I pesi sono scelte sperimentali, non regole confermate. La diversità locale e angolare sono misurate a posteriori, non vincoli dello scambio. Tutti gli archi geometricamente validi sono mantenuti; nessun filtro sulle scelte mostrate.

## Risultati medi

| Nodi | Margine al | Vuoti prima | Vuoti dopo | 1–5 prima | 1–5 dopo | >5 prima | >5 dopo |
|---:|---:|---:|---:|---:|---:|---:|---:|
|100|225|2,475%|0,450%|73,750%|95,025%|23,775%|4,525%|
|100|300|1,625%|0,225%|63,950%|93,175%|34,425%|6,600%|
|150|225|1,750%|0,417%|59,967%|91,800%|38,283%|7,783%|
|150|300|0,950%|0,350%|53,717%|92,033%|45,333%|7,617%|

| Nodi | Margine al | Alternative medie prima → dopo | Nodi copertura completa prima → dopo | Intervallo 1–5 tra repliche dopo | Ottimizzazione media |
|---:|---:|---:|---:|---:|---:|
|100|225|3,99 → 3,08|83,80% → 96,60%|93,50–98,00%|1,874 s|
|100|300|4,64 → 3,17|89,80% → 98,20%|92,00–94,50%|1,502 s|
|150|225|4,93 → 3,23|89,33% → 96,93%|90,25–94,33%|2,577 s|
|150|300|5,55 → 3,24|93,87% → 97,20%|90,17–93,92%|2,688 s|

I tempi includono la fase locale e la sua misurazione iniziale/finale, ma non la generazione di partenza (134–177 ms medi, con cache condivisa). Non includono il download del dataset né il rendering 3D. Per 100 nodi e ±225 al, generazione + ottimizzazione ~2,05 s medi nell'ambiente JS sperimentale. Non è un benchmark del browser di gioco.

## Varietà

Configurazione 100 nodi, ±225 al, media escluso il Sole:

| Categoria | Prima | Dopo |
|---|---:|---:|
|Stelle|11,0|14,4|
|Sistemi planetari|25,0|31,0|
|Pulsar|46,8|36,2|
|BH|5,4|6,6|
|SNR|10,8|10,8|

Lo scostamento assoluto complessivo dalle quote sperimentali scende da 44,1 a 23,27 nodi equivalenti. La quota pulsar rimane superiore al target. La dispersione angolare media (1 − coseno dell'angolo tra coppie di destinazioni, mediata sui gusci con almeno due scelte) sale da 0,688 a 0,730. La frazione di tutte le coppie nodo-faccia con almeno due categorie di destinazioni scende da 73,43% a 63,90%; parte del calo è legata alla riduzione delle alternative, ma non dimostra miglioramento della varietà locale. La diversità globale non sostituisce la diversità per singolo lancio.

## Interpretazione

L'ottimizzazione locale migliora sensibilmente il criterio 1–5 in tutte le configurazioni testate e riduce i gusci vuoti. 100 nodi ±225 al è il migliore compromesso per la percentuale 1–5 (95,025%, copertura non vuoti 99,55%); 100 nodi ±300 al ha meno gusci vuoti (0,225%). Le medie nascondono code problematiche: nella prima configurazione il massimo per grafo è in media 12,6 alternative; per 150/300 è 35,6. La funzione obiettivo minimizza la frequenza e in misura minore la gravità dei superamenti, ma non impone un tetto rigido. Non dichiarare soddisfatto ogni singolo guscio. Le percentuali sono misure di tutte le coppie nodo-faccia, non probabilità osservate in partite reali.

Si mantiene la navigabilità topologica (grafo connesso), ma non è stata validata la dinamica del ritorno né la garanzia di evitare due salti consecutivi nel vuoto. Rimangono le limitazioni dei cataloghi e delle distanze descritte nel secondo studio. Cinque repliche per configurazione costituiscono un confronto descrittivo, non una validazione statistica definitiva. Parametri e pesi non sono ancora confermati.

Possibile prossimo passo: prototipo navigabile in Three.js usando un grafo sperimentale, con visualizzazione delle destinazioni per esito del dado, senza implementare ancora il regolamento completo. Continuare in parallelo la validazione della distribuzione dei gradi e delle destinazioni di ripiego.

## Riproducibilità

- [Codice JavaScript](local-swap-benchmark.mjs): `node local-swap-benchmark.mjs`, legge il CSV multi-catalogo e produce `local-swap-output.json` con i nodi selezionati e le metriche prima/dopo.
- [Risultati individuali](local-swap-runs.csv)
- [Risultati aggregati](local-swap-summary.csv)
