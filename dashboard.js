// Dashboard Main JavaScript
let currentSection = 'overview';
let inventory = [];
let orders = [];
let shippingCompanies = [];

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadDashboardData();
    initializeCharts();
});

// Setup Event Listeners
function setupEventListeners() {
    // Sidebar navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            switchSection(section);
        });
    });

    // Modal close button
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterOrders(this.textContent);
        });
    });
}

// Switch between sections
function switchSection(section) {
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === section) {
            item.classList.add('active');
        }
    });

    // Update content sections
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(section).classList.add('active');

    currentSection = section;

    // Load section-specific data
    switch(section) {
        case 'inventory':
            loadInventory();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'shipping':
            loadShippingCompanies();
            break;
    }
}

// Initialize Dashboard
function initializeDashboard() {
    // Initialize sample data
    inventory = [
        {
            id: 1,
            name: 'قميص أزرق - مقاس L',
            category: 'ملابس رجالية',
            quantity: 5,
            price: 120,
            status: 'low',
            image: '👔',
            sales: [45, 52, 38, 65, 48, 58, 62]
        },
        {
            id: 2,
            name: 'حذاء رياضي أسود',
            category: 'أحذية',
            quantity: 25,
            price: 350,
            status: 'in-stock',
            image: '👟',
            sales: [30, 35, 28, 42, 38, 45, 40]
        },
        {
            id: 3,
            name: 'حقيبة يد نسائية',
            category: 'إكسسوارات',
            quantity: 0,
            price: 450,
            status: 'out',
            image: '👜',
            sales: [20, 25, 22, 30, 28, 35, 32]
        },
        {
            id: 4,
            name: 'ساعة ذكية',
            category: 'إلكترونيات',
            quantity: 15,
            price: 899,
            status: 'in-stock',
            image: '⌚',
            sales: [15, 18, 20, 25, 22, 28, 30]
        },
        {
            id: 5,
            name: 'نظارة شمسية',
            category: 'إكسسوارات',
            quantity: 8,
            price: 250,
            status: 'low',
            image: '🕶️',
            sales: [25, 30, 28, 35, 32, 38, 35]
        }
    ];

    orders = [
        {
            id: '#1234',
            customer: 'أحمد محمد',
            items: '3 منتجات',
            total: 850,
            status: 'processing',
            date: '2025-01-15'
        },
        {
            id: '#1235',
            customer: 'فاطمة علي',
            items: '2 منتجات',
            total: 570,
            status: 'shipped',
            date: '2025-01-14'
        },
        {
            id: '#1236',
            customer: 'خالد سعود',
            items: '5 منتجات',
            total: 1250,
            status: 'delivered',
            date: '2025-01-13'
        },
        {
            id: '#1237',
            customer: 'نورا أحمد',
            items: '1 منتج',
            total: 350,
            status: 'processing',
            date: '2025-01-15'
        }
    ];

    shippingCompanies = [
        {
            name: 'Aramex',
            logo: '📦',
            deliveryTime: '2-3 أيام',
            price: '25 ريال',
            rating: 4.5,
            coverage: 'جميع المناطق'
        },
        {
            name: 'SMSA',
            logo: '🚚',
            deliveryTime: '1-2 يوم',
            price: '30 ريال',
            rating: 4.8,
            coverage: 'جميع المناطق'
        },
        {
            name: 'Fetchr',
            logo: '🏃',
            deliveryTime: '3-4 أيام',
            price: '20 ريال',
            rating: 4.2,
            coverage: 'المدن الرئيسية'
        },
        {
            name: 'BlueEX',
            logo: '✈️',
            deliveryTime: '1-3 أيام',
            price: '35 ريال',
            rating: 4.6,
            coverage: 'جميع المناطق'
        }
    ];
}

// Load Dashboard Data
function loadDashboardData() {
    // Update stats cards with animation
    updateStatsWithAnimation();
    
    // Show recent alerts
    checkInventoryAlerts();
}

// Update stats with animation
function updateStatsWithAnimation() {
    const stats = [
        { selector: '.stat-number', value: 45320, suffix: ' ريال' },
        { selector: '.stat-number', value: 28, suffix: '' },
        { selector: '.stat-number', value: 156, suffix: '' },
        { selector: '.stat-number', value: 94, suffix: '%' }
    ];

    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((element, index) => {
        if (stats[index]) {
            animateNumber(element, 0, stats[index].value, 1500, stats[index].suffix);
        }
    });
}

// Animate numbers
function animateNumber(element, start, end, duration, suffix = '') {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current.toLocaleString('ar-SA') + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Initialize Charts
function initializeCharts() {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو'],
                datasets: [{
                    label: 'المبيعات',
                    data: [30000, 35000, 32000, 40000, 38000, 45000, 48000],
                    borderColor: '#22C55E',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('ar-SA') + ' ريال';
                            }
                        }
                    }
                }
            }
        });
    }

    // Top Products Chart
    const topProductsCtx = document.getElementById('topProductsChart');
    if (topProductsCtx) {
        new Chart(topProductsCtx, {
            type: 'doughnut',
            data: {
                labels: ['أحذية', 'ملابس', 'إكسسوارات', 'إلكترونيات'],
                datasets: [{
                    data: [35, 30, 20, 15],
                    backgroundColor: [
                        '#1E3A8A',
                        '#22C55E',
                        '#F59E0B',
                        '#8B5CF6'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Load Inventory
function loadInventory() {
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = '';

    inventory.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="product-info">
                    <div class="product-image">${product.image}</div>
                    <span>${product.name}</span>
                </div>
            </td>
            <td>${product.category}</td>
            <td>${product.quantity}</td>
            <td>${product.price} ريال</td>
            <td>
                <span class="stock-status ${getStockStatusClass(product.status)}">
                    ${getStockStatusText(product.status)}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn" onclick="viewProduct(${product.id})">عرض</button>
                    <button class="action-btn" onclick="editProduct(${product.id})">تعديل</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Get stock status class
function getStockStatusClass(status) {
    switch(status) {
        case 'in-stock': return 'in-stock';
        case 'low': return 'low-stock';
        case 'out': return 'out-stock';
        default: return '';
    }
}

// Get stock status text
function getStockStatusText(status) {
    switch(status) {
        case 'in-stock': return 'متوفر';
        case 'low': return 'مخزون منخفض';
        case 'out': return 'نفذ المخزون';
        default: return '';
    }
}

// View Product Details
function viewProduct(productId) {
    const product = inventory.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <div class="product-modal-content">
            <div class="product-modal-header">
                <div class="product-modal-image">${product.image}</div>
                <div>
                    <h3>${product.name}</h3>
                    <p>${product.category}</p>
                </div>
            </div>
            <div class="product-stats">
                <div class="product-stat">
             
                    <div class="product-stat-label">الكمية المتاحة</div>
                    <div class="product-stat-value">${product.quantity}</div>
                </div>
                <div class="product-stat">
                    <div class="product-stat-label">السعر</div>
                    <div class="product-stat-value">${product.price} ريال</div>
                </div>
                <div class="product-stat">
                    <div class="product-stat-label">المبيعات الشهرية</div>
                    <div class="product-stat-value">${product.sales.reduce((a, b) => a + b, 0)}</div>
                </div>
                <div class="product-stat">
                    <div class="product-stat-label">متوسط المبيعات</div>
                    <div class="product-stat-value">${Math.round(product.sales.reduce((a, b) => a + b, 0) / product.sales.length)}</div>
                </div>
            </div>
            <canvas id="productSalesChart" height="200"></canvas>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Create product sales chart
    setTimeout(() => {
        const ctx = document.getElementById('productSalesChart');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو'],
                datasets: [{
                    label: 'المبيعات',
                    data: product.sales,
                    backgroundColor: '#22C55E',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }, 100);
}

// Edit Product
function editProduct(productId) {
    alert('ميزة التعديل قيد التطوير');
}

// Show Add Product Modal
function showAddProductModal() {
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <div class="product-modal-content">
            <h3>إضافة منتج جديد</h3>
            <form class="add-product-form">
                <div class="form-group">
                    <label>اسم المنتج</label>
                    <input type="text" placeholder="أدخل اسم المنتج" required>
                </div>
                <div class="form-group">
                    <label>الفئة</label>
                    <select required>
                        <option>ملابس رجالية</option>
                        <option>ملابس نسائية</option>
                        <option>أحذية</option>
                        <option>إكسسوارات</option>
                        <option>إلكترونيات</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>الكمية</label>
                    <input type="number" placeholder="0" required>
                </div>
                <div class="form-group">
                    <label>السعر</label>
                    <input type="number" placeholder="0" required>
                </div>
                <button type="submit" class="btn btn-primary">إضافة المنتج</button>
            </form>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Apply Discount
function applyDiscount() {
    const modal = document.getElementById('productModal');
    const details = document.getElementById('productDetails');
    
    details.innerHTML = `
        <div class="product-modal-content">
            <h3>تطبيق خصم</h3>
            <div class="discount-form">
                <div class="form-group">
                    <label>اختر المنتج</label>
                    <select id="discountProduct">
                        ${inventory.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>نسبة الخصم (%)</label>
                    <input type="number" id="discountPercent" min="0" max="100" value="10">
                </div>
                <div class="form-group">
                    <label>مدة الخصم</label>
                    <select id="discountDuration">
                        <option value="1">يوم واحد</option>
                        <option value="3">3 أيام</option>
                        <option value="7">أسبوع</option>
                        <option value="30">شهر</option>
                    </select>
                </div>
                <button onclick="applyDiscountToProduct()" class="btn btn-secondary">تطبيق الخصم</button>
            </div>
            <div id="discountPreview" style="margin-top: 20px;"></div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Apply discount to product
function applyDiscountToProduct() {
    const productId = document.getElementById('discountProduct').value;
    const discountPercent = document.getElementById('discountPercent').value;
    const duration = document.getElementById('discountDuration').value;
    
    const product = inventory.find(p => p.id == productId);
    const newPrice = product.price * (1 - discountPercent / 100);
    
    const preview = document.getElementById('discountPreview');
    preview.innerHTML = `
        <div class="alert alert-success">
            <strong>تم تطبيق الخصم بنجاح!</strong><br>
            المنتج: ${product.name}<br>
            السعر الأصلي: ${product.price} ريال<br>
            السعر بعد الخصم: ${newPrice.toFixed(2)} ريال<br>
            مدة الخصم: ${duration} يوم
        </div>
    `;
    
    // Update charts to show discount effect
    updateChartsWithDiscount(productId, discountPercent);
}

// Update charts with discount effect
function updateChartsWithDiscount(productId, discountPercent) {
    // Simulate increased sales due to discount
    const increase = 1 + (discountPercent / 100);
    
    // Update sales chart
    const salesChart = Chart.getChart('salesChart');
    if (salesChart) {
        const lastValue = salesChart.data.datasets[0].data[6];
        salesChart.data.datasets[0].data.push(Math.round(lastValue * increase));
        salesChart.data.labels.push('أغسطس (متوقع)');
        salesChart.update();
    }
    
    // Show notification
    showNotification('تم تحديث التوقعات بناءً على الخصم المطبق', 'success');
}

// Load Orders
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = '';
    
    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card fade-in';
        orderCard.innerHTML = `
            <div class="order-id">${order.id}</div>
            <div class="order-details">
                <div class="order-customer">${order.customer}</div>
                <div class="order-items">${order.items} - ${order.total} ريال</div>
                <div class="order-date">${formatDate(order.date)}</div>
            </div>
            <div class="order-status">
                <span class="status-badge ${order.status}">
                    ${getOrderStatusText(order.status)}
                </span>
                <button class="action-btn" onclick="trackOrder('${order.id}')">تتبع</button>
            </div>
        `;
        ordersList.appendChild(orderCard);
    });
}

// Get order status text
function getOrderStatusText(status) {
    switch(status) {
        case 'processing': return 'قيد المعالجة';
        case 'shipped': return 'تم الشحن';
        case 'delivered': return 'تم التسليم';
        default: return status;
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA');
}

// Filter orders
function filterOrders(filter) {
    let filteredOrders = orders;
    
    if (filter !== 'الكل') {
        const statusMap = {
            'قيد المعالجة': 'processing',
            'تم الشحن': 'shipped',
            'تم التسليم': 'delivered'
        };
        filteredOrders = orders.filter(order => order.status === statusMap[filter]);
    }
    
    // Reload orders with filter
    const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = '';
    
    filteredOrders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card fade-in';
        orderCard.innerHTML = `
            <div class="order-id">${order.id}</div>
            <div class="order-details">
                <div class="order-customer">${order.customer}</div>
                <div class="order-items">${order.items} - ${order.total} ريال</div>
                <div class="order-date">${formatDate(order.date)}</div>
            </div>
            <div class="order-status">
                <span class="status-badge ${order.status}">
                    ${getOrderStatusText(order.status)}
                </span>
                <button class="action-btn" onclick="trackOrder('${order.id}')">تتبع</button>
            </div>
        `;
        ordersList.appendChild(orderCard);
    });
}

// Track Order
function trackOrder(orderId) {
    showNotification(`جاري تتبع الطلب ${orderId}`, 'info');
}

// Load Shipping Companies
function loadShippingCompanies() {
    const container = document.getElementById('shippingCompanies');
    container.innerHTML = '';
    
    shippingCompanies.forEach((company, index) => {
        const card = document.createElement('div');
        card.className = 'shipping-card fade-in';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="shipping-header">
                <div>
                    <div class="shipping-logo">${company.logo}</div>
                    <div class="shipping-name">${company.name}</div>
                </div>
                <div class="rating">
                    ${'⭐'.repeat(Math.floor(company.rating))} ${company.rating}
                </div>
            </div>
            <div class="shipping-details">
                <div class="shipping-detail">
                    <span>وقت التوصيل:</span>
                    <span>${company.deliveryTime}</span>
                </div>
                <div class="shipping-detail">
                    <span>التكلفة:</span>
                    <span>${company.price}</span>
                </div>
                <div class="shipping-detail">
                    <span>التغطية:</span>
                    <span>${company.coverage}</span>
                </div>
            </div>
            <button class="btn btn-primary" onclick="selectShippingCompany('${company.name}')">
                اختيار
            </button>
        `;
        container.appendChild(card);
    });
    
    // Load products for simulator
    const productSelect = document.getElementById('productSelect');
    productSelect.innerHTML = '<option>اختر المنتج</option>';
    inventory.forEach(product => {
        productSelect.innerHTML += `<option value="${product.id}">${product.name}</option>`;
    });
}

// Select Shipping Company
function selectShippingCompany(companyName) {
    document.querySelectorAll('.shipping-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.parentElement.classList.add('selected');
    showNotification(`تم اختيار ${companyName} كشركة الشحن المفضلة`, 'success');
}

// Simulate Shipping
function simulateShipping() {
    const productId = document.getElementById('productSelect').value;
    const city = document.getElementById('citySelect').value;
    
    if (!productId || productId === 'اختر المنتج' || !city || city === 'اختر المدينة') {
        showNotification('الرجاء اختيار المنتج والمدينة', 'warning');
        return;
    }
    
    const product = inventory.find(p => p.id == productId);
    const results = document.getElementById('simulationResults');
    
    results.innerHTML = '<div class="loading">جاري المحاكاة...</div>';
    
    setTimeout(() => {
        results.innerHTML = `
            <h4>نتائج المحاكاة لـ: ${product.name} إلى ${city}</h4>
            ${shippingCompanies.map(company => {
                const baseCost = parseFloat(company.price);
                const distance = city === 'الرياض' ? 1 : city === 'جدة' ? 1.2 : 1.5;
                const totalCost = (baseCost * distance).toFixed(2);
                
                return `
                    <div class="simulation-result">
                        <strong>${company.name}</strong><br>
                        التكلفة: ${totalCost} ريال<br>
                        الوقت المتوقع: ${company.deliveryTime}<br>
                        <button class="btn btn-secondary" onclick="confirmShipping('${company.name}', ${totalCost})">
                            اختيار هذه الشركة
                        </button>
                    </div>
                `;
            }).join('')}
        `;
    }, 1000);
}

// Confirm Shipping
function confirmShipping(company, cost) {
    showNotification(`تم اختيار ${company} بتكلفة ${cost} ريال`, 'success');
}

// Check Inventory Alerts
function checkInventoryAlerts() {
    const lowStockItems = inventory.filter(item => item.status === 'low' || item.status === 'out');
    
    lowStockItems.forEach(item => {
        const alertType = item.status === 'out' ? 'danger' : 'warning';
        const message = item.status === 'out' 
            ? `نفذ المخزون: ${item.name}` 
            : `مخزون منخفض: ${item.name} (${item.quantity} قطع فقط)`;
        
        // Add to alerts section if on overview page
        if (currentSection === 'overview') {
            // Alert already shown in HTML
        }
    });
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type} fade-in`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)