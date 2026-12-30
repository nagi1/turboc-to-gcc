#include <graphics.h>
#include <conio.h>
#include <math.h>

int main()
{
    int gd = DETECT, gm, i;
    float x, y, dx, dy, steps;
    int x1 = 100, y1 = 100, x2 = 500, y2 = 350;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    dx = x2 - x1;
    dy = y2 - y1;
    steps = fabs(dx) > fabs(dy) ? fabs(dx) : fabs(dy);
    x = x1;
    y = y1;
    for (i = 0; i <= steps; i++) {
        putpixel((int)(x + 0.5), (int)(y + 0.5), WHITE);
        x += dx / steps;
        y += dy / steps;
    }
    outtextxy(100, 380, "DDA line from (100,100) to (500,350)");
    getch();
    closegraph();
    return 0;
}
