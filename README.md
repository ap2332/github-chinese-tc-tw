# GitHub 繁體中文介面（台灣）

在瀏覽器安裝使用者腳本，讓 GitHub 的導覽列、按鈕、設定和日期時間以繁體中文顯示。翻譯採用台灣慣用語，例如「儲存庫」、「議題」、「提取要求（Pull Request）」和「工作流程」。

## 安裝與更新

1. 安裝使用者腳本管理器，例如 [Tampermonkey][tampermonkey] 或 [Violentmonkey][violentmonkey]。請依管理器支援的瀏覽器選擇。
2. 開啟 [安裝 GitHub 繁體中文（台灣）][install]，在管理器中確認安裝。
3. 重新整理 GitHub 頁面。若已安裝其他 GitHub 中文化腳本，請先停用舊版，避免兩個腳本同時修改頁面。

Chrome、Edge 等 Chromium 瀏覽器若未執行腳本，請在擴充功能管理頁面檢查「允許使用者指令碼」或「開發人員模式」。開關的位置取決於瀏覽器與版本。

[Tampermonkey 安裝疑難排解][tampermonkey-help]

本腳本與詞庫都由此儲存庫提供。已安裝台灣版的使用者可透過腳本管理器檢查更新。

[版本紀錄][releases]

## 翻譯範圍

- 支援 GitHub.com，以及 Gist、GitHub Skills、GitHub Education 和 GitHub Status 的部分介面。
- 涵蓋儲存庫、搜尋、議題、提取要求和設定等頁面。遇到詞庫尚未收錄的介面文字，頁面會保留原文。
- 介面詞庫在瀏覽器內套用。儲存庫與 Gist 的簡介另有「翻譯」按鈕，點選後會將該段簡介送到訊飛聽見，回傳的機器翻譯為簡體中文。可從腳本選單停用簡介翻譯。

## 回報與貢獻

發現翻譯不自然、缺漏或版面異常時，請提供頁面網址、英文原文和建議譯法。若附上截圖，請先遮蔽帳號或私人儲存庫資訊。

[建立議題][issues]

繁中詞庫由 [簡中來源詞庫](locals.js)、OpenCC 的台灣用語設定和 [專案用語規則](t2s_rules.conf) 產生。調整譯法時請更新對應的來源或規則，再重新產生詞庫並執行測試。需要支援 OpenCC 台灣詞彙設定的 OpenCC、Perl 與 Node.js。

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

瀏覽器腳本中的選單與通知文案位於 [main_zh-TW.user.js](main_zh-TW.user.js)。

## 授權與來源

本專案衍生自 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) 與 [52cik/github-hans](https://github.com/52cik/github-hans)，採用 [GNU GPL v3](LICENSE.md)。本專案的文件及部分台灣用語調整含有 AI 產生的內容，由 ap2332 與 Codex 共同整理。

<!--AUTO_GENERATED_PLEASE_DONT_DELETE_IT-->
<!--AUTO_GENERATED_PLEASE_DONT_DELETE_IT-END-->

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
