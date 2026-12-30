#include <stdio.h>
#include <conio.h>

int main()
{
    int n, t, d, sum = 0;
    clrscr();
    printf("Enter a 3-digit number: ");
    scanf("%d", &n);
    t = n;
    while (t > 0) {
        d = t % 10;
        sum = sum + d * d * d;
        t = t / 10;
    }
    if (sum == n) printf("%d is an Armstrong number", n);
    else printf("%d is not an Armstrong number", n);
    getch();
    return 0;
}
