import { useState } from "react"
import { finalPrice, formatPrice } from "./Utils"

function ProductCard({ product, onAdd }) {
    const [details, setDetail] = useState(true)

    return (
        <div style={{ border: "5px solid green", width: "400px", borderRadius: "10px", margin: "10px", padding: "10px" }}>
            <img src={product.image} alt="Ảnh sản phẩm" />
            <h2>Name:{product.name}</h2>
            {product.discount ? <h2>Discount:{product.discount}%</h2> : null}
            <h2>Price:{formatPrice(finalPrice(product))}</h2>
            <>
                {details ? <p>{product.description}</p> : null}
                <button id="Btn" onClick={() => {
                    setDetail(!details)
                }}>{details ? 'Ẩn bớt' : 'Hiển thị'}</button>
                <button onClick={() => onAdd(product)}>Thêm vào giỏ</button>
            </>

        </div>

    )
}
export default ProductCard