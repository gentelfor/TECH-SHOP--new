<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tech Shop - Bilar Informatique</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <script src="https://unpkg.com/lucide-icons@latest"></script>
</head>
<body class="bg-gray-100">
  <!-- Header -->
  <header class="bg-white shadow-md p-4 flex justify-between items-center">
    <div class="flex items-center gap-2">
      <img src="logo.png" alt="Tech Shop" class="w-12 h-12">
      <h1 class="text-2xl font-bold text-blue-600">Tech Shop</h1>
    </div>
    <button class="border px-4 py-2 rounded flex items-center gap-2">
      <i data-lucide="shopping-cart"></i> (<span id="cart-count">0</span>)
    </button>
  </header>

  <!-- Hero Section -->
  <section class="bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center py-16">
    <h2 class="text-4xl font-bold">Bienvenue chez Tech Shop</h2>
    <p class="mt-2 text-lg">Tout pour vos PC, smartphones et accessoires</p>
    <button class="mt-4 bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-lg">Découvrir les Produits</button>
  </section>

  <!-- Products -->
  <main class="p-6 grid md:grid-cols-3 gap-6" id="product-list"></main>

  <!-- Footer -->
  <footer class="bg-gray-900 text-gray-300 text-center p-4 mt-6">
    <p>© 2025 Tech Shop - Bilar Informatique</p>
  </footer>

  <script>
    lucide.createIcons();

    const products = [
      { id: 1, name: "Laptop Dell XPS 15", price: 250000, icon: "laptop" },
      { id: 2, name: "iPhone 15 Pro Max", price: 350000, icon: "smartphone" },
      { id: 3, name: "Logitech G502 Mouse", price: 12000, icon: "headphones" },
    ];

    const cart = [];
    const productList = document.getElementById("product-list");
    const cartCount = document.getElementById("cart-count");

    function renderProducts() {
      productList.innerHTML = "";
      products.forEach(product => {
        const card = document.createElement("div");
        card.className = "bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center";
        card.innerHTML = `
          <i data-lucide="${product.icon}" class="text-blue-600 text-5xl mb-4"></i>
          <h3 class="text-lg font-semibold">${product.name}</h3>
          <p class="text-gray-500">${product.price} DA</p>
          <button class="mt-4 w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded" onclick="addToCart(${product.id})">
            Ajouter au Panier
          </button>
        `;
        productList.appendChild(card);
      });
      lucide.createIcons();
    }

    function addToCart(id) {
      const product = products.find(p => p.id === id);
      cart.push(product);
      cartCount.textContent = cart.length;
    }

    renderProducts();
  </script>
</body>
</html>
