/* ============================================================================
   JAVASCRIPT API CALLING & FETCH() - COMPLETE MASTER NOTES
   ============================================================================
   THE EVOLUTION OF API CALLS IN THIS FILE:
   Stage 1: fetch() + .then() with Error Callback (Fallback mechanism)
   Stage 2: Basic Promise States (pending -> fulfilled / rejected)
   Stage 3: Wrapping fetch() inside new Promise() (The manual / old way)
   Stage 4: Modern fetch() + async / await (The cleanest, real-world way!)
   ============================================================================ */


/* ----------------------------------------------------------------------------
   STAGE 1: FETCH WITH .then() & ERROR CALLBACK (Fallback Mechanism)
   - fetch(url) returns a Promise.
   - IMPORTANT: fetch() does NOT reject on 404/500 HTTP errors! You must check 
     `if (!res.ok)` and manually `throw new Error(...)` so `.catch()` runs.
   ---------------------------------------------------------------------------- */

const badUrl = "https://dummyjson.com/users1"; // Intentional typo to test 404 error

function callApi(url, handleError) {
    fetch(url)
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP Error! Status: ${res.status}`);
            }
            return res.json(); // Unwraps the response stream into JSON
        })
        .then((data) => {
            console.log("Stage 1 Data:", data);
        })
        .catch((err) => {
            console.log("Stage 1 Error:", err.message);
            handleError(); // Runs fallback mechanism
        });
}

function handleError() {
    console.log("Fallback: Showing cached data or friendly error UI.");
}

// callApi(badUrl, handleError);


/* ----------------------------------------------------------------------------
   STAGE 2: PROMISE STATES (Pending -> Fulfilled / Rejected)
   - A Promise has 3 states: pending, fulfilled (resolved), rejected.
   - Logging a Promise immediately shows its current state.
   ---------------------------------------------------------------------------- */

let no = 10;

const prom1 = new Promise((resolve, reject) => {
    if (no % 2 === 0) {
        resolve('Success: Even number');
    } else {
        reject(new Error('Error: Odd number'));
    }
});

// setTimeout delays reading the result (useful for observing async timing)
setTimeout(() => {
    prom1
        .then((mess) => console.log("Stage 2:", mess))
        .catch((err) => console.log("Stage 2:", err.message));
}, 1000);


/* ----------------------------------------------------------------------------
   STAGE 3: WRAPPING FETCH INSIDE new Promise() (Anti-Pattern / Learning Step)
   - Note: Since fetch() ALREADY returns a Promise, wrapping it inside another 
     `new Promise()` is redundant in real projects, but great for understanding 
     how `resolve` and `reject` work under the hood.
   ---------------------------------------------------------------------------- */

function apiManualWrapper(url) {
    let promise = new Promise((resolve, reject) => {
        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed with status ${response.status}`);
                }
                resolve(response); // Passes response out of custom Promise
            })
            .catch((error) => {
                reject(error);     // Passes error out of custom Promise
            });
    });

    promise
        .then((result) => console.log("Stage 3 Raw Response:", result.status))
        .catch((error) => console.log("Stage 3 Fallback:", error.message));
}

// apiManualWrapper('https://dummyjson.com/userss');


/* ----------------------------------------------------------------------------
   STAGE 4: MODERN FETCH + ASYNC / AWAIT (Best Practice!)
   - Always requires TWO awaits:
       1st await: fetch(url)      -> Waits for server headers (Response box)
       2nd await: response.json() -> Opens the box and parses JSON into a JS Object
   ---------------------------------------------------------------------------- */

async function getUsers() {
    try {
        // 1st await: Wait for server response
        const response = await fetch('https://dummyjson.com/users');
        
        // Always check if HTTP status is 200-299
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // 2nd await: Convert response body to usable JS Object
        const data = await response.json();

        // Accessing real properties from the fetched JSON object:
        console.log('Total Users in DB:', data.total); // 208
        console.log('Users Fetched:', data.users.length); // 30
        console.log('First User Name:', data.users[0].firstName, data.users[0].lastName); // Emily Johnson
        console.log('Full Fetched Data:', data);

    } catch (err) {
        // Catches network failures, HTTP errors (!response.ok), and JSON errors
        console.log('Fetch Error:', err.message);
    }
}

// Run the final modern function
getUsers();
