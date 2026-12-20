#include <iostream>
using namespace std;

class Complex{
    public:
        int real;
        int imag;
        Complex(){
            real = imag = 0;
        }
        Complex(int real, int imag){
            this->real = real;
            this->imag = imag;
        }
        // C1 instance
        Complex operator+(const Complex &c2){
            Complex val2;
            val2.real = this->real + c2.real;
            val2.imag = this->imag + c2.imag;
            return  val2;
        }

        Complex operator-(const Complex &c2){
            Complex val2;
            val2.real = this->real - c2.real;
            val2.imag = this->imag - c2.imag;
            return  val2;
        }
    
        void displayComplex(){
            cout << real << " + " << imag << "i" << endl;
        }
};
int main(){
    Complex c1(2,3);
    c1.displayComplex();

    Complex c2(2,4);
    c2.displayComplex();

    Complex c3 = c1+c2;
    c3.displayComplex();

    Complex c4 = c1-c2;
    c4.displayComplex();

    return 0;
}


// #include <iostream>
// #include <string> 
// using namespace std;
// class Complex{
//     public :
//     int a;
//     int b;
//     int c;
//     int d;
    
//      Complex(int a,int b,int c,int d){
//         int e=a+c;
//         int f=b+d;
//         string img = to_string(e) + "+" + to_string(f) + "i";
//         cout<<img;
//     } 
// };


// int main() {
//     Complex no(1,2,3,4);
//     return 0;
// }