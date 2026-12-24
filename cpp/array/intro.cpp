#include <bits/stdc++.h>
using namespace std;

int main()
{
    int a[5] = {};
    // cout<<size(a);
    int Size = size(a);

    while (Size > 0)
    {
        int n;
        cin >> n;
        a[Size - 1] = n;
        Size--;
    }

    int sum = 0;

    for (auto x : a)
    {
        sum = sum + x;
        cout << x << " ";
    }
    cout << endl;
    cout << sum;
    return 0;
}