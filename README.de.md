# Traditionell-chinesische GitHub-Oberfläche (Taiwan)

[English / All languages](README.md)

Dieses Browser-Userscript zeigt Navigation, Schaltflächen, Einstellungen, Datum und Uhrzeit von GitHub in traditionellem Chinesisch. Es nutzt in Taiwan übliche Begriffe wie „儲存庫“ (Repository), „議題“ (Issue), „提取要求“ (Pull Request) und „工作流程“ (Workflow).

## Installation und Updates

1. Installiere einen Userscript-Manager wie [Tampermonkey][tampermonkey] oder [Violentmonkey][violentmonkey], der deinen Browser unterstützt.
2. Öffne [Traditionelles Chinesisch für GitHub (Taiwan) installieren][install] und bestätige die Installation im Manager.
3. Lade GitHub neu. Deaktiviere vorher ein eventuell vorhandenes anderes Skript zur chinesischen GitHub-Übersetzung, damit nicht beide Skripte die Seite verändern.

Wenn das Skript in Chrome, Edge oder einem anderen Chromium-Browser nicht ausgeführt wird, prüfe in den Erweiterungseinstellungen „Benutzerskripte zulassen“ oder „Entwicklermodus“. Die Position hängt von Browser und Version ab.

[Hilfe bei der Tampermonkey-Installation][tampermonkey-help]

Das Repository liefert Skript und Wörterbuch. Wenn die Taiwan-Version schon installiert ist, suche im Userscript-Manager nach Updates.

[Versionshinweise][releases]

## Umfang der Übersetzung

- Unterstützt GitHub.com und Teile von Gist, GitHub Skills, GitHub Education und GitHub Status.
- Deckt Repositories, Suche, Issues, Pull Requests und Einstellungen ab. Begriffe, die noch nicht im Wörterbuch stehen, bleiben im Original.
- Das Wörterbuch für die Oberfläche wird im Browser angewendet. Beschreibungen von Repositories und Gists haben eine eigene Schaltfläche „Übersetzen“. Beim Anklicken wird die Beschreibung an iFlytek Tingjian gesendet; der Dienst liefert eine maschinelle Übersetzung in vereinfachtem Chinesisch. Die Funktion lässt sich im Skriptmenü ausschalten.

## Probleme melden und mitarbeiten

Melde unpassende oder fehlende Übersetzungen und Layoutfehler mit Seiten-URL, englischem Original und Übersetzungsvorschlag. Mach Konto- oder private Repository-Daten in Screenshots unkenntlich.

[Issue erstellen][issues]

Das Wörterbuch für traditionelles Chinesisch entsteht aus dem [Quellwörterbuch für vereinfachtes Chinesisch](locals.js), den OpenCC-Einstellungen für Taiwan-Terminologie und den [Terminologieregeln des Projekts](t2s_rules.conf). Ändere passende Quellen oder Regeln, erzeuge das Wörterbuch neu und führe die Tests aus. Benötigt werden OpenCC mit Unterstützung für Taiwan-Wortschatz, Perl und Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Die Menü- und Benachrichtigungstexte stehen in [main_zh-TW.user.js](main_zh-TW.user.js).

## Lizenz und Quellen

Dieses Projekt basiert auf [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) und [52cik/github-hans](https://github.com/52cik/github-hans) und verwendet die [GNU GPL v3](LICENSE.md). Die Dokumentation und einige Taiwan-Terminologieanpassungen enthalten KI-generierte Inhalte, die ap2332 und Codex gemeinsam erstellt haben.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
