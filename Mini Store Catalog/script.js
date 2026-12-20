let grid = document.getElementById('grid')
let currentBooks = [];
let currentPage = 1;
const booksPerPage = 10;



async function fetchBooks(url) {
    try {
        let response = await fetch(url);
        if (!response.ok) throw new Error('Error')
        let data = await response.json();
        currentBooks = data.data
        showPage(currentPage);
        // console.log(currentBooks)
    }
    catch (err) {
        console.log(err)
    }
}

function renderBooks(booksArray) {

    grid.innerHTML = ''

    if (booksArray.length === 0) {
        return grid.innerText = 'No Books Found'
    }

    let fragment = document.createDocumentFragment();

    for (const book of booksArray) {

        const card = document.createElement('div');
        card.className = 'book-card';

        let cover = document.createElement('img');
        cover.className = 'img';

        cover.onerror = () => {
            cover.onerror = null; // Prevents an infinite loop if offline
            cover.src = 'https://static.vecteezy.com/system/resources/previews/079/397/533/non_2x/book-logo-in-line-style-different-style-illustration-vector.jpg';
        };

        cover.src = book.image;
        cover.alt = book.title;





        let title = document.createElement('p');
        title.textContent = book.title;
        title.className = 'title';

        let author = document.createElement('p');
        author.textContent = book.author;

        let genre = document.createElement('p');
        genre.textContent = book.genre;

        card.append(cover, title, author, genre)
        fragment.append(card);

    }
    grid.append(fragment)
}

let searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', ((value) => {
    let input = value.target.value.toLowerCase().trim();

    if (input === '') {
        showPage(currentPage);
        return;
    }

    let filteredBooks = currentBooks.filter((x) =>
        x.title.trim().toLowerCase().includes(input) || x.genre.trim().toLowerCase().includes(input));

    renderBooks(filteredBooks)

}))

fetchBooks('https://fakerapi.it/api/v2/books?_quantity=100')


let next = document.querySelector('.next')
console.log(next)
let previous = document.querySelector('.previous')
let span = document.getElementById('pageInfo')

next.addEventListener('click', (() => {
    if (currentPage < Math.ceil(currentBooks.length / booksPerPage)) {
        currentPage++;
        showPage(currentPage);
    }
}))

previous.addEventListener('click', (() => {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}))

function showPage(page) {

    const start = (page - 1) * booksPerPage;
    const end = start + booksPerPage;
    const paginatedBooks = currentBooks.slice(start, end);

    renderBooks(paginatedBooks);

    span.textContent = `Page ${page} of ${Math.ceil(currentBooks.length / booksPerPage)}`

    previous.disabled = page === 1;
    next.disabled = page === Math.ceil(currentBooks.length / booksPerPage);
}


// https://www.google.com/search?q=img+cover++css&sca_esv=e35cb19f22859699&rlz=1C1CHBF_enIN1142IN1142&sxsrf=AKL5yDj81sAklHmUB5NRv-F7eutJcKLozg%3A1795325788627&ei=XH8Ca-fnJbWQseMPq-ex-AI&biw=1536&bih=695&uact=5&oq=img+cover++css&gs_lp=Egxnd3Mtd2l6LXNlcnAiDmltZyBjb3ZlciAgY3NzMgsQABiABBiKBRiRAjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHki_F1BcWLIWcAd4AZABAJgBzwKgAeYKqgEHMC4yLjMuMbgBA8gBAPgBAZgCDaACogvCAgoQABhHGNYEGLADwgIEECMYJ8ICCBAAGBYYHhgKwgIIEAAYCBgeGA3CAgcQIRgKGKABwgIFECEYnwWYAwCIBgGQBgiSBwc3LjIuMy4xoAfyKrIHBzAuMi4zLjG4B4MLwgcFMC44LjXIByeACAE&sclient=gws-wiz-serp&mstk=AUtExfB7rtzBMxJR4QFWSA_suE9QyqMkBGpIGf2Ska_Kp6h4yXllrKPrH8qWqSpnJtz77jTyJMhuv0tZ8UOnqkJMBDRdYABL6ty23ZAHnUpbw3VsKAwLj58tjQ9K2YKDEcXaaWFiloYbpRVc5i-yILph6snSl_JUMGtLp_LUTcs0cW5JBUbBEU7jIirarw16gTaRmCnP8xFuNV6_IF-zl8AWk_Q5PNpuMNdkjUAYsXIcwuKpCISwUD609UImOTdEbwKMkgsvupEmoSFN2lKo2_64cHX9N2OyKLN2y9HPNcY13ws0OGi5zMqiOXNcjWoj5FcfW7u_Pkv1dDWt9Q&csuir=1&aioh=3&mtid=YX8Ca--7MNvgseMPu7b08Ao&udm=50#aof=1


