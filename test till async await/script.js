const parent = document.querySelector('.parent');
let reqdata = [];

async function users(url) {
    try {
        const response = await fetch(url);
        
        // Note: fetch() does NOT throw an error on HTTP 404 or 500 status codes.
        // We must manually check response.ok and throw an Error to jump to catch().
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        // Note: 'data' is the outer JSON object { users: [...], total: 208, skip: 0, limit: 10 }.
        // The actual array lives inside 'data.users'.
        const data = await response.json();

        // --- EVOLUTION OF GETTING 10 USERS ---

        // Approach 1 (Manual loop - risky if API returns fewer than 10 items, pushes 'undefined'):
        // let i = 0;
        // while (i < 10) {
        //     reqdata.push(data.users[i]);
        //     i++;
        // }

        // Approach 2 (Client-side slicing - safe, avoids 'undefined', but still downloads 30 items):
        // reqdata = data.users.slice(0, 10);

        // Approach 3 (Server-side filtering via '?limit=10' in URL - fastest, downloads only 10 items):
        reqdata = data.users;

        // -------------------------------------

        // 1. Create an off-screen DocumentFragment BEFORE the loop.
        // Why? Appending directly to 'parent' inside a loop triggers 10 separate browser layout reflows.
        // Collecting cards in a fragment batches them in memory so we only touch the live DOM once.
        const fragment = document.createDocumentFragment();

        // 2. Use 'for...of' for Arrays (gives the user object directly).
        // Never use 'for...in' on arrays (it loops over string index keys and inherited properties).
        for (const x of reqdata) {
            const child = document.createElement('div');
            child.className = 'child';

            const img = document.createElement('img');
            img.alt = `${x.firstName} ${x.lastName}`;
            img.src = x.image;
            img.className = 'img';

            const name = document.createElement('p');
            name.textContent = `${x.firstName} ${x.lastName}`;
            name.className = 'name';

            const email = document.createElement('p');
            email.textContent = x.email;
            email.className = 'email';

            child.append(img, name, email);

            // Put each card into the off-screen fragment (0 screen redraws)
            fragment.append(child);

            // Old way (caused 10 DOM reflows):
            // parent.append(child);
        }

        // 3. Append all 10 cards into the live DOM in ONE single step after the loop
        parent.append(fragment);

    } catch (err) {
        console.error('Fetch failed:', err);
        parent.textContent = 'Failed to load users. Please try again.';
    }
}

// Original URL (downloads 30 users by default):
// users('https://dummyjson.com/users');

// Optimized URL ('?limit=10' tells the server to send only 10 records):
users('https://dummyjson.com/users?limit=10');

// Note: Because users() is async, any synchronous code down here runs BEFORE fetch() finishes!
// Also: Array.isArray(reqdata) is true, even though 'typeof reqdata' returns "object" in JS.
