# Thư viện CLB • Bản do ChatGPT soạn
## Lệnh
- Kiểm hợp đồng bằng `npm test`.
- Xem tồn kho trên bản sao bằng `node scripts/try.js books`.
## Cấu trúc thư mục
- `src/app.js` nhận tham số. `src/store.js` quản lý JSON trong `data/`. `src/dates.js` xử lý ngày.
- `scripts/try.js` cách ly dữ liệu thử nghiệm.
## Quy ước code
- Dùng CommonJS, chỉ đọc ghi qua readData và writeData. Lấy ngày từ today().
- Theo đúng docs/contract.md về thứ tự lỗi, chữ in ra và mã thoát. Kiểm xong mới ghi.
## Không được làm
- Không sửa tay data/, test/contract.test.js hay docs/contract.md.
- Không cài gói npm. Agent không tự commit khi làm việc trong IDE.
