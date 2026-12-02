
const categories = [
    {
        id: "shirtProducts",
        name: "Рубашка",
        prefix: "Рубашка",
        count: 50,
        price: 180,
        images: [
            "photo-1596755094514-f87e34085b2c",
            "photo-1603252109303-2751441dd157",
            "photo-1598033129183-c4f50c736f10"
        ]
    },
    {
        id: "pantsProducts",
        name: "Брюки",
        prefix: "Брюки",
        count: 50,
        price: 260,
        images: [
            "photo-1473966968600-fa801b869a1a",
            "photo-1624378439575-d8705ad7ae80",
            "photo-1594633312681-425c7b97ccd1"
        ]
    },
    {
        id: "shoeProducts",
        name: "Кроссовки",
        prefix: "Кроссовки",
        count: 50,
        price: 390,
        images: [
            "photo-1542291026-7eec264c27ff",
            "photo-1495555961986-6d4c1ecb7be3",
            "photo-1552346154-21d32810aba3"
        ]
    }
];

let cart = [];

function createProducts(category) {
    const container = document.getElementById(category.id);

    for (let i = 1; i <= category.count; i++) {
        const price = category.price + (i % 10) * 15;

        const image = category.images[
            (i - 1) % category.images.length
        ];

        const product = document.createElement("div");
        product.className = "product";

        product.innerHTML = `
            <img
                src="https://images.unsplash.com/${image}?auto=format&fit=crop&w=600&q=80"
                alt="${category.prefix} ${i}"
                loading="lazy"
            >

            <div class="product-info">
                <h3>${category.prefix} №${i}</h3>

                <p class="price">${price} сомони</p>

                <button onclick="addToCart(
                    '${category.prefix} №${i}',
                    ${price}
                )">
                    Добавить в корзину
                </button>
            </div>
        `;

        container.appendChild(product);
    }
}

categories.forEach(createProducts);

function addToCart(name, price) {
    cart.push({ name, price });

    updateCart();

    alert("Товар добавлен в корзину!");
}

function updateCart() {
    document.getElementById("cartCount").textContent =
        cart.length;

    const items = document.getElementById("cartItems");

    if (cart.length === 0) {
        items.textContent = "Корзина пока пустая.";
    } else {
        items.innerHTML = "";

        cart.forEach((item, index) => {
            const div = document.createElement("p");

            const name = document.createElement("span");
            name.textContent = item.name + " — " +
                item.price + " сомони ";

            const remove = document.createElement("button");
            remove.textContent = "Удалить";
            remove.onclick = () => {
                cart.splice(index, 1);
                updateCart();
            };

            div.append(name, remove);
            items.appendChild(div);
        });
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    document.getElementById("total").textContent = total;
}

function showCart() {
    document.getElementById("cartSection")
        .scrollIntoView({ behavior: "smooth" });
}

function checkout() {
    if (cart.length === 0) {
        alert("Сначала добавьте товар в корзину!");
        return;
    }

    alert("Спасибо за заказ! Это демонстрационный магазин.");
}
