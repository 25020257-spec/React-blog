function ProductList({ data, loading, error }) {
    if (loading) return <p className="state">Đang tải...</p>;
    if (error) return <p className="state error">Lỗi: {error}</p>;
    if (!data || data.products.length === 0) return <p className="state">Không tìm thấy sản phẩm</p>;

    return (
        <div className="container">

            <ul className="grid">
                {data.products.map((p) => (
                    <li key={p.id} className="card">
                        <img src={p.thumbnail} alt={p.title} />
                        <div className="card-body">
                            <h3 className="card-title">{p.title}</h3>
                            <span className="card-meta">{p.price}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductList;