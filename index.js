/* turboc-to-gcc: turns Turbo C / Turbo C++ source into code a modern compiler accepts.
 * MIT licence. Used by https://turboc.io/tools/turbo-c-to-gcc/ */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.turbocToGcc = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var HEADERS = "stdio|conio|dos|alloc|process|graphics|iostream|fstream|iomanip|strstrea";
  var INCLUDES = /^(?:[ \t]*#[ \t]*include[^\n]*\n)+/m;

  // Strings, characters and comments are set aside, so a rule never edits text inside them.
  function mask(src) {
    var kept = [];
    var text = src.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/g, function (m) {
      kept.push(m);
      return "\u0001" + (kept.length - 1) + "\u0002" + m.replace(/[^\n]/g, "");   // keep the line count
    });
    return { text: text, kept: kept };
  }
  function unmask(text, kept) {
    return text.replace(/\u0001(\d+)\u0002\n*/g, function (all, n) {
      var lines = kept[n].split("\n").length - 1, after = all.slice(all.indexOf("\u0002") + 1);
      return kept[n] + after.slice(lines);
    });
  }
  function include(name) { return new RegExp("#[ \\t]*include[ \\t]*<[ \\t]*" + name.replace(".", "\\.") + "[ \\t]*>"); }
  function call(name) { return new RegExp("\\b" + name + "\\s*\\("); }
  function every(re) { return new RegExp(re.source, "g"); }

  /**
   * @param {string} source Turbo C or Turbo C++ code
   * @param {{target?: "windows"|"any"}} [options] windows: MinGW, Dev-C++, Code::Blocks. any: standard C and C++ only.
   * @returns {{code: string, notes: {line: number, text: string}[], cpp: boolean}}
   */
  return function convert(source, options) {
    var win = !options || options.target !== "any";
    var src = String(source).replace(/\r\n?/g, "\n")
      .replace(new RegExp('(#[ \\t]*include[ \\t]*)"[ \\t]*((?:' + HEADERS + ')\\.h)[ \\t]*"', "gi"), "$1<$2>")
      .replace(/(#[ \t]*include[ \t]*<[^>\n]*>)/g, function (m) { return m.toLowerCase(); });
    var masked = mask(src), original = masked.text, out = original, notes = [], need = {};
    function lineOf(re) { var m = re.exec(original); return m ? original.slice(0, m.index).split("\n").length : 0; }
    function note(re, text) { notes.push({ line: lineOf(re), text: text }); }
    function has(re) { return re.test(out); }
    function dropInclude(name) {
      out = out.replace(new RegExp("[ \\t]*" + include(name).source + "[ \\t]*\\n?"), "");
    }
    var cpp = /#[ \t]*include[ \t]*<[ \t]*(iostream|fstream|iomanip|strstrea)(\.h)?[ \t]*>|\bcout\b|\bcin\b|\bclass\s+\w+/.test(out);

    ["iostream", "fstream", "iomanip", "strstrea"].forEach(function (h) {
      var re = include(h + ".h"), now = h === "strstrea" ? "sstream" : h;
      if (!has(re)) return;
      out = out.replace(re, "#include <" + now + ">");
      need.std = true;
      note(re, "<" + h + ".h> is pre-standard C++. Modern compilers use <" + now + "> and the std namespace." +
        (h === "strstrea" ? " The class names changed too: use istringstream and ostringstream." : ""));
    });

    var voidMain = /\bvoid\s+main\s*\(\s*(void)?\s*\)/, bareMain = /^([ \t]*)main\s*\(\s*(void)?\s*\)/m;
    if (has(voidMain)) {
      out = out.replace(voidMain, "int main()");
      note(voidMain, "void main() is not allowed in C++ and is non-standard in C. Changed to int main(), which returns 0.");
      need.ret = true;
    } else if (has(bareMain)) {
      out = out.replace(bareMain, "$1int main()");
      note(bareMain, "main() without a type is an error in C99 and later. Changed to int main().");
      need.ret = true;
    }

    var clr = /\bclrscr\s*\(\s*\)\s*;/;
    if (has(clr)) {
      if (win) {
        out = out.replace(every(clr), 'system("cls");');
        need.stdlib = true;
        note(clr, 'clrscr() does not exist in GCC. Replaced with system("cls"), which clears the console on Windows.');
      } else {
        out = out.replace(/^[ \t]*\bclrscr\s*\(\s*\)\s*;[ \t]*\n/gm, "").replace(every(clr), "");
        note(clr, "clrscr() does not exist outside Turbo C. Removed.");
      }
    }
    ["getch", "getche", "kbhit"].forEach(function (f) {
      var re = call(f);
      if (!has(re)) return;
      if (win) {
        out = out.replace(every(re), "_" + f + "(");
        need.conio = true;
        note(re, f + "() is spelled _" + f + "() in the Windows conio.h of MinGW and Visual C++.");
      } else if (f === "kbhit") {
        need.keepConio = true;
        note(re, "kbhit() has no standard replacement. Rewrite the loop to read input, or keep this program on Turbo C++.");
      } else {
        out = out.replace(new RegExp("\\b" + f + "\\s*\\(\\s*\\)", "g"), "getchar()");
        need.stdio = true;
        note(re, f + "() replaced with getchar(), which waits for Enter instead of a single key.");
      }
    });
    ["gotoxy", "textcolor", "textbackground", "wherex", "wherey", "clreol", "delline", "window"].forEach(function (f) {
      if (!has(call(f))) return;
      need.keepConio = true;
      note(call(f), f + "() is Turbo C only and has no standard replacement. Remove it or keep this program on Turbo C++.");
    });
    if (has(call("cprintf"))) {
      out = out.replace(every(call("cprintf")), "printf(");
      need.stdio = true;
      note(call("cprintf"), "cprintf() replaced with printf(). Colours set by textcolor() are lost.");
    }
    var cputs = /\bcputs\s*\(([^;]*)\)\s*;/;
    if (has(cputs)) {
      out = out.replace(every(cputs), "fputs($1, stdout);");
      need.stdio = true;
      note(cputs, "cputs(s) replaced with fputs(s, stdout).");
    }
    if (has(include("conio.h")) && !need.conio && !need.keepConio) {
      dropInclude("conio.h");
      note(include("conio.h"), "conio.h is not part of standard C and nothing here needs it now. Removed.");
    }

    if (has(call("delay"))) {
      if (win) {
        out = out.replace(every(call("delay")), "Sleep(");
        need.windows = true;
        note(call("delay"), "delay(ms) from dos.h is Sleep(ms) from windows.h on Windows.");
      } else note(call("delay"), "delay() from dos.h has no standard C replacement. Use usleep() on Linux, or remove it.");
    }
    if (has(/\b(sound|nosound)\s*\(/)) note(/\b(sound|nosound)\s*\(/, "sound() and nosound() drive the PC speaker and only work in DOS.");
    if (has(include("dos.h")) && !has(/\b(int86|intdos|outportb|inportb|sound|getdate|gettime)\b/)) {
      dropInclude("dos.h");
      note(include("dos.h"), "dos.h removed: modern compilers do not have it.");
    }
    if (has(include("alloc.h"))) {
      dropInclude("alloc.h");
      need.stdlib = true;
      note(include("alloc.h"), "alloc.h is Borland's. malloc() and free() are in stdlib.h.");
    }
    if (!win && has(include("process.h"))) {
      dropInclude("process.h");
      need.stdlib = true;
      note(include("process.h"), "process.h is DOS and Windows only. exit() is in stdlib.h.");
    }

    var randomize = /\brandomize\s*\(\s*\)/, random = /\brandom\s*\(([^()]*)\)/;
    if (has(randomize)) {
      out = out.replace(every(randomize), "srand((unsigned) time(NULL))");
      need.stdlib = need.time = true;
      note(randomize, "randomize() is Turbo C only. Replaced with srand(time(NULL)).");
    }
    if (has(random)) {
      out = out.replace(every(random), "(rand() % ($1))");
      need.stdlib = true;
      note(random, "random(n) is Turbo C only. Replaced with rand() % n.");
    }

    if (has(call("strrev"))) {
      if (win) out = out.replace(every(call("strrev")), "_strrev(");
      note(call("strrev"), win ? "strrev() is spelled _strrev() in MinGW and Visual C++."
        : "strrev() is not standard C. Write a small loop that swaps characters from both ends.");
    }
    var gets = /\bgets\s*\(\s*(\w+)\s*\)/;
    if (has(gets)) {
      out = out.replace(every(gets), "fgets($1, sizeof $1, stdin)");
      need.stdio = true;
      note(gets, "gets() was removed in C11. Replaced with fgets(), which keeps the newline at the end. If the variable is a pointer and not an array, put the real buffer size in place of sizeof.");
    }
    var far = /\b(far|near|huge)\b(?=\s*\*)/;
    if (has(far)) {
      out = out.replace(/\b(far|near|huge)\b\s*(?=\*)/g, "");
      note(far, "far, near and huge are 16-bit DOS pointer keywords. Removed.");
    }
    if (has(include("graphics.h"))) note(include("graphics.h"), "graphics.h is Borland's BGI library and GCC does not have it. Run this program on Turbo C++, or in a browser at https://turboc.io/graphics-h-online-compiler/.");

    function addHeader(c, cxx) {
      var name = cpp && cxx ? cxx : c;
      if (has(include(c)) || (cxx && has(include(cxx)))) return;
      var m = INCLUDES.exec(out), at = m ? m.index + m[0].length : 0;
      out = out.slice(0, at) + "#include <" + name + ">\n" + out.slice(at);
    }
    if (need.stdio) addHeader("stdio.h", "cstdio");
    if (need.stdlib) addHeader("stdlib.h", "cstdlib");
    if (need.time) addHeader("time.h", "ctime");
    if (need.windows) addHeader("windows.h");
    if (need.conio) addHeader("conio.h");
    if (need.std && !has(/using\s+namespace\s+std\s*;/)) {
      var inc = INCLUDES.exec(out), end = inc ? inc.index + inc[0].length : 0;
      out = out.slice(0, end) + "using namespace std;\n" + out.slice(end);
    }

    if (need.ret) {
      var start = out.search(/\bint\s+main\s*\(\s*\)/), open = out.indexOf("{", start), depth = 0, i;
      for (i = open; open >= 0 && i < out.length; i++) {
        if (out[i] === "{") depth++;
        else if (out[i] === "}" && --depth === 0) break;
      }
      if (open >= 0 && i < out.length) {
        var body = out.slice(open, i);
        // a bare "return;" in what is now int main() has to return a value
        body = body.replace(/\breturn\s*;/g, "return 0;");
        if (!/\breturn\b[^;{}]*;\s*$/.test(body)) {
          var indent = (/\n([ \t]+)\S/.exec(body) || [0, "    "])[1];
          body = body.replace(/\s*$/, "") + "\n" + indent + "return 0;\n";
        }
        out = out.slice(0, open) + body + out.slice(i);
      }
    }
    notes.sort(function (a, b) { return a.line - b.line; });
    return { code: unmask(out, masked.kept), notes: notes, cpp: cpp };
  };
});
