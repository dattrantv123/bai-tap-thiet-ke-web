//Khai báo mảng rỗng products nằm ngoài hàm loadBeer()
//để biến này trở thành biến toàn cục
let products = [];

async function loadBeer() {
    // code cũ dùng để gọi API...
    const data = await response.json();
    products = data;
    renderProducts(products);
}

//Hàm hiển thị danh sách sản phẩm ra bảng
function renderProducts(productList) {
    const rows = productList.slice(0,10).map(function(product) {
        return `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${Number(product.rating?.average ?? 0).toFixed(1)}</td>
            </tr>
        `;
    });
    document.getElementById("productRows").innerHTML = rows.join("");
}

//lọc dữ liêu khi người dùng đang gõ
document.getElementById("searchInput").addEventListener("input", function() {
    const keyword = this.value.toLowerCase().trim();
    
    const filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(keyword);
    });
 
    renderProducts(filteredProducts);
});

//Lắng nghe sự kiện gửi Form
document.getElementById("productForm").addEventListener("submit", function(event) {
    event.preventDefault();
 
    // Read and validate the form values here.
});

//Đọc và kiểm tra tính hợp lệ của dữ liệu
const name = document.getElementById("productName").value.trim();
const price = Number(document.getElementById("productPrice").value);
const rating = Number(document.getElementById("productRating").value);
 
const message = document.getElementById("formMessage");

if (name.length < 2) {
    message.textContent = "Product name must contain at least 2 characters.";
    return;
}
 
if (price <= 0 || !Number.isFinite(price)) {
    message.textContent = "Please enter a valid price greater than 0.";
    return;
}
 
if (rating < 0 || rating > 5 || !Number.isFinite(rating)) {
    message.textContent = "Rating must be between 0 and 5.";
    return;
}

//Tạo đối tượng sản phẩm mới và thêm vào danh sách
const newProduct = {
    id: Date.now(),
    image: null,
    name: name,
    price: "$" + price.toFixed(2),
    rating: {
        average: rating,
        reviews: 0
    }
};

products.unshift(newProduct);
renderProducts(products);
 
message.textContent = "Product added successfully.";
this.reset();

//Tách hàm tìm kiếm để dùng chung
function applySearch() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
 
    const filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(keyword);
    });
 
    renderProducts(filteredProducts);
}