// =========================================================================
// ENTRELÍNEAS - ADMIN LOGIC
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;

  // 1. AUTHENTICATION CHECK
  if (path.includes('admin-login')) {
    setupLogin();
  } else if (path.includes('admin.html')) {
    checkAuth();
    try {
      initDashboard();
    } catch(err) {
      alert("Error iniciando Admin: " + err.message);
    }
  }
});

function setupLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('admin-user').value;
    const pass = document.getElementById('admin-pass').value;

    if (user === 'admin' && pass === '1234') {
      localStorage.setItem('isAdminLoggedIn', 'true');
      window.location.href = 'admin.html';
    } else {
      document.getElementById('error-msg').style.display = 'block';
    }
  });
}

function checkAuth() {
  const isLogged = localStorage.getItem('isAdminLoggedIn');
  if (isLogged !== 'true') {
    window.location.href = 'admin-login.html';
  }
}

function logout() {
  localStorage.removeItem('isAdminLoggedIn');
  window.location.href = 'admin-login.html';
}

// 2. DASHBOARD LOGIC
function showPanel(panelId, btnElement) {
  // Hide all panels
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  // Show target
  document.getElementById(panelId).classList.add('active');
  
  // Update sidebar active state
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  btnElement.classList.add('active');

  // Refresh data dynamically when opening specific panes
  if(panelId === 'panel-resumen') updateDashboardStats();
  if(panelId === 'panel-ventas') loadSalesTable();
  if(panelId === 'panel-stock') loadStockTable();
  if(panelId === 'panel-suscriptores') loadSubscribersTable();
}

function initDashboard() {
  updateDashboardStats();
  loadSalesTable();
  loadStockTable();
  loadSubscribersTable();
  setupAddProductForm();
  setupEditProductForm();
}

// ==============================================
// 3. RENDER DATA (DASHBOARD & TABLES)
// ==============================================
function updateDashboardStats() {
  const sales = JSON.parse(localStorage.getItem('sales')) || [];
  const prods = getProducts();

  let totalIngresos = 0;
  sales.forEach(s => totalIngresos += s.total);

  document.getElementById('stat-ingresos').textContent = totalIngresos.toFixed(2) + '€';
  document.getElementById('stat-ventas').textContent = sales.length;
  document.getElementById('stat-stock').textContent = prods.length;
}

function loadSalesTable() {
  const tableBody = document.querySelector('#sales-table tbody');
  if(!tableBody) return;
  const sales = JSON.parse(localStorage.getItem('sales')) || [];

  tableBody.innerHTML = '';
  
  if (sales.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No hay ventas registradas.</td></tr>';
    return;
  }

  sales.reverse().forEach(sale => {
    try {
      // Format date nicely safely
      const d = sale.date ? new Date(sale.date) : new Date();
      const dateStr = `${d.toLocaleDateString()} ${d.toLocaleTimeString()}`;
      
      // Resume items safely
      let itemsStr = 'Ninguno';
      if (sale.items && Array.isArray(sale.items)) {
        itemsStr = sale.items.map(i => `${i.quantity || 1}x ${i.title || 'Prod'}`).join(', ');
      }
      
      // Protect total (Si alguna venta antigua falló y es NaN o null, se setea a 0)
      const safeTotal = typeof sale.total === 'number' && !isNaN(sale.total) ? sale.total : 0;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="ID Venta"><strong>${sale.id || 'Desconocido'}</strong></td>
        <td data-label="Fecha/Hora">${dateStr}</td>
        <td data-label="Artículos" style="font-size:0.9rem; color:#666;">${itemsStr}</td>
        <td data-label="Total Facturado" style="color:var(--primary-color); font-weight:bold;">${safeTotal.toFixed(2)}€</td>
        <td data-label="Acciones" style="text-align: center;">
          <button class="btn-sm btn-primary" onclick="downloadInvoice('${sale.id}')" style="background:#0288d1; font-size: 0.8rem;">🧾 PDF</button>
        </td>
      `;
      tableBody.appendChild(tr);
    } catch(err) {
      console.error("Venta corrupta ignorada:", sale, err);
    }
  });
}

function loadStockTable() {
  const tableBody = document.querySelector('#stock-table tbody');
  if(!tableBody) return;
  const prods = getProducts();

  tableBody.innerHTML = '';

  prods.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td data-label="IMG"><img src="${p.image}" class="admin-thumbnail" alt="${p.title}"></td>
      <td data-label="ID">#${p.id}</td>
      <td data-label="Título">
        <strong>${p.title}</strong>
        ${p.isNew ? '<span style="font-size:10px; background:var(--primary-color); color:#fff; padding:2px 5px; border-radius:3px; margin-left:5px;">NUEVO</span>' : ''}
        ${p.isOferta ? '<span style="font-size:10px; background:#dc3545; color:#fff; padding:2px 5px; border-radius:3px; margin-left:5px;">OFERTA</span>' : ''}
        ${p.isDestacado ? '<span style="font-size:10px; background:#ffc107; color:#000; padding:2px 5px; border-radius:3px; margin-left:5px;">⭐ DESTACADO</span>' : ''}
      </td>
      <td data-label="Autor / Marca">${p.author}</td>
      <td data-label="Cat y Tipo"><span style="background:#eee; padding:2px 6px; border-radius:10px; font-size:0.8rem;">${p.category}</span> ${p.type}</td>
      <td data-label="Stock" style="color: ${(p.stock === undefined ? 20 : p.stock) <= 5 ? 'red' : 'inherit'}; font-weight: ${(p.stock === undefined ? 20 : p.stock) <= 5 ? 'bold' : 'normal'};">
        ${p.stock !== undefined ? p.stock : 20} uds
      </td>
      <td data-label="Precio" style="font-weight:bold;">${p.price.toFixed(2)}€</td>
      <td data-label="Acciones">
        <button class="btn-sm btn-warning" onclick="editProductPrompt(${p.id})">Editar</button>
        <button class="btn-sm btn-danger" onclick="deleteProductPrompt(${p.id}, '${p.title.replace(/'/g, "\\'")}')">Borrar</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function loadSubscribersTable() {
  const tableBody = document.querySelector('#subs-table tbody');
  if(!tableBody) return;
  const subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];

  tableBody.innerHTML = '';
  
  if (subscribers.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Todavía no hay suscriptores inscritos.</td></tr>';
    return;
  }

  subscribers.reverse().forEach(sub => {
    // Format date nicely
    const d = new Date(sub.date);
    const dateStr = `${d.toLocaleDateString()}`;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td data-label="ID Suscriptor"><strong>${sub.id}</strong></td>
      <td data-label="Fecha Ingreso">${dateStr}</td>
      <td data-label="Nombre">${sub.name}</td>
      <td data-label="Correo" style="color:var(--primary-color);">${sub.email}</td>
      <td data-label="Intereses"><span style="background:#eee; padding:3px 8px; border-radius:12px; font-size:0.8rem;">${sub.interests.join(', ')}</span></td>
      <td data-label="Acciones">
        <button class="btn-sm btn-danger" onclick="deleteSubscriberPrompt(${sub.id}, '${sub.name.replace(/'/g, "\\'")}')">Dar de Baja</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// ==============================================
// 4. CRUD OPERATIONS FROM ADMIN PANEL
// ==============================================

function deleteProductPrompt(id, title) {
  if (confirm(`⚠️ ALERTA DE SEGURIDAD ⚠️\n\n¿Estás completamente seguro de que deseas eliminar permanentemente el producto "${title}" de la base de datos?\n\nEsta acción no se puede deshacer y borrará el artículo de toda la tienda.`)) {
    deleteProduct(id); // Calls global function securely from script.js
    updateDashboardStats();
    loadStockTable();
    alert('Producto eliminado exitosamente.');
  }
}

function deleteSubscriberPrompt(id, name) {
  if (confirm(`⚠️ ELIMINAR SUSCRIPTOR ⚠️\n\n¿Estás seguro de que deseas cancelar la suscripción de "${name}"? Se borrarán sus datos permanentemente de la base de correos.`)) {
    let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
    subscribers = subscribers.filter(s => s.id !== id);
    localStorage.setItem('subscribers', JSON.stringify(subscribers));
    
    loadSubscribersTable();
    alert(`El usuario ${name} ha sido dado de baja exitosamente.`);
  }
}

function editProductPrompt(id) {
  let prods = getProducts();
  const prod = prods.find(p => p.id === id);
  if (!prod) return;

  // Populate Modal Fields
  document.getElementById('edit-id').value = prod.id;
  document.getElementById('edit-title').value = prod.title;
  document.getElementById('edit-price').value = prod.price;
  document.getElementById('edit-stock').value = prod.stock !== undefined ? prod.stock : 20;
  document.getElementById('edit-original-price').value = prod.originalPrice || '';
  
  // Custom Checkboxes
  document.getElementById('edit-isNew').checked = prod.isNew || false;
  document.getElementById('edit-isOferta').checked = prod.isOferta || false;
  document.getElementById('edit-isDestacado').checked = prod.isDestacado || false;

  // Show Modal
  document.getElementById('edit-modal-overlay').classList.add('show');
}

function closeEditModal() {
  document.getElementById('edit-modal-overlay').classList.remove('show');
}

function setupEditProductForm() {
  const form = document.getElementById('edit-product-form');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('edit-id').value);
    const title = document.getElementById('edit-title').value;
    const price = parseFloat(document.getElementById('edit-price').value);
    const stock = parseInt(document.getElementById('edit-stock').value, 10);
    const origPriceStr = document.getElementById('edit-original-price').value;
    const originalPrice = origPriceStr ? parseFloat(origPriceStr) : null;
      
    const isNew = document.getElementById('edit-isNew').checked;
    const isOfertaExplicit = document.getElementById('edit-isOferta').checked;
    const isDestacado = document.getElementById('edit-isDestacado').checked;

      let prods = getProducts();
      const prod = prods.find(p => p.id === id);
      if(prod) {
        prod.title = title;
        prod.price = price;
        prod.stock = isNaN(stock) ? 0 : stock;
        prod.originalPrice = originalPrice;
        prod.isNew = isNew;
        prod.isDestacado = isDestacado;
        
        // Auto-toggle Offer logic protecting overrides
        if (originalPrice && originalPrice > price) {
           prod.isOferta = true;
        } else if (!originalPrice) {
           prod.isOferta = isOfertaExplicit;
        } else {
           prod.isOferta = isOfertaExplicit;
        }

        updateProduct(prod);
      loadStockTable();
      updateDashboardStats();
      closeEditModal();
      alert('✅ Producto modificado exitosamente.');
    }
  });
}

// API AJAX para el Backend de Subida
async function uploadImageToServer(file) {
  const formData = new FormData();
  formData.append("image_file", file);

  try {
    const response = await fetch("upload.php", {
      method: "POST",
      body: formData
    });
    const result = await response.json();
    return result; // Devuelve un objeto con success, message y path
  } catch (error) {
    console.error("Fallo general buscando el Servidor:", error);
    return { success: false, message: "El Miniservidor PHP de Windows podría no estar encendido. Intenta correr 'php -S localhost:8000'." };
  }
}

function setupAddProductForm() {
  const form = document.getElementById('add-product-form');
  if(!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('add-title').value;
    const author = document.getElementById('add-author').value;
    const category = document.getElementById('add-category').value;
    const type = document.getElementById('add-type').value;
    const price = parseFloat(document.getElementById('add-price').value);
    const stock = parseInt(document.getElementById('add-stock').value, 10);
    
    const origPriceStr = document.getElementById('add-original-price').value;
    let originalPrice = origPriceStr ? parseFloat(origPriceStr) : null;

    const isNew = document.getElementById('add-isNew').checked;
    const isOferta = document.getElementById('add-isOferta').checked;
    const isDestacado = document.getElementById('add-isDestacado').checked;
    
    // Auto-compute missing original price if Oferta is active
    if (isOferta && !originalPrice) {
      originalPrice = price * 1.2;
    } else if (!isOferta && originalPrice) {
      originalPrice = parseFloat(origPriceStr);
    }
    const isOfertaFinal = isOferta || (originalPrice != null);

    // Finalizer inner function (called after compression or immediately)
    const finalizeRegistration = (finalImageSource) => {
      try {
        const newProd = {
          title: title,
          category: category,
          type: type,
          author: author,
          price: price,
          stock: isNaN(stock) ? 0 : stock,
          originalPrice: originalPrice,
          image: finalImageSource,
          isNew: isNew,
          isOferta: isOfertaFinal,
          isDestacado: isDestacado
        };

        addProduct(newProd); // Guarda en LocalStorage (js/script.js)
        
        form.reset();
        alert(`🎉 ¡MAGIA REAL COMPLETADA! \n\nEl producto "${title}" usando Servidor Backend se ha registrado.\nLa foto original reside físicamente en tu carpeta img.`);
        
        // Update UI
        updateDashboardStats();
        loadStockTable();
      } catch (e) {
        alert("CRASHEO EN LA BASE DE DATOS LOCAL: " + e.message);
      }
    };


    // File Interception & Fetch Upload
    const fileInput = document.getElementById('add-image');
    
    // Si adjuntó un archivo real
    if(fileInput.files.length > 0) {
      const file = fileInput.files[0];
      
      // Llamar a nuestro mini servidor
      uploadImageToServer(file).then(serverResult => {
         if (serverResult.success === true) {
            // El servidor devolvió el PATH real 
            finalizeRegistration(serverResult.path);
         } else {
            alert("❌ EL SERVIDOR RECHAZÓ EL ARCHIVO:\n\n" + serverResult.message);
         }
      });
    } else {
      finalizeRegistration('assets/img/placeholder.png');
    }
  });
}

// =========================================================================
// HTML2PDF INVOICE GENERATOR ENGINE
// =========================================================================
function downloadInvoice(saleId) {
  const sales = JSON.parse(localStorage.getItem('sales')) || [];
  const sale = sales.find(s => s.id === saleId);
  if(!sale) return;

  // Build HTML Invoice block template artificially
  const invoiceElement = document.createElement('div');
  invoiceElement.style.padding = '20px'; // Reducido global
  invoiceElement.style.fontFamily = 'Arial, sans-serif';
  invoiceElement.style.color = '#333';
  invoiceElement.style.background = '#fff';
  invoiceElement.style.width = '680px';
  invoiceElement.style.maxWidth = '680px';
  invoiceElement.style.fontSize = '0.85rem'; // Base enpequeñecida
  
  // Date rendering
  const d = new Date(sale.date);
  const dateStr = d.toLocaleDateString();

  // Render Table Items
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

  // Apply html2pdf Logic
  const opt = {
    margin:       15,
    filename:     `Factura_${sale.id}.pdf`,
    image:        { type: 'jpeg', quality: 1 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(invoiceElement).save();
}
