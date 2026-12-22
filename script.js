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
                    data-id="${product.id}">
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


//  Sepet yönetimi

// Sepet verilerini alma
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Sepet verilerini geçici olarak saklama
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Sepete ürün ekleme
function addToCart(productId) {

    const product = productList.find(function(product) {
        return product.id === productId;
    });

    if (!product) {
        return;
    }

    // Ürün daha önce sepete eklenmiş mi kontrolu
    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveCart();
}

// Ürün adedini değiştirme
function changeQuantity(productId, amount) {

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    if (item) {

        item.quantity += amount;

        if (item.quantity < 1) {
            item.quantity = 1;
        }

        saveCart();
        displayCart();
    }
}

// Sepetten ürün silme
function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    saveCart();
    displayCart();
}

// Sepet toplamını hesaplama
function calculateTotal() {

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    return total;
}

// Toplam ürün adedini hesaplama
function calculateQuantity() {

    let quantity = 0;

    cart.forEach(function(item) {
        quantity += item.quantity;
    });

    return quantity;
}


// Sepetteki ürünleri ekrana yazdırma
function displayCart() {

    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');

    if (!cartItems) {
        return;
    }

    cartItems.innerHTML = '';

    // Sepet boşsa
    if (cart.length === 0) {

        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';

        return;
    }

    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';

    // Sepetteki ürünleri tek tek oluşturma
    cart.forEach(function(item) {

        const article = document.createElement('article');

        article.classList.add('cart-item');

        article.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="item-info">
                <h3>${item.name}</h3>

                <p>${item.price.toLocaleString('tr-TR')} TL</p>

                <div class="quantity-control">

                    <button type="button" class="decrease-btn"
                        data-id="${item.id}">-</button>

                    <span>${item.quantity}</span>

                    <button type="button" class="increase-btn"
                        data-id="${item.id}">+</button>

                </div>

                <p class="item-total">
                    Ürün Toplamı:
                    ${(item.price * item.quantity).toLocaleString('tr-TR')} TL
                </p>

            </div>

            <button type="button" class="remove-btn"
                data-id="${item.id}">
                Kaldır
            </button>
        `;

        cartItems.appendChild(article);
    });

    // Sipariş özetini güncelleme
    const total = calculateTotal();

    document.getElementById('totalQuantity').textContent =
        calculateQuantity();

    document.getElementById('subtotal').textContent =
        total.toLocaleString('tr-TR') + ' TL';

    document.getElementById('cartTotal').textContent =
        total.toLocaleString('tr-TR') + ' TL';
}

// Sepet butonlarının tıklanma olayları
document.addEventListener('click', function(event) {

    const target = event.target;

    if (target.classList.contains('add-to-cart')) {

        const productId = Number(target.dataset.id);

        addToCart(productId);

        target.textContent = 'Sepete Eklendi ✓';

        setTimeout(function() {
            target.textContent = 'Sepete Ekle';
        }, 1200);
    }

    else if (target.classList.contains('increase-btn')) {

        const productId = Number(target.dataset.id);

        changeQuantity(productId, 1);
    }

    else if (target.classList.contains('decrease-btn')) {

        const productId = Number(target.dataset.id);

        changeQuantity(productId, -1);
    }

    else if (target.classList.contains('remove-btn')) {

        const productId = Number(target.dataset.id);

        removeFromCart(productId);
    }
});

// Sepet sayfası açıldığında ürünleri göster
displayCart();



// 8. Hafta - Sipariş yönetimi

// Önceden kaydedilmiş siparişleri alma
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// Siparişleri kalıcı olarak saklama
function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Sipariş tamamlama
function completeOrder() {

    if (cart.length === 0) {
        return;
    }

    const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleDateString('tr-TR'),
        products: cart.map(function(item) {
            return {
                name: item.name,
                quantity: item.quantity,
                price: item.price
            };
        }),
        quantity: calculateQuantity(),
        total: calculateTotal(),
        status: 'Sipariş Alındı'
    };

    // Yeni siparişi  ekleme
    orders.unshift(newOrder);

    // Siparişleri kaydetme
    saveOrders();

    // Sepeti boşaltma
    cart = [];

    saveCart();

    displayCart();

    alert('Siparişiniz başarıyla oluşturuldu!');

    // Profil sayfasına yönlendirme
    window.location.href = 'profile.html';
}



// Sipariş geçmişini dinamik listeleme
function displayOrders() {

    const orderList = document.getElementById('orderList');
    const orderTable = document.getElementById('orderTable');
    const emptyOrders = document.getElementById('emptyOrders');
    const orderCount = document.getElementById('orderCount');

    // Profil sayfasında değilsek fonksiyonu durdur
    if (!orderList) {
        return;
    }

    orderList.innerHTML = '';

    orderCount.textContent = orders.length + ' sipariş bulundu.';

    // Sipariş bulunmuyorsa
    if (orders.length === 0) {

        emptyOrders.style.display = 'block';
        orderTable.style.display = 'none';

        return;
    }

    emptyOrders.style.display = 'none';
    orderTable.style.display = 'table';

    // Siparişleri tek tek listeleme
    orders.forEach(function(order) {

        const row = document.createElement('tr');

        const productNames = order.products.map(function(product) {
            return product.name + ' (' + product.quantity + ' adet)';
        }).join(', ');

        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.date}</td>
            <td>${productNames}</td>
            <td>${order.quantity}</td>
            <td>
                <span class="order-status">
                    ${order.status}
                </span>
            </td>
            <td>${order.total.toLocaleString('tr-TR')} TL</td>
        `;

        orderList.appendChild(row);
    });
}

// Siparişi Tamamla butonunun kontrolü
const checkoutBtn = document.getElementById('checkoutBtn');

if (checkoutBtn) {

    checkoutBtn.addEventListener('click', function() {
        completeOrder();
    });
}

// Profil sayfası açıldığında siparişleri göster
displayOrders();
