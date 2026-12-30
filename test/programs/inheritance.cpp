#include <iostream.h>
#include <conio.h>

class Shape {
protected:
    int w, h;
public:
    void set(int a, int b) { w = a; h = b; }
};

class Rect : public Shape {
public:
    int area() { return w * h; }
};

int main()
{
    Rect r;
    clrscr();
    r.set(4, 5);
    cout << "Area = " << r.area();
    getch();
    return 0;
}
