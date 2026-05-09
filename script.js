
const products = [
    { name: "Тарелька 'Синий букет'", price: "1 200 сом", img: "1.jpg" },
    { name: "Тарелька 'Свободная птичка'", price: "1 200 cом ", img:"7.jpg"},
    { name: "Чайная пара 'Классика' 3шт", price: "2 500 сом", img: "3.jpg" },
    { name: "Сахарница росписная", price: "1 800 сом", img: "2.jpg" },
    { name: "Ваза для фруктов", price: "4 200 сом", img: "4.jpg" },
    { name: "Зaварочный чайник", price: "3 000 сом", img: "5.jpg"},
    { name: "Супница'Золотая кайма'", price: "5 500 сом", img: "6.jpg"},
];

function renderProducts() {
    const container = document.getElementById('product-container');
    container.innerHTML = ``;

    products.forEach(item => {
        const cardHTML = `
            <div class="col-md-3">
                <div class="card shadow-sm h-100 text-center">
                    <img src="${item.img}" class="card-img-top" alt="${item.name}">
                    <div class="card-body">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="card-text text-primary fw-bold">${item.price}</p>
                        <button class="btn btn-outline-primary btn-sm">Купить</button>
                    </div>
                </div>
            </div>
         ` ; 
        container.innerHTML += cardHTML;
    });
}


const orderForm = document.getElementById('orderForm');
const userNameInput = document.getElementById('userName');
const welcomeMsg = document.getElementById('welcomeMessage');


window.onload = () => {
    renderProducts();
    const savedName = localStorage.getItem('lastUser');
    if (savedName) {
        welcomeMsg.innerText = `С возвращением ${savedName}!`;
    }
};

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = userNameInput.value.trim();
    const error = document.getElementById('nameError');

    if (name === "") {
        error.classList.remove('d-none');
    } else {
        error.classList.add('d-none');
        localStorage.setItem('lastUser', name); 
        alert(`Заявка успешно отправлена!`);
        welcomeMsg.innerText =` Спасибо, ${name}! Мы свяжемся с вами.`;
        orderForm.reset();
    }
});
