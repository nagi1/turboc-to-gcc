#!/usr/bin/env node
"use strict";
const fs = require("fs");
const convert = require("../index.js");
const help = `Usage: turboc-to-gcc [--target windows|any] [file]

Reads Turbo C or Turbo C++ code from the file (or standard input), writes the
converted code to standard output and the list of changes to standard error.

  --target windows   MinGW, Dev-C++, Code::Blocks (default)
  --target any       standard C and C++ only (Linux, macOS, online compilers)`;
const args = process.argv.slice(2);
let target = "windows", file = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "-h" || args[i] === "--help") { console.log(help); process.exit(0); }
  else if (args[i] === "--target") target = args[++i];
  else if (file === null && !args[i].startsWith("--")) file = args[i];
  else { console.error(help); process.exit(2); }
}
if (target !== "windows" && target !== "any") { console.error(help); process.exit(2); }
let source;
try { source = fs.readFileSync(file && file !== "-" ? file : 0, "latin1"); }
catch (e) { console.error(`turboc-to-gcc: ${e.message}`); process.exit(1); }
const result = convert(source, { target });
process.stdout.write(Buffer.from(result.code, "latin1"));
for (const n of result.notes) console.error(`line ${n.line}: ${n.text}`);
