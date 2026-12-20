#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main()
{
    vector<int> v = {2, 8, 1, 5, 6, 3, 4, 7};
    int target = 7;

    sort(v.begin(), v.end()); // 1st we need to sort it before applying binary search

    int left = 0;             // pointer at st             //using two pointers left and right also called 2pointer approach
    int right = v.size() - 1; // pointer at end

    while (left <= right)
    {
        int mid = left+( right-left) / 2;

        if (v[mid] == target)
        {
            cout << mid;
            return 0;
        }

        else if (v[mid] < target)
        {
            left = mid + 1;
        }

        else if (v[mid] > target)
        {
            right = mid - 1;
        }
    }

    return -1; // if item not found

    return 0;
}
