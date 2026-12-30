"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const convert = require("../index.js");
const any = (s) => convert(s, { target: "any" });
const win = (s) => convert(s, { target: "windows" });

test("void main becomes int main and returns 0", () => {
  assert.equal(any("#include <stdio.h>\nvoid main()\n{\n    printf(\"hi\");\n}\n").code,
    "#include <stdio.h>\nint main()\n{\n    printf(\"hi\");\n    return 0;\n}\n");
});
test("main() without a type gets one, and a bare return gets a value", () => {
  const code = any("main()\n{\n  if (1) return;\n}\n").code;
  assert.match(code, /^int main\(\)/);
  assert.match(code, /return 0;\n\s*return 0;|if \(1\) return 0;/);
});
test("a call to main() inside a function is left alone", () => {
  assert.match(any("int main()\n{\n  int x = 1; main();\n  return 0;\n}\n").code, /x = 1; main\(\);/);
});
test("text in strings and comments is never changed", () => {
  const s = '#include <stdio.h>\nint main()\n{\n  /* far getch( ) */\n  printf("How far? near, huge clrscr(); gets(s)"); // void main()\n  return 0;\n}\n';
  for (const r of [any(s), win(s)]) { assert.equal(r.code, s); assert.deepEqual(r.notes, []); }
});
test("far, near and huge go only when they qualify a pointer", () => {
  assert.equal(any("char far *p; int near = 1, huge;").code, "char *p; int near = 1, huge;");
});
test("notes carry the line numbers of the original file", () => {
  const r = any("#include <stdio.h>\n#include <conio.h>\n/* two\n   lines */\nvoid main()\n{\n  clrscr();\n  getch();\n}\n");
  assert.deepEqual(r.notes.map((n) => n.line), [2, 5, 7, 8]);
});
test("Windows keeps conio.h and renames its functions", () => {
  const r = win('#include <conio.h>\nvoid main()\n{\n  clrscr();\n  getch();\n}\n');
  assert.match(r.code, /#include <conio\.h>/);
  assert.match(r.code, /system\("cls"\);/);
  assert.match(r.code, /_getch\(\)/);
  assert.match(r.code, /#include <stdlib\.h>/);
});
test("C++ headers lose .h and get the std namespace", () => {
  const r = any("#include <iostream.h>\nvoid main()\n{\n  cout << 1;\n}\n");
  assert.ok(r.cpp);
  assert.match(r.code, /^#include <iostream>\nusing namespace std;\n/);
});
test("quoted and upper-case Borland headers are recognised", () => {
  assert.doesNotMatch(any('#include "CONIO.H"\nint main() { return 0; }\n').code, /conio/i);
});
test("text the converter cannot fix is reported, not removed", () => {
  const r = any("#include <conio.h>\nint main() { gotoxy(1, 2); return 0; }\n");
  assert.match(r.code, /gotoxy\(1, 2\)/);
  assert.match(r.notes[0].text, /no standard replacement/);
});
test("Windows line endings are accepted", () => {
  assert.equal(any("int x;\r\nint y;\r\n").code, "int x;\nint y;\n");
});
