# GitHub Traditional Chinese Interface (Taiwan)

[繁體中文（台灣）](README.zh-TW.md) · [简体中文（中国）](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [العربية](README.ar.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [Türkçe](README.tr.md)

Install this browser userscript to display GitHub navigation, buttons, settings, dates, and times in Traditional Chinese. It uses terms common in Taiwan, such as 「儲存庫」 (repository), 「議題」 (issue), 「提取要求」 (pull request), and 「工作流程」 (workflow).

## Installation and updates

1. Install a userscript manager such as [Tampermonkey][tampermonkey] or [Violentmonkey][violentmonkey]. Choose one that supports your browser.
2. Open [Install GitHub Traditional Chinese (Taiwan)][install], and confirm the installation in the manager.
3. Refresh GitHub. If you already have another GitHub Chinese translation script, disable the old one first so they do not both modify the page.

If scripts do not run in a Chromium browser such as Chrome or Edge, check for “Allow User Scripts” or “Developer mode” in extension settings. Its location depends on your browser and version.

[Tampermonkey installation troubleshooting][tampermonkey-help]

This repository provides both the script and the dictionary. If the Taiwan version is already installed, check for updates in your userscript manager.

[Release notes][releases]

## Translation scope

- Supports GitHub.com and parts of Gist, GitHub Skills, GitHub Education, and GitHub Status.
- Covers repositories, search, issues, pull requests, and settings. Text not yet in the dictionary stays in its original language.
- The interface dictionary runs in your browser. Repository and Gist descriptions have a separate “Translate” button. Pressing it sends that description to iFlytek Tingjian and returns a machine translation in Simplified Chinese. You can turn off description translation in the script menu.

## Reporting issues and contributing

If a translation is awkward or missing, or the layout breaks, include the page URL, the original English, and a suggested translation. Mask account or private repository information in screenshots.

[Open an issue][issues]

The Traditional Chinese dictionary is generated from the [Simplified Chinese source dictionary](locals.js), OpenCC’s Taiwan terminology settings, and the [project terminology rules](t2s_rules.conf). When changing a translation, edit the relevant source or rules, regenerate the dictionary, and run the tests. You need OpenCC with Taiwan vocabulary support, Perl, and Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

The userscript’s menu and notification text is in [main_zh-TW.user.js](main_zh-TW.user.js).

## License and sources

This project is derived from [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) and [52cik/github-hans](https://github.com/52cik/github-hans) and is licensed under [GNU GPL v3](LICENSE.md). Its documentation and some Taiwan terminology edits include AI-generated content prepared by ap2332 and Codex.

<!--AUTO_GENERATED_PLEASE_DONT_DELETE_IT-->
<!--AUTO_GENERATED_PLEASE_DONT_DELETE_IT-END-->

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
