// admin.js
const productForm = document.getElementById('productForm');
const tableBody = document.getElementById('adminTableBody');
let products = JSON.parse(localStorage.getItem('products')) || [];

function saveAndRender() {
    localStorage.setItem('products', JSON.stringify(products));
    renderTable();
}

productForm.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('editIndex').value;
    const newProduct = {
        name: document.getElementById('pName').value,
        price: Number(document.getElementById('pPrice').value),
        category: document.getElementById('pCategory').value,
        img: document.getElementById('pImg').value
    };

    if (id === "") {
        products.push(newProduct);
    } else {
        products[id] = newProduct;
        document.getElementById('editIndex').value = "";
        document.getElementById('submitBtn').innerText = "إضافة منتج";
    }

    productForm.reset();
    saveAndRender();
};

function renderTable() {
    tableBody.innerHTML = products.map((p, index) => `
        <tr>
            <td><img src="${p.img}" width="50"></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.price}$</td>
            <td>
                <button onclick="editProduct(${index})">تعديل</button>
                <button onclick="deleteProduct(${index})">حذف</button>
            </td>
        </tr>
    `).join('');
}

window.deleteProduct = (index) => {
    products.splice(index, 1);
    saveAndRender();
};

window.editProduct = (index) => {
    const p = products[index];
    document.getElementById('pName').value = p.name;
    document.getElementById('pPrice').value = p.price;
    document.getElementById('pCategory').value = p.category;
    document.getElementById('pImg').value = p.img;
    document.getElementById('editIndex').value = index;
    document.getElementById('submitBtn').innerText = "تحديث المنتج";
};

renderTable();