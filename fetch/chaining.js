/* ============================================================================
   JAVASCRIPT PROMISES - COMPLETE MASTER NOTES
   ============================================================================ */


/* ----------------------------------------------------------------------------
   1. PROMISE CREATION & CHAINING (.then, .catch, .finally)
   - Every .then() returns a BRAND-NEW Promise (like an assembly line).
   - Whatever you 'return' in one .then() is passed to the next .then().
   - If any step throws an error or returns Promise.reject(), JS skips all 
     remaining .then() blocks and jumps straight to .catch().
   ---------------------------------------------------------------------------- */

// Always name parameters (resolve, reject) by convention
let eg1 = new Promise((resolve, reject) => {
    resolve('resolved');
});

eg1.then((mess) => {
    console.log(mess); // Output: 'resolved'
    return 1;          // Passes 1 to the next .then()
})
.then((returnPassedMess) => {
    console.log(returnPassedMess); // Output: 1
    
    // Note: Do NOT call reject() inside .then() — reject only exists in new Promise().
    // Use 'throw new Error()' or 'return Promise.reject()' to fail inside a .then().
    throw new Error('internal error'); 
    
    return 2; // Unreachable (skipped because of error above)
})
.then((anotherReturnNo) => {
    console.log(anotherReturnNo); // Skipped!
})
.catch((error) => {
    // Catches any error from the Promise OR any .then() block above it
    console.log('Caught error:', error.message); // Output: 'internal error'
})
.finally(() => {
    // Runs no matter what (success or failure)
    console.log('Always runs finally');
});


/* ----------------------------------------------------------------------------
   2. REAL-WORLD EXAMPLE: SAMOSA SHOP
   ---------------------------------------------------------------------------- */

let samosaAvl = true;

let samosa = new Promise((resolve, reject) => {
    if (samosaAvl) {
        resolve('samosa avl h');
    } else {
        reject('aaloo khtm hogya');
    }
});

samosa.then((mess) => {
    console.log(mess); // Output: 'samosa avl h'
    return 'chutney';
})
.then((mess) => {
    console.log('samosa + ' + mess); // Output: 'samosa + chutney'
    return 'package';
})
.then((mess) => {
    console.log('samosa + chutney + ' + mess); // Output: 'samosa + chutney + package'
})
.catch((error) => {
    // Runs if samosaAvl = false -> Output: 'aaloo khtm hogya'
    console.log(error);
})
.finally(() => {
    console.log('Thanks for visiting');
});


/* ----------------------------------------------------------------------------
   3. PROMISE COMBINATORS (Comparing Multiple Promises)
   - Promise.all        = All or nothing (all must succeed; fails fast on 1st error)
   - Promise.any        = Ek milgya, I am happy (first one that SUCCEEDS)
   - Promise.allSettled = Pass ya fail farq nahi padta, sabka report card do
   - Promise.race       = Jo sabse pehle aaya wahi winner (chahe pass ho ya fail)
   ---------------------------------------------------------------------------- */


// --- A. Promise.all() ---
// Watches the original promises (not their .then() chains).
let all = Promise.all([eg1, samosa]);

all.then((mess) => {
    // Output: ['resolved', 'samosa avl h']
    console.log('--- ALL OUTPUT --->', mess);
})
.catch((error) => {
    // If samosaAvl = false, Output: 'aaloo khtm hogya'
    console.log('--- ALL ERROR --->', error);
});


// --- B. Promise.any() ---
// - Returns a single value (fastest resolved promise), NOT an array.
// - Ignores early rejections and keeps waiting for a success.
// - Goes to .catch() ONLY if 100% of promises fail (throws AggregateError -> err.errors).
let any = Promise.any([samosa, eg1]);

any.then((mess) => {
    // Output: 'samosa avl h' (if samosaAvl = true), otherwise 'resolved'
    console.log('--- ANY OUTPUT --->', mess);
})
.catch((err) => {
    // Only runs if BOTH samosa and eg1 reject
    console.log('--- ANY ERROR --->', err.errors);
});


// --- C. Promise.allSettled() ---
// - Always goes to .then() once every promise finishes.
// - Returns an array of objects:
//     { status: 'fulfilled', value: ... } OR { status: 'rejected', reason: ... }
let allSettled = Promise.allSettled([samosa, eg1]);

allSettled.then((results) => {
    console.log('--- ALL SETTLED OUTPUT --->', results);
});


// --- D. Promise.race() ---
// - Settles the exact moment the FIRST promise finishes (pass OR fail).
let fastSamosa = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('1 sec: aaloo khtm hogya'); // Finishes in 1s (FAILS)
    }, 1000);
});

let slowChai = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('3 sec: chai ready h'); // Finishes in 3s (PASSES)
    }, 3000);
});

let race = Promise.race([fastSamosa, slowChai]);

race.then((mess) => {
    console.log('--- RACE WINNER --->', mess);
})
.catch((err) => {
    // Runs this! fastSamosa finished in 1s (faster than 3s), even though it failed.
    console.log('--- RACE FAILED FIRST --->', err);
});


/* ----------------------------------------------------------------------------
   4. IMPORTANT RULE: HOW .catch() AFFECTS PROMISE.ALL ("THE DOCTOR RULE")
   - Storing a chain in a variable (let eg1Chain = eg1.then(...)) saves ONLY 
     the final Promise at the end of that chain.
   - .catch() acts like a doctor: once it catches an error, it "heals" the 
     chain and returns a RESOLVED Promise (with undefined), unless you re-throw!
   ---------------------------------------------------------------------------- */

// CASE A: .catch() is attached to eg1Chain (Error is swallowed/healed)
let eg1Chain = eg1
    .then(() => {
        return Promise.reject('internal error'); // Step 1: Chain rejects
    })
    .catch((err) => {
        console.log('Caught inside eg1:', err);  // Step 2: Doctor heals the error
        // No error thrown here -> returns undefined normally!
    }); 
    // Step 3: eg1Chain is now a RESOLVED Promise (value: undefined)

Promise.all([eg1Chain, samosa])
    .then((mess) => {
        // Runs! Because eg1Chain was healed by its own .catch()
        // Output: [undefined, 'samosa avl h']
        console.log('Promise.all succeeded:', mess);
    })
    .catch((error) => {
        // NEVER RUNS in Case A!
        console.log('Promise.all error:', error);
    });

// CASE B: To make Promise.all fail if eg1Chain fails:
// 1. Remove .catch() from eg1Chain so the rejection bubbles up to Promise.all, OR
// 2. Re-throw the error inside .catch() using `throw err;` so it stays rejected.


/* ============================================================================
   QUICK REVISION CHEAT SHEET
   ----------------------------------------------------------------------------
   Method              | Resolves (.then) when...       | Rejects (.catch) when...
   --------------------|--------------------------------|----------------------
   Promise.all()       | ALL promises succeed           | ANY 1 promise fails
   Promise.any()       | FIRST promise succeeds         | ALL promises fail
   Promise.allSettled()| ALL promises finish (pass/fail)| Almost never
   Promise.race()      | FIRST promise finishes (pass)  | FIRST promise finishes (fail)
  
 ============================================================================ */
 
// • allSettled = Sabka result do (pass + fail dono).
// • race = Sabse tez kaun aaya? (Chahe pass ho ya fail).
// • any = Sabse pehle pass kaun hua? (Fail ko ignore karo).