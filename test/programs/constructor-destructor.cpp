#include <iostream.h>
#include <conio.h>

class Box {
    int side;
public:
    Box(int s) { side = s; cout << "Box of side " << s << " made\n"; }
    ~Box() { cout << "Box of side " << side << " destroyed\n"; }
    int volume() { return side * side * side; }
};

int main()
{
    clrscr();
    {
        Box b(3);
        cout << "Volume = " << b.volume() << "\n";
    }
    getch();
    return 0;
}
