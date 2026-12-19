const test = require('node:test');
const assert = require('node:assert/strict');
const { run } = require('../src/app');

test('Tìm theo tác giả có chữ Đ và tên nhiều từ', () => {
  assert.match(run(['search', 'DO', 'HOANG']).lines[0], /^S05 /);
  assert.match(run(['search', 'mang may']).lines[0], /^S03 /);
});
test('Giữ thứ tự và hiển thị cả sách hết', () => {
  const result = run(['search', 'du lieu']);
  assert.deepEqual(result.lines.map(line => line.slice(0, 3)), ['S02', 'S04']);
  assert.match(result.lines[0], /còn 0\/1$/);
});
test('Phân biệt từ khóa trống với không có kết quả', () => {
  assert.equal(run(['search', '  ']).code, 1);
  assert.deepEqual(run(['search', 'xyz']), { code: 0, lines: ['Không tìm thấy sách'] });
});
