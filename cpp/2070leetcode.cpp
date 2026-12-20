// #include <bits/stdc++.h>
// using namespace std;
// int max(vector<vector<int>> v, int target)
// {
//     int maxi = 0;
//     vector<int> temp;
//     for (int i = 0; i < v.size(); i++)
//     {

//         if (v[i][0] <= target)
//         {
//             temp.push_back(v[i][1]);
//         }
//     }

//     for (auto x : temp)
//     {
//         // cout << x << " ";
//         maxi = max(x, maxi);
//     }

//     // cout << endl;
//     return maxi;
// }

// int main()
// {
//     vector<vector<int>> v = {{1, 2}, {3, 2}, {2, 4}, {5, 6}, {3, 5}};
//     vector<int> queries = {1, 2, 3, 4, 5, 6};

//     vector<int> ans;

//     for (auto x : queries)
//     {
//         int target = x;
//         // cout << target << ":";
//         ans.push_back(max(v, target));
//         // cout << endl;
//     }

//     for (auto x : ans)
//     {
//         cout << x<<" ";
//     }
//     return 0;
// }

