#include <iostream.h>
#include <conio.h>

class Animal {
public:
    virtual void speak() { cout << "...\n"; }
};
class Dog : public Animal {
public:
    void speak() { cout << "Woof\n"; }
};
class Cat : public Animal {
public:
    void speak() { cout << "Meow\n"; }
};

int main()
{
    Animal *list[2];
    Dog d;
    Cat c;
    clrscr();
    list[0] = &d;
    list[1] = &c;
    list[0]->speak();
    list[1]->speak();
    getch();
    return 0;
}
