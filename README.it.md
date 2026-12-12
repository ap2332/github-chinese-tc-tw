# Interfaccia GitHub in cinese tradizionale (Taiwan)

[English / All languages](README.md)

Installa questo script utente per mostrare navigazione, pulsanti, impostazioni, data e ora di GitHub in cinese tradizionale. Usa i termini più comuni a Taiwan, tra cui «儲存庫» (repository), «議題» (issue), «提取要求» (pull request) e «工作流程» (flusso di lavoro).

## Installazione e aggiornamenti

1. Installa un gestore di script utente come [Tampermonkey][tampermonkey] o [Violentmonkey][violentmonkey], compatibile con il tuo browser.
2. Apri [il link per installare GitHub in cinese tradizionale (Taiwan)][install] e conferma l’installazione nel gestore.
3. Ricarica GitHub. Se hai già un altro script per tradurre GitHub in cinese, disattivalo prima, per evitare che due script modifichino la pagina.

Se lo script non viene eseguito in Chrome, Edge o in un altro browser Chromium, verifica «Consenti script utente» o «Modalità sviluppatore» nella gestione delle estensioni. La posizione dipende dal browser e dalla versione.

[Risoluzione dei problemi di installazione di Tampermonkey][tampermonkey-help]

Il repository fornisce sia lo script sia il dizionario. Se hai già la versione taiwanese, controlla gli aggiornamenti dal gestore.

[Storico delle versioni][releases]

## Ambito della traduzione

- Supporta GitHub.com e parte delle interfacce di Gist, GitHub Skills, GitHub Education e GitHub Status.
- Copre repository, ricerca, issue, pull request e impostazioni. Il testo non presente nel dizionario rimane nella lingua originale.
- Il dizionario dell’interfaccia viene applicato nel browser. Le descrizioni di repository e Gist hanno un pulsante «Traduci» separato che invia la descrizione a iFlytek Tingjian e restituisce una traduzione automatica in cinese semplificato. Puoi disattivarlo nel menu dello script.

## Segnalazioni e contributi

Se una traduzione è innaturale, mancante o il layout non funziona, indica l’URL, il testo originale inglese e una proposta. Oscura i dati di account o repository privati nelle schermate.

[Aprire una issue][issues]

Il dizionario tradizionale viene generato dal [dizionario sorgente in cinese semplificato](locals.js), dalle impostazioni di OpenCC per la terminologia taiwanese e dalle [regole terminologiche del progetto](t2s_rules.conf). Per cambiare una traduzione, aggiorna la fonte o le regole, rigenera il dizionario ed esegui i test. Servono OpenCC con supporto al vocabolario taiwanese, Perl e Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

I testi di menu e notifiche dello script si trovano in [main_zh-TW.user.js](main_zh-TW.user.js).

## Licenza e fonti

Il progetto deriva da [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) e [52cik/github-hans](https://github.com/52cik/github-hans) e adotta la [GNU GPL v3](LICENSE.md). La documentazione e alcuni adattamenti dei termini taiwanesi comprendono contenuti generati con l’IA e preparati da ap2332 e Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
