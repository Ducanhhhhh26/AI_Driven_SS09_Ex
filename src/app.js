// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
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

const commands = { books };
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
