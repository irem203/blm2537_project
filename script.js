// ürün bilgilerinin olduğu dizi
const productList = [//productlist bir javascript dizisi
    {
        id: 1,
        name: "Gri Bol Paça Eşofman",
        price: 1299,
        image: "images/esofman.webp",
        category: "bottoms"
    },
    {
        id: 2,
        name: "Açık Mavi Bol Paça Jean",
        price: 899,
        image: "images/kotpant.webp",
        category: "bottoms"
    },
    {
        id: 3,
        name: "Siyah Deri Bomber Ceket",
        price: 2499,
        image: "images/sismemont.webp",
        category: "outerwear"
    },
    {
        id: 4,
        name: "Siyah Bol Paça Eşofman",
        price: 799,
        image: "images/siyahpant.jpg",
        category: "bottoms"
    },
    {
        id: 5,
        name: "Kahverengi Süet Bomber Ceket",
        price: 1899,
        image: "images/suetbomber.webp",
        category: "outerwear"
    },
    {
        id: 6,
        name: "Bej Trençkot",
        price: 2199,
        image: "images/trenckot.webp",
        category: "outerwear"
    },
    {
        id: 7,
        name: "Kahverengi Triko Hırka",
        price: 1099,
        image: "images/yelek.webp",
        category: "tops"
    },
    {
        id: 8,
        name: "Yeşil Omuz Çantası",
        price: 1099,
        image: "images/yesilcanta.jpg",
        category: "bags"
    },
    {
        id: 9,
        name: "Beyaz V Yaka Bluz",
        price: 1099,
        image: "images/vyakatshırt.jpg",
        category: "tops"
    },
    {
        id: 10,
        name: "Siyah Omuz Çantası",
        price: 1099,
        image: "images/omuzcanta.jpg",
        category: "bags"
    },
    {
        id: 11,
        name: "Siyah Deri Ceket",
        price: 1099,
        image: "images/dericeket.webp",
        category: "outerwear"
    },
    {
        id: 12,
        name: "Gri Büyük Boy Çanta",
        price: 1099,
        image: "images/canta.jpg",
        category: "bags"
    },
    {
        id: 13,
        name: "Kahverengi Desenli Kazak",
        price: 1099,
        image: "images/hayvankazak.jpg",
        category: "tops"
    },
    {
        id: 14,
        name: "Siyah Deri Pantolon",
        price: 1099,
        image: "images/deripant.jpg",
        category: "bottoms"
    },
    {
        id: 15,
        name: "Kahverengi Baskılı Tişört",
        price: 1099,
        image: "images/tshirt.jpg",
        category: "tops"
    }
];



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




//  ürün listeleme ve filtreleme
if (window.location.pathname.endsWith('products.html')) {

    const productGrid = document.getElementById('productGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceSort = document.getElementById('priceSort');
    const productCount = document.getElementById('productCount');
    const noResults = document.getElementById('noResults');

    // URL üzerinden arama kelimesini alma
    const params = new URLSearchParams(window.location.search);

    const searchText = (params.get('search') || '')
        .toLocaleLowerCase('tr-TR').trim();

    // Ana sayfadan seçilen kategoriyi alma
    const selectedCategory = params.get('category') || 'all';

    const validCategories = [
        'all', 'outerwear', 'tops', 'bottoms', 'bags'
    ];

    if (validCategories.includes(selectedCategory)) {
        categoryFilter.value = selectedCategory;
    }

    // Ürünleri ekranda gösterme
    function displayProducts(products) {

        productGrid.innerHTML = '';

        products.forEach(function(product) {

            const article = document.createElement('article');

            article.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price.toLocaleString('tr-TR')} TL</p>
                <button type="button" class="add-to-cart"
                    data-id="${product.id}" disabled>
                    Sepete Ekle
                </button>
            `;

            productGrid.appendChild(article);
        });

        productCount.textContent = products.length + ' ürün bulundu.';

        if (products.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }

    // Arama kategori filtreleme ve fiyat sıralama
    function filterProducts() {

        const category = categoryFilter.value;
        const sortType = priceSort.value;

        let filteredProducts = productList.filter(function(product) {

            const productName = product.name
                .toLocaleLowerCase('tr-TR');

            const matchesSearch = productName.includes(searchText);

            const matchesCategory =
                category === 'all' || product.category === category;

            return matchesSearch && matchesCategory;
        });

        // Fiyata göre sıralama
        if (sortType === 'ascending') {

            filteredProducts.sort(function(a, b) {
                return a.price - b.price;
            });

        } else if (sortType === 'descending') {

            filteredProducts.sort(function(a, b) {
                return b.price - a.price;
            });
        }

        displayProducts(filteredProducts);
    }

    // Seçimler değiştiğinde ürünleri yeniden listeleme
    categoryFilter.addEventListener('change', filterProducts);

    priceSort.addEventListener('change', filterProducts);

    // Sayfa ilk açıldığında ürünleri gösterme
    filterProducts();
}


//login signup formları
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
            message.textContent = 'Please enter a valid E-posta Adresi.';
            message.style.color = 'red';
        }

        else if (password.length < 8) {
            message.textContent = 'Şifre en az 8 karakter olmalıdır.';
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
            message.textContent = 'Please enter a valid E-posta Adresi.';
            message.style.color = 'red';
        }

        else if (password.length < 8) {
            message.textContent = 'Şifre en az 8 karakter olmalıdır.';
            message.style.color = 'red';
        }

        else if (password !== confirmPassword) {
            message.textContent = 'Şifreler eşleşmiyor.';
            message.style.color = 'red';
        }

        else {
            
                window.location.href = 'login.html';

        }
    });
}