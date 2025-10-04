// DOM Elements
const productName = document.getElementById("proudectName");
const productPrice = document.getElementById("proudectPrice");
const productCategory = document.getElementById("categrey");
const productImage = document.getElementById("photo");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("upDataBtn");
const dataContainer = document.getElementById("myData");

let productList = [];
let currentIndex = null;

// Load from localStorage on start
if (localStorage.getItem("productList")) {
  productList = JSON.parse(localStorage.getItem("productList"));
  displayProducts(productList);
}

// Add Product
function addCart() {
  const file = productImage.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      const product = createProductObject(reader.result);
      productList.push(product);
      saveAndRender();
    };
    reader.readAsDataURL(file); // Converts to base64
  } else {
    const product = createProductObject('');
    productList.push(product);
    saveAndRender();
  }
}

function createProductObject(imageData) {
  return {
    name: productName.value.trim(),
    price: productPrice.value,
    category: productCategory.value.trim(),
    image: imageData || 'https://via.placeholder.com/150' // default if empty
  };
}

function saveAndRender() {
  localStorage.setItem("productList", JSON.stringify(productList));
  displayProducts(productList);
  clearForm();
}

// Display Products
function displayProducts(list) {
  let content = '';

  list.forEach((product, index) => {
    content += `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="item border border-warning rounded-3 overflow-hidden">
          <img src="${product.image}" class="w-100" alt="Product Image">
          <div class="p-3">
            <h5>Title: ${product.name}</h5>
            <h5>Price: ${product.price}</h5>
            <p class="h5">Category: ${product.category}</p>
            <button onclick="loadProductForEdit(${index})" class="btn btn-success w-100 mb-2">Update</button>
            <button onclick="deleteProduct(${index})" class="btn btn-danger w-100">Delete</button>
          </div>
        </div>
      </div>
    `;
  });

  dataContainer.innerHTML = content;
}

// Delete Product
function deleteProduct(index) {
  productList.splice(index, 1);
  saveAndRender();
}

// Load product into form for updating
function loadProductForEdit(index) {
  const product = productList[index];
  productName.value = product.name;
  productPrice.value = product.price;
  productCategory.value = product.category;
  productImage.value = ''; // Reset file input

  currentIndex = index;
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

// Update product
function UpData() {
  const file = productImage.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      updateProduct(reader.result);
    };
    reader.readAsDataURL(file);
  } else {
    updateProduct(productList[currentIndex].image); // Keep existing image
  }
}

function updateProduct(imageData) {
  productList[currentIndex] = {
    name: productName.value.trim(),
    price: productPrice.value,
    category: productCategory.value.trim(),
    image: imageData
  };

  saveAndRender();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  currentIndex = null;
}

// Clear Form
function clearForm() {
  productName.value = '';
  productPrice.value = '';
  productCategory.value = '';
  productImage.value = '';
}

// Search Function
function search(value) {
  const filtered = productList.filter(product =>
    product.name.toLowerCase().includes(value.toLowerCase())
  );
  displayProducts(filtered);
}
