#include <stdio.h>
#include <conio.h>

int main()
{
    int a, b;
    clrscr();
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    printf("Sum = %d", a + b);
    getch();
    return 0;
}
