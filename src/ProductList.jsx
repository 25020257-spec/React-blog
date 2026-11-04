import ProductCard from './ProductCard'
import "./App.css"
import { useState } from "react";
import { finalPrice, formatPrice } from "./Utils"
function ProductList() {
    const [cart, setCart] = useState([]);

    function handleAdd(product) {
        setCart((prev) => [...prev, product]);
    }

    const total = cart.reduce((sum, item) => sum + finalPrice(item), 0);
    const products = [
        {
            id: 1,
            name: "Tai nghe Bluetooth Wireless Pro",
            image: "https://picsum.photos/id/1/120/120",
            description: "Tai nghe chống ồn chủ động, thời lượng pin lên đến 30 giờ, âm thanh Hi-Res chân thực.",
            price: 1500000,
            discount: 20,
            quantity: 50,
        },
        {
            id: 2,
            name: "Đồng hồ Thể thao Smartwatch X",
            image: "https://picsum.photos/id/175/120/120",
            description: "Đo nhịp tim, theo dõi giấc ngủ, chống nước IP68, hỗ trợ hơn 50 chế độ tập luyện.",
            price: 2000000,
            discount: 15,
            quantity: 35,
        },
        {
            id: 3,
            name: "Bàn phím Cơ Không Dây K8",
            image: "https://picsum.photos/id/0/120/120",
            description: "Switch cơ học gõ êm, đèn LED RGB 16.8 triệu màu, kết nối 3 chế độ linh hoạt.",
            price: 1200000,
            discount: 30,
            quantity: 20,
        },
        {
            id: 4,
            name: "Chuột Máy Tính Ergonomic",
            image: "https://picsum.photos/id/2/120/120",
            description: "Thiết kế công thái học bảo vệ cổ tay, độ phân giải 4000 DPI, phím bấm siêu êm.",
            price: 500000,
            discount: 10,
            quantity: 80,
        },
        {
            id: 5,
            name: "Loa Bluetooth Mini Bass Boost",
            image: "https://picsum.photos/id/3/120/120",
            description: "Thùng loa nhỏ gọn, âm bass trầm ấm, kháng nước chuẩn IPX7 phù hợp đi du lịch.",
            price: 800000,
            discount: 25,
            quantity: 45,
        },
        {
            id: 6,
            name: "Bình Giữ Nhiệt Inox 304 (500ml)",
            image: "https://picsum.photos/id/30/120/120",
            description: "Giữ nóng 12 tiếng, giữ lạnh 24 tiếng, chất liệu thép không gỉ an toàn cho sức khỏe.",
            price: 250000,
            discount: 40,
            quantity: 100,
        },
        {
            id: 7,
            name: "Đèn Bàn LED Chống Cận",
            image: "https://picsum.photos/id/367/120/120",
            description: "Điều chỉnh 3 màu ánh sáng, có cổng sạc USB tiện lợi, cảm ứng thông minh.",
            price: 600000,
            discount: 18,
            quantity: 60,
        },
        {
            id: 8,
            name: "Sạc Dự Phòng Fast Charge 20.000mAh",
            image: "https://picsum.photos/id/119/120/120",
            description: "Sạc nhanh PD 22.5W, hỗ trợ sạc đồng thời 3 thiết bị, màn hình LED báo % pin.",
            price: 900000,
            discount: 50,
            quantity: 15,
        },
    ];
    return (
        <>
            <h2>Giỏ hàng: {cart.length} sản phẩm, tổng {formatPrice(total)}</h2>
            {products.map((product) => {
                return (
                    <ProductCard product={product} key={product.id} onAdd={handleAdd} />)
            })}
        </>
    )

}
export default ProductList