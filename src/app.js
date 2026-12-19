// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
  '  node src/app.js search <từ khóa>               tìm tên sách hoặc tác giả',
];

const { readData, writeData } = require('./store');
const { today, addDays, formatDate, daysBetween } = require('./dates');
const ok = (...lines) => ({ code: 0, lines });
const fail = message => ({ code: 1, errors: [message] });

function available(book, loans) {
  return book.copies - loans.filter(l => l.book === book.code && !l.return_date).length;
}

function bookLine(book, loans) {
  return [book.code, book.name, book.author, 'còn ' + available(book, loans) + '/' + book.copies].join(' | ');
}

function books() {
  const loans = readData('loans');
  return ok(...readData('books').map(b => bookLine(b, loans)));
}

function borrow(bookId, readerId) {
  if (!bookId || !readerId) return fail('Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>');
  const book = readData('books').find(b => b.code === bookId.toUpperCase());
  if (!book) return fail('Không có sách ' + bookId);
  const reader = readerId.toUpperCase();
  if (!readData('readers').some(r => r.code === reader)) return fail('Không có bạn đọc ' + readerId);

  const loans = readData('loans');
  const held = loans.filter(l => l.reader === reader && !l.return_date);
  const date = today();
  if (held.some(l => l.due_date < date)) return fail(reader + ' có sách quá hạn, cần trả trước khi mượn');
  if (held.length >= 3) return fail(reader + ' đang mượn 3 cuốn, không mượn thêm được');
  if (available(book, loans) <= 0) return fail('Sách ' + book.code + ' đã hết bản');

  const next = loans.reduce((max, l) => Math.max(max, Number(l.code.slice(2))), 0) + 1;
  const code = 'PM' + String(next).padStart(3, '0');
  const due = addDays(date, 14);
  loans.push({ code, book: book.code, reader, borrow_date: date, due_date: due, return_date: null });
  writeData('loans', loans);
  return ok('Đã tạo phiếu ' + code + ': ' + book.code + ' cho ' + reader + ', hạn trả ' + formatDate(due));
}

function returnBook(id) {
  if (!id) return fail('Cách dùng: node src/app.js return <mã phiếu>');
  const loans = readData('loans');
  const loan = loans.find(l => l.code === id.toUpperCase());
  if (!loan) return fail('Không có phiếu ' + id);
  if (loan.return_date) return fail('Phiếu ' + loan.code + ' đã trả ngày ' + formatDate(loan.return_date));
  loan.return_date = today();
  const late = daysBetween(loan.due_date, loan.return_date);
  writeData('loans', loans);
  return ok('Đã trả phiếu ' + loan.code + ': ' + loan.book + ' của ' + loan.reader +
    (late > 0 ? ' (trễ ' + late + ' ngày)' : ''));
}

function overdue() {
  const date = today();
  const late = readData('loans').filter(l => !l.return_date && l.due_date < date);
  late.sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code));
  if (!late.length) return ok('Không có phiếu quá hạn');
  return ok(...late.map(l => [l.code, l.book, l.reader, 'hạn ' + formatDate(l.due_date),
    'trễ ' + daysBetween(l.due_date, date) + ' ngày'].join(' | ')));
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim().replace(/\s+/g, ' ');
}

function search(...words) {
  const key = normalize(words.join(' '));
  if (!key) return fail('Cách dùng: node src/app.js search <từ khóa>');
  const matches = readData('books').filter(b =>
    normalize(b.name).includes(key) || normalize(b.author).includes(key));
  if (!matches.length) return ok('Không tìm thấy sách');
  const loans = readData('loans');
  return ok(...matches.map(b => bookLine(b, loans)));
}

const commands = { books, borrow, return: returnBook, overdue, search };
function run([command, ...args]) {
  if (!Object.hasOwn(commands, command)) return { code: 1, errors: USAGE };
  return commands[command](...args.map(arg => arg.trim()));
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE };
