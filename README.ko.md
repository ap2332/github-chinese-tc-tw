# GitHub 중국어 번체 인터페이스(대만)

[English / All languages](README.md)

이 브라우저 사용자 스크립트를 설치하면 GitHub의 탐색 메뉴, 버튼, 설정, 날짜와 시간을 중국어 번체로 표시합니다. ‘儲存庫’(저장소), ‘議題’(이슈), ‘提取要求’(풀 리퀘스트), ‘工作流程’(워크플로) 등 대만에서 널리 쓰이는 표현을 사용합니다.

## 설치 및 업데이트

1. 사용하는 브라우저를 지원하는 [Tampermonkey][tampermonkey] 또는 [Violentmonkey][violentmonkey] 등의 스크립트 관리자를 설치하세요.
2. [GitHub 중국어 번체(대만) 설치][install] 링크를 열고 관리자에서 설치를 확인하세요.
3. GitHub를 새로고침하세요. 다른 GitHub 중국어화 스크립트가 설치되어 있다면 두 스크립트가 페이지를 동시에 변경하지 않도록 기존 스크립트를 먼저 끄세요.

Chrome, Edge 같은 Chromium 브라우저에서 실행되지 않으면 확장 프로그램 관리 화면에서 ‘사용자 스크립트 허용’ 또는 ‘개발자 모드’를 확인하세요. 스위치 위치는 브라우저와 버전에 따라 다릅니다.

[Tampermonkey 설치 문제 해결][tampermonkey-help]

이 저장소에서 스크립트와 사전을 제공합니다. 대만판이 설치되어 있다면 스크립트 관리자에서 업데이트를 확인할 수 있습니다.

[버전 기록][releases]

## 번역 범위

- GitHub.com 및 Gist, GitHub Skills, GitHub Education, GitHub Status의 일부를 지원합니다.
- 저장소, 검색, 이슈, 풀 리퀘스트, 설정 등을 번역합니다. 사전에 없는 문구는 원문으로 남겨 둡니다.
- 인터페이스 사전은 브라우저에서 적용됩니다. 저장소 및 Gist 설명에는 별도의 ‘번역’ 버튼이 있습니다. 누르면 설명을 iFlytek Tingjian(訊飛聽見)에 보내고 중국어 간체 기계 번역을 돌려받습니다. 스크립트 메뉴에서 설명 번역을 끌 수 있습니다.

## 제보 및 기여

어색하거나 누락된 번역 또는 레이아웃 문제를 발견하면 페이지 URL, 영어 원문, 제안 번역을 알려 주세요. 스크린샷에는 계정이나 비공개 저장소 정보를 가려 주세요.

[이슈 등록][issues]

번체 사전은 [중국어 간체 원본 사전](locals.js), OpenCC의 대만 용어 설정 및 [프로젝트 용어 규칙](t2s_rules.conf)을 바탕으로 생성합니다. 번역을 수정할 때는 해당 소스 또는 규칙을 갱신하고 사전을 다시 생성한 뒤 테스트하세요. 대만 어휘를 지원하는 OpenCC, Perl, Node.js가 필요합니다.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

사용자 스크립트의 메뉴와 알림 문구는 [main_zh-TW.user.js](main_zh-TW.user.js)에 있습니다.

## 라이선스 및 출처

이 프로젝트는 [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) 및 [52cik/github-hans](https://github.com/52cik/github-hans)에서 파생되었으며 [GNU GPL v3](LICENSE.md)를 적용합니다. 문서와 일부 대만 용어 수정에는 ap2332와 Codex가 정리한 AI 생성 콘텐츠가 포함됩니다.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
