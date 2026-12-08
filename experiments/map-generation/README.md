# Studio preliminare di generazione dei grafi

## Obiettivo e perimetro
Confronto tra espansione incrementale BFS semplice (selezione casuale di fino a due nuovi candidati per guscio) e variante ottimizzata (riutilizzo nodi, scelta pesata per copertura e ridondanza, novità angolare, coda BFS, riserva del 20% del budget per riparare gusci scoperti o con poche alternative). Tutti i collegamenti validi tra i nodi selezionati sono inclusi; i nodi comprendono il Sistema solare. D8, fattore 1.000 al, tolleranze ±150 e ±300 al, target 100/250 nodi. Cinque repliche per configurazione. Sono parametri sperimentali, non regole definitive.

## Dati e metodo
- Sintetico: 3.000 o 12.000 punti in un disco galattico simulato (raggio 48.000 al, Sole a 26.000 al dal centro, dispersione verticale gaussiana 750 al); cinque semi 0–4 per ogni densità, sei categorie simulate. Probabilità iniziali: stelle .65, sistemi planetari .22, pulsar .045, buchi neri .02, resti di supernova .025, FFP .04. Quote di gioco sperimentali: .16/.32/.15/.13/.12/.12. Il punteggio include deficit dinamico per categoria, interesse assegnato alla categoria, copertura, ridondanza e novità angolare; fino a 72 candidati campionati per scelta. Python/NumPy/SciPy cKDTree. 80 generazioni.
- Reale: snapshot NASA Exoplanet Archive del 2023-05-13, copia pubblica https://github.com/leoybkim/exoplanet/blob/main/data/exoplanet_dataset.csv, blob bb2d6c917f0cf5b3c571d8b447c6fc3177613a7d. Accesso diretto al TAP NASA bloccato nell'ambiente Python, copia storica letta via GitHub. Campione non casuale di 1.800 righe, intervalli 2–301, 901–1200, 1801–2100, 2701–3000, 3601–3900, 4501–4800 inclusi; 0 righe con errori di parsing. Deduplicazione per hostname, esclusione delle coordinate/distanze mancanti, non finite, non positive o >80.000 al; 1.343 sistemi distinti + Sole. Coordinate galattiche eliocentriche da glon, glat e sy_dist (pc × 3.26156); non sono propagate le incertezze. JavaScript, precomputazione di adiacenze confrontando tutte le coppie. Stessa euristica di copertura/ridondanza e novità angolare, nessun punteggio di categoria (unica categoria: sistemi planetari). 40 generazioni. Risultati individuali in [real-exoplanet-sample-results.csv](real-exoplanet-sample-results.csv).
- Metriche: copertura = frazione di coppie (nodo, faccia del D8) con almeno una destinazione; ridondanza = frazione con almeno due; copertura completa per nodo = frazione di nodi che hanno almeno una destinazione per tutte le facce. Non sono probabilità di gioco ponderate per visite. Tempo misurato nel rispettivo ambiente sperimentale, non sul browser finale. Metodi implementati in linguaggi differenti, tempi non confrontabili direttamente tra dataset.

## Risultati sintetici
Medie su cinque repliche; tutti i grafi raggiungono il target.

| Catalogo | Nodi | Margine al | Copertura semplice | Copertura ottimizzata | Tempo semplice s | Tempo ottimizzato s |
|---:|---:|---:|---:|---:|---:|---:|
|3000|100|150|73,8%|76,8%|0,002|0,062|
|3000|100|300|88,4%|91,1%|0,002|0,056|
|3000|250|150|81,2%|81,3%|0,005|0,342|
|3000|250|300|92,0%|92,9%|0,005|0,302|
|12000|100|150|78,6%|89,1%|0,004|0,063|
|12000|100|300|90,0%|98,2%|0,004|0,056|
|12000|250|150|89,4%|95,4%|0,008|0,311|
|12000|250|300|95,38%|98,79%|0,0063|0,2959|

Con 12.000 candidati, 250 nodi e ±300 al, copertura ottimizzata 97,50–99,40%, deviazione standard campionaria 0,81 punti percentuali; copertura completa dei nodi 92,72% contro 73,12%; due alternative o più 88,88% contro 90,16%; tempo 0,291–0,305 s. Composizione media semplice → ottimizzata: stelle 66,1% → 36,9%; sistemi planetari 20,0% → 35,5%; pulsar/buchi neri/resti 10,4% → 21,8%; FFP 3,5% → 5,8%. L'obiettivo di quote non è ancora raggiunto (in particolare le stelle restano sovrarappresentate). Il vantaggio sulla copertura non implica un vantaggio su ogni metrica.

## Risultati reali
Medie su cinque repliche; tutti i grafi raggiungono il target.

| Nodi | Margine al | Copertura semplice | Copertura ottimizzata | ≥2 alternative semplice | ≥2 alternative ottimizzata | Copertura completa per nodo semplice | Copertura completa per nodo ottimizzata | Tempo semplice ms | Tempo ottimizzato ms |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|100|150|87,00%|92,30%|72,53%|74,65%|42,60%|64,00%|9,2|144,6|
|250|150|95,08%|96,15%|84,46%|88,39%|72,72%|74,32%|21,0|209,8|
|100|300|94,48%|98,20%|86,95%|88,70%|70,60%|89,80%|15,4|215,6|
|250|300|98,22%|99,06%|94,43%|97,44%|90,08%|94,08%|30,0|380,2|

Costruzione indice: 389 ms (±150 al), 418 ms (±300 al). Per 250 nodi e ±300 al la media delle destinazioni per esito è 16,10 (semplice) e 7,87 (ottimizzato). La variante ottimizzata privilegia copertura uniforme e selezione distribuita, non massimizza il numero medio di collegamenti. Nel catalogo di partenza, le destinazioni attorno al Sole per facce 1–8 sono 76/71/54/23/12/6/2/1 a ±150 al e 139/134/122/48/19/8/5/3 a ±300 al; gli esiti lontani hanno meno alternative. Questi conteggi riguardano il campione, non il catalogo NASA completo.

## Interpretazione e limiti
- Generare grafi percorribili è fattibile anche con un campione reale di soli sistemi planetari. Su questo campione la configurazione 250/±300 raggiunge 99,06% di copertura, ma non una garanzia assoluta di percorribilità.
- Il criterio di copertura da solo non garantisce due salti nel vuoto non consecutivi: non sono state simulate posizioni interstellari dopo un salto vuoto né attivato il fallback procedurale.
- La diversità astronomica reale non è ancora verificata: mancano Gaia, pulsar, buchi neri, resti di supernova e altri cataloghi; i risultati sintetici non attestano le loro abbondanze o distribuzioni reali. Il campione storico di esopianeti non è casuale e risente dei bias osservativi.
- Non sono stati verificati gioco completo, ritorno, profondità di esplorazione, tempi nel browser o scalabilità a milioni/miliardi di sorgenti. Non si può estrapolare il tempo di 0,38 s al catalogo Gaia intero. Serve indicizzazione spaziale e prefiltraggio per il dataset finale.
- Le prestazioni delle singole euristiche non sono isolate; non sono stati eseguiti test inferenziali, le cinque repliche sono un primo confronto descrittivo.
- Parametri da studiare: quote e distribuzione dei tipi, margine e moltiplicatore, dimensione del grafo, limite di alternative mostrate, copertura per faccia e per regione, raggiungibilità della base, camminate casuali e con strategie, garanzia di uscita dal vuoto, robustezza a incertezze delle distanze. Prossimo benchmark su cataloghi reali multisorgente deduplicati.
