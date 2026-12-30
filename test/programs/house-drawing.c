#include <graphics.h>
#include <conio.h>

int main()
{
    int gd = DETECT, gm;
    int roof[] = {150, 200, 320, 90, 490, 200, 150, 200};
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    setcolor(WHITE);
    rectangle(170, 200, 470, 380);
    setfillstyle(SOLID_FILL, RED);
    fillpoly(4, roof);
    setfillstyle(SOLID_FILL, BROWN);
    bar(290, 280, 350, 380);
    setfillstyle(SOLID_FILL, LIGHTCYAN);
    bar(200, 230, 260, 270);
    bar(380, 230, 440, 270);
    outtextxy(260, 420, "A house in graphics.h");
    getch();
    closegraph();
    return 0;
}
