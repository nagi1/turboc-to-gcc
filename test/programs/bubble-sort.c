#include <stdio.h>
#include <conio.h>

int main()
{
    int a[10] = {64, 25, 12, 22, 11, 90, 3, 47, 8, 30};
    int i, j, t, n = 10;
    clrscr();
    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
    printf("Sorted: ");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    getch();
    return 0;
}
