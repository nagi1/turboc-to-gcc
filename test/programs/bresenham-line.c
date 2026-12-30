#include <graphics.h>
#include <conio.h>
#include <stdlib.h>

void bline(int x1, int y1, int x2, int y2)
{
    int dx = abs(x2 - x1), dy = abs(y2 - y1);
    int sx = x1 < x2 ? 1 : -1, sy = y1 < y2 ? 1 : -1;
    int err = dx - dy, e2;
    while (1) {
        putpixel(x1, y1, YELLOW);
        if (x1 == x2 && y1 == y2) break;
        e2 = 2 * err;
        if (e2 > -dy) { err -= dy; x1 += sx; }
        if (e2 < dx) { err += dx; y1 += sy; }
    }
}

int main()
{
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    bline(80, 400, 560, 80);
    outtextxy(80, 420, "Bresenham line");
    getch();
    closegraph();
    return 0;
}
