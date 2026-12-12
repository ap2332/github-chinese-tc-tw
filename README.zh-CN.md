# GitHub 繁体中文界面（台湾）

[English / All languages](README.md)

在浏览器中安装此用户脚本，即可用繁体中文显示 GitHub 的导航栏、按钮、设置、日期和时间。译文采用台湾常用术语，例如「儲存庫」（仓库）、「議題」（议题）、「提取要求」（拉取请求）和「工作流程」。

## 安装与更新

1. 安装用户脚本管理器，例如 [Tampermonkey][tampermonkey] 或 [Violentmonkey][violentmonkey]，请选择支持你所用浏览器的管理器。
2. 打开 [安装 GitHub 繁体中文（台湾）][install]，在管理器中确认安装。
3. 刷新 GitHub 页面。若已安装其他 GitHub 中文化脚本，请先禁用旧脚本，避免两者同时修改页面。

如果 Chrome、Edge 等 Chromium 浏览器未运行脚本，请在扩展管理页面检查「允许用户脚本」或「开发者模式」设置。设置位置随浏览器和版本而异。

[Tampermonkey 安装问题排查][tampermonkey-help]

本仓库同时提供脚本和词库。若已安装台湾版，可通过用户脚本管理器检查更新。

[版本记录][releases]

## 翻译范围

- 支持 GitHub.com，以及 Gist、GitHub Skills、GitHub Education 和 GitHub Status 的部分界面。
- 涵盖仓库、搜索、议题、拉取请求和设置等页面。词库尚未收录的文字保留原文。
- 界面词库在浏览器内运行。仓库和 Gist 简介另有「翻译」按钮，点击后会将该段简介发送到讯飞听见，并返回简体中文机器译文。可在脚本菜单中关闭简介翻译。

## 反馈与贡献

如果翻译不自然、有遗漏或布局异常，请提供页面网址、英文原文和建议译法。附截图时，请先遮盖账号或私人仓库信息。

[创建议题][issues]

繁体中文词库由 [简体中文源词库](locals.js)、OpenCC 的台湾用语设置和 [项目用语规则](t2s_rules.conf) 生成。调整译法时，请更新相应源词库或规则，重新生成词库并执行测试。需要支持台湾词汇配置的 OpenCC、Perl 和 Node.js。

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

浏览器脚本中的菜单和通知文案位于 [main_zh-TW.user.js](main_zh-TW.user.js)。

## 许可证与来源

本项目衍生自 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) 和 [52cik/github-hans](https://github.com/52cik/github-hans)，采用 [GNU GPL v3](LICENSE.md)。文档及部分台湾用语调整包含 AI 生成内容，由 ap2332 与 Codex 共同整理。

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
