#include <iostream.h>
#include <conio.h>

class Complex {
    float re, im;
public:
    Complex(float r = 0, float i = 0) { re = r; im = i; }
    Complex operator+(Complex c) { return Complex(re + c.re, im + c.im); }
    void show() { cout << re << " + " << im << "i\n"; }
};

int main()
{
    Complex a(2, 3), b(1.5, 4), c;
    clrscr();
    c = a + b;
    c.show();
    getch();
    return 0;
}
