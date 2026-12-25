#include <iostream>
using namespace std;

class Parent {
public:
    virtual void display() {
        cout << "parent called" << endl;
    }

    // Virtual destructor ensures proper cleanup when deleting via Parent*
    virtual ~Parent() = default;
};

class Child : public Parent {
public:
    // =========================================================
    // CASE 1: Without 'override' + Exact Spelling
    // =========================================================
    // Works and overrides Parent::display(), but has NO safety check.
    // Output: child called
    // void display() {
    //     cout << "child called" << endl;
    // }


    // =========================================================
    // CASE 2: Without 'override' + Typo ('dispplay') -> SILENT BUG!
    // =========================================================
    // No compiler error! C++ treats dispplay() as a brand-new function
    // in Child, so p2->display() silently calls Parent::display() instead.
    // Output: parent called
    // void dispplay() {
    //     cout << "child called" << endl;
    // }


    // =========================================================
    // CASE 3: With 'override' + Typo ('dispplay') -> COMPILER ERROR!
    // =========================================================
    // 'override' catches the typo immediately at compile time:
    // Error: 'dispplay' marked 'override', but does not override any base member.
    // void dispplay() override {
    //     cout << "child called" << endl;
    // }


    // =========================================================
    // CASE 4: With 'override' + Exact Spelling (BEST PRACTICE)
    // =========================================================
    // Safely overrides Parent::display() and protects against typos or
    // parameter mismatches.
    // Output: child called
    void display() override {
        cout << "child called" << endl;
    }
};

int main() {
    // Base pointer pointing to a Derived (Child) object on the heap
    Parent *p2 = new Child();

    // Active Case 4 -> prints "child called"
    // (If you uncomment Case 2 instead, this will print "parent called")
    p2->display();

    delete p2;  // Free heap memory
    return 0;
}
