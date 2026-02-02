// 1. usare boostrap

// 2. pagina di back-office con la lista di prodotti (tabella o card) per ogni elemento abbiamo il pulsante per navigare alla pagina di modifica

// 3. Sopra alla tabella fare il form per l'inserimento di un nuovo prodotto

// 4. url searchparams per dettagli prodotto su una nuova pagina che ha anche un prodotto
// ricordarsi di fare la fetch per i dettagli per popolare il form

// 5. ogni riga della tabella ha anche il pulsante della cancellazione (fetch con delete per cancellare)

// 6. fare una pagina di e-commerce stile card con la lista dei prodotti

// 7. cliccando sui dettagli si apre la pagina con più dettagli diversa della pagina dettagli di back office


// EXTRA

// 1. gestione degli errori per gli utenti
// 2. gestione degli spinner durante il caricamento
// 3. gestione della ricerca sia frontend che backend 


// fare una funzione che prende gli input del form e li mette in un JSON che passiamo nel form

const nameInput = document.getElementById('name');
const descriptionInput = document.getElementById('description');
const brandInput = document.getElementById('brand');
const imageUrlInput = document.getElementById('imageUrl');
const priceInput = document.getElementById('price');
const btnInput = document.getElementById('btn');
const eleTheme = document.querySelector('#theme-selector');
const divContainer = document.getElementById('cardsContainer')


btn.addEventListener('click', async (event) => {
    event.preventDefault()
    const body = {
        name: nameInput.value,
        description: descriptionInput.value,
        brand: brandInput.value,
        imageUrl: imageUrlInput.value,
        price: priceInput.value
    }
    console.log(body)
    await fetch('https://striveschool-api.herokuapp.com/api/product', {
        headers: {
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body),
        method: 'POST'
    })
    console.log('prodotto inserito correttamente')

});



function getProducts() {
    fetch('https://striveschool-api.herokuapp.com/api/product', {

        headers: {
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MWQwZGY1Y2I1ZDAwMTU0ZjQzNTYiLCJpYXQiOjE3Njk1NDQ5NzQsImV4cCI6MTc3MDc1NDU3NH0.smpMR7knRBVvS6iMfLn7UdTwTQqSmXpSxdlN7RrlgMY',
            'Content-Type': 'application/json'
        },


    })
        .then((res) => res.json())
        .then((data) => productsArray(data))

};

function productsArray(arrayProducts) {
    const productsCard = arrayProducts.map((product) => cardProduct(product))
    divContainer.innerHTML = productsCard.join(' ');
}

// function mapProduct(product) {
//     return cardProduct(product)

// }



getProducts()

function cardProduct(phone) {
    return `<div class="col-12 col-md-3"><div class="card">
  <img src="${phone.imageUrl}" class="card-img-top" alt="${phone.name}">
  <div class="card-body">
    <h5 class="card-title">${phone.name}</h5>
    <p class="card-text">${phone.description}</p>
    <p class="card-text">${phone.price}</p>
    <a href="dettagli.html?id=${phone._id}" class="btn btn-primary">Dettagli</a>
  </div>
</div> 
    </div> 
`


};































let currentTheme = localStorage.getItem('theme');
if (!['light', 'dark'].includes(currentTheme)) {
    localStorage.setItem('theme', 'light');
    currentTheme = 'light';
}
document.body.dataset.bsTheme = currentTheme;
eleTheme.value = currentTheme;

eleTheme.addEventListener('change', function () {
    // console.log(this.value);
    const newTheme = this.value;
    document.body.dataset.bsTheme = newTheme;
    localStorage.setItem('theme', newTheme);
});