# Yacht Design S.r.l. — audit del sito WordPress

**Rilevazione: 9 dicembre 2026 · Ambito: esperienza pubblica, IT / EN / FR / ES**

## In sintesi

Il sito identifica chiaramente Yacht Design quando si arriva alle pagine di servizio, ma la homepage mobile fa aspettare il visitatore: mostra due volte il marchio, usa un titolo inglese generico in tutte le lingue e, nella schermata osservata a 390 px, non rende visibile un invito a esplorare i servizi o a contattare l’azienda. Il restyling parte dal lavoro concreto del cantiere: foto originale di uno scafo in lavorazione, descrizione di ciò che l’azienda fa, due azioni immediate, servizi e divisioni distinti. L’assistente si affianca ai contatti, non li sostituisce.

Il tema è stato verificato su una nuova installazione locale di WordPress, **non** su un clone del sito di produzione. Form, Area riservata, privacy, integrazioni e configurazioni esistenti vanno ricollaudati su un clone prima di qualsiasi rilascio. Il sito online non è stato modificato.

## 1. Architettura, navigazione e contenuti

| Area | Cosa si osserva sul sito attuale | Intervento e criterio di verifica |
|---|---|---|
| Homepage e proposta di valore | «Anything worth having takes time» è l’H1 di tutte e quattro le home. Le specializzazioni in stampi e vetroresina per nautica e automotive sono spiegate più in basso. [^home] | Portare il messaggio industriale nel primo schermo, localizzarlo e offrire due percorsi: servizi e progetto. Verificare la comprensione a colpo d’occhio con chi non conosce l’azienda. |
| Servizi e ciclo produttivo | `/servizi/` offre 5 lavorazioni commerciali; la home usa 8 fasi numerate interattive. Le due tassonomie rispondono a domande diverse ma non sono subito distinguibili. [^servizi] [^fasi] | Cinque schede leggibili e collegamenti alle otto fasi in un elenco espandibile. I dettagli delle fasi esistenti sono collegati nella lingua corrente. |
| Divisioni | Modelleria, New Style e Selleria dispongono di pagine e materiali propri. New Style presenta la frase inglese «Everything start from a dream» anche in italiano. La pagina della selleria italiana usa `sedlery` nello slug e «Seddlery» nel titolo rilevato. [^divisioni] | Dare alle tre divisioni uno spazio in homepage e nomi coerenti nella navigazione. Correggere le etichette senza cambiare gli URL già indicizzati. Valutare una revisione madrelingua completa di New Style. |
| Azienda e credibilità | La pagina Chi siamo pubblica riferimenti aziendali e in italiano propone due link distinti a PDF con etichetta Company Profile o simile. In homepage compaiono marchi di certificazione. [^azienda] | Scegliere un solo company profile aggiornato per lingua e controllare validità, diritto d’uso e link delle certificazioni. Recuperare PDF, attestazioni e gallerie sul clone prima della pubblicazione; non sono inclusi nell’importazione demo. |
| Risorse e account | Sitemap e footer includono Press Area, account, policy e pagine del ciclo. Non è stato verificato alcun flusso con login. [^sitemap] | Mantenere pagine, regole di accesso, download e collegamenti già in produzione. Nell’anteprima account, policy e Press Area possono rimandare al sito attuale; non vengono replicati dati o accessi. |

## 2. Grafica, mobile e accessibilità

- **Apertura mobile.** A 390×900 px non è stato rilevato overflow orizzontale sulla home. Nella schermata con banner privacy, la maggior parte dello spazio era occupata da marchio, slogan e consenso: il problema è la priorità visiva, non una larghezza errata. L’anteprima mette in primo schermo descrizione e CTA, separate dal menu e dall’assistente.
- **Identità.** Il sito attuale usa blu scuro (tra i colori rilevati `#20214f`), Outfit e Unbounded. Sulla home il campione automatico ha rilevato 13 dimensioni tipografiche, alcune attorno a 10–12 px; non sono tutte necessariamente testo principale. Il nuovo tema mantiene logo, famiglia cromatica e materiali fotografici originali, con titoli serif, testo di interfaccia sans-serif di sistema e una scala più netta. Le immagini documentano un cantiere reale; non sono immagini stock di yacht.
- **Controlli e semantica.** Audit automatico della home: 8 link e 9 pulsanti segnalati senza testo visibile. Non equivale a 17 nomi accessibili mancanti: `alt` e `aria-label` richiedono verifica a parte. Nell’anteprima: link salta-contenuto, nomi per i controlli chiave, cambio lingua nativo, stati focus e chat con dialogo, chiusura via Esc e ripristino del focus.
- **Consenso e mappe.** Il banner compare nella schermata di primo accesso. Nella rilevazione la mappa IT aveva `about:blank`, mentre in EN era impostato un URL Google Maps; entrambi gli iframe risultavano senza `title`. Non è una verifica della conformità né della richiesta di rete in ogni stato. Controllare Complianz, scelta rifiuta/accetta, ripristino preferenze, nome dell’iframe e comportamento per lingua. L’anteprima usa un link esplicito alle indicazioni al posto di una mappa incorporata.
- **Collaudo da completare.** Verificare VoiceOver/NVDA, zoom 200%, Safari e Android, controlli touch, contrasto con foto e integrazione reale fra banner, assistente e form. Un controllo automatico non è una certificazione WCAG.

## 3. SEO e localizzazione

| Evidenza | Priorità operativa |
|---|---|
| 52 pagine pubbliche nel campione di contenuto, 13 per lingua, tutte HTTP 200 con canonical coincidente con l’URL campionato. Yoast genera una sitemap index. | Conservare canonical, URL localizzati, sitemap e struttura pubblica. Nel clone verificare che i link non puntino involontariamente a staging o produzione. |
| Nessuna `meta description` in 48 pagine su 52 del campione HTML. Le quattro URL della selleria sono le eccezioni rilevate. Sulle quattro home il tag title è «Home - Yacht Design». | Scrivere title orientati alla ricerca e descrizioni specifiche per lingua in Yoast, iniziando da home, Servizi, Azienda e Contatti. Non confondere OG description con meta description. |
| Le quattro home hanno alternati IT/EN/ES/FR; quattro pagine Press non espongono un gruppo completo. L’EN rilevata non ha `hreflang`; IT/FR/ES non includono EN. [^press] | Riallineare queste quattro traduzioni in Polylang e verificare la reciprocità dopo lo svuotamento della cache. Valutare `x-default` come scelta di configurazione, non come errore automatico. |
| Alcuni URL privacy contengono un suffisso che non corrisponde alla lingua della pagina: per esempio `/en/privacy-policy-ue-fr/` era in inglese. [^privacy] | Correggere la semantica dei link e verificare la lingua mostrata. Se si decide di normalizzare URL già in uso, preparare redirect 301 e aggiornare canonical, link, sitemap e traduzioni insieme. |

## 4. Prestazioni: fotografia di una singola visita per URL

Chromium headless, viewport indicata, contesto nuovo per navigazione. Volume approssimato dalla somma dei `transferSize` riportati da Navigation Timing e Resource Timing al caricamento; alcune risorse cross-origin possono risultare zero. Tempi del laboratorio, non Core Web Vitals, non dati sul campo e non una media. Cache server e geolocalizzazione possono cambiare i risultati.

| Pagina | Viewport | Risorse rilevate | Trasferiti indicativi | Evento `load` |
|---|---:|---:|---:|---:|
| Home IT | 1440 px | 44 | 1.011 kB | 1,57 s |
| Home IT | 390 px | 44 | 967 kB | 1,59 s |
| Home EN / FR / ES | 390 px | 44 per pagina | 966–968 kB | 1,50–1,60 s |
| Servizi IT | 390 px | 39 | 696 kB | 1,56 s |
| Contatti IT | 390 px | 35 | 381 kB | 1,13 s |
| Contatti EN | 390 px | 41 | 631 kB | 1,91 s |
| Modelleria IT | 390 px | 36 | 854 kB | 1,62 s |
| Selleria IT | 390 px | 34 | 1.319 kB | 1,48 s |

Il documento HTML di Contatti IT/EN pesa circa 211 kB prima della compressione nel download usato per il campione. Non attribuire il divario fra le due lingue esclusivamente alla mappa senza confrontare i waterfall. Interventi proposti: immagine hero responsive e prioritaria, foto sotto la piega in lazy loading, font di sistema e mappe/video attivati su richiesta. Il tema incorpora WebP locali e usa un fotogramma hero statico (circa 45 kB desktop / 28 kB mobile). Nell’installazione locale di anteprima la home ha riportato 377 kB e 16 risorse a 1440 px, 302 kB e 15 risorse a 390 px; non è un confronto alla pari, perché mancano plugin e script della produzione. Il confronto end-to-end va fatto col clone completo, con cache e consensi equivalenti; poi monitorare LCP, INP e CLS nel traffico reale.

## 5. Percorso contatti e assistente

**Contatti.** Il sito ha moduli WS Form e recapiti pubblici (`+39 011 19887170`, `info@yachtdesignsrl.it`, Strada Fornacino 121/B, Leinì). Su mobile si sono rilevati sei campi nominati nel modulo IT e sei nel modulo EN; non sono stati inviati dati. L’anteprima espone telefono e email cliccabili, indicazioni e un collegamento al modulo online. Sullo staging integrato: verificare destinatari, etichette, messaggi di errore e conferma in ogni lingua, anti-spam e recapito, senza sostituire il modulo funzionante con un form dimostrativo. [^contatti]

**Assistente.** Plugin indipendente dal tema, client e risposte legati allo slug Polylang. L’agente usa estratti da 12 famiglie di pagine aziendali pubbliche e mostra collegamenti ufficiali per le risposte aziendali supportate. Rifiuta il fuori tema, distingue l’informazione nautica generale e indirizza al team per preventivi, tempi, dettagli non pubblicati o casi che richiedono valutazione tecnica. Non cerca sul web e non agisce sui sistemi aziendali. Il modello può comunque sbagliare: verifica un set di domande reali in tutte le lingue prima del lancio.

**Privacy e costi.** Il widget non salva la cronologia su WordPress, mantiene solo il contesto recente durante la pagina e non invia nulla se non configurato. Dopo l’attivazione, domanda e contesto vengono elaborati dal fornitore API: aggiornare l’informativa, non promettere zero conservazione, limitare le richieste e verificare i costi. L’endpoint è stato provato sia senza chiave sia con un simulatore; **la qualità di risposta del modello reale non è stata misurata**.

## 6. Sequenza consigliata

1. **Prima del lancio:** clone protetto, backup, inventario degli URL e dei plugin. Verifica Account, WS Form, consensi, gallerie, documenti e collegamenti. Approvare in particolare descrizioni di servizio e fotografie originali.
2. **Sul clone:** pubblicare internamente il tema e collaudare navigazione, `hreflang`, CTA, destinazioni e accessibilità con utenti reali. Aggiungere title e descrizioni per le pagine di ingresso principali. Nessun cambio URL senza motivo.
3. **Prima di attivare l’AI:** approvare privacy e costi, configurare una chiave server, applicare limiti al proxy e usare un test reale IT/EN/FR/ES. Poi monitorare tasso di rinvio, errori, costo e utilizzo senza registrare conversazioni per default.

## Metodo e fonti

Campione HTML: 52 URL pubblici di contenuto dalla sitemap delle pagine, esclusi account e documenti legali; 12 visite browser mirate su home, pagine chiave e contatti. Le osservazioni tecniche si basano sul sito stesso, fonte primaria per quello che pubblica, non verifica indipendente delle dichiarazioni commerciali. Non sono stati consultati analytics, Search Console, back office, configurazione del server, pagine autenticate o dati privati. Non sono stati inviati moduli e non si tratta di un audit di sicurezza.

[^home]: Homepage ufficiali: [IT](https://www.yachtdesignsrl.it/), [EN](https://www.yachtdesignsrl.it/en/home-en/), [FR](https://www.yachtdesignsrl.it/fr/home-fr/), [ES](https://www.yachtdesignsrl.it/es/home-es/), consultate il 9 dicembre 2026.
[^servizi]: Yacht Design, [Servizi](https://www.yachtdesignsrl.it/servizi/) e [Services](https://www.yachtdesignsrl.it/en/services/), consultate il 9 dicembre 2026.
[^fasi]: Yacht Design, [Fase 1](https://www.yachtdesignsrl.it/fase-1-progettazione/) e [Fase 6](https://www.yachtdesignsrl.it/fase-6-cottura-e-post-curing-del-manufatto/), consultate il 9 dicembre 2026.
[^divisioni]: Yacht Design, [Modelleria](https://www.yachtdesignsrl.it/modelleria/), [New Style](https://www.yachtdesignsrl.it/new-style/), [Selleria](https://www.yachtdesignsrl.it/yacht-design-sedlery-division/), consultate il 9 dicembre 2026.
[^azienda]: Yacht Design, [Chi siamo](https://www.yachtdesignsrl.it/chi-siamo/), consultata il 9 dicembre 2026.
[^sitemap]: Yacht Design, [indice XML](https://www.yachtdesignsrl.it/sitemap_index.xml) e [sitemap pagine](https://www.yachtdesignsrl.it/page-sitemap.xml), consultati il 9 dicembre 2026.
[^press]: Yacht Design, [Press Area IT](https://www.yachtdesignsrl.it/press-area/) e [Press Area EN](https://www.yachtdesignsrl.it/en/press-area-en/), consultate il 9 dicembre 2026.
[^privacy]: Yacht Design, [Privacy Policy UE EN](https://www.yachtdesignsrl.it/en/privacy-policy-ue-fr/), consultata il 9 dicembre 2026.
[^contatti]: Yacht Design, [Contatti](https://www.yachtdesignsrl.it/contatti/) e [Contacts](https://www.yachtdesignsrl.it/en/contacts/), consultate il 9 dicembre 2026.
