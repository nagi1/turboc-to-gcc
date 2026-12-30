#include <stdio.h>
#include <conio.h>

int main()
{
    FILE *fp;
    char line[80];
    clrscr();
    fp = fopen("NOTES.TXT", "w");
    fprintf(fp, "Saved by Turbo C++\n");
    fclose(fp);
    fp = fopen("NOTES.TXT", "r");
    fgets(line, 80, fp);
    fclose(fp);
    printf("Read back: %s", line);
    getch();
    return 0;
}
