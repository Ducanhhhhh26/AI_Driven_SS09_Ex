Người duyệt: (chờ) · Trạng thái: chờ duyệt
# Thư viện câu lạc bộ
## User story
Là người quản lý thư viện, mình muốn tra cứu sách và ghi nhận mượn trả, để trả lời bạn đọc và nhắc đúng người quá hạn.

Bốn lệnh gốc tuân thủ docs/contract.md. Mã được cắt khoảng trắng và so khớp không phân biệt hoa thường. Mọi lỗi chỉ ghi stderr và giữ nguyên dữ liệu. PM008 đến hạn hôm nay nên BD05 vẫn mượn được. Phiếu mới lấy số lớn nhất cộng một, tối thiểu ba chữ số.
Tìm chuỗi con trong tên sách hoặc tác giả, bỏ dấu tiếng Việt kể cả đ, không phân biệt hoa thường. Ghép các từ bằng khoảng trắng. Giữ thứ tự sách kể cả sách hết bản. Từ khóa chỉ có khoảng trắng tính là thiếu.

## Tiêu chí chấp nhận
Ngày thử 18/12/2026. Mỗi lần chạy dùng bản sao mới. Với books và overdue, các dòng trích dẫn xuất hiện theo thứ tự dưới đây trong danh sách đầy đủ.
1. `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.
2. `node scripts/try.js books` → `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, mã thoát 0.
3. `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
4. `node scripts/try.js borrow S01` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, mã thoát 1.
5. `node scripts/try.js borrow s99 BD09` → `Không có sách s99`, mã thoát 1.
6. `node scripts/try.js borrow S02 bd09` → `Không có bạn đọc bd09`, mã thoát 1.
7. `node scripts/try.js borrow S02 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát 1.
8. `node scripts/try.js borrow S02 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được`, mã thoát 1.
9. `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản`, mã thoát 1.
10. `node scripts/try.js return pm004` → `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.
11. `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.
12. `node scripts/try.js return` → `Cách dùng: node src/app.js return <mã phiếu>`, mã thoát 1.
13. `node scripts/try.js return pm999` → `Không có phiếu pm999`, mã thoát 1.
14. `node scripts/try.js return pm001` → `Phiếu PM001 đã trả ngày 02/12/2026`, mã thoát 1.
15. `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, mã thoát 0.
16. `node scripts/try.js overdue` → `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, mã thoát 0.
17. `node scripts/try.js search MANG` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát 0.
18. `node scripts/try.js search hung` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.
19. `node scripts/try.js search web` → `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, mã thoát 0.
20. `node scripts/try.js search xyz` → `Không tìm thấy sách`, mã thoát 0.
21. `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>`, mã thoát 1.

## Ngoài phạm vi
- Thêm hoặc sửa đầu sách.
- Phân trang và tìm kiếm theo nội dung toàn văn.
