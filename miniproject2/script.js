/* ==========================================================================
   STUDY NOTES: FETCH API, PROMISES, DOM CREATION & CSS CLASSES
   ==========================================================================

   1. FETCH & TWO-STEP PROMISE CHAIN
   --------------------------------------------------------------------------
   - fetch(url) already returns a Promise -> NEVER wrap it in new Promise().
   - Step 1 (.then #1): Waits for server headers -> checks response.ok -> returns response.json().
   - Step 2 (.then #2): Waits for response.json() to parse data -> populates array -> calls work(arr).
   - .catch(): Single error net at the bottom catches failures from ANY step above.
   - Timing Rule: Always call work(arr) AFTER the loop finishes, never inside forEach() or outside fetch().

   2. DOM ELEMENT CREATION & APPENDING
   --------------------------------------------------------------------------
   - document.createElement('tag') creates a new HTML element in memory.
   - Always pass real DOM elements into .append(img, title, btn) — never template strings (`${title}`),
     which turn boxes into flat text and break Flexbox layout.

   3. STYLING & CLASS CHEAT SHEET (Keep ZERO .style lines in JS!)
   --------------------------------------------------------------------------
   - className = 'x'         -> Overwrites ALL classes (use only on brand-new elements).
   - classList.add('x')      -> Safely adds a class without erasing existing ones (one-way).
   - classList.toggle('x')   -> ON/OFF switch: adds 'x' if missing, removes 'x' if present.
   - classList.contains('x') -> Checks if 'x' is active (true/false) to update button text.
   - Dynamic Data Classes    -> .toLowerCase() turns "Easy"/"Medium" into .easy/.medium CSS classes automatically.
   

    classList METHODS & PROPERTIES QUICK REFERENCE
   ==========================================================================
   - classList.add('a', 'b')      -> Adds one or more classes (keeps existing ones).
   - classList.remove('a', 'b')   -> Removes one or more classes safely.
   - classList.toggle('a')        -> ON/OFF switch (adds if missing, removes if present).
   - classList.toggle('a', bool)  -> Forces 'a' ON (true) or OFF (false).
   - classList.contains('a')      -> Returns true if 'a' is present, false otherwise.
   - classList.replace('old','new')-> Swaps 'old' class directly with 'new'.
   - classList.length / .value    -> Returns total class count / full class string.
   ========================================================================== */

const parent = document.getElementById("parent");
let arr = [];

// Step 1: Fetch returns a Promise natively
fetch('https://dummyjson.com/recipes')
    .then((response) => {
        if (!response.ok) {
            throw new Error('Network error');
        }
        return response.json(); // Returns Promise #2 (parses raw body into JS object)
    })
    .then((data) => {
        // Store the first 9 recipes by their ID
        data.recipes.forEach((element) => {
            if (element.id <= 9) {
                arr[element.id] = element;
            }
        });

        // Run DOM creation ONCE after all 9 items are collected
        work(arr);
    })
    .catch((error) => {
        // Catches errors from fetch(), !response.ok, or response.json()
        console.log(error);
    });

// Step 2: Build and render cards using CSS classes from style.css
function work(arr) {
    let i = 1;
    while (i < 10) {
        // Card container
        const child = document.createElement('div');
        child.className = 'child'; // Initial class assignment

        // Recipe image
        const image = document.createElement('img');
        image.className = 'img';
        image.src = arr[i].image;

        // Recipe title
        const title = document.createElement('div');
        title.className = 'title';
        title.textContent = arr[i].name;

        // Cuisine & prep time row
        const detailsrow = document.createElement('div');
        detailsrow.className = 'details';
        detailsrow.textContent = `${arr[i].cuisine} • Prep time: ${arr[i].prepTimeMinutes} mins`;

        // Difficulty badge: attaches 'badge' + 'easy' or 'medium' dynamically
        const difficulty = document.createElement('div');
        difficulty.textContent = arr[i].difficulty;
        difficulty.classList.add('badge', arr[i].difficulty.toLowerCase());

        // Interactive button
        const btn = document.createElement('button');
        btn.className = 'btn1';
        btn.textContent = 'Mark as Cooked';

        // Two-way ON/OFF toggle on click
        btn.addEventListener('click', () => {
            btn.classList.toggle('cooked'); // Flips .cooked class without erasing .btn1

            if (btn.classList.contains('cooked')) {
                btn.textContent = 'Cooked ✓';
            } else {
                btn.textContent = 'Mark as Cooked';
            }
        });

        // Append actual DOM nodes (not strings) so Flexbox stacks them cleanly
        child.append(image, title, detailsrow, difficulty, btn);
        parent.append(child);

        i++;
    }
}
