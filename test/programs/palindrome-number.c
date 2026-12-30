#include <stdio.h>
#include <conio.h>

int main()
{
    int n, t, rev = 0;
    clrscr();
    printf("Enter a number: ");
    scanf("%d", &n);
    t = n;
    while (t > 0) {
        rev = rev * 10 + t % 10;
        t = t / 10;
    }
    if (rev == n) printf("%d is a palindrome", n);
    else printf("%d is not a palindrome", n);
    getch();
    return 0;
}
