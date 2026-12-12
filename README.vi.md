# Giao diện GitHub bằng tiếng Trung phồn thể (Đài Loan)

[English / All languages](README.md)

Cài tập lệnh người dùng trong trình duyệt để hiển thị thanh điều hướng, nút, cài đặt, ngày và giờ của GitHub bằng tiếng Trung phồn thể. Bản dịch dùng thuật ngữ quen thuộc ở Đài Loan như «儲存庫» (kho mã), «議題» (issue), «提取要求» (pull request) và «工作流程» (quy trình làm việc).

## Cài đặt và cập nhật

1. Cài đặt một trình quản lý tập lệnh như [Tampermonkey][tampermonkey] hoặc [Violentmonkey][violentmonkey], tùy theo trình duyệt được hỗ trợ.
2. Mở [liên kết cài GitHub tiếng Trung phồn thể (Đài Loan)][install] và xác nhận cài đặt trong trình quản lý.
3. Tải lại GitHub. Nếu đã cài tập lệnh khác để dịch GitHub sang tiếng Trung, hãy tắt tập lệnh cũ để tránh hai tập lệnh đồng thời sửa trang.

Nếu tập lệnh không chạy trên Chrome, Edge hoặc trình duyệt Chromium khác, hãy kiểm tra mục «Cho phép tập lệnh người dùng» hay «Chế độ nhà phát triển» trong phần quản lý tiện ích. Vị trí tùy vào trình duyệt và phiên bản.

[Khắc phục sự cố khi cài Tampermonkey][tampermonkey-help]

Kho này cung cấp cả tập lệnh và từ điển. Nếu đã cài bản Đài Loan, bạn có thể kiểm tra cập nhật qua trình quản lý tập lệnh.

[Lịch sử phiên bản][releases]

## Phạm vi dịch

- Hỗ trợ GitHub.com và một phần giao diện của Gist, GitHub Skills, GitHub Education và GitHub Status.
- Bao gồm kho mã, tìm kiếm, issue, pull request và cài đặt. Văn bản chưa có trong từ điển được giữ nguyên.
- Từ điển giao diện được áp dụng trong trình duyệt. Mô tả kho mã và Gist có nút «Dịch» riêng; khi nhấn, nội dung mô tả được gửi đến iFlytek Tingjian và trả về bản dịch máy tiếng Trung giản thể. Có thể tắt chức năng này trong menu tập lệnh.

## Báo cáo và đóng góp

Nếu bản dịch chưa tự nhiên, còn thiếu hoặc bố cục bị lỗi, hãy cung cấp URL, văn bản tiếng Anh gốc và bản dịch đề xuất. Hãy che thông tin tài khoản hoặc kho riêng tư trước khi gửi ảnh chụp màn hình.

[Mở issue][issues]

Từ điển phồn thể được tạo từ [từ điển nguồn tiếng Trung giản thể](locals.js), thiết lập thuật ngữ Đài Loan của OpenCC và [quy tắc thuật ngữ của dự án](t2s_rules.conf). Khi sửa bản dịch, hãy cập nhật nguồn hoặc quy tắc liên quan, tạo lại từ điển rồi chạy kiểm thử. Cần OpenCC có hỗ trợ từ vựng Đài Loan, Perl và Node.js.

```sh
opencc -i locals.js -o locals_zh-TW.js -c s2twp.json
perl ./script/t2s-convert.pl locals_zh-TW.js
npm ci
npm test
```

Văn bản menu và thông báo của tập lệnh nằm trong [main_zh-TW.user.js](main_zh-TW.user.js).

## Giấy phép và nguồn

Dự án phát triển từ [maboloshi/github-chinese](https://github.com/maboloshi/github-chinese) và [52cik/github-hans](https://github.com/52cik/github-hans), sử dụng [GNU GPL v3](LICENSE.md). Tài liệu và một số phần điều chỉnh thuật ngữ Đài Loan có nội dung do AI tạo, được ap2332 và Codex cùng biên soạn.

[tampermonkey]: https://www.tampermonkey.net/
[violentmonkey]: https://violentmonkey.github.io/
[tampermonkey-help]: https://www.tampermonkey.net/faq.php#Q209
[install]: https://github.com/ap2332/github-chinese-tc-tw/releases/latest/download/main_zh-TW.user.js
[releases]: https://github.com/ap2332/github-chinese-tc-tw/releases
[issues]: https://github.com/ap2332/github-chinese-tc-tw/issues/new/choose
