#include <iostream>
using namespace std;

/* ============================================================================
   QUICK REVISION NOTES: POLYMORPHISM IN C++
   ============================================================================
   1. Definition: "Many forms" — the ability of the same function or operator
      name to behave differently depending on the inputs or object type.
   2. Two Types of Polymorphism:
      A) Compile-Time Polymorphism (Static Binding — resolved at compile time)
         - Function Overloading: Same function name in the same scope with
           different parameter types or parameter counts.
         - Operator Overloading: Giving custom meaning to operators (+, -, ==)
           for user-defined classes.
      B) Run-Time Polymorphism (Dynamic Binding — resolved at runtime)
         - Function Overriding with `virtual`: A derived class redefines a
           `virtual` base class function. When called through a base class
           pointer (`A* ptr = &b`), C++ runs the derived class version.
   3. Important C++ Rules & Traps:
      - Return type alone CANNOT overload a function (parameters must differ).
      - Name Hiding: Defining a function in Derived hides ALL overloaded
        versions of that same name in Base unless you write `using Base::func;`.
      - `override` keyword: Optional in Derived, but catches signature typos at
        compile time.
      - Virtual Destructor: Always add `virtual ~Base() {}` when using `virtual`
        functions so derived objects clean up properly via base pointers.
   ============================================================================ */

class A {
public:
    int val;

    A(int val = 0) {
        this->val = val;
    }

    // ------------------------------------------------------------------------
    // 1. FUNCTION OVERLOADING (Compile-Time Polymorphism)
    //    Same function name `sum`, differentiated by parameter type or count.
    // ------------------------------------------------------------------------
    void sum(int a, int b) {
        cout << "[A] sum(int, int): " << a + b << endl;
    }

    void sum(double a, double b) {
        cout << "[A] sum(double, double): " << a + b << endl;
    }

    void sum(int a, int b, int c) {
        cout << "[A] sum(int, int, int): " << a + b + c << endl;
    }

    // ------------------------------------------------------------------------
    // 2. OPERATOR OVERLOADING (Compile-Time Polymorphism)
    //    Lets us use `+` directly on objects of class A (e.g., obj1 + obj2).
    // ------------------------------------------------------------------------
    A operator+(const A& other) {
        return A(this->val + other.val);
    }

    // ------------------------------------------------------------------------
    // 3. VIRTUAL FUNCTION (Enables Run-Time Polymorphism)
    //    `virtual` tells C++ to check the actual object type at runtime when
    //    called via a base pointer/reference.
    // ------------------------------------------------------------------------
    virtual void showRole() {
        cout << "[A] I am the Base class (A)" << endl;
    }

    // Virtual destructor for safe cleanup through base pointers
    virtual ~A() {}
};

class B : public A {
public:
    B(int val = 0) : A(val) {}

    // Prevents B's `sum(int, int)` from hiding A's other `sum` overloads
    using A::sum;

    // Function Redefining / Overriding (Compile-time on normal objects)
    void sum(int a, int b) {
        cout << "[B] sum(int, int) multiplies: " << a * b << endl;
    }

    // ------------------------------------------------------------------------
    // 4. RUNTIME OVERRIDING (`override` matches Base's `virtual` function)
    // ------------------------------------------------------------------------
    void showRole() override {
        cout << "[B] I am the Derived class (B)" << endl;
    }
};

int main() {
    cout << "=== 1. FUNCTION OVERLOADING & EXPLICIT CASTING ===" << endl;
    A a1(10);
    a1.sum(4, 5);                   // Calls sum(int, int) -> 9
    a1.sum(1.9, static_cast<double>(2)); // Explicit cast avoids ambiguity -> 3.9
    a1.sum(1, 2, 3);                // Calls sum(int, int, int) -> 6

    cout << "\n=== 2. OPERATOR OVERLOADING ===" << endl;
    A a2(25);
    A a3 = a1 + a2;                 // Uses `operator+` -> 10 + 25 = 35
    cout << "a1 + a2 val = " << a3.val << endl;

    cout << "\n=== 3. DERIVED OVERRIDING + `using A::sum` ===" << endl;
    B b1(50);
    b1.sum(4, 5);                   // Calls B's version -> 20
    b1.sum(1, 2, 3);                // Still accessible thanks to `using A::sum` -> 6

    cout << "\n=== 4. RUNTIME POLYMORPHISM (Base Pointer -> Derived Object) ===" << endl;
    A* ptr = &b1;                   // Base class pointer pointing to Derived object
    ptr->showRole();                // Calls B::showRole() at runtime because of `virtual`!

    return 0;
}
