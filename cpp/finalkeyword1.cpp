#include <iostream>
using namespace std;

// =====================================================================
// CASE 1: Using `final` on a Virtual Function
// =====================================================================
// Rule: `final` locks a virtual function so NO class inheriting from it
//       can override it further down the hierarchy.

class Parent {
public:
    // Base virtual function (starts the polymorphic chain)
    virtual void display() {
        cout << "inside parent" << endl;
    }

    virtual ~Parent() = default;
};

class Child : public Parent {
public:
    // --- Option A: Without `final` ---
    // Child overrides Parent::display(), AND allows GrandChild to override it too.
    // void display() override {
    //     cout << "inside Child" << endl;
    // }

    // --- Option B: With `final` (ACTIVE) ---
    // Child overrides Parent::display(), AND locks it with `final`.
    // Any class inheriting from Child is now BLOCKED from overriding display().
    void display() override final {
        cout << "inside Child" << endl;
    }
};

// IMPORTANT: Must inherit from `Child` (not `Parent`) for Child's `final` lock to apply!
class GrandChild : public Child {
public:
    // COMPILER ERROR if uncommented!
    // Error: overriding final function 'virtual void Child::display()'
    // void display() override {
    //     cout << "inside GrandChild" << endl;
    // }
};




int main() {
    // Pointing a Parent* pointer to a GrandChild object in heap memory
    Parent *p1 = new GrandChild();

    // Because GrandChild could NOT override display(), it inherits Child's locked version!
    p1->display();  // Output: inside Child

    delete p1;      // Free heap memory
    return 0;
}

/*
=====================================================================
QUICK REVISION SUMMARY: `final` KEYWORD (C++11)
=====================================================================
1. On a Virtual Function:
   Syntax:  void display() override final { ... }
   Effect:  Allows this class to override the base function, but locks it
            so any further derived classes cannot override it.
   Note:    Can ONLY be used on virtual functions.

2. On a Class (Case 2):
   Syntax:  class Child final : public Parent { ... };
   Effect:  Locks the entire class so NO other class can inherit from it.
=====================================================================
*/
