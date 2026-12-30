#include <stdio.h>
#include <conio.h>

int gcd(int a, int b)
{
    return b == 0 ? a : gcd(b, a % b);
}

int main()
{
    clrscr();
    printf("GCD of 48 and 36 = %d", gcd(48, 36));
    getch();
    return 0;
}
