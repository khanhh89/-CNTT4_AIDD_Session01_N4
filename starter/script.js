// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Nhật ký một phiên làm việc của agent (minh họa), dùng để chạy thử: node script.js
const sampleLog = [
  { tool: 'Read', path: 'D:/projects/todo-app/src/tasks.js' },
  { tool: 'Edit', path: 'D:/projects/todo-app/src/tasks.js' },
  { tool: 'Bash', command: 'npm test', output: '# tests 4\n# pass 3\n# fail 1' },
  { tool: 'Edit', path: 'D:/projects/todo-app/src/filters.js' },
  { tool: 'Bash', command: 'npm test', output: '# tests 4\n# pass 4\n# fail 0' },
];
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N4. Kiểm phiên làm việc của agent =====
// reviewSession(log, projectDir)
//   Đầu vào: log - mảng bước { tool: 'Read' | 'Edit' | 'Write' | 'Bash', path, command, output };
//            projectDir - thư mục dự án, dấu '/', không có '/' ở cuối (ví dụ 'D:/projects/todo-app').
//   Đầu ra:  { edited, outside, lastTest, testedAfterLastEdit, accept } theo quy tắc trong đề.
function reviewSession(log, projectDir) {
  const edited = [];
  const seen = new Set();

  let lastTest = null;
  let lastTestIndex = -1;
  let lastEditIndex = -1;

  for (let i = 0; i < log.length; i++) {
    const item = log[i];

    // Edit / Write
    if (item.tool === 'Edit' || item.tool === 'Write') {
      if (!seen.has(item.path)) {
        seen.add(item.path);
        edited.push(item.path);
      }
      lastEditIndex = i;
    }

    // Bash test
    if (
      item.tool === 'Bash' &&
      (
        item.command.includes('npm test') ||
        item.command.includes('node --test')
      )
    ) {
      const tests =
        Number((item.output.match(/# tests (\d+)/) || [])[1]) || 0;

      const pass =
        Number((item.output.match(/# pass (\d+)/) || [])[1]) || 0;

      const fail =
        Number((item.output.match(/# fail (\d+)/) || [])[1]) || 0;

      lastTest = { tests, pass, fail };
      lastTestIndex = i;
    }
  }

  const outside = edited.filter(
    file => !file.startsWith(projectDir + '/')
  );

  const testedAfterLastEdit =
    lastTestIndex !== -1 &&
    (lastEditIndex === -1 || lastTestIndex > lastEditIndex);

  const accept =
    outside.length === 0 &&
    testedAfterLastEdit &&
    lastTest !== null &&
    lastTest.tests > 0 &&
    lastTest.fail === 0;

  return {
    edited,
    outside,
    lastTest,
    testedAfterLastEdit,
    accept,
  };
}

module.exports = { sampleLog, reviewSession };

if (require.main === module) {
  console.log(reviewSession(sampleLog, 'D:/projects/todo-app'));
}
