### 3\. Các câu hỏi phỏng vấn quan trọng về Click Event

1. **Tại sao hàm bị tự động gọi ngay khi trang load nếu viết** **onClick={handleClick()}** **?**
  * Vì React mong muốn nhận một **định nghĩa hàm** để kích hoạt sau. Việc thêm ngoặc `()` sẽ thực thi hàm ngay trong quá trình biên dịch/render JSX[3].
2. **Làm thế nào để truyền tham số vào hàm xử lý** **onClick** **trong React?**
  * Sử dụng cú pháp Arrow Function bọc ngoài: `onClick={() =&gt; myFunc(param)}`[5][6].
3. **Câu hỏi tình huống nâng cao**:
  * Nếu có hai hàm trùng tên được khai báo (một hàm bên trong Component và một hàm bên ngoài Component), khi gọi hàm trong `onClick` thì hàm nào sẽ được ưu tiên thực thi[6][8]? *(Hàm được khai báo bên trong Component sẽ được ưu tiên do phạm vi truy cập/scope local)*.