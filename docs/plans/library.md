**Spec:** `docs/specs/library.md`

Kế hoạch kỹ thuật của ChatGPT, chờ duyệt. Mỗi lần thử dùng dữ liệu gốc trên bản sao.

### Task 1: Danh sách và tồn kho
**Files:** Modify `src/app.js`
**Interfaces:** Consumes readData. Produces books, available, bookLine.

Tách hàm available đếm bản chưa cho mượn và bookLine định dạng từng dòng. Giữ thứ tự JSON.

Run: `node scripts/try.js books`

Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.

Run: `node scripts/try.js books`

Expected: `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, mã thoát 0.

Dừng để đọc diff và kiểm tra tệp mới.

### Task 2: Tạo phiếu mượn
**Files:** Modify `src/app.js`
**Interfaces:** Consumes available từ Task 1, writeData, addDays. Produces borrow.

Chuẩn hóa mã, giữ đầu vào đã trim để báo lỗi. Kiểm theo mục 3.2 trước khi thêm phiếu có mã kế tiếp và hạn sau 14 ngày.

Run: `node scripts/try.js borrow s03 bd05`

Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.

Run: `node scripts/try.js borrow S01`

Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, mã thoát 1.

Run: `node scripts/try.js borrow s99 BD09`

Expected: `Không có sách s99`, mã thoát 1.

Run: `node scripts/try.js borrow S02 bd09`

Expected: `Không có bạn đọc bd09`, mã thoát 1.

Run: `node scripts/try.js borrow S02 BD04`

Expected: `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát 1.

Run: `node scripts/try.js borrow S02 BD03`

Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được`, mã thoát 1.

Run: `node scripts/try.js borrow S02 BD05`

Expected: `Sách S02 đã hết bản`, mã thoát 1.

Dừng để đọc diff và kiểm tra tệp mới.

### Task 3: Trả sách
**Files:** Modify `src/app.js`
**Interfaces:** Consumes writeData, daysBetween. Produces return.

Tìm mã phiếu, từ chối phiếu đã trả. Ghi ngày trả và chỉ nối số ngày trễ nếu dương.

Run: `node scripts/try.js return pm004`

Expected: `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.

Run: `node scripts/try.js return PM003`

Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.

Run: `node scripts/try.js return`

Expected: `Cách dùng: node src/app.js return <mã phiếu>`, mã thoát 1.

Run: `node scripts/try.js return pm999`

Expected: `Không có phiếu pm999`, mã thoát 1.

Run: `node scripts/try.js return pm001`

Expected: `Phiếu PM001 đã trả ngày 02/12/2026`, mã thoát 1.

Dừng để đọc diff và kiểm tra tệp mới.

### Task 4: Liệt kê phiếu trễ
**Files:** Modify `src/app.js`
**Interfaces:** Consumes readData, daysBetween. Produces overdue.

Lọc phiếu mở có hạn trước hôm nay. Sắp theo hạn rồi mã. Xử lý danh sách rỗng theo hợp đồng.

Run: `node scripts/try.js overdue`

Expected: `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, mã thoát 0.

Run: `node scripts/try.js overdue`

Expected: `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, mã thoát 0.

Dừng để đọc diff và kiểm tra tệp mới.

### Task 5: Tìm theo tên hoặc tác giả
**Files:** Modify `src/app.js`, Create `test/search.test.js`
**Interfaces:** Consumes bookLine từ Task 1. Produces search.

Ghép tham số, chuẩn hóa dấu ở cả hai phía, lọc và dùng lại bookLine. Bổ sung cách dùng và kiểm thử tìm kiếm.

Run: `node scripts/try.js search MANG`

Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát 0.

Run: `node scripts/try.js search hung`

Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.

Run: `node scripts/try.js search web`

Expected: `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`, mã thoát 0.

Run: `node scripts/try.js search xyz`

Expected: `Không tìm thấy sách`, mã thoát 0.

Run: `node scripts/try.js search`

Expected: `Cách dùng: node src/app.js search <từ khóa>`, mã thoát 1.

Dừng để đọc diff và kiểm tra tệp mới.
