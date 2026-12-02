# Ghi chú DummyJSON

## Cấu trúc phản hồi
- Danh sách và tìm kiếm cùng cấu trúc: { products, total, skip, limit }
- total: danh sách = tổng toàn bộ, tìm kiếm = số kết quả khớp
- Dùng chung một component hiển thị, chỉ đổi đường dẫn

## Các trường của một sản phẩm
- title: tên (chuỗi)
- price: giá (số)
- thumbnail: ảnh nhỏ (chuỗi)
...

## Phân trang
- skip = (page - 1) * limit
- totalPages = Math.ceil(total / limit)
- Đổi từ khóa tìm kiếm thì đặt page về 1