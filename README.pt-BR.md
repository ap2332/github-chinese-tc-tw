# Interface do GitHub em chinês tradicional (Taiwan)

[English / All languages](README.md)

Instale este script de usuário no navegador para mostrar navegação, botões, configurações, datas e horários do GitHub em chinês tradicional. Ele usa termos comuns em Taiwan: “儲存庫” (repositório), “議題” (issue), “提取要求” (pull request) e “工作流程” (fluxo de trabalho).

## Instalação e atualizações

1. Instale um gerenciador de scripts, como [Tampermonkey][tampermonkey] ou [Violentmonkey][violentmonkey]. Escolha um compatível com seu navegador.
2. Abra [Instalar GitHub em chinês tradicional (Taiwan)][install] e confirme a instalação no gerenciador.
3. Atualize o GitHub. Se já houver outro script de tradução chinesa para o GitHub, desative-o antes para evitar alterações simultâneas na página.

Se o script não rodar em Chrome, Edge ou outro navegador Chromium, procure “Permitir scripts de usuário” ou “Modo do desenvolvedor” na tela de extensões. A localização varia conforme o navegador e a versão.

[Solução de problemas na instalação do Tampermonkey][tampermonkey-help]

O repositório fornece o script e o dicionário. Se já usa a versão de Taiwan, verifique atualizações no gerenciador de scripts.

[Histórico de versões][releases]

## Escopo da tradução

- Compatível com GitHub.com e partes de Gist, GitHub Skills, GitHub Education e GitHub Status.
- Abrange repositórios, pesquisa, issues, pull requests e configurações. Textos fora do dicionário permanecem no idioma original.
- O dicionário da interface é aplicado no navegador. As descrições de repositórios e Gists têm um botão “Traduzir” separado, que envia a descrição ao iFlytek Tingjian e retorna uma tradução automática em chinês simplificado. Você pode desativar essa função no menu do script.

## Relatos e contribuições

Se uma tradução soar estranha, estiver ausente ou a página ficar desformatada, envie a URL, o texto original em inglês e uma sugestão. Oculte contas ou dados de repositórios privados nas capturas.

[Abrir uma issue][issues]

O dicionário em chinês tradicional é gerado a partir do [dicionário-fonte em chinês simplificado](locals.js), das configurações de terminologia de Taiwan do OpenCC e das [regras de terminologia do projeto](t2s_rules.conf). Para mudar uma tradução, atualize a fonte ou as regras, gere novamente o dicionário e execute os testes. São necessários OpenCC com suporte ao vocabulário de Taiwan, Perl e Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Os textos dos menus e das notificações do script estão em [main_zh-TW.user.js](main_zh-TW.user.js).

## Licença e fontes

O projeto deriva de [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) e [52cik/github-hans](https://github.com/52cik/github-hans) e usa a [GNU GPL v3](LICENSE.md). A documentação e parte dos ajustes de terminologia taiwanesa incluem conteúdo gerado por IA, preparado por ap2332 e Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
