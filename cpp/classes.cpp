#include <bits/stdc++.h>
using namespace std;

class Parent
{
public:
    string Parentname;
    int contactno;

    // Empty default constructor
    Parent()
    {
        Parentname = "";
        contactno = 0;
    }

    // parameterized constructor
    Parent(string Parentname, int contactno)
    {
        this->Parentname = Parentname;
        this->contactno = contactno;
    }

    void diplay()
    {
        cout << Parentname << " " << contactno << endl;
    }
};
class Student : public Parent
{
public:
    int rollno;
    string name;

    // constructor called
    Student(string name, int rollno, string Parentname, int contactno) : Parent(Parentname, contactno)
    {
        this->rollno = rollno;
        this->name = name;
    }

    //     Student(string name, int rollno) : Parent("Unknown", 0) {
    //     this->rollno = rollno;
    //     this->name = name;
    // }

    void Display()
    {
        cout << name << " " << rollno << endl;
    }

    ~Student()
    {
        cout << "destructor called";
    }
};

int main()
{
    // Student s1("rahul", 233, "mr.sharma", 334902333);
    // s1.Display();

    Student *obj1 = new Student("rahul", 233, "mr.sharma", 334902333);
    obj1->Display();
    // delete obj1;
    return 0;
}