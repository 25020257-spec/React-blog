###  Các câu hỏi phỏng vấn quan trọng về Click Event

1. **Tại sao hàm bị tự động gọi ngay khi trang load nếu viết** **onClick={handleClick()}** **?**
  * Vì React mong muốn nhận một **định nghĩa hàm** để kích hoạt sau. Việc thêm ngoặc `()` sẽ thực thi hàm ngay trong quá trình biên dịch/render JSX[3].
2. **Làm thế nào để truyền tham số vào hàm xử lý** **onClick** **trong React?**
  * Sử dụng cú pháp Arrow Function bọc ngoài: `onClick={() =&gt; myFunc(param)}`[5][6].
3. **Câu hỏi tình huống nâng cao**:
  * Nếu có hai hàm trùng tên được khai báo (một hàm bên trong Component và một hàm bên ngoài Component), khi gọi hàm trong `onClick` thì hàm nào sẽ được ưu tiên thực thi[6][8]? *(Hàm được khai báo bên trong Component sẽ được ưu tiên do phạm vi truy cập/scope local)*.
### Các câu hỏi phỏng vấn quan trọng về State

1. **Sự khác nhau giữa State và Variable trong React là gì?**[5]
  * *Trả lời*: Cả hai đều lưu trữ dữ liệu, nhưng khi State thay đổi sẽ kích hoạt re-render Component và cập nhật UI, còn biến thông thường thì không[5][6].
2. **Hook trong React là gì và cách nhận biết?**[7]
  * *Trả lời*: Hook là các tính năng dành cho Functional Component, có tên bắt đầu bằng từ khóa `use`[7][8].
3. **Cú pháp** **useState** **trả về những phần tử nào?**[9]
  * *Trả lời*: Mảng gồm 2 phần tử: giá trị State hiện tại và hàm cập nhật State đó
  ## Câu hỏi phỏng vấn**: 
  Sự khác biệt cốt lõi giữa việc Ẩn/Hiện phần tử trong Vanilla JS/jQuery và trong React JS là gì?[1] *(Trả lời: JS/jQuery thay đổi trực tiếp thuộc tính CSS* *display* *, còn React dựa vào State để render hoặc tháo gỡ phần tử khỏi DOM)*, các component function  yêu cầu prop value not separate values; 