// 1. creare una funzione per ricevere per fare una fetch per i prodotti
// 2. ciclo sull'array per mostrare i risultati a schermo
// 3. creare una funzione che crea la card del prodotto



const divContainer = document.getElementById('cardsContainer')
const eleTheme = document.querySelector('#theme-selector');
//const mainCard = document.getElementById('main');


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
    <a href="#" class="btn btn-primary">Dettagli</a>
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



