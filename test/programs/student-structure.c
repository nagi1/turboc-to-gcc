#include <stdio.h>
#include <conio.h>

struct student {
    int roll;
    char name[20];
    float marks;
};

int main()
{
    struct student s[3] = {{1, "Asha", 88.5}, {2, "Ravi", 76.0}, {3, "Meera", 91.25}};
    int i;
    clrscr();
    printf("Roll  Name     Marks\n");
    for (i = 0; i < 3; i++)
        printf("%-5d %-8s %.2f\n", s[i].roll, s[i].name, s[i].marks);
    getch();
    return 0;
}
