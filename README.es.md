# Interfaz de GitHub en chino tradicional (Taiwán)

[English / All languages](README.md)

Instala este script de usuario para mostrar la navegación, los botones, los ajustes y las fechas y horas de GitHub en chino tradicional. Usa términos habituales de Taiwán como «儲存庫» (repositorio), «議題» (incidencia), «提取要求» (solicitud de incorporación) y «工作流程» (flujo de trabajo).

## Instalación y actualizaciones

1. Instala un gestor de scripts como [Tampermonkey][tampermonkey] o [Violentmonkey][violentmonkey]. Elige uno compatible con tu navegador.
2. Abre [Instalar GitHub en chino tradicional (Taiwán)][install] y confirma la instalación en el gestor.
3. Actualiza GitHub. Si ya tienes otro script para traducir GitHub al chino, desactívalo primero para que no se modifique la página dos veces.

Si el script no se ejecuta en un navegador Chromium como Chrome o Edge, busca «Permitir scripts de usuario» o «Modo de desarrollador» en los ajustes de extensiones. Su ubicación depende del navegador y la versión.

[Solución de problemas de instalación de Tampermonkey][tampermonkey-help]

Este repositorio proporciona el script y el diccionario. Si ya instalaste la edición de Taiwán, busca actualizaciones en el gestor.

[Historial de versiones][releases]

## Qué se traduce

- Compatible con GitHub.com y partes de Gist, GitHub Skills, GitHub Education y GitHub Status.
- Traduce repositorios, búsquedas, incidencias, solicitudes de incorporación y ajustes. Los textos no incluidos en el diccionario permanecen en el idioma original.
- El diccionario de la interfaz se aplica en el navegador. Las descripciones de repositorios y Gists tienen un botón «Traducir» aparte. Al pulsarlo, se envía la descripción a iFlytek Tingjian, que devuelve una traducción automática en chino simplificado. Puedes desactivar esta función en el menú del script.

## Informar de problemas y contribuir

Si una traducción suena rara, falta o se altera el diseño, indica la URL, el texto original en inglés y una propuesta. Oculta los datos de cuentas y repositorios privados en las capturas.

[Abrir una incidencia][issues]

El diccionario de chino tradicional se genera a partir del [diccionario fuente en chino simplificado](locals.js), la configuración de terminología taiwanesa de OpenCC y las [reglas terminológicas del proyecto](t2s_rules.conf). Para cambiar un término, edita la fuente o las reglas correspondientes, regenera el diccionario y ejecuta las pruebas. Se necesitan OpenCC con soporte de vocabulario taiwanés, Perl y Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Los textos del menú y las notificaciones del script están en [main_zh-TW.user.js](main_zh-TW.user.js).

## Licencia y fuentes

Este proyecto deriva de [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) y [52cik/github-hans](https://github.com/52cik/github-hans) y se distribuye bajo [GNU GPL v3](LICENSE.md). La documentación y algunos ajustes de terminología taiwanesa incluyen contenido generado por IA, preparado por ap2332 y Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
