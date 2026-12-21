#include <iostream>
#include <string>
using namespace std;

/* ============================================================================
   QUICK REVISION NOTES: INHERITANCE IN C++
   ============================================================================
   1. Definition: Allows a child (derived) class to reuse and extend properties
      and methods of a parent (base) class. Models an "IS-A" relationship
      (e.g., a Car IS-A Vehicle).
   2. Constructor Order: Base class constructor runs FIRST, then Derived class.
      Use a member initializer list (`: Base(args)`) to pass data upward.
   3. The 5 Types of Inheritance:
      - Single:       1 Parent -> 1 Child (Vehicle -> Car)
      - Multilevel:   Grandparent -> Parent -> Child (Vehicle -> Car -> SportsCar)
      - Hierarchical: 1 Parent -> Multiple Children (Vehicle -> Car, Vehicle -> Bike)
      - Multiple:     2+ Parents -> 1 Child (Car + ElectricSystem -> HybridCar)
      - Hybrid:       Mix of 2+ types above (Vehicle -> Car & ElectricSystem -> SmartEV)
   4. Diamond Problem (in Hybrid/Multiple): If two parents share the same
      grandparent, use `virtual public` inheritance so the grandchild gets
      only ONE copy of the grandparent's variables.
   ============================================================================ */

// BASE CLASS (Parent)
class Vehicle {
public:
    string name;
    string model;
    int noofdoors;

    Vehicle(string name, string model, int noofdoors) {
        this->name = name;
        this->model = model;
        this->noofdoors = noofdoors;
    }

    void data() {
        cout << "Vehicle: " << name << " | Model: " << model
             << " | Doors: " << noofdoors << endl;
    }
};

// ----------------------------------------------------------------------------
// 1. SINGLE INHERITANCE (Vehicle -> Car)
//    One derived class inherits from one base class. (`virtual` added to safely
//    support Hybrid inheritance later without duplicating Vehicle).
// ----------------------------------------------------------------------------
class Car : virtual public Vehicle {
public:
    int price;
    string color;

    Car(int price, string color, string name, string model, int noofdoors)
        : Vehicle(name, model, noofdoors) {
        this->price = price;
        this->color = color;
    }

    void cardetails() {
        cout << "Car Details -> " << name << " " << model
             << " | Price: $" << price << " | Color: " << color << endl;
    }
};

// ----------------------------------------------------------------------------
// 2. MULTILEVEL INHERITANCE (Vehicle -> Car -> SportsCar)
//    A class inherits from a derived class, forming a chain.
// ----------------------------------------------------------------------------
class SportsCar : public Car {
public:
    int topSpeed;

    SportsCar(int topSpeed, int price, string color, string name, string model, int noofdoors)
        : Vehicle(name, model, noofdoors), Car(price, color, name, model, noofdoors) {
        this->topSpeed = topSpeed;
    }

    void sportsDetails() {
        cout << "SportsCar -> " << name << " " << model
             << " | Top Speed: " << topSpeed << " km/h" << endl;
    }
};

// ----------------------------------------------------------------------------
// 3. HIERARCHICAL INHERITANCE (Vehicle -> Bike, alongside Vehicle -> Car)
//    Multiple derived classes inherit from the same single base class.
// ----------------------------------------------------------------------------
class Bike : virtual public Vehicle {
public:
    bool hasGear;

    Bike(bool hasGear, string name, string model)
        : Vehicle(name, model, 0) { // Bikes have 0 doors
        this->hasGear = hasGear;
    }

    void bikeDetails() {
        cout << "Bike -> " << name << " " << model
             << " | Geared: " << (hasGear ? "Yes" : "No") << endl;
    }
};

// Independent Base Class (used for Multiple Inheritance below)
class BatterySystem {
public:
    int batteryKWh;

    BatterySystem(int batteryKWh) {
        this->batteryKWh = batteryKWh;
    }

    void batteryStatus() {
        cout << "Battery Capacity: " << batteryKWh << " kWh" << endl;
    }
};

// ----------------------------------------------------------------------------
// 4. MULTIPLE INHERITANCE (Car + BatterySystem -> ElectricCar)
//    One derived class inherits from two or more base classes.
// ----------------------------------------------------------------------------
class ElectricCar : public Car, public BatterySystem {
public:
    ElectricCar(int batteryKWh, int price, string color, string name, string model, int noofdoors)
        : Vehicle(name, model, noofdoors),
          Car(price, color, name, model, noofdoors),
          BatterySystem(batteryKWh) {}

    void evDetails() {
        cout << "ElectricCar -> " << name << " " << model
             << " | Color: " << color << " | Battery: " << batteryKWh << " kWh" << endl;
    }
};

// ----------------------------------------------------------------------------
// 5. HYBRID INHERITANCE (Hierarchical + Multiple -> AmphibiousVehicle)
//    Combines Hierarchical (Vehicle -> Car & Bike) + Multiple (Car + Bike).
//    Because both Car and Bike use `virtual public Vehicle`, there is NO
//    Diamond Problem ambiguity when accessing `name` or `data()`.
// ----------------------------------------------------------------------------
class AmphibiousHybrid : public Car, public Bike {
public:
    AmphibiousHybrid(int price, string color, bool hasGear, string name, string model, int noofdoors)
        : Vehicle(name, model, noofdoors),
          Car(price, color, name, model, noofdoors),
          Bike(hasGear, name, model) {}

    void hybridDetails() {
        cout << "Hybrid Vehicle -> " << name << " " << model
             << " | Price: $" << price << " | Geared: " << (hasGear ? "Yes" : "No") << endl;
    }
};

int main() {
    cout << "=== 1. SINGLE INHERITANCE ===" << endl;
    Car c1(10000, "Red", "BMW", "XY002", 4);
    c1.data();       // Inherited from Vehicle
    c1.cardetails(); // Own method

    cout << "\n=== 2. MULTILEVEL INHERITANCE ===" << endl;
    SportsCar sc1(320, 85000, "Yellow", "Porsche", "911", 2);
    sc1.data();          // From Vehicle (Grandparent)
    sc1.cardetails();    // From Car (Parent)
    sc1.sportsDetails(); // Own method

    cout << "\n=== 3. HIERARCHICAL INHERITANCE ===" << endl;
    Bike b1(true, "Yamaha", "R15");
    b1.data();        // Also inherited from Vehicle
    b1.bikeDetails(); // Own method

    cout << "\n=== 4. MULTIPLE INHERITANCE ===" << endl;
    ElectricCar ev1(75, 45000, "White", "Tesla", "Model 3", 4);
    ev1.cardetails();    // From Car
    ev1.batteryStatus(); // From BatterySystem
    ev1.evDetails();     // Own method

    cout << "\n=== 5. HYBRID INHERITANCE ===" << endl;
    AmphibiousHybrid h1(30000, "Blue", true, "AeroQuad", "X1", 2);
    h1.data();          // No ambiguity thanks to `virtual` inheritance!
    h1.hybridDetails();

    return 0;
}
