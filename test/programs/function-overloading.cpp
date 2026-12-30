#include <iostream.h>
#include <conio.h>

int area(int s) { return s * s; }
int area(int l, int b) { return l * b; }
float area(float r) { return 3.14159 * r * r; }

int main()
{
    clrscr();
    cout << "Square: " << area(4) << "\n";
    cout << "Rectangle: " << area(4, 6) << "\n";
    cout << "Circle: " << area(2.0f) << "\n";
    getch();
    return 0;
}
