//Hàm gọi API lấy dữ liệu ban đầu (loadBeer)
async function loadBeer() {
    try {
        const response = await fetch("https://api.sampleapis.com/beers/ale");
        if (!response.ok) {
            throw new Error("Không thể tải dữ liệu từ API");
        }
        const data = await response.json();
        products = data;
        updateView();
    } catch (error) {
        document.getElementById("statusMessage").textContent = error.message;
    }
}

loadBeer();

//Nâng cấp tìm kiếm (theo Tên hoặc Giá) & thông báo khi rỗng
function getFilteredProducts() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    if (!keyword) return [...products];

    return products.filter(function(product) {
        const nameMatch = String(product.name ?? "").toLowerCase().includes(keyword);
        const priceMatch = String(product.price ?? "").toLowerCase().includes(keyword);
        return nameMatch || priceMatch;
    });
}

//Sắp xếp sản phẩm (theo Tên, Giá, Rating)
function parsePrice(priceValue) {
    const num = parseFloat(String(priceValue ?? "0").replace(/[^0-9.]/g, ""));
    return Number.isFinite(num) ? num : 0;
}

function getSortedProducts(list) {
    const sortBy = document.getElementById("sortSelect").value;
    const sorted = [...list];

    if (sortBy === "name-asc") {
        sorted.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    } else if (sortBy === "price-asc") {
        sorted.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortBy === "rating-desc") {
        sorted.sort((a, b) => (b.rating?.average ?? 0) - (a.rating?.average ?? 0));
    }

    return sorted;
}

//Điều chỉnh số lượng hiển thị & cập nhật toàn bộ giao diện
function updateView() {
    const filtered = getFilteredProducts();
    const sorted = getSortedProducts(filtered);
    const pageSizeValue = document.getElementById("pageSizeSelect").value;
    const statusEl = document.getElementById("statusMessage");

    if (sorted.length === 0) {
        document.getElementById("productRows").innerHTML = "";
        statusEl.textContent = "No products found.";
        return;
    }

    statusEl.textContent = "";
    const itemsToShow = pageSizeValue === "all" ? sorted : sorted.slice(0, Number(pageSizeValue));

    const rows = itemsToShow.map(function(product) {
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

document.getElementById("searchInput").addEventListener("input", updateView);
document.getElementById("pageSizeSelect").addEventListener("change", updateView);
document.getElementById("sortSelect").addEventListener("change", updateView);