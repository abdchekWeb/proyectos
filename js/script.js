// =========================================================================
// ENTRELÍNEAS - LIBRERÍA ONLINE
// Main Logic (Cart, Search, Filtering, Rendering)
// =========================================================================

// Mock Data
const initialProducts = [
  {
    id: 1,
    title: 'Cosmos y Física',
    category: 'libros',
    type: 'Ciencia',
    author: 'Carl S.',
    price: 24.99,
    originalPrice: null,
    image: 'assets/img/libro_ciencia.png',
    isNew: true,
    isOferta: false
  },
  {
    id: 2,
    title: 'Historia Antigua',
    category: 'libros',
    type: 'Historia',
    author: 'Mary B.',
    price: 32.00,
    originalPrice: null,
    image: 'assets/img/libro_historia.png',
    isNew: false,
    isOferta: false
  },
  {
    id: 3,
    title: 'La Última Sombra',
    category: 'libros',
    type: 'Novela',
    author: 'A. Christie',
    price: 18.50,
    originalPrice: 22.00,
    image: 'assets/img/libro_novela.png',
    isNew: false,
    isOferta: true
  },
  {
    id: 4,
    title: 'Fundamentos de Código',
    category: 'libros',
    type: 'Tecnología',
    author: 'Ada L.',
    price: 45.00,
    originalPrice: null,
    image: 'assets/img/libro_tecnologia.png',
    isNew: true,
    isOferta: false
  },
  {
    id: 5,
    title: 'Cuaderno Premium Piel',
    category: 'papeleria',
    type: 'Cuadernos',
    author: 'EntreLíneas',
    price: 15.99,
    originalPrice: null,
    image: 'assets/img/cuaderno_premium.png',
    isNew: true,
    isOferta: false
  },
  {
    id: 6,
    title: 'Set Bolígrafos Elegantes',
    category: 'papeleria',
    type: 'Escritura',
    author: 'Parker',
    price: 28.50,
    originalPrice: 35.00,
    image: 'assets/img/Set_Bolígrafos_Elegantes.png', // reusing existing generated image due to quota
    isNew: false,
    isOferta: true
  },
  {
    id: 7,
    title: 'Mochila Urbana Lona',
    category: 'papeleria',
    type: 'Bolsas',
    author: 'UrbanStyle',
    price: 55.00,
    originalPrice: null,
    image: 'assets/img/Mochila_Urbana_Lona.png', // reusing existing generated image
    isNew: false,
    isOferta: false
  },
   {
    id: 8,
    title: 'Auge Y Reinado De Los Mamíferos',
    category: 'libros',
    type: 'Ciencia',
    author: 'Brusatte Steve',
    price: 23.66,
    originalPrice: 24.90,
    image: 'assets/img/Auge_Y_Reinado_De_Los_Mamíferos.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 9,
    title: 'Manual Del Astrónomo Aficionado',
    category: 'libros',
    type: 'Ciencia',
    author: 'Ángel Molina Quintiana',
    price: 19.95,
    originalPrice: null,
    image: 'assets/img/Manual_Del_Astrónomo_Aficionado.png',
    isNew: true,
    isOferta: false
  },
   {
    id: 10,
    title: 'El Arte De La Guerra',
    category: 'libros',
    type: 'Historia',
    author: 'Sun Tzu',
    price: 12.95,
    originalPrice: 15.95,
    image: 'assets/img/El_Arte_De_La_Guerra.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 11,
    title: 'Nuevas Evidencias Científicas De La Existencia De Dios',
    category: 'libros',
    type: 'Ciencia',
    author: 'Juan José Sanguineti',
    price: 12.95,
    originalPrice: 15.95,
    image: 'assets/img/Nuevas_Evidencias_Científicas_De_La_Existencia_De_Dios.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 12,
    title: 'Maletín Para Pc',
    category: 'papeleria',
    type: 'Bolsas',
    author: 'LAOSHIZI',
    price: 52.00,
    originalPrice: null,
    image: 'assets/img/Maletín_Para_Pc.png',
    isNew: true,
    isOferta: false
  },
   {
    id: 13,
    title: 'España Macabra',
    category: 'libros',
    type: 'Historia',
    author: 'Gorka López de Munain y Miriam Beltrán Valiente',
    price: 33.20,
    originalPrice: 34.95,
    image: 'assets/img/España_Macabra.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 14,
    title: 'Salamanca, Capital Del Conocimiento',
    category: 'libros',
    type: 'Historia',
    author: 'Pedro Insua',
    price: 17.95,
    originalPrice: 18.95,
    image: 'assets/img/Salamanca_Capital_De_Conocimiento.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 15,
    title: 'El Amor En Los Tiempos Del Cólera',
    category: 'libros',
    type: 'Novela',
    author: 'Gabriel García Márquez',
    price: 20.81,
    originalPrice: 21.90,
    image: 'assets/img/El_Amor_En_Los_Tiempos_Del_Cólera.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 16,
    title: 'Orgullo Y Prejuicio',
    category: 'libros',
    type: 'Novela',
    author: 'Jane Austen',
    price: 25.60,
    originalPrice: 26.95,
    image: 'assets/img/Orgullo_Y_Prejuicio.png',
    isNew: true,
    isOferta: true
  },
   {
    id: 17,
    title: 'El Retrato De Dorian Gray',
    category: 'libros',
    type: 'Novela',
    author: 'Oscar Wilde',
    price: 14.20,
    originalPrice: 14.95,
    image: 'assets/img/El_Retrato_De_Dorian_Gray.png',
    isNew: true,
    isOferta: true
  }, 
   {
    id: 18,
    title: 'Máquinas Electricas',
    category: 'libros',
    type: 'Tecnología',
    author: 'Franklin Sanchez Y Gabriel Moreano',
    price: 25.95,
    originalPrice: 39.95,
    image: 'assets/img/Máquinas_Electricas.png',
    isNew: true,
    isOferta: true
  }, 
   {
    id: 19,
    title: 'El Código De La Emoción',
    category: 'libros',
    type: 'Tecnología',
    author: 'Franklin Sanchez Y Gabriel Moreano',
    price: 50.00,
    originalPrice: 100.00,
    image: 'assets/img/El_Código_De_La_Emoción.png',
    isNew: true,
    isOferta: true
  }, 
   {
    id: 20,
    title: 'Agentes Ia',
    category: 'libros',
    type: 'Tecnología',
    author: 'Franklin Sanchez Y Gabriel Moreano',
    price: 19.95,
    originalPrice: null,
    image: 'assets/img/Agentes_Ia.png',
    isNew: true,
    isOferta: false
  }, 

];

// =========================================================================
// LOCALSTORAGE DATA API
// =========================================================================
function getProducts() {
  const stored = localStorage.getItem('products');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {
      console.warn("Corrupción de memoria en products detectada.");
    }
  }
  // fallback to initialProducts and save
  saveProducts(initialProducts);
  return initialProducts;
}

function saveProducts(prods) {
  localStorage.setItem('products', JSON.stringify(prods));
}

function addProduct(prod) {
  const prods = getProducts();
  // Ensure numeric ID
  prod.id = prods.length > 0 ? Math.max(...prods.map(p => p.id)) + 1 : 1;
  prods.push(prod);
  saveProducts(prods);
  products = getProducts(); // update global reference
}

function updateProduct(updatedProd) {
  let prods = getProducts();
  const index = prods.findIndex(p => p.id == updatedProd.id);
  if (index !== -1) {
    prods[index] = updatedProd;
    saveProducts(prods);
    products = getProducts();
  }
}

function deleteProduct(id) {
  let prods = getProducts();
  prods = prods.filter(p => p.id != id);
  saveProducts(prods);
  products = getProducts();
}

let products = getProducts();

// Global State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const cartCountElements = document.querySelectorAll('.cart-count');

// =========================================================================
// INITIALIZATION
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  setupMobileMenu();
  setupSearch();

  // Route specific initializations based on page body id/class or url checking
  const path = window.location.pathname;
  
  if (path.includes('index') || path === '/' || path.endsWith('/')) {
    const destacadosProducts = products.filter(p => p.isDestacado);
    // Fallback: si el Admin no ha puesto la estrellita a nada todavía, rellenar el hueco visual con los nuevos
    const displayProducts = destacadosProducts.length > 0 ? destacadosProducts : products.filter(p => p.isNew);
    renderProducts(displayProducts.slice(0, 4), 'destacados-grid');
  } else if (path.includes('libros')) {
    setupFilters('libros');
    renderProducts(products.filter(p => p.category === 'libros'), 'libros-grid');
  } else if (path.includes('papeleria')) {
    setupFilters('papeleria');
    renderProducts(products.filter(p => p.category === 'papeleria'), 'papeleria-grid');
  } else if (path.includes('novedades')) {
    renderProducts(products.filter(p => p.isNew), 'novedades-grid');
  } else if (path.includes('ofertas')) {
    renderProducts(products.filter(p => p.isOferta), 'ofertas-grid');
  } else if (path.includes('carrito')) {
    renderCartPage();
  } else if (path.includes('pago')) {
    renderPaymentPage();
  } else if (path.includes('detalle')) {
    loadProductDetail();
  }
});

// =========================================================================
// RENDER HELPERS
// =========================================================================
function renderProducts(productArray, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = '';
  
  if (productArray.length === 0) {
    container.innerHTML = '<p>No se encontraron productos que coincidan con la búsqueda.</p>';
    return;
  }

  productArray.forEach(product => {
    let badgesHTML = '';
    if (product.isOferta) badgesHTML += `<div class="badge oferta" style="top: 40px">Oferta</div>`;
    if (product.isNew) badgesHTML += `<div class="badge nuevo">Nuevo</div>`;
    
    let priceHTML = `<div class="product-price">${product.price.toFixed(2)}€</div>`;
    if (product.isOferta && product.originalPrice) {
      priceHTML = `
        <div style="display:flex; align-items:center;">
          <span class="price-original">${product.originalPrice.toFixed(2)}€</span>
          <span class="product-price">${product.price.toFixed(2)}€</span>
        </div>
      `;
    }

    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${badgesHTML}
      <a href="detalle.html?id=${product.id}" class="product-img-wrapper">
        <img src="${product.image}" alt="${product.title}">
      </a>
      <div class="product-info">
        <div class="product-category">${product.type}</div>
        <h3 class="product-title"><a href="detalle.html?id=${product.id}">${product.title}</a></h3>
        <div class="product-author">${product.author}</div>
        <div class="product-footer">
          ${priceHTML}
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Añadir al carrito">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// =========================================================================
// CART LOGIC
// =========================================================================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartUI();
  
  // Optional: Show some toast/notification here
  alert(`Añadido: ${product.title}`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  if (window.location.pathname.includes('carrito')) renderCartPage();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
    if (window.location.pathname.includes('carrito')) renderCartPage();
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElements.forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

// =========================================================================
// CATEGORY FILTERING (Dynamic without reload)
// =========================================================================
function setupFilters(category) {
  const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
  checkboxes.forEach(cb => {
    cb.addEventListener('change', (e) => {
      // Exclusividad Mutua: Si marcamos este, desmarcamos el resto
      if (e.target.checked) {
        checkboxes.forEach(otherCb => {
          if (otherCb !== e.target) {
            otherCb.checked = false;
          }
        });
      }
      applyFilters(category);
    });
  });
}

function applyFilters(category) {
  let filtered = products.filter(p => p.category === category);
  
  // Gather active type filters
  const typeInputs = document.querySelectorAll('input[name="tipo"]:checked');
  const activeTypes = Array.from(typeInputs).map(i => i.value);
  
  if (activeTypes.length > 0) {
    filtered = filtered.filter(p => activeTypes.includes(p.type));
  }

  // Author could be added similarly if inputs exist

  renderProducts(filtered, `${category}-grid`);
}

// =========================================================================
// GLOBAL SEARCH
// =========================================================================
function setupSearch() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      if (q.length === 0) {
        // Reset view naturally (this depends on the page)
        return;
      }
      
      const gridId = document.querySelector('.product-grid')?.id;
      if (!gridId) return;

      const filtered = products.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.author.toLowerCase().includes(q)
      );

      // We might need to restrict search to current category if not on index
      const category = gridId.split('-')[0]; // e.g. libros-grid
      if (category === 'libros' || category === 'papeleria') {
        renderProducts(filtered.filter(p => p.category === category), gridId);
      } else {
        renderProducts(filtered, gridId);
      }
    });
  }
}

// =========================================================================
// MOBILE MENU
// =========================================================================
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = 'var(--card-bg)';
        navLinks.style.padding = '1rem';
        navLinks.style.boxShadow = 'var(--shadow-md)';
      }
    });
  }
}

// =========================================================================
// CART PAGE RENDERING
// =========================================================================
function renderCartPage() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  
  if (!container) return;
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p>Tu carrito está vacío.</p><a href="index.html" class="btn btn-primary" style="margin-top:1rem;">Seguir comprando</a>';
    if(subtotalEl) subtotalEl.textContent = '0.00€';
    if(totalEl) totalEl.textContent = '0.00€';
    return;
  }

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += (item.price * item.quantity);
    
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h3 class="cart-item-title">${item.title}</h3>
        <p style="color:var(--text-light); font-size:0.9rem;">${item.type}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <div class="cart-item-price">${(item.price * item.quantity).toFixed(2)}€</div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Eliminar">🗑</button>
    `;
    container.appendChild(div);
  });

  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2) + '€';
  if (totalEl) totalEl.textContent = subtotal.toFixed(2) + '€';
}

function simulateCheckout() {
  if (cart.length === 0) {
    alert("El carrito está vacío");
    return;
  }
  window.location.href = "pago.html";
}

// =========================================================================
// PAYMENT PAGE LOGIC
// =========================================================================
function renderPaymentPage() {
  const subtotalEl = document.getElementById('payment-subtotal');
  const totalEl = document.getElementById('payment-total');
  
  if (cart.length === 0) {
    window.location.href = "carrito.html";
    return;
  }

  let subtotal = 0;
  cart.forEach(item => subtotal += (item.price * item.quantity));

  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2) + '€';
  if (totalEl) totalEl.textContent = subtotal.toFixed(2) + '€';
}

function processPayment(event) {
  if (event) event.preventDefault();
  
  try {
    // 1. Cargar historial
    let sales = [];
    const stored = localStorage.getItem('sales');
    if (stored) {
      sales = JSON.parse(stored);
      if (!Array.isArray(sales)) sales = [];
    }
    
    // 2. Totalizar y Obtener Datos de Cliente
    const date = new Date().toISOString();
    let total = 0;
    cart.forEach(item => {
      total += (typeof item.price === 'number' ? item.price : 0) * (item.quantity || 1);
    });
    
    const customerData = {
      name: document.getElementById('pago-nombre') ? document.getElementById('pago-nombre').value : 'Cliente Anónimo',
      dni: document.getElementById('pago-dni') ? document.getElementById('pago-dni').value : 'No especificado',
      email: document.getElementById('pago-email') ? document.getElementById('pago-email').value : 'No especificado',
      address: document.getElementById('pago-direccion') ? document.getElementById('pago-direccion').value : 'Sin dirección',
      cp: document.getElementById('pago-cp') ? document.getElementById('pago-cp').value : '',
      city: document.getElementById('pago-ciudad') ? document.getElementById('pago-ciudad').value : ''
    };
    
    // 3. Crear nueva venta
    const newSale = {
      id: 'VNT-' + Math.floor(Math.random() * 1000000),
      date: date,
      customer: customerData,
      items: JSON.parse(JSON.stringify(cart)), // copia profunda segura
      total: total
    };
    
    // 4. Inyectar venta
    sales.push(newSale);
    localStorage.setItem('sales', JSON.stringify(sales));
    
    // 4b. Reducción de Stock Automática
    let currentProds = getProducts();
    cart.forEach(cartItem => {
      let pIndex = currentProds.findIndex(p => p.id === cartItem.id);
      if(pIndex !== -1) {
         let currentStock = currentProds[pIndex].stock !== undefined ? currentProds[pIndex].stock : 20;
         currentProds[pIndex].stock = Math.max(0, currentStock - (cartItem.quantity || 1));
      }
    });
    saveProducts(currentProds);
    
    // 5. Finalizar UI
    alert("¡Pago exitoso! Pulsa Aceptar para descargar tu factura en este dispositivo. Tu pedido " + newSale.id + " está confirmado.");
    
    // 6. Limpieza segura y Desencadenar Descarga
    cart = [];
    saveCart();
    updateCartUI();
    
    // Iniciar la descarga (la función redirigirá automáticamente a index.html después)
    triggerAutoDownloadInvoice(newSale);
    
  } catch (err) {
    alert("Hubo un error fatal de Javascript al guardar: " + err.message);
  }
}


// =========================================================================
// DETAIL PAGE LOGIC
// =========================================================================
function loadProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const idStr = urlParams.get('id');
  
  if (!idStr) {
    document.getElementById('detail-content').innerHTML = '<p>Producto no encontrado.</p>';
    return;
  }
  
  const product = products.find(p => p.id == idStr);
  if (!product) {
    document.getElementById('detail-content').innerHTML = '<p>Producto no encontrado.</p>';
    return;
  }
  
  document.getElementById('detail-img').src = product.image;
  document.getElementById('detail-title').textContent = product.title;
  document.getElementById('detail-author').textContent = `Por ${product.author}`;
  document.getElementById('detail-price').textContent = `${product.price.toFixed(2)}€`;
  document.getElementById('detail-desc').textContent = `Sumérgete en esta fascinante obra de ${product.author}. '${product.title}' es un imprescindible dentro de la categoría de ${product.type}. Disfruta de una calidad inigualable y un estilo único por solo ${product.price}€.`;
  
  document.getElementById('detail-add-btn').onclick = () => {
    addToCart(product.id);
  };
}

// =========================================================================
// SCROLL TO TOP BUTTON LOGIC
// =========================================================================
function setupScrollToTop() {
  const btn = document.createElement('button');
  btn.className = 'scroll-to-top';
  btn.innerHTML = '↑'; // Simple arrow, could be an SVG too
  btn.setAttribute('aria-label', 'Volver arriba');
  document.body.appendChild(btn);

  const footer = document.querySelector('footer');

  // Show or hide based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }

    // Change color if overlapping with footer
    if (footer) {
      const footerRect = footer.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      
      // If the bottom of the button goes below the top of the footer
      if (btnRect.bottom > footerRect.top) {
        btn.classList.add('footer-overlap');
      } else {
        btn.classList.remove('footer-overlap');
      }
    }
  });

  // Scroll to top smoothly when clicked
  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  setupScrollToTop();
  setupSubscriptionForm();
  setupContactForm();
});

// =========================================================================
// SUSCRIPCIÓN NEWSLETTER LOGIC
// =========================================================================
function setupSubscriptionForm() {
  const form = document.getElementById('subscription-form');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('sub-nombre').value;
    const email = document.getElementById('sub-email').value;
    
    // Recolectar intereses (checkboxes marcados)
    const interesNodes = document.querySelectorAll('.sub-interest:checked');
    const intereses = Array.from(interesNodes).map(node => node.value);

    const newSubscriber = {
      id: Date.now(),
      name: nombre,
      email: email,
      interests: intereses.length > 0 ? intereses : ['Ninguno específico'],
      date: new Date().toISOString()
    };

    // Guardar en LocalStorage
    const subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
    subscribers.push(newSubscriber);
    localStorage.setItem('subscribers', JSON.stringify(subscribers));

    alert(`¡Bienvenido al Club, ${nombre}!\nTe has suscrito exitosamente a nuestro boletín.`);
    form.reset();
  });
}

// =========================================================================
// CONTACT FORM RETURN LOGIC
// =========================================================================
function setupContactForm() {
  const contactForm = document.getElementById('main-contact-form');
  if(contactForm) {
    // Calculamos matemáticamente en qué navegador/carpeta estás ahora mismo y le inyectamos la redirección
    const exactCurrentUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + "?enviado=true";
    const nextInput = document.getElementById('form-next-url');
    if(nextInput) nextInput.value = exactCurrentUrl;
  }

  // Comprobar si acabamos de volver exitósamente de hacer el Captcha
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('enviado') === 'true') {
    const msgBox = document.getElementById('contact-success-msg');
    
    if (msgBox) {
      msgBox.style.display = 'block';
      setTimeout(() => msgBox.style.display = 'none', 8000);
    }
    
    // Limpiar discretamente la URL para que quede bonita como estaba
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

// =========================================================================
// AUTO-DOWNLOAD FACTURA (PAGO.HTML)
// =========================================================================
function triggerAutoDownloadInvoice(sale) {
  if (typeof html2pdf === 'undefined') {
    console.error("html2pdf no está cargado.");
    window.location.href = "index.html"; // Fallback inmediato
    return;
  }

  const invoiceElement = document.createElement('div');
  invoiceElement.style.padding = '20px';
  invoiceElement.style.fontFamily = 'Arial, sans-serif';
  invoiceElement.style.color = '#333';
  invoiceElement.style.background = '#fff';
  
  const d = new Date(sale.date);
  const dateStr = d.toLocaleDateString();

  let rowsHtml = '';
  sale.items.forEach(item => {
     rowsHtml += `
       <tr style="border-bottom: 1px solid #eee;">
         <td style="padding: 8px 5px;">${item.title}</td>
         <td style="padding: 8px 5px; text-align: center;">${item.quantity}</td>
         <td style="padding: 8px 5px; text-align: right;">${item.price.toFixed(2)}€</td>
       </tr>
     `;
  });

  const subtotal = sale.total / 1.21;
  const iva = sale.total - subtotal;

  invoiceElement.innerHTML = `
    <div style="text-align: center; margin-bottom: 20px;">
      <img src="assets/img/logo3.png" style="height: 40px;" alt="EntreLineas Logo">
    </div>
    
    <div style="display: flex; justify-content: space-between; margin-bottom: 20px; border-bottom: 2px solid #333; padding-bottom: 10px;">
      <div>
        <h2 style="margin: 0; color: #1a1a1a; font-size: 1.2rem;">FACTURA RECAPITULATIVA</h2>
        <p style="margin: 3px 0 0 0; color: #666;">ID Operación: <strong>${sale.id}</strong></p>
      </div>
      <div style="text-align: right;">
        <p style="margin: 0; color: #666;">Fecha de expedición:</p>
        <p style="margin: 3px 0 0 0; font-weight: bold;">${dateStr}</p>
      </div>
    </div>
    
    <div style="display: flex; gap: 15px; margin-bottom: 20px;">
      <!-- Columna Vendedor -->
      <div style="flex: 1; padding: 10px 15px; background: #f8f9fa; border-radius: 6px;">
        <h3 style="margin: 0 0 8px 0; color: #1a1a1a; font-size: 0.95rem; border-bottom: 1px solid #ddd; padding-bottom: 3px;">Datos del Vendedor</h3>
        <p style="margin: 3px 0; color: #333;"><strong>Librería EntreLíneas</strong></p>
        <p style="margin: 3px 0; color: #333;"><strong>CIF/NIF:</strong> B-12345678</p>
        <p style="margin: 3px 0; color: #333;"><strong>Correo:</strong> pedidos@entrelineas.com</p>
        <p style="margin: 3px 0; color: #333;"><strong>Dirección:</strong> Calle del Libro, 45, 28000 Madrid</p>
      </div>

      <!-- Columna Cliente -->
      <div style="flex: 1; padding: 10px 15px; background: #f8f9fa; border-radius: 6px;">
        <h3 style="margin: 0 0 8px 0; color: #1a1a1a; font-size: 0.95rem; border-bottom: 1px solid #ddd; padding-bottom: 3px;">Datos del Cliente</h3>
        <p style="margin: 3px 0; color: #333;"><strong>Nombre:</strong> ${sale.customer ? sale.customer.name : 'Venta Anónima'}</p>
        <p style="margin: 3px 0; color: #333;"><strong>DNI/NIF:</strong> ${sale.customer ? sale.customer.dni : 'N/A'}</p>
        <p style="margin: 3px 0; color: #333;"><strong>Correo:</strong> ${sale.customer && sale.customer.email ? sale.customer.email : 'N/A'}</p>
        <p style="margin: 3px 0; color: #333;"><strong>Dir:</strong> ${sale.customer ? sale.customer.address + ', ' + sale.customer.cp + ' ' + sale.customer.city : 'N/A'}</p>
      </div>
    </div>
    
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
      <thead>
        <tr style="background: #f8f9fa;">
          <th style="padding: 8px 5px; text-align: left; border-bottom: 2px solid #ddd;">Concepto</th>
          <th style="padding: 8px 5px; text-align: center; border-bottom: 2px solid #ddd;">Cantidad</th>
          <th style="padding: 8px 5px; text-align: right; border-bottom: 2px solid #ddd;">Importe</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
    
    <div style="text-align: right; font-size: 1rem;">
      <p style="margin: 3px 0;">Subtotal Base: ${subtotal.toFixed(2)}€</p>
      <p style="margin: 3px 0;">IVA (21%): ${iva.toFixed(2)}€</p>
      <h2 style="margin: 10px 0 0 0; color: #1a1a1a; font-size: 1.3rem;">TOTAL FACTURADO: ${sale.total.toFixed(2)}€</h2>
    </div>
    
    <div style="margin-top: 40px; text-align: center; font-size: 0.75rem; color: #888;">
      <p>Librería y Papelería EntreLíneas<br>Factura generada electrónicamente, válida sin firma.</p>
    </div>
  `;
    
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.background = 'white';
  overlay.style.zIndex = '99999';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'flex-start';
  overlay.style.overflowY = 'auto'; // in case it's tall
  overlay.style.padding = '40px 0';
  
  const loadingText = document.createElement('h2');
  loadingText.textContent = "Preparando tu descarga...";
  loadingText.style.color = "#000";
  loadingText.style.marginBottom = "20px";
  
  // Apply specific width block for PDF capturing precisely adjusted for A4 dimensions at 96dpi
  invoiceElement.style.width = '680px';
  invoiceElement.style.maxWidth = '680px';
  invoiceElement.style.background = '#fff';
  invoiceElement.style.boxShadow = '0 0 20px rgba(0,0,0,0.1)'; 
  invoiceElement.style.flexShrink = '0'; // Prevent squishing

  overlay.appendChild(loadingText);
  overlay.appendChild(invoiceElement);
  document.body.appendChild(overlay);

  const opt = {
    margin:       15,
    filename:     `Factura_${sale.id}.pdf`,
    image:        { type: 'jpeg', quality: 1 },
    html2canvas:  { scale: 2, useCORS: true, logging: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  // Give the browser 500ms to load images (logo) and paint the DOM before snapping picture
  setTimeout(() => {
    html2pdf().set(opt).from(invoiceElement).save().then(() => {
      setTimeout(() => {
        document.body.removeChild(overlay);
        window.location.href = "index.html";
      }, 1500);
    }).catch(e => {
      console.error("Error PDF:", e);
      setTimeout(() => {
        document.body.removeChild(overlay);
        window.location.href = "index.html";
      }, 1500);
    });
  }, 500);
}

