#include <stdio.h>
#include <conio.h>

void swap(int *x, int *y)
{
    int t = *x;
    *x = *y;
    *y = t;
}

int main()
{
    int a = 10, b = 20;
    clrscr();
    printf("Before: a = %d, b = %d\n", a, b);
    swap(&a, &b);
    printf("After:  a = %d, b = %d", a, b);
    getch();
    return 0;
}
