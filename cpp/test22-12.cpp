#include <bits/stdc++.h>
using namespace std;

class Employee
{
private:
    int ID;
    string name;
    int salary;

public:
    Employee(int ID, string name, int salary)
    {
        this->ID = ID;
        this->name = name;
        this->salary = salary;
        cout << "constructor is called" << endl;
    }

    void Salary(int salary)
    {
        int HRA = (salary % 100) * 20;
        int DA = (salary % 100) * 10;
        cout << "Total Salary :" << salary + HRA + DA << endl;
    }

    void display()
    {
        cout << "ID :" << ID << endl;
        cout << "Name :" << name << endl;
        Salary(salary);
    }

    ~Employee()
    {
        cout << "Obj destroyed" << endl;
    }
};

int totalobj(int *count, int ID, string name, int salary)
{

    Employee obj1(ID, name, salary);
    obj1.display();
    *count = *count + 1;
    cout << "No Of tym obj created :" << *count << endl;
    return *count;
}
int main()
{
    // 1 c
    // 2 b
    // 3 b
    // 4 c
    // 5 b
    // 6 a
    // 7 b
    // 8 b
    // 9 b
    // 10 d
    // 11 b
    // 12 c
    // 13 b
    // 14 d
    // 15 b
    // 16 b
    // 17 c
    // 18 b
    // 19 c
    // 20 c
    // 21 d
    // 22 c
    // 23 d
    // 24 d
    // 25 b
    int count = 0;
    totalobj(&count, 12, "name", 45000);
    totalobj(&count, 12, "name", 45000);
    totalobj(&count, 12, "name", 45000);
    totalobj(&count, 12, "name", 45000);
    totalobj(&count, 12, "name", 45000);

    return 0;
}