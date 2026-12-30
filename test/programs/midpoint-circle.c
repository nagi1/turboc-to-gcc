#include <graphics.h>
#include <conio.h>

void plot8(int xc, int yc, int x, int y)
{
    putpixel(xc + x, yc + y, CYAN); putpixel(xc - x, yc + y, CYAN);
    putpixel(xc + x, yc - y, CYAN); putpixel(xc - x, yc - y, CYAN);
    putpixel(xc + y, yc + x, CYAN); putpixel(xc - y, yc + x, CYAN);
    putpixel(xc + y, yc - x, CYAN); putpixel(xc - y, yc - x, CYAN);
}

int main()
{
    int gd = DETECT, gm, x = 0, r = 120, y = r, p = 1 - r;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    while (x <= y) {
        plot8(320, 240, x, y);
        x++;
        if (p < 0) p += 2 * x + 1;
        else { y--; p += 2 * (x - y) + 1; }
    }
    outtextxy(250, 400, "Midpoint circle, r = 120");
    getch();
    closegraph();
    return 0;
}
