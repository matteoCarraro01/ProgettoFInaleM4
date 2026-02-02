// const searchParams = new URLSearchParams(location.search);
// const nameInput = document.getElementById('name');
// const descriptionInput = document.getElementById('description');
// const brandInput = document.getElementById('brand');
// const imageUrlInput = document.getElementById('imageUrl');
// const priceInput = document.getElementById('price');
// const btnInput = document.getElementById('btn');




// console.log(searchParams.get('id'));

// function getProduct() {
//     fetch('https://striveschool-api.herokuapp.com/api/product/' + searchParams.get('id'), {

//         headers: {
//             'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
//             'Content-Type': 'application/json'
//         },


//     })
//         .then((res) => res.json())
//         .then((data) => formValue(data))
// };

// getProduct();



// function formValue(product) {
//     nameInput.value = product.name
//     descriptionInput.value = product.description
//     brandInput.value = product.brand
//     imageUrlInput.value = product.imageUrl
//     priceInput.value = product.price



// };

// btn.addEventListener('click', async (event) => {
//     event.preventDefault()
//     const body = {
//         name: nameInput.value,
//         description: descriptionInput.value,
//         brand: brandInput.value,
//         imageUrl: imageUrlInput.value,
//         price: priceInput.value
//     }
//     console.log(body)
//     await fetch('https://striveschool-api.herokuapp.com/api/product/' + searchParams.get('id'), {

//         headers: {
//             'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(body),
//         method: 'PUT'
//     })
//     console.log('prodotto inserito correttamente')

// });


const searchParams = new URLSearchParams(location.search);
const productId = searchParams.get('id');

const nameInput = document.getElementById('name');
const descriptionInput = document.getElementById('description');
const brandInput = document.getElementById('brand');
const imageUrlInput = document.getElementById('imageUrl');
const priceInput = document.getElementById('price');
const btn = document.getElementById('btn');

console.log(productId);

function getProduct() {
    fetch('https://striveschool-api.herokuapp.com/api/product/' + searchParams.get('id'), {
        headers: {
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
            'Content-Type': 'application/json'
        }
    })
        .then(res => {
            if (!res.ok) {
                throw new Error('Errore nel recupero prodotto');
            }
            return res.json();
        })
        .then(data => formValue(data))
        .catch(err => console.error(err));
}

getProduct();

function formValue(product) {
    nameInput.value = product.name;
    descriptionInput.value = product.description;
    brandInput.value = product.brand;
    imageUrlInput.value = product.imageUrl;
    priceInput.value = product.price;
}

document.querySelector('form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const body = {
        name: nameInput.value,
        description: descriptionInput.value,
        brand: brandInput.value,
        imageUrl: imageUrlInput.value,
        price: Number(priceInput.value)
    };

    console.log(body);

    const res = await fetch(
        'https://striveschool-api.herokuapp.com/api/product/' + productId,
        {
            headers: {
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            method: 'GET'
        }
    );

    if (res.ok) {
        console.log('prodotto inserito correttamente');
    } else {
        console.error('errore aggiornamento prodotto');
    }
});
