#include <bits/stdc++.h>
using namespace std;
int main()
{

    // int n;
    // cin >> n;
    // for (int i = 1; i <= n; i++)
    // {
    //     for (int j = 1; j <= n; j++)
    //     {
    //         if (i == 1)
    //         {
    //             cout << j;
    //         }
    //         else if (i == n)
    //         {
    //             cout << i - j + 1;
    //         }
    //         else if (j == 1)
    //         {
    //             cout << i;
    //         }
    //         else if (j == n && i != 1 && i != n)
    //         {
    //             cout << i;
    //         }
    //         else
    //         {
    //             cout << '0';
    //         }
    //     }

    //     cout << endl;
    // }

    // vector<vector<int>> v = {{1, 2, 3}, {4, 9, 6}, {7, 8, 5}};
    vector<vector<int>> v = {{1, 2, 3, 4, 5}, {1, 2, 3, 4, 5}, {1, 2, 3, 4, 5}, {1, 2, 3, 4, 5}, {1, 2, 3, 4, 5}};

    int sum = v[0][0];

    for (int i = 0; i < v.size(); i++)
    {
        for (int j = 0; j < v[0].size(); j++)
        {

            if (j == 0 && i != v.size() / 2)
            {
                sum = sum + v[i][v[0].size() - i - 1];
            }

            else if (i == j)
            {
                sum = sum + v[i][j];
            }
        }
    }

    cout << sum;
    return 0;
}