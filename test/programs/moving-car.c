#include <graphics.h>
#include <conio.h>
#include <dos.h>

void car(int x, int c)
{
    setcolor(c);
    rectangle(x, 300, x + 160, 340);
    rectangle(x + 30, 270, x + 120, 300);
    circle(x + 35, 350, 15);
    circle(x + 125, 350, 15);
}

int main()
{
    int gd = DETECT, gm, x;
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    line(0, 366, getmaxx(), 366);
    for (x = 0; x < getmaxx() - 160 && !kbhit(); x += 4) {
        car(x, WHITE);
        delay(20);
        car(x, BLACK);
    }
    car(x, WHITE);
    getch();
    closegraph();
    return 0;
}
