/* ============================================================================
   5. ASYNC & AWAIT (Modern Way to Handle Promises)
   ============================================================================
   WHY WE MOVED TO ASYNC/AWAIT:
   - Callback Hell -> Pyramid of Doom (nested callbacks).
   - Promises (.then) -> Flattened code, but long chains still create "Promise Hell".
   - async/await -> Eliminates .then() chains so async code reads top-to-bottom 
                    like normal synchronous code.

   4 GOLDEN RULES:
   1. 'async' goes before a function -> automatically returns a Promise.
   2. 'await' pauses execution until a Promise settles and unwraps its value.
   3. 'await' ONLY works inside an 'async' function (or top-level .mjs modules).
   4. Use try { ... } catch (err) { ... } instead of .then() and .catch().
   ============================================================================ */


// --- A. Shortcut Promise Creation (Already Settled) ---
// Use Promise.resolve() / Promise.reject() for instant Promises without 'new Promise()'
// let p1 = Promise.resolve('Step 1: Chai ready');
// let p2 = Promise.reject('Step 2: Sugar khatam'); // Change to Promise.resolve(...) to test success


// --- B. Sequential Execution (One after another) ---
// Use this when Step 2 DEPENDS on the result of Step 1.
// Timing: If p1 takes 2s and p2 takes 2s -> Total time = 4 seconds.
// async function checkOrder(p1, p2) {
//     try {
//         let resultOfP1 = await p1; // Pauses here until p1 finishes
//         console.log(resultOfP1);

//         let resultOfP2 = await p2; // Only starts waiting AFTER p1 is done
//         console.log(resultOfP2);
//     } catch (err) {
//         // Catches any rejection from ANY await line inside try
//         console.log('Order error:', err);
//     } finally {
//         console.log('Order check complete');
//     }
// }

// checkOrder(p1, p2);


// --- C. Parallel Execution (All at the same time with Promise.all) ---
// Use this when Promises DO NOT depend on each other (Real-world speed trick!).
// Timing: If p1 takes 2s and p2 takes 2s -> Total time = 2 seconds!
// async function checkOrderFast(p1, p2) {
//     try {
//         // Runs both at the exact same time and uses Array Destructuring [res1, res2]
//         const [res1, res2] = await Promise.all([p1, p2]);
//         console.log(res1);
//         console.log(res2);
//     } catch (err) {
//         // Fails fast if ANY promise in Promise.all rejects
//         console.log('Order error:', err);
//     }
// }

// checkOrderFast(p1, p2);
// You can also call it with your earlier promises:
// checkOrderFast(eg1, samosa);


/* ============================================================================
   QUICK COMPARISON: .then() vs async/await
   ----------------------------------------------------------------------------
   .then() Syntax                 | async / await Syntax
   -------------------------------|--------------------------------------------
   promise.then(res => ...)       | const res = await promise;
   .catch(err => ...)             | try { ... } catch (err) { ... }
   .finally(() => ...)            | finally { ... }
   Promise.all([p1, p2]).then()   | const [r1, r2] = await Promise.all([p1, p2])
   ============================================================================ */

   let a=[{name:'naval'},{clss:12}];
   let b=[];

   b[a[0].name]=a[0];
   b[a[1].name]=a[1];

   console.log( typeof b )

   b.forEach((x)=>console.log(x))