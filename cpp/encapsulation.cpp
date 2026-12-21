#include <bits/stdc++.h>
using namespace std;

class Bank {
private:
    int amount;
    string pass;
    string name;
    string IFSC;
    int accno;

public:
    Bank(int amount, string pass, string name, string IFSC, int accno) {
        this->amount = amount;
        this->pass = pass;
        this->name = name;
        this->IFSC = IFSC;
        this->accno = accno;
    }

    // Getter (marked const since it only reads data)
    string getpass() const {
        return pass;
    }

    // Setter (void return type + validation rule)
    void setpass(string pass) {
        if (pass.length() >= 5) {
            this->pass = pass;
        } else {
            cout << "Password must be at least 5 characters!" << endl;
        }
    }
};


int main()
{
    Bank b1(500, "ddd23", "nam", "STU@@#34", 203939393);
    // b1.display();
    // b1.checkbal();
    cout << b1.getpass() << endl;
    b1.setpass("1234f");
    cout << b1.getpass();
    return 0;
}