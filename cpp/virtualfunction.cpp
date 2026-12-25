#include <iostream>
using namespace std;

class Parent {
public:
    // 'virtual' enables runtime polymorphism (dynamic binding)
    // when called through a base-class pointer or reference.
    virtual void display() {
        cout << "Parent called" << endl;
    }

    // Virtual destructor ensures proper cleanup when deleting via Parent*
    virtual ~Parent() = default;
};

class Child : public Parent {
public:
    // 'override' ensures this matches Parent::display()
    void display() override {
        cout << "Child called" << endl;
    }
};

int main() {
    // =========================================================
    // CASE 1: Direct Stack Objects (No pointers)
    // =========================================================
    // Object type and variable type match exactly -> resolved at compile time.
    // 'virtual' has no visible effect here.
    Parent p1;
    p1.display();   // Output: Parent called

    Child c1;
    c1.display();   // Output: Child called


    // =========================================================
    // CASE 2: Base Pointer -> Existing Stack Child Object (&c1)
    // =========================================================
    // `Parent *ptr1` (stack): pointer labeled as Parent*.
    // `ptr1 = &c1`: stores the stack address of `c1` (no `new`, so no `delete`).
    // Because display() is virtual, C++ checks the actual object (Child).
    Parent *ptr1;
    ptr1 = &c1;
    ptr1->display(); // Output: Child called


    // =========================================================
    // CASE 3: Base Pointer -> Heap Child Object (new Child())
    // =========================================================
    // Left (`Parent *p2`): stack pointer typed as Parent*.
    // Right (`new Child()`): creates Child on the heap & returns its address.
    Parent *p2 = new Child();
    p2->display();   // Output: Child called
    delete p2;       // Must delete heap memory created with `new`


    // =========================================================
    // CASE 4: Base Pointer -> Heap Parent Object (new Parent())
    // =========================================================
    // Left (`Parent *p3`): stack pointer typed as Parent*.
    // Right (`new Parent()`): creates Parent on the heap & returns its address.
    Parent *p3 = new Parent();
    p3->display();   // Output: Parent called
    delete p3;       // Must delete heap memory created with `new`

    return 0;
}
