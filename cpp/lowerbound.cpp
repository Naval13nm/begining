#include<bits/stdc++.h>
// Required for sort, binary_search, lower_bound, upper_bound
using namespace std;

// ==========================================
// PART 1: MANUAL IMPLEMENTATIONS
// ==========================================

// 1. Standard Binary Search: Returns ANY index where v[mid] == target (or -1 if not found)
int binarySearch(const vector<int>& v, int target) {
    int st = 0;
    int end = v.size() - 1;

    while (st <= end) {
        int mid = st + (end - st) / 2; // Prevents integer overflow

        if (v[mid] == target) {
            return mid; // Stops immediately at the first match it hits
        } else if (v[mid] < target) {
            st = mid + 1;
        } else {
            end = mid - 1;
        }
    }
    return -1; // Target does not exist in the vector
}

// 2. Lower Bound: Returns the FIRST index where v[mid] >= target
// (Returns v.size() if all elements are smaller than target)
int lowerBound(const vector<int>& v, int target) {
    int st = 0;
    int end = v.size() - 1;
    int ans = v.size();

    while (st <= end) {
        int mid = st + (end - st) / 2;

        if (v[mid] >= target) {
            ans = mid;     // Save potential answer
            end = mid - 1; // Keep searching left for an earlier valid index
        } else {
            st = mid + 1;
        }
    }
    return ans;
}

// 3. Upper Bound: Returns the FIRST index where v[mid] > target (strictly greater)
// (Returns v.size() if all elements are <= target)
int upperBound(const vector<int>& v, int target) {
    int st = 0;
    int end = v.size() - 1;
    int ans = v.size();

    while (st <= end) {
        int mid = st + (end - st) / 2;

        if (v[mid] > target) {
            ans = mid;     // Save potential answer
            end = mid - 1; // Keep searching left for an earlier valid index
        } else {
            st = mid + 1;
        }
    }
    return ans;
}

// ==========================================
// MAIN DRIVER CODE
// ==========================================

int main() {
    // Array must be sorted before applying any binary search
    vector<int> v = {1, 2, 4, 4, 4, 6, 8};
    // Indices:      0  1  2  3  4  5  6
    int target = 4;

    // --- USING MANUAL FUNCTIONS ---
    cout << "=== MANUAL FUNCTIONS ===\n";
    int bs = binarySearch(v, target);
    int lb = lowerBound(v, target);
    int ub = upperBound(v, target);

    cout << "Standard Binary Search (any match): " << bs << "\n"; // Outputs 3
    cout << "Lower Bound (first >= 4):           " << lb << "\n"; // Outputs 2
    cout << "Upper Bound (first > 4):            " << ub << "\n"; // Outputs 5

    // Finding First, Last & Count using manual bounds
    if (lb < v.size() && v[lb] == target) {
        cout << "First occurrence of " << target << ": " << lb << "\n";      // Outputs 2
        cout << "Last occurrence of " << target << ":  " << ub - 1 << "\n";  // Outputs 4
        cout << "Total count of " << target << ":      " << ub - lb << "\n"; // Outputs 3
    } else {
        cout << target << " is not present in the vector.\n";
    }

    // --- USING DIRECT STL FUNCTIONS ---
    cout << "\n=== DIRECT STL FUNCTIONS ===\n";
    // 1. Direct Binary Search: Returns true (1) if found, false (0) if not
    bool exists = binary_search(v.begin(), v.end(), target);

    // 2. Direct Lower Bound: Subtract v.begin() to convert iterator to integer index
    int stl_lb = lower_bound(v.begin(), v.end(), target) - v.begin();

    // 3. Direct Upper Bound: Subtract v.begin() to convert iterator to integer index
    int stl_ub = upper_bound(v.begin(), v.end(), target) - v.begin();

    cout << "Does " << target << " exist? " << (exists ? "Yes" : "No") << "\n"; // Yes
    cout << "Lower Bound index: " << stl_lb << "\n"; // Outputs 2
    cout << "Upper Bound index: " << stl_ub << "\n"; // Outputs 5

    // Finding First, Last & Count using STL bounds
    if (exists) {
        cout << "First occurrence: " << stl_lb << "\n";          // Outputs 2
        cout << "Last occurrence:  " << stl_ub - 1 << "\n";      // Outputs 4
        cout << "Total count:      " << stl_ub - stl_lb << "\n"; // Outputs 3
    }

    return 0;
}