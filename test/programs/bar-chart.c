#include <graphics.h>
#include <conio.h>
#include <stdio.h>

int main()
{
    int gd = DETECT, gm, i;
    int marks[5] = {72, 85, 64, 91, 58};
    char label[8];
    initgraph(&gd, &gm, "C:\\TURBOC3\\BGI");
    line(80, 400, 560, 400);
    line(80, 400, 80, 60);
    for (i = 0; i < 5; i++) {
        setfillstyle(SOLID_FILL, i + 1);
        bar3d(110 + i * 90, 400 - marks[i] * 3, 160 + i * 90, 400, 8, 1);
        sprintf(label, "%d", marks[i]);
        outtextxy(125 + i * 90, 385 - marks[i] * 3, label);
    }
    outtextxy(200, 420, "Marks in five subjects");
    getch();
    closegraph();
    return 0;
}
