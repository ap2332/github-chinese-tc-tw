# واجهة GitHub بالصينية التقليدية (تايوان)

[English / All languages](README.md)

ثبّت هذا البرنامج النصي في متصفحك لعرض التنقل والأزرار والإعدادات والتواريخ والأوقات في GitHub بالصينية التقليدية. يستخدم ألفاظًا مألوفة في تايوان مثل «儲存庫» (مستودع) و«議題» (مسألة) و«提取要求» (طلب سحب) و«工作流程» (سير العمل).

## التثبيت والتحديث

1. ثبّت مديرًا للبرامج النصية مثل [Tampermonkey][tampermonkey] أو [Violentmonkey][violentmonkey]، واختر مديرًا يدعم متصفحك.
2. افتح [رابط تثبيت واجهة GitHub بالصينية التقليدية (تايوان)][install] وأكّد التثبيت في المدير.
3. حدّث صفحة GitHub. إذا كان لديك برنامج آخر لترجمة GitHub إلى الصينية، فعطّله أولًا كي لا يعدّل البرنامجان الصفحة معًا.

إذا لم يعمل البرنامج في متصفح Chromium مثل Chrome أو Edge، فتحقّق من «السماح بالبرامج النصية للمستخدم» أو «وضع المطوّر» في قائمة إدارة الإضافات. يختلف المكان باختلاف المتصفح والإصدار.

[حل مشكلات تثبيت Tampermonkey][tampermonkey-help]

يوفر هذا المستودع البرنامج النصي والقاموس. إذا كان الإصدار التايواني مثبتًا، فابحث عن التحديثات في مدير البرامج النصية.

[سجل الإصدارات][releases]

## نطاق الترجمة

- يدعم GitHub.com وأجزاء من واجهات Gist وGitHub Skills وGitHub Education وGitHub Status.
- تشمل الترجمة المستودعات والبحث والمسائل وطلبات السحب والإعدادات. يبقى أي نص غير موجود في القاموس بلغته الأصلية.
- يُطبّق قاموس الواجهة داخل المتصفح. لأوصاف المستودعات وGist زر ترجمة منفصل؛ الضغط عليه يرسل الوصف إلى iFlytek Tingjian ويعيد ترجمة آلية بالصينية المبسطة. يمكن تعطيل ترجمة الأوصاف من قائمة البرنامج النصي.

## الإبلاغ والمساهمة

إذا بدت ترجمة ما غير طبيعية أو كانت ناقصة أو ظهرت مشكلة في التخطيط، فأرفق عنوان الصفحة والنص الإنجليزي الأصلي واقتراحك. احجب معلومات الحساب والمستودعات الخاصة من لقطات الشاشة.

[فتح مسألة][issues]

يُنشأ قاموس الصينية التقليدية من [قاموس المصدر بالصينية المبسطة](locals.js) وإعدادات مصطلحات تايوان في OpenCC و[قواعد مصطلحات المشروع](t2s_rules.conf). لتعديل ترجمة، حدّث المصدر أو القواعد المعنية ثم أعد إنشاء القاموس وشغّل الاختبارات. يلزم OpenCC بدعم مفردات تايوان وPerl وNode.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

توجد نصوص القائمة والإشعارات في [main_zh-TW.user.js](main_zh-TW.user.js).

## الترخيص والمصادر

المشروع مشتق من [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) و[52cik/github-hans](https://github.com/52cik/github-hans) ويخضع لترخيص [GNU GPL v3](LICENSE.md). تتضمن الوثائق وبعض تعديلات المصطلحات التايوانية محتوى أنشأه الذكاء الاصطناعي وأعدّه ap2332 مع Codex.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
