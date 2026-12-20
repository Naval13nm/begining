// ============================================================================
// MINI-PROJECT: ZOMATO / SWIGGY LIVE ORDER TRACKER
// ============================================================================

// 1. Kitchen Promise (2 seconds)
function packFood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Packed hot in eco-box');
        }, 2000);
    });
}

// 2. Rider Promise (1.5 seconds)
function findRider() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Rider Vikram assigned');
        }, 1500);
    });
}

// 3. Helper function to fetch & parse JSON safely
async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error('API failed (' + res.status + ') for ' + url);
    }
    return res.json();
}

// 4. Main Order Processor
async function processOrder(userId, itemId) {
    console.log('Processing your order...');

    try {
        const [user, item, packagingStatus, riderStatus] = await Promise.all([
            fetchJson('https://dummyjson.com/users/' + userId),
            fetchJson('https://dummyjson.com/recipes/' + itemId),
            packFood(),
            findRider()
        ]);

        console.log('--- ORDER RECEIPT ---');
        console.log('Customer:', user.firstName, user.lastName, 'from', user.address.city);
        console.log('Order Item:', item.name, '(' + item.prepTimeMinutes + ' mins prep)');
        console.log('Packaging:', packagingStatus);
        console.log('Delivery:', riderStatus);

    } catch (err) {
        console.log('Order cancelled:', err.message);
    } finally {
        console.log('Thanks for ordering!');
    }
}

// Test 1: Valid order (Emily Johnson + Classic Margherita Pizza!)
processOrder(1, 1);

// Test 2: Invalid user ID (Uncomment below to test error handling)
// processOrder(9999, 1);
