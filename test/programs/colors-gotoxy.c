#include <conio.h>

int main()
{
    int c;
    textbackground(BLUE);
    clrscr();
    for (c = 1; c < 16; c++) {
        gotoxy(10, c + 3);
        textcolor(c);
        cprintf("Colour number %d", c);
    }
    gotoxy(10, 21);
    textcolor(WHITE);
    cprintf("Press any key...");
    getch();
    return 0;
}
