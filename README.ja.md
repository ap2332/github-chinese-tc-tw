# GitHub 繁体字中国語インターフェース（台湾）

[English / All languages](README.md)

このブラウザー用ユーザースクリプトを導入すると、GitHub のナビゲーション、ボタン、設定、日時を繁体字中国語で表示できます。「儲存庫」（リポジトリ）、「議題」（Issue）、「提取要求」（プルリクエスト）、「工作流程」（ワークフロー）など、台湾で一般的な用語を使用します。

## インストールと更新

1. [Tampermonkey][tampermonkey] や [Violentmonkey][violentmonkey] など、使用中のブラウザーに対応したユーザースクリプトマネージャーをインストールします。
2. [GitHub 繁体字中国語（台湾）のインストール][install]を開き、マネージャーでインストールを確定します。
3. GitHub を再読み込みします。ほかの GitHub 中国語化スクリプトを導入済みなら、ページを両方が変更しないよう先に無効にしてください。

Chrome、Edge などの Chromium ベースのブラウザーで実行できない場合は、拡張機能の管理画面で「ユーザースクリプトを許可」または「デベロッパーモード」を確認してください。位置はブラウザーとバージョンで異なります。

[Tampermonkey のインストールに関するトラブルシューティング][tampermonkey-help]

このリポジトリではスクリプトと辞書の両方を提供します。台湾版を導入済みの場合は、マネージャーで更新を確認できます。

[リリース履歴][releases]

## 翻訳範囲

- GitHub.com と、Gist、GitHub Skills、GitHub Education、GitHub Status の一部に対応します。
- リポジトリ、検索、Issue、プルリクエスト、設定などが対象です。辞書にない表示は原文のままです。
- インターフェースの辞書はブラウザー内で適用されます。リポジトリと Gist の説明には個別の「翻訳」ボタンがあり、押すと説明文が iFlytek Tingjian（訊飛聽見）に送られ、簡体字中国語の機械翻訳が返ります。説明文の翻訳はスクリプトメニューで無効化できます。

## 問題報告と貢献

不自然な訳、訳抜け、レイアウトの崩れを見つけた場合は、ページ URL、英語原文、修正案を添えてください。画面の画像を添える場合は、アカウントや非公開リポジトリの情報を隠してください。

[Issue を作成][issues]

繁体字辞書は [簡体字中国語の元辞書](locals.js)、OpenCC の台湾用語設定、[プロジェクト用語ルール](t2s_rules.conf)から生成されます。訳を変えるときは対応するソースかルールを更新し、辞書を再生成してテストを実行してください。台湾語彙に対応した OpenCC、Perl、Node.js が必要です。

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

ユーザースクリプトのメニューと通知の文言は [main_zh-TW.user.js](main_zh-TW.user.js) にあります。

## ライセンスと出典

本プロジェクトは [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) と [52cik/github-hans](https://github.com/52cik/github-hans) を基にし、[GNU GPL v3](LICENSE.md) を採用しています。ドキュメントと台湾用語の一部の調整には、ap2332 と Codex がまとめた AI 生成コンテンツが含まれます。

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
