# Interface GitHub en chinois traditionnel (Taïwan)

[English / All languages](README.md)

Installez ce script dans votre navigateur pour afficher la navigation, les boutons, les réglages, la date et l’heure de GitHub en chinois traditionnel. Il emploie le vocabulaire courant à Taïwan : « 儲存庫 » (dépôt), « 議題 » (ticket), « 提取要求 » (pull request) et « 工作流程 » (workflow).

## Installation et mises à jour

1. Installez un gestionnaire de scripts, par exemple [Tampermonkey][tampermonkey] ou [Violentmonkey][violentmonkey], compatible avec votre navigateur.
2. Ouvrez [Installer GitHub en chinois traditionnel (Taïwan)][install] et confirmez l’installation dans le gestionnaire.
3. Actualisez GitHub. Si vous utilisez déjà un autre script de traduction chinoise de GitHub, désactivez-le pour éviter que deux scripts modifient la page.

Si le script ne s’exécute pas dans Chrome, Edge ou un autre navigateur Chromium, vérifiez « Autoriser les scripts utilisateur » ou « Mode développeur » dans la gestion des extensions. L’emplacement varie selon le navigateur et sa version.

[Dépannage de l’installation de Tampermonkey][tampermonkey-help]

Ce dépôt fournit à la fois le script et le dictionnaire. Si la version de Taïwan est déjà installée, vérifiez les mises à jour dans le gestionnaire.

[Historique des versions][releases]

## Périmètre de traduction

- Compatible avec GitHub.com et une partie des interfaces de Gist, GitHub Skills, GitHub Education et GitHub Status.
- Couvre les dépôts, la recherche, les tickets, les pull requests et les paramètres. Tout texte absent du dictionnaire reste dans sa langue d’origine.
- Le dictionnaire d’interface est appliqué dans le navigateur. Pour les descriptions des dépôts et des Gists, un bouton « Traduire » envoie la description à iFlytek Tingjian et renvoie une traduction automatique en chinois simplifié. Vous pouvez désactiver cette fonction dans le menu du script.

## Signalements et contributions

Pour une traduction maladroite ou manquante, ou un problème de mise en page, indiquez l’URL, le texte anglais original et une proposition. Masquez les données de compte et de dépôts privés sur les captures.

[Ouvrir un ticket][issues]

Le dictionnaire traditionnel est généré à partir du [dictionnaire source en chinois simplifié](locals.js), des paramètres de terminologie taïwanaise d’OpenCC et des [règles terminologiques du projet](t2s_rules.conf). Pour corriger une traduction, modifiez la source ou les règles correspondantes, régénérez le dictionnaire et lancez les tests. OpenCC avec vocabulaire taïwanais, Perl et Node.js sont nécessaires.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Le texte des menus et notifications du script se trouve dans [main_zh-TW.user.js](main_zh-TW.user.js).

## Licence et sources

Le projet dérive de [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) et [52cik/github-hans](https://github.com/52cik/github-hans) sous [GNU GPL v3](LICENSE.md). La documentation et certains ajustements du vocabulaire taïwanais contiennent du contenu généré par IA et préparé par ap2332 et Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
