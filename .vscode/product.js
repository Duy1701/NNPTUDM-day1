// Câu 1: Constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = categonory;
  this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products (ít nhất 6 sản phẩm, tối thiểu 2 danh mục)
const products = [
  new Product(1, "iPhone 15 Pro", 28000000, 10, "Electronics", true),
  new Product(2, "Samsung Galaxy S24", 25000000, 5, "Electronics", true),
  new Product(3, "MacBook Pro M3", 45000000, 3, "Electronics", true),
  new Product(4, "Tai nghe AirPods", 5000000, 0, "Accessories", false),
  new Product(5, "Ốp lưng iPhone", 200000, 50, "Accessories", true),
  new Product(6, "Sạc nhanh 65W", 800000, 20, "Accessories", true),
];

console.log("=== Câu 2: Danh sách sản phẩm ===");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa name, price
const productNamePrice = products.map((p) => ({
  name: p.name,
  price: p.price,
}));
console.log("\n=== Câu 3: Mảng chỉ chứa name và price ===");
console.log(productNamePrice);

// Câu 4: Lọc sản phẩm còn hàng trong kho (quantity > 0)
const inStockProducts = products.filter((p) => p.quantity > 0);
console.log("\n=== Câu 4: Sản phẩm còn hàng (quantity > 0) ===");
console.log(inStockProducts);

// Câu 5: Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000
const hasExpensiveProduct = products.some((p) => p.price > 30000000);
console.log("\n=== Câu 5: Có sản phẩm giá > 30.000.000? ===");
console.log(hasExpensiveProduct);

// Câu 6: Kiểm tra tất cả sản phẩm "Accessories" có đang bán (isAvailable = true)
const allAccessoriesAvailable = products
  .filter((p) => p.category === "Accessories")
  .every((p) => p.isAvailable === true);
console.log("\n=== Câu 6: Tất cả Accessories đều đang bán? ===");
console.log(allAccessoriesAvailable);

// Câu 7: Tính tổng giá trị kho hàng (price × quantity)
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);
console.log("\n=== Câu 7: Tổng giá trị kho hàng ===");
console.log(totalInventoryValue.toLocaleString("vi-VN") + " VND");

// Câu 8: Dùng for...of duyệt và in ra: Tên - Danh mục - Trạng thái
console.log("\n=== Câu 8: Duyệt bằng for...of ===");
for (const product of products) {
  const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${product.name} - ${product.category} - ${status}`);
}

// Câu 9: Dùng for...in để in tên thuộc tính và giá trị tương ứng
console.log("\n=== Câu 9: Duyệt thuộc tính bằng for...in ===");
const sampleProduct = products[0];
for (const key in sampleProduct) {
  console.log(`${key}: ${sampleProduct[key]}`);
}

// Câu 10: Lấy danh sách tên sản phẩm đang bán và còn hàng
const availableInStockNames = products
  .filter((p) => p.isAvailable && p.quantity > 0)
  .map((p) => p.name);
console.log("\n=== Câu 10: Tên sản phẩm đang bán và còn hàng ===");
console.log(availableInStockNames);
