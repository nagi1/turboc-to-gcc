#include <stdio.h>
#include <stdlib.h>
#include <conio.h>

struct node {
    int data;
    struct node *next;
};

int main()
{
    struct node *head = NULL, *p;
    int i;
    clrscr();
    for (i = 5; i >= 1; i--) {
        p = (struct node *) malloc(sizeof(struct node));
        p->data = i * 10;
        p->next = head;
        head = p;
    }
    for (p = head; p != NULL; p = p->next)
        printf("%d -> ", p->data);
    printf("NULL");
    getch();
    return 0;
}
