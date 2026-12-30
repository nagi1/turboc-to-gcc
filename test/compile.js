"use strict";
/* Converts every program in test/programs and compiles the result.
 *   node test/compile.js any gcc g++
 *   node test/compile.js windows x86_64-w64-mingw32-gcc x86_64-w64-mingw32-g++ */
const fs = require("fs"), os = require("os"), path = require("path");
const { spawnSync } = require("child_process");
const convert = require("../index.js");
const [target = "any", cc = "gcc", cxx = "g++"] = process.argv.slice(2);
const dir = path.join(__dirname, "programs"), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "turboc-"));
// what the converter says it cannot replace
const cannot = target === "any" ? /graphics\.h|no standard|not standard C\. Write|PC speaker/ : /graphics\.h|Turbo C only and has no|PC speaker/;
let ok = 0, flagged = [], failed = [];
for (const file of fs.readdirSync(dir).sort()) {
  const r = convert(fs.readFileSync(path.join(dir, file), "latin1"), { target });
  if (r.notes.some((n) => cannot.test(n.text))) { flagged.push(file); continue; }
  const src = path.join(tmp, file.replace(/\.\w+$/, r.cpp ? ".cpp" : ".c"));
  fs.writeFileSync(src, r.code, "latin1");
  const run = spawnSync(r.cpp ? cxx : cc, [src, "-o", path.join(tmp, "a.out"), "-lm"], { encoding: "utf8" });
  if (run.status === 0) ok++;
  else failed.push(`${file}\n${run.error || run.stderr}`);
}
fs.rmSync(tmp, { recursive: true });
console.log(`${target}: ${ok} compiled, ${flagged.length} flagged as Turbo C only (${flagged.join(", ")}), ${failed.length} failed`);
if (failed.length) { console.error(failed.join("\n")); process.exit(1); }
