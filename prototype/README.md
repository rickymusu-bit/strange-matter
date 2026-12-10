# Strange Matter — prototipo di navigazione galattica

## Avvio

Dalla directory principale del repository (branch del prototipo):

```sh
python3 -m http.server 8000
```

Aprire http://localhost:8000/prototype/ nel browser. È necessario un collegamento Internet per caricare Three.js 0.180.0 e OrbitControls dal CDN jsDelivr. Nessun server multiplayer o account è necessario; usare HTTP, non aprire direttamente il file HTML. Per fermare il server: Ctrl+C.

Test delle regole e della mappa (Node.js, nessuna dipendenza esterna):

```sh
node prototype/navigation.test.mjs
```

## Interazioni

- Dadi D4, D5, D6, D8 selezionabili; il risultato determina il raggio nominale del salto.
- Mappa 3D ruotabile e ingrandibile. Le destinazioni nel guscio sono evidenziate; si selezionano dalla mappa o dalla console. Vista panoramica e centratura sulla navicella.
- Dopo il salto, il computer di bordo pone una domanda di fisica per verificare le competenze dello scienziato. Una risposta corretta autorizza la raccolta; una risposta errata non assegna campioni.
- Ripartire per provare un nuovo salto. Ricomincia ripristina lo stato iniziale.

## Mappa sperimentale

Fixture da 100 nodi (Sole + 99 destinazioni reali catalogate), D8, fattore 1.000 al, tolleranza ±225 al, ottenuta dall'esperimento 4, scegliendo il seed 2 tra cinque repliche. Fonti e dettagli in [studio](../experiments/map-generation/local-swap-study.md) e [provenienza](../experiments/map-generation/multicatalog-input-sources.md). Coordinate astronomiche stimate, non necessariamente esatte.

Verifica delle 800 combinazioni nodo-faccia: 1 guscio vuoto, 784 con 1–5 alternative, 15 con oltre cinque (massimo 9). Tutti i 100 nodi sono connessi al Sole. I 1.170 collegamenti geometricamente validi sono calcolati dalle coordinate, non imposti da una lista artificiale.

## Perimetro e decisioni provvisorie

È un prototipo locale, per verificare la navigazione, non il gioco completo. Non introduce multiplayer, game master, fazioni, raccolta della strange matter, potenziamenti o fase di ritorno.

I dadi sono liberamente selezionabili soltanto per collaudarli. Tutte le destinazioni geometricamente valide sono mostrate, anche oltre cinque; i loro nomi, categorie e distanze sono visibili per verificare la mappa, non per fissare il futuro sistema di indizi. La scena include marcatori stilizzati e uno sfondo stellare decorativo non catalogato; non rappresenta le dimensioni fisiche dei corpi. Gli oggetti non catalogati generati dopo due gusci vuoti consecutivi sono esplicitamente marcati come procedurali: il primo salto nel vuoto termina il turno, un secondo guscio vuoto propone provvisoriamente tre destinazioni di recupero (FFP o asteroidi) a distanza nominale. Solo la destinazione effettivamente scelta viene aggiunta alla mappa. Le direzioni di ripiego sono predefinite, in attesa del sistema di indizi.

Per testare il ciclo di gioco, la raccolta assegna un campione generico a risposta corretta; la risposta errata conclude il turno. Sono scelte di prova, non regole definitive. Il piccolo banco di domande è locale e non ancora collegato al dataset Stringhe. Le domande rappresentano una verifica narrativa, non un'autenticazione reale dell'identità di uno scienziato.

Validazione svolta: controlli della logica JavaScript, geometria del guscio, dadi, scelta destinazioni, risposte, recupero dal vuoto, conteggi e connettività della fixture. Il rendering WebGL non è ancora stato collaudato in un browser reale: l'ambiente di verifica non consente l'accesso al CDN. Non è stato eseguito il test automatico tramite Node.js qui; gli stessi controlli fondamentali sono stati eseguiti nel runtime JavaScript disponibile.
