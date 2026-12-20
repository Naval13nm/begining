let finaldata = [];

function adddata(finaldata) {
     let Parent = document.getElementById('parent')
        Parent.style.display = 'flex';
        Parent.style.flexWrap = 'wrap';          // Allows cards to wrap onto multiple rows
        Parent.style.justifyContent = 'center';
        Parent.style.gap = '20px';               // Adds space between the cards
        Parent.style.padding = '20px';
        Parent.style.width = '100%';             // Fixed from 100vh to 100%
        Parent.style.boxSizing = 'border-box';

    let i = 1;
    while (i < 11) {
       

        let itemheading = document.createElement('div');
        itemheading.textContent = finaldata[i].title;
        itemheading.style.fontSize = '18px';
        itemheading.style.fontWeight = 'bold';
        itemheading.style.margin = '8px 0';

        let itemid = document.createElement('div');
        itemid.textContent = `ID: ${finaldata[i].id}`;
        itemid.style.fontSize = '12px';
        itemid.style.color = 'gray';

        let itemdesciption = document.createElement('div');
        itemdesciption.textContent = finaldata[i].description;
        itemdesciption.style.fontSize = '14px';
        itemdesciption.style.color = '#444';
        itemdesciption.style.marginBottom = '12px';

        let itemprice = document.createElement('div');
        itemprice.textContent = `$${finaldata[i].price}`;
        itemprice.style.fontSize = '16px';
        itemprice.style.fontWeight = 'bold';
        itemprice.style.color = 'green';

        let image=document.createElement('img')
        image.src=finaldata[i].thumbnail
        image.style.width='100%'
        image.style.height='150px'
        image.style.objectFit='cover'
        image.style.borderRadius='8px'
        image.alt=finaldata[i].title



        let finalchild = document.createElement('div');
         finalchild.style.display = 'flex';
        finalchild.style.flexDirection = 'column';
        finalchild.style.justifyContent = 'space-between'; // Pushes price to the bottom
        finalchild.style.width = '280px';                  // Practical card width
        finalchild.style.padding = '20px';                 // Space inside the card
        finalchild.style.border = '1px solid #ccc';        // Card border
        finalchild.style.borderRadius = '10px';            // Rounded corners
        finalchild.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)'; // Card shadow
        finalchild.style.backgroundColor = '#fff';
        finalchild.style.fontFamily = 'sans-serif';



        // finalchild.append(`id: ${itemid.textContent} `, ` title: ${itemheading.innerHTML}`, `description: ${itemdesciption.innerText}`, ` price: ${itemprice.innerText} `)

        finalchild.append(image,itemid, itemheading, itemdesciption, itemprice)


        Parent.append(finalchild)
        i++;



    }
}


let promise = new Promise((resolve, reject) => {
    fetch('https://dummyjson.com/products').then((response) => {
        if (!response.ok) {
            throw new Error('error');
        }
        // console.log(response);
        resolve(response);

    }).catch((error) => {
        // console.log(error)
        reject(error);
    })
})

promise
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        data.products.map((x) => {
            if (x.id == '11') {
                return finaldata;
            }
            else {
                finaldata[x.id] = x;
            }
        })
      
        adddata(finaldata)
        // console.log(finaldata[10].title)
    })

    .catch((error) => {
        console.log(error)
    })

