
const API_URL = "http://localhost:3080/api/products";

let products = [];
let editingId = null;

// Get HTML elements
const form = document.getElementById("productFormElement");
const table = document.getElementById("productTable");

// Load all products - GET
async function loadProducts() {

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();

        displayProducts(products);
        updateStatistics();

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="9" class="empty-message">
                    Cannot connect to Spring Boot. Check your backend.
                </td>
            </tr>`;

        showToast(error.message);
    }
}

// Display products in table
function displayProducts(data) {

    if (data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="9" class="empty-message">
                    No products found. Add your first product!
                </td>
            </tr>`;

        document.getElementById("productCount").textContent =
            "Showing 0 products";
        return;
    }

    table.innerHTML = data.map(product => `
        <tr>
            <td class="product-id">#${product.id}</td>

            <td class="product-name">
                ${escapeHTML(product.productName)}
            </td>

            <td>${escapeHTML(product.category)}</td>

            <td>${escapeHTML(product.brand)}</td>

            <td>₹${Number(product.price).toFixed(2)}</td>

            <td>${product.quantity}</td>

            <td>${escapeHTML(product.supplierName)}</td>

            <td>
                <span class="status ${
                    product.availability ? "available" : "unavailable"
                }">
                    ${product.availability ? "Available" : "Unavailable"}
                </span>
            </td>

            <td>
                <div class="action-buttons">
                    <button class="edit-btn"
                        onclick="editProduct(${product.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${product.id})">
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join("");

    document.getElementById("productCount").textContent =
        `Showing ${data.length} products`;
}

// Escape text before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Add and Update product
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const product = {
        productName: document.getElementById("productName").value.trim(),
        category: document.getElementById("category").value.trim(),
        brand: document.getElementById("brand").value.trim(),
        price: Number(document.getElementById("price").value),
        quantity: Number(document.getElementById("quantity").value),
        supplierName: document.getElementById("supplierName").value.trim(),
        availability: document.getElementById("availability").checked
    };

    if (
        !product.productName ||
        !product.category ||
        !product.brand ||
        !product.supplierName ||
        product.price < 0 ||
        product.quantity < 0 ||
        !Number.isFinite(product.price) ||
        !Number.isInteger(product.quantity)
    ) {
        showToast("Please enter valid product details!");
        return;
    }

    try {

        let url = API_URL;
        let method = "POST";

        if (editingId !== null) {
            url = `${API_URL}/${editingId}`;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!response.ok) {
            throw new Error("Operation failed!");
        }

        showToast(
            editingId !== null
                ? "Product updated successfully!"
                : "Product added successfully!"
        );

        resetForm();
        await loadProducts();

    } catch (error) {
        showToast(error.message);
    }
});

// Edit product
function editProduct(id) {

    const product = products.find(p => p.id === id);

    if (!product) {
        showToast("Product not found!");
        return;
    }

    editingId = id;

    document.getElementById("productName").value = product.productName;
    document.getElementById("category").value = product.category;
    document.getElementById("brand").value = product.brand;
    document.getElementById("price").value = product.price;
    document.getElementById("quantity").value = product.quantity;
    document.getElementById("supplierName").value = product.supplierName;
    document.getElementById("availability").checked = product.availability;

    document.getElementById("formTitle").textContent = "Update Product";

    document.getElementById("submitBtn").textContent = "✓ Update Product";

    document.getElementById("productForm").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete product
async function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete product!");
        }

        showToast("Product deleted successfully!");

        if (editingId === id) {
            resetForm();
        }

        await loadProducts();

    } catch (error) {
        showToast(error.message);
    }
}

// Reset form
function resetForm() {

    form.reset();

    editingId = null;

    document.getElementById("availability").checked = true;

    document.getElementById("formTitle").textContent = "Add New Product";

    document.getElementById("submitBtn").textContent = "＋ Add Product";
}

// Update dashboard statistics
function updateStatistics() {

    const totalProducts = products.length;

    const totalQuantity = products.reduce(
        (sum, p) => sum + Number(p.quantity), 0
    );

    const totalValue = products.reduce(
        (sum, p) => sum + Number(p.price) * Number(p.quantity), 0
    );

    const availableProducts = products.filter(
        p => p.availability === true
    ).length;

    document.getElementById("totalProducts").textContent =
        totalProducts;

    document.getElementById("totalQuantity").textContent =
        totalQuantity;

    document.getElementById("totalValue").textContent =
        "₹" + totalValue.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });

    document.getElementById("availableProducts").textContent =
        availableProducts;
}

// Search products
document.getElementById("searchInput").addEventListener(
    "input",
    function() {

        const searchText = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>

            String(product.productName).toLowerCase().includes(searchText) ||
            String(product.category).toLowerCase().includes(searchText) ||
            String(product.brand).toLowerCase().includes(searchText) ||
            String(product.supplierName).toLowerCase().includes(searchText)
        );

        displayProducts(filteredProducts);
    }
);

// Toast message
function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Load products when page opens
loadProducts();
