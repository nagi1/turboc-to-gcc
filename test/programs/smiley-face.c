#include <graphics.h>
#include <conio.h>

int main()
{
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    setcolor(YELLOW);
    circle(320, 240, 120);
    setfillstyle(SOLID_FILL, YELLOW);
    floodfill(320, 240, YELLOW);
    setcolor(BLACK);
    setfillstyle(SOLID_FILL, BLACK);
    fillellipse(275, 200, 12, 18);
    fillellipse(365, 200, 12, 18);
    arc(320, 250, 200, 340, 60);
    getch();
    closegraph();
    return 0;
}
