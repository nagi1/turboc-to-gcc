#include <graphics.h>
#include <conio.h>
#include <dos.h>

int main()
{
    int gd = DETECT, gm, x = 320, y = 100, dy = 6, maxy;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    maxy = getmaxy() - 30;
    while (!kbhit()) {
        setcolor(LIGHTRED);
        setfillstyle(SOLID_FILL, LIGHTRED);
        fillellipse(x, y, 25, 25);
        delay(15);
        setcolor(BLACK);
        setfillstyle(SOLID_FILL, BLACK);
        fillellipse(x, y, 25, 25);
        y += dy;
        if (y > maxy || y < 30) dy = -dy;
    }
    getch();
    closegraph();
    return 0;
}
