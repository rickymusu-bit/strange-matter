# Esperimento 5 — Mappe planetarie, ricerca e inseguimento

## Obiettivi e perimetro

Rifare la mappa di tappe visitabili con soli sistemi planetari; misurare il numero di round necessari per trovare l'oggetto e consegnarlo alla base con un numero variabile di equipaggi, upgrade del dado e del rilevatore e furto per coincidenza di nodo. Nessun punteggio simulato. Fenomeni pericolosi (buchi neri, supernove ecc.) non sono nodi visitabili e i loro effetti non sono implementati in questo studio.

## Dati e generazione

Input: [multicatalog-input.csv](multicatalog-input.csv), filtrato alla categoria planet (1.343 sistemi planetari distinti da snapshot storico del NASA Exoplanet Archive, più Sistema solare). Provenienza e limiti in [multicatalog-input-sources.md](multicatalog-input-sources.md). Dati osservativi stimati, campione incompleto e non rappresentativo, distanze senza propagazione delle incertezze. Non includere gli altri cataloghi per le tappe.

[planet-map-benchmark.mjs](planet-map-benchmark.mjs): espansione incrementale BFS e scambi locali, con vincolo di connettività del sottografo D4 e controllo dei gusci D1–D6. Tutti gli archi geometricamente validi sono mantenuti. Costo per guscio vuoto: 8 per le facce D1–D4, 5 per D5–D6; costo zero per 1–5 destinazioni; costo 2 + 0,35 per ogni destinazione oltre cinque. Le sostituzioni non possono aumentare i gusci vuoti rispetto al grafo iniziale (sia D4 sia D6). Fino a 160 iterazioni o 25 senza miglioramento. Cinque semi (200–204) per configurazione, 100/150 nodi incluso il Sole, tolleranza ±225/300 al, 1.000 al per punto del dado. [Mappe generate e statistiche individuali](planet-maps.json).

| Nodi | Margine al | Copertura D4 | Copertura D6 | Gusci D6 1–5 | Gusci D6 >5 | Tempo medio generazione e ottimizzazione |
|---:|---:|---:|---:|---:|---:|---:|
|100|225|100,00%|99,90%|98,47%|1,43%|780 ms|
|100|300|99,95%|99,97%|99,10%|0,87%|863 ms|
|150|225|99,77%|99,71%|95,73%|3,98%|1.517 ms|
|150|300|99,63%|99,71%|95,82%|3,89%|1.730 ms|

Tutte le 20 mappe hanno il grafo D4 connesso. I tempi escludono l'indicizzazione completa del campione; misurati nel runtime JS sperimentale, non sul browser finale. Il criterio di varietà per categorie non è più applicabile in modo diretto; non è stata ancora implementata una misura di interesse o varietà delle proprietà dei sistemi planetari.

## Protocollo delle partite

[planet-game-benchmark.mjs](planet-game-benchmark.mjs). 20 mappe × 5 numeri di equipaggi (1–5, incluso il caso solo come controllo) × 6 calendari di upgrade × 50 repliche = 30.000 partite. Per ciascun numero di equipaggi e calendario, 1.000 repliche. Stesso seme e stessa collocazione del bersaglio per i confronti tra calendari nella stessa mappa/numero/replica; sequenze casuali successive possono divergere. Le repliche riutilizzano 20 mappe: non sono 30.000 mappe indipendenti.

- Tutti partono dal Sole; ordine di gioco sorteggiato una volta per partita. Un round è un giro di turni dei giocatori; la consegna termina immediatamente la simulazione, anche a metà round. Limite 150 round; conteggio separato di timeout e blocchi.
- Oggetto collocato in un nodo planetario esistente, selezionato uniformemente tra i nodi a distanza almeno 6.000 al e almeno 3 archi nel sottografo D4 dalla base. Questa è una scelta sperimentale, non una regola confermata. Le mappe hanno 3–84 nodi eleggibili: una mappa da 100/300 ha solo tre nodi eleggibili, e ciò può influenzare i tempi di ricerca aggregati.
- D4 iniziale, upgrade irreversibile a D6: nessuna scelta del dado precedente. Nel calendario principale, D6 dal round 7 (dopo sei turni individuali completati); rilevatore migliorato dal round 11 (dopo dieci). Upgrade anticipati: dopo 3/5; tardivi: dopo 12/18. Controlli senza upgrade, solo motore o solo rilevatore.
- Rilevatore: vettore unitario stimato campionato uniformemente in angolo solido entro un cono di semiapertura 90° rispetto alla direzione reale, poi 20° dopo l'upgrade. Stima deterministica per giocatore, posizione e livello nella stessa partita, per evitare vantaggi da misure ripetute nello stesso luogo. Durante la ricerca il giocatore seleziona la destinazione con maggiore allineamento al vettore stimato, con una penalità di 0,12 per visita precedente fino a tre; non conosce coordinate o identità del bersaglio. Non simula triangolazione o strategia umana ottimale.
- Arrivare sul nodo bersaglio fa ottenere immediatamente l'oggetto. Nessuna domanda, risorsa, artefatto o costo reale di upgrade: il calendario sostituisce la progressione, per isolare i tempi di navigazione. Non sono tempi reali di lezione.
- Inseguimento: dopo la raccolta tutti gli inseguitori ricevono la direzione esatta dell'attuale possessore (non la distanza). Scelgono la destinazione più allineata. Il possessore conosce la base e il grafo e sceglie, tra gli esiti disponibili, quello che minimizza una stima del tempo atteso di arrivo alla base calcolata per il dado in uso; nel calcolo euristico dei valori i gusci vuoti equivalgono a permanenza (il movimento effettivo nel simulatore rispetta invece la regola del vuoto). Non simula tattiche evasive o difese.
- Furto automatico all'arrivo di un non possessore sul nodo attualmente occupato dal possessore, non per semplice passaggio, compresenza antecedente o arrivo del possessore su nodo già occupato. Il segnale segue il nuovo possessore. È una precisa convenzione sperimentale per la regola semplice di intercettazione; le altre casistiche restano aperte.
- Primo guscio vuoto: salto nel vuoto per il raggio nominale lungo la direzione stimata e fine del turno. Se anche il successivo guscio è vuoto, cercare tra i sistemi planetari catalogati non ancora inclusi; se uno è raggiungibile, aggiungerlo alla mappa e utilizzarlo come recupero. Se nessuno è raggiungibile, interrompere la simulazione come bloccata (non come missione terminata). È una procedura sperimentale, non garantisce ancora l'assenza di due salti nel vuoto; nessun oggetto fittizio introdotto.
- Metriche di round di ritrovamento condizionate all'avvenuto ritrovamento, di consegna condizionate alle partite concluse; percentuali di successo entro soglia calcolate su tutte le partite. P90 = 90° percentile condizionato. Non trattare timeout e blocchi come consegne.

## Risultati: calendario principale (6/10)

| Equipaggi | Partite | Ritrovamento mediano | Consegna mediana | Consegna P90 | Ritorno mediano | Turni individuali totali mediani | Consegna entro 150 | Bloccate |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1|1000|27|44|78|14|44|99,1%|0,6%|
|2|1000|20|37|64|15|74|99,2%|0,7%|
|3|1000|17|34|59,1|15|101|99,0%|0,9%|
|4|1000|16|33|55|15|131|98,7%|1,3%|
|5|1000|15|31|55|15|154|97,7%|2,3%|

Le mediane delle fasi non si sommano necessariamente alla mediana della durata complessiva. In questo calendario, il ritrovamento medio per 2/3/4/5 è 22,35/18,68/16,69/15,46 round, consegna media 40,38/37,26/35,52/33,94 round. Più giocatori trovano prima l'oggetto in round, ma aumentano il numero di turni individuali da svolgere.

## Effetto degli upgrade (mediane dei round di consegna)

| Equipaggi | Nessuno | Solo dado | Solo rilevatore | Entrambi 6/10 | Anticipati 3/5 | Tardivi 12/18 |
|---:|---:|---:|---:|---:|---:|---:|
|2|56|43|45|37|34,5|42|
|3|51|40|43|34|32|39|
|4|47|36|40|33|31|38|
|5|46|35|42|31|30|37|

Mediane condizionate alla consegna; senza upgrade la quota di conclusioni per 2–5 equipaggi è 92,6–96,7%, per calendario principale 97,7–99,2%. Il rilevatore cessa di differenziare gli inseguitori dopo la scoperta per regola. Gli upgrade anticipati hanno soprattutto effetto sul tempo di ritrovamento. Con cinque equipaggi, anticipati: 12 round mediani al ritrovamento e 30 alla consegna; tardivi: 20 e 37. Non è stato testato un D8 successivo.

## Confronto delle mappe (calendario principale)

| Mappa | Ritrovamento mediano 2/3/4/5 equipaggi | Consegna mediana 2/3/4/5 | Consegna entro 150 round (2–5) |
|---|---|---|---|
|100/225|20/17/15/15|37/34/31/30|95,6–98,8%|
|100/300|16/15/14/13|31/30/28,5/28|100%|
|150/225|24/19/18/17|42/37/37/33|96,8–98,8%|
|150/300|21/18/16/15|40/36/36/34|98,0–99,2%|

Nella configurazione 100/300 tutte le 1.000 partite multiplayer del calendario principale si sono concluse. Tuttavia, una mappa di questa configurazione ha solo 3 posizioni bersaglio eleggibili; la configurazione non è quindi definitivamente convalidata. I risultati si riferiscono al campione e alle strategie simulate, non sono previsioni certe per giocatori umani.

## Furti e blocchi

Nel calendario principale la quota di partite con almeno un furto, tra quelle in cui l'oggetto è stato trovato, cresce da 50,5% con 2 giocatori a 71,0%, 80,6% e 86,2% con 3, 4 e 5. Con 5 equipaggi, il primo a trovare l'oggetto è il consegnante solo nel 28,8% delle partite concluse. Questo non è il tasso di vittoria a punti. Il furto automatico genera quindi un inseguimento effettivo. Il ritorno dura tipicamente altri 15 round.

I blocchi non sono eliminati: nel calendario principale 0,7–2,3% delle partite multiplayer sono interrotte dopo un secondo guscio vuoto senza alcun sistema catalogato di ripiego. La garanzia di uscita dal vuoto va ancora implementata. La simulazione non prova il comportamento dopo l'introduzione degli ostacoli, dei costi di raccolta, dei quiz, dei potenziamenti differenziati o della distruzione.

## Riproducibilità

Eseguire con Node.js dalla directory degli esperimenti: `node planet-map-benchmark.mjs`, poi `node planet-game-benchmark.mjs`. Il benchmark delle partite ha impiegato circa 23,2 s nel runtime JS disponibile, esclusi I/O del connettore e generazione delle mappe. I risultati salvati per i calendari sono in [summary](planet-game-summary.csv), [map-summary](planet-game-map-summary.csv), [individual-map-summary](planet-game-individual-map-summary.csv); singole partite nei sei CSV `planet-game-runs-*.csv`. Il codice è stato eseguito nel runtime JS dell'esperimento, non in Node.js o nel browser.
