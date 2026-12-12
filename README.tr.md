# GitHub Geleneksel Çince Arayüzü (Tayvan)

[English / All languages](README.md)

Tarayıcı kullanıcı betiğini kurarak GitHub’ın gezinme öğelerini, düğmelerini, ayarlarını, tarih ve saatlerini Geleneksel Çince görüntüleyebilirsin. Tayvan’da yaygın olan “儲存庫” (depo), “議題” (sorun), “提取要求” (çekme isteği) ve “工作流程” (iş akışı) gibi terimler kullanılır.

## Kurulum ve güncellemeler

1. [Tampermonkey][tampermonkey] veya [Violentmonkey][violentmonkey] gibi bir kullanıcı betiği yöneticisi kur. Tarayıcını destekleyen birini seç.
2. [GitHub Geleneksel Çince (Tayvan) kurulum][install] bağlantısını aç ve kurulumu yöneticide onayla.
3. GitHub sayfasını yenile. Başka bir GitHub Çince çeviri betiğin varsa iki betiğin sayfayı aynı anda değiştirmemesi için eskisini önce devre dışı bırak.

Chrome veya Edge gibi Chromium tabanlı bir tarayıcıda betik çalışmazsa uzantıları yönetme ekranında “Kullanıcı komut dosyalarına izin ver” veya “Geliştirici modu” seçeneğini kontrol et. Konumu tarayıcıya ve sürüme göre değişir.

[Tampermonkey kurulumu için sorun giderme][tampermonkey-help]

Betik ve sözlük bu depodan sağlanır. Tayvan sürümü zaten kuruluysa betik yöneticisinden güncellemeleri kontrol edebilirsin.

[Sürüm geçmişi][releases]

## Çeviri kapsamı

- GitHub.com’un yanı sıra Gist, GitHub Skills, GitHub Education ve GitHub Status arayüzlerinin bir bölümünü destekler.
- Depoları, aramayı, sorunları, çekme isteklerini ve ayarları kapsar. Henüz sözlükte olmayan metinler özgün dilinde kalır.
- Arayüz sözlüğü tarayıcıda uygulanır. Depo ve Gist açıklamalarında ayrı bir “Çevir” düğmesi bulunur; tıklanınca açıklama iFlytek Tingjian’a gönderilir ve Basitleştirilmiş Çince makine çevirisi döner. Açıklama çevirisini betik menüsünden kapatabilirsin.

## Sorun bildirme ve katkı

Çeviri doğal değilse, eksikse veya yerleşim bozulmuşsa sayfa URL’sini, İngilizce özgün metni ve çeviri önerini ekle. Ekran görüntülerinde hesap veya özel depo bilgilerini gizle.

[Sorun aç][issues]

Geleneksel Çince sözlüğü [Basitleştirilmiş Çince kaynak sözlüğü](locals.js), OpenCC’nin Tayvan terminolojisi ayarları ve [proje terminolojisi kuralları](t2s_rules.conf) kullanılarak oluşturulur. Çeviriyi düzenlemek için ilgili kaynağı veya kuralları güncelle, sözlüğü yeniden oluştur ve testleri çalıştır. Tayvan sözcük desteği olan OpenCC, Perl ve Node.js gerekir.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Betiğin menü ve bildirim metinleri [main_zh-TW.user.js](main_zh-TW.user.js) dosyasındadır.

## Lisans ve kaynaklar

Bu proje [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) ve [52cik/github-hans](https://github.com/52cik/github-hans) projelerinden türetilmiştir ve [GNU GPL v3](LICENSE.md) ile lisanslanır. Belgeler ve bazı Tayvan terminolojisi düzenlemeleri, ap2332 ile Codex’in hazırladığı yapay zekâ üretimi içerik barındırır.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
