#include <iostream.h>
#include <conio.h>

class Student {
    int roll;
    float marks;
public:
    void set(int r, float m) { roll = r; marks = m; }
    void show() { cout << "Roll " << roll << ": " << marks << " marks\n"; }
};

int main()
{
    Student a, b;
    clrscr();
    a.set(1, 88.5);
    b.set(2, 76);
    a.show();
    b.show();
    getch();
    return 0;
}
