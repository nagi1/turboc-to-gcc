#include <fstream.h>
#include <iostream.h>
#include <conio.h>

int main()
{
    char word[30];
    clrscr();
    ofstream out("DATA.TXT");
    out << "Turbo";
    out.close();
    ifstream in("DATA.TXT");
    in >> word;
    in.close();
    cout << "Read back: " << word;
    getch();
    return 0;
}
