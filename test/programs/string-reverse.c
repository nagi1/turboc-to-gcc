#include <stdio.h>
#include <string.h>
#include <conio.h>

int main()
{
    char s[50];
    clrscr();
    printf("Enter a word: ");
    gets(s);
    strrev(s);
    printf("Reversed: %s", s);
    getch();
    return 0;
}
