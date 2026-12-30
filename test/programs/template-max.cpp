#include <iostream.h>
#include <conio.h>

template <class T>
T bigger(T a, T b)
{
    return a > b ? a : b;
}

int main()
{
    clrscr();
    cout << bigger(3, 9) << " " << bigger(2.5, 1.5);
    getch();
    return 0;
}
