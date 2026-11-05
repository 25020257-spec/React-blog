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
  ### Props in react js
1. **Default Props là gì và được dùng trong trường hợp nào?**
  * *Trả lời*: Dùng để cung cấp giá trị dự phòng khi Component con không nhận được dữ liệu truyền vào từ Component cha, tránh việc giao diện bị trống hoặc lỗi[2].
2. **Prop** **children** **trong React là gì?**
  * *Trả lời*: Là một prop đặc biệt được React tự động cung cấp để lấy toàn bộ đoạn mã HTML/JSX hoặc Component con được lồng giữa hai thẻ mở/đóng của Component cha[4][6].
3. **Làm thế nào để truyền toàn bộ cấu trúc JSX vào một Component khác?**
  * *Trả lời*: Bọc đoạn JSX đó bên trong thẻ Component và ở Component con chỉ cần hiển thị `{children}`
  * **Props trong React là gì và dùng để làm gì?**
* *Trả lời*: Props là cơ chế truyền dữ liệu từ Component cha xuống Component con
* **Props ở Component con có thể chỉnh sửa trực tiếp (mutable) được không?**
* *Trả lời*: Không. Props ở Component con là **chỉ đọc (read-only)**. Muốn thay đổi dữ liệu phải cập nhật State từ Component cha
* **Có thể truyền Hàm (Function) hoặc hàm** **setState** **qua Props không?**
* *Trả lời*: Có. React cho phép truyền cả hàm xử lý hoặc hàm cập nhật State qua Props để Component con có thể giao tiếp ngược lại với Component cha
###
Why it matters

Performance (hiệu năng): React updates only the changed items.
Correct behavior: each item keeps its own state (trạng thái riêng, ví dụ nội dung ô nhập, nút đang bật/tắt). With wrong keys, the state can jump to the wrong item after you delete or reorder.
No warning: without key, React shows a warning in the console.

Rules for a good key

It must be unique among siblings 
It must be stable: the same item always has the same key. Use an id from your data.
Avoid Math.random(). It creates a new key every render, so React re-creates every item.
Avoid the array index (key={index}) if the list can be deleted or reordered. It is fine only for a static list that never changes.
### controller component
### 1\. Khái niệm Controlled Component trong React

* **Định nghĩa**: Một Component được gọi là **Controlled Component** khi nó chứa các trường nhập liệu (như ``) và giá trị của các trường này được kiểm soát, quản lý trực tiếp bằng **State trong React**
* **Bản chất**: Giá trị hiển thị trong ô nhập liệu không do cây DOM quản lý độc lập mà luôn đồng bộ hoàn toàn với giá trị được lưu trữ trong State
### 1\. Khái niệm Controlled Component trong React

* **Định nghĩa**: Một Component được gọi là **Controlled Component** khi nó chứa các trường nhập liệu (như ``) và giá trị của các trường này được kiểm soát, quản lý trực tiếp bằng **State trong React**[1][2].
* **Bản chất**: Giá trị hiển thị trong ô nhập liệu không do cây DOM quản lý độc lập mà luôn đồng bộ hoàn toàn với giá trị được lưu trữ trong State[2][3].

---

### 2\. Ba nguyên tắc hoạt động cốt lõi của Controlled Component

Để một thẻ nhập liệu trở thành Controlled Component, cần tuân thủ 3 yếu tố[3]:

1. **Lưu trữ bằng State**: Dùng `useState` để khởi tạo và lưu giữ dữ liệu nhập[3][4].
2. **Xử lý qua sự kiện** **onChange**: Mọi thao tác gõ/thay đổi ký tự của người dùng được bắt thông qua `onChange` và cập nhật lại vào State qua `e.target.value`[3][5].
3. **Ràng buộc thuộc tính** **value**: Gán thuộc tính `value` của thẻ `` bằng biến State tương ứng (ví dụ: `value={name}`

---

### 3\. Lợi ích của Controlled Component

* **Nguồn dữ liệu đáng tin cậy duy nhất (Single Source of Truth)**: Dữ liệu của ô nhập liệu chỉ nằm ở một nơi duy nhất là State, giúp tránh xung đột dữ liệu giữa DOM và React[7][8].
* **Xác thực dữ liệu tức thì (Validation &amp; Manipulation)**: Do nhận dữ liệu qua sự kiện `onChange`, lập trình viên có thể kiểm tra định dạng (email, độ dài mật khẩu, ký tự hợp lệ) ngay khi người dùng gõ mà không cần đợi bấm nút Submit[7][8].
* **Cập nhật giao diện động (Dynamic Update)**: Khi State bị thay đổi từ bất kỳ đâu (ví dụ: bấm nút "Clear" để xóa sạch thông tin), giao diện trong ô nhập liệu sẽ lập tức được làm mới theo
### UseEffect and setIntervals
1. setInterval là gì?
Bản chất: Là một hàm có sẵn của JavaScript (không phải của riêng React), dùng để thực thi lặp đi lặp lại một đoạn code sau mỗi khoảng thời gian cố định (tính bằng mili-giây).

Cú pháp: const timer = setInterval(callback, delay);

Cách hoạt động: Chạy liên tục theo chu kỳ cho đến khi được chủ động dừng lại.

2. useEffect là gì?
Bản chất: Là một Hook có sẵn của React dùng để xử lý các tác vụ ngoại vi (side effects) như gọi API, kết nối WebSocket, hoặc quản lý vòng đời component.

Cú pháp:

JavaScript
useEffect(() => {
  // Code chạy ở đây
  return () => {
    // Cleanup function (dọn dẹp)
  };
}, [dependencies]);
3. Mối quan hệ và Cách dùng chuẩn khi kết hợp setInterval trong React
Vì sao phải dùng setInterval bên trong useEffect?

Nếu để setInterval trực tiếp ở thân component, mỗi khi component render lại, một interval mới lại được sinh ra, gây quá tải.

Dùng useEffect với mảng rỗng [] giúp setInterval chỉ được khởi tạo đúng 1 lần duy nhất khi component xuất hiện.
4. 4 Điểm Cực Kỳ Quan Trọng Cần Nhớ (Key Takeaways)
Luôn nhớ Cleanup (clearInterval):

Phải trả về một hàm hủy interval trong useEffect để tránh rò rỉ bộ nhớ (memory leak) và lỗi chạy ngầm khi component đã biến mất.

Quy tắc về Dependency Array ([]):

Không có []: Chạy sau mọi lần render (rất dễ gây lỗi lặp vô tận nếu có interval).

Có mảng rỗng []: Chỉ chạy đúng 1 lần duy nhất lúc component vừa xuất hiện.

Có chứa biến [stateA]: Chạy lại mỗi khi biến stateA thay đổi.

Tránh lỗi Stale Closure khi cập nhật State:

Bên trong setInterval, khi cập nhật state dựa vào giá trị cũ, luôn dùng hàm callback setCount(prev => prev + 1) thay vì setCount(count + 1) để tránh bị kẹt giá trị cũ.

Hiệu ứng "Vạ lây" Re-render:

Khi một state trong component thay đổi, toàn bộ hàm component đó và tất cả các component con nằm bên trong nó sẽ bị gọi chạy lại từ đầu (re-render).

Component nào không nằm bên trong phần return của component đang đổi state thì hoàn toàn vô sự, không bị ảnh hưởng.