#include <iostream>
#include <string>
using namespace std;

class Login {
    int pass;              // Implicitly PRIVATE: only Login can access

protected:
    int total = 45;        // PROTECTED: Login + child classes (Admin) can access

public:
    string name;           // PUBLIC: Login + child classes + main() can access

    Login(int pass, string name) {
        this->pass = pass;
        this->name = name;
    }

    // Public getter/setter pattern to safely expose private/protected data to main()
    int getTotal() const {
        return total;
    }

    void setTotal(int newTotal) {
        if (newTotal >= 0) { // Validation guard
            total = newTotal;
        }
    }

    void display() {
        cout << "Name: " << name << ", Pass: " << pass << ", Total: " << total << endl;
    }
};

// Child class inheriting from Login
class Admin : public Login {
public:
    Admin(int pass, string name) : Login(pass, name) {}

    void boostTotal() {
        total = 666;       // ✅ Allowed: Admin can read and modify 'protected' total
        name = "AdminNav"; // ✅ Allowed: Admin can access 'public' name
        // pass = 999;     // ❌ Error: Admin CANNOT access 'private' pass
    }
};

int main() {
    Login obj1(123, "nav");

    // 1. PUBLIC access in main()
    cout << obj1.name << endl;   // ✅ Prints: nav
    obj1.name = "rrr";           // ✅ Allowed

    // 2. PROTECTED access in main()
    // cout << obj1.total;       // ❌ Error: main() is outside the class hierarchy
    // obj1.total = 666;         // ❌ Error: cannot modify directly from main()
    obj1.setTotal(666);          // ✅ Allowed via public setter
    cout << obj1.getTotal() << endl; // ✅ Prints: 666

    // 3. PRIVATE access in main()
    // cout << obj1.pass;        // ❌ Error: strictly private to Login

    // 4. CHILD CLASS modifying protected member
    Admin adminObj(999, "nav");
    adminObj.boostTotal();       // ✅ Child class updates 'total' to 666 internally
    adminObj.display();          // ✅ Prints: Name: AdminNav, Pass: 999, Total: 666

    return 0;
}
