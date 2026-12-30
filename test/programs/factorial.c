#include <stdio.h>
#include <conio.h>

int main()
{
    int n, i;
    long fact = 1;
    clrscr();
    printf("Enter a number: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++)
        fact = fact * i;
    printf("Factorial of %d = %ld", n, fact);
    getch();
    return 0;
}
