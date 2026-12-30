#include <stdio.h>
#include <conio.h>

int main()
{
    float a, b;
    char op;
    clrscr();
    printf("Enter a + b (for example 6 * 7): ");
    scanf("%f %c %f", &a, &op, &b);
    switch (op) {
        case '+': printf("= %.2f", a + b); break;
        case '-': printf("= %.2f", a - b); break;
        case '*': printf("= %.2f", a * b); break;
        case '/': if (b != 0) printf("= %.2f", a / b); else printf("Cannot divide by zero"); break;
        default: printf("Unknown operator");
    }
    getch();
    return 0;
}
