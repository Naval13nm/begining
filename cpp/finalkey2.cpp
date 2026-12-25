#include <iostream>
using namespace std;

// =====================================================================
// CASE 2: Using `final` on a Class
// =====================================================================
// Rule: Placing `final` right after the class name locks the ENTIRE class.
//       No other class can inherit from it at all.

class Parent {
public:
    virtual void display() {
        cout << "inside parent" << endl;
    }

    virtual ~Parent() = default;
};

// `final` goes right after the class name (before `: public Parent`)
// Note: Even though `Child` is `final`, it can still inherit from `Parent`
//       and override `Parent`'s virtual functions!
class Child final : public Parent {
public:
    void display() override {
        cout << "inside Child" << endl;
    }
};

// COMPILER ERROR if uncommented!
// Error: cannot derive from 'final' base 'Child' in derived type 'GrandChild'
// class GrandChild : public Child {
// public:
//     void display() override {
//         cout << "inside GrandChild" << endl;
//     }
// };

int main() {
    // You can still create objects of a `final` class normally (on stack or heap)
    Parent *p1 = new Child();
    p1->display();  // Output: inside Child

    delete p1;      // Free heap memory
    return 0;
}

/*
=====================================================================
CASE 1 vs. CASE 2 QUICK COMPARISON
=====================================================================
1. Function `final` -> `void display() override final`
   - Inheritance allowed?  YES (`GrandChild : public Child` works)
   - Overriding allowed?   NO  (`GrandChild` cannot override `display()`)

2. Class `final`    -> `class Child final : public Parent`
   - Inheritance allowed?  NO  (`GrandChild : public Child` gives compiler error)
   - Creating objects?     YES (`new Child()` and `Child c1;` work normally)

   1. final on a function: Can only be used on a virtual function (because non-virtual functions aren't part of runtime overriding anyway). It stops derived classes from overriding that specific function.
2. final on a class: Does not require any virtual functions at all. It simply stops any other class from inheriting from that class, whether the class has virtual functions, normal functions, or just variables.
=====================================================================
*/
