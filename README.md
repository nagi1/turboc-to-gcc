# turboc-to-gcc

Converts Turbo C and Turbo C++ code into code that compiles in GCC, MinGW and Clang, and lists every line it changed and why.

Many colleges still teach C on Turbo C++, a DOS compiler from the early 1990s. Programs written for it use `conio.h`, `iostream.h` and `void main()`, and a modern compiler rejects them.

To try it without installing anything, use the [web version on turboc.io](https://turboc.io/tools/turbo-c-to-gcc/).

## Example

```c
#include <stdio.h>
#include <conio.h>

void main()
{
    char name[30];
    clrscr();
    printf("Enter your name: ");
    gets(name);
    printf("Hello, %s", name);
    getch();
}
```

With `--target any` this becomes:

```c
#include <stdio.h>

int main()
{
    char name[30];
    printf("Enter your name: ");
    fgets(name, sizeof name, stdin);
    printf("Hello, %s", name);
    getchar();
    return 0;
}
```

## Command line

It needs Node.js 18 or later and has no dependencies.

```sh
npx github:nagi1/turboc-to-gcc --target any old.c > new.c
```

The converted code goes to standard output and the list of changes to standard error.

| Target | For |
|---|---|
| `windows` (default) | MinGW, Dev-C++, Code::Blocks. Keeps `conio.h` and renames its functions to `_getch()`, `_kbhit()` and so on |
| `any` | Linux, macOS and online compilers. Uses standard C and C++ only |

## In JavaScript

```js
const convert = require("turboc-to-gcc");
const { code, notes, cpp } = convert(source, { target: "any" });
// notes: [{ line: 4, text: "void main() is not allowed in C++ ..." }]
```

`index.js` also works in a `<script>` tag, where the function is called `turbocToGcc`.

## What it changes

| Turbo C | Becomes |
|---|---|
| `void main()`, `main()` | `int main()` with `return 0;` |
| `<iostream.h>`, `<fstream.h>`, `<iomanip.h>` | `<iostream>`, `<fstream>`, `<iomanip>` and `using namespace std;` |
| `clrscr()` | `system("cls")` on Windows, removed elsewhere |
| `getch()`, `getche()` | `_getch()`, `_getche()` on Windows, `getchar()` elsewhere |
| `cprintf()`, `cputs()` | `printf()`, `fputs()` |
| `gets(s)` | `fgets(s, sizeof s, stdin)` |
| `randomize()`, `random(n)` | `srand(time(NULL))`, `rand() % n` |
| `delay(ms)` | `Sleep(ms)` on Windows |
| `<alloc.h>`, `<process.h>` | `<stdlib.h>` |
| `far`, `near`, `huge` pointers | Plain pointers |

Text inside strings and comments is left alone.

## What it can't change

- **`graphics.h`**: GCC has no BGI library. The converter flags these programs. You can run them unchanged in the [graphics.h online compiler](https://turboc.io/graphics-h-online-compiler/), which uses the original Turbo C++ 1.01.
- **`gotoxy()`, `textcolor()`, `kbhit()` and `sound()`** have no standard version. They are flagged with their line numbers.
- **16-bit `int`**: an `int` holds up to 32,767 in Turbo C++ and about 2 billion in GCC. A program that shows overflow gives a different answer after conversion.
- **`getch()` after `scanf()`**: `getchar()` reads the newline that `scanf()` left behind, so the program may not pause at the end.

It works with search rules, not a full C parser, so read the notes before you hand in the result.

## Tests

`npm test` runs the unit tests. `node test/compile.js any gcc g++` converts the 36 lab programs in `test/programs` and compiles every one that isn't flagged. GitHub Actions runs both, and repeats the compile test with MinGW.

## Licence

MIT
