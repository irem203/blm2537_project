
const openBtn = document.getElementById('openMenu');
const closeBtn = document.getElementById('closeMenu');
const sideMenu = document.querySelector('.side-menu');

// menu butonuna tıklayınca 
openBtn.addEventListener('click', function() {
    sideMenu.classList.add('active');
});

//   Kapat tıklayınca menüden active sınıfını çıkar
closeBtn.addEventListener('click', function() {
    sideMenu.classList.remove('active');
});

document.addEventListener('keydown', function(event){
    if(event.key == 'Escape'){
        sideMenu.classList.remove('active');
    }
});

document.addEventListener('click', function(event){
    if(!sideMenu.contains(event.target) && event.target !== openBtn)
        sideMenu.classList.remove('active');
});



if (window.location.pathname.endsWith('products.html')) {

    const params = new URLSearchParams(window.location.search);
    const searchText = (params.get('search') || '').toLocaleLowerCase('tr-TR').trim();
    const products = document.querySelectorAll('.product-grid article');
    const noResults = document.getElementById('noResults');

    let foundCount = 0;


    products.forEach(function(product) {

        const productName = product.querySelector('h3').textContent.toLocaleLowerCase('tr-TR');

        if (productName.includes(searchText)) {
            product.style.display = '';
            foundCount++;
        } else {
            product.style.display = 'none';
        }

    });

    if(foundCount == 0){
        noResults.style.display = 'block';
    }
    else{
        noResults.style.display = 'none'
    }

}

const loginForm = document.getElementById('loginForm');

if (loginForm) {

    loginForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword').value;
        const message = document.getElementById('loginMessage');

        if (email.value.trim() === '' || password.trim() === '') {
            message.textContent = 'Please fill in all fields.';
            message.style.color = 'red';
        }

        else if (email.validity.typeMismatch) {
            message.textContent = 'Please enter a valid email address.';
            message.style.color = 'red';
        }

        else if (password.length < 8) {
            message.textContent = 'Password must be at least 8 characters.';
            message.style.color = 'red';
        }

        else {
    window.location.href = 'profile.html';
}
    });
}


const signupForm = document.getElementById('signupForm');

if (signupForm) {

    signupForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const fullName = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail');
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const message = document.getElementById('signupMessage');

        if (fullName === '' || email.value.trim() === '' ||
            password.trim() === '' || confirmPassword.trim() === '') {

            message.textContent = 'Please fill in all fields.';
            message.style.color = 'red';
        }

        else if (email.validity.typeMismatch) {
            message.textContent = 'Please enter a valid email address.';
            message.style.color = 'red';
        }

        else if (password.length < 8) {
            message.textContent = 'Password must be at least 8 characters.';
            message.style.color = 'red';
        }

        else if (password !== confirmPassword) {
            message.textContent = 'Passwords do not match.';
            message.style.color = 'red';
        }

        else {
            
                window.location.href = 'login.html';

        }
    });
}