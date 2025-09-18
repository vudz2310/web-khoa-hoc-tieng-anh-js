# Hướng Dẫn Sử Dụng Phần Admin - English Center

## Tổng Quan
Phần admin của English Center đã được sửa lỗi CSS và cải thiện giao diện. Tất cả các trang admin giờ đây sẽ hiển thị đúng style và có giao diện đẹp mắt.

## Các Trang Admin Đã Sửa

### 1. **adminHome.html** - Trang Chủ Admin
- Hiển thị thống kê tổng quan
- Navigation menu hoàn chỉnh
- Giao diện responsive

### 2. **AddCoursePage.html** - Thêm Khóa Học
- Form thêm khóa học với validation
- Giao diện form đẹp mắt
- Hỗ trợ upload file

### 3. **EditCoursePage.html** - Chỉnh Sửa Khóa Học
- Form chỉnh sửa thông tin khóa học
- Validation real-time
- Giao diện thân thiện

### 4. **CoursePage.html** - Quản Lý Khóa Học
- Danh sách tất cả khóa học
- Bảng dữ liệu responsive
- Chức năng tìm kiếm và lọc

### 5. **HomePage.html** - Trang Chủ Tổng Quan
- Thống kê chi tiết
- Giao diện dashboard
- Navigation hoàn chỉnh

## Các File CSS/JS Đã Tạo

### CSS
- **style.css** - CSS chính của website
- **admin.css** - CSS riêng cho phần admin với:
  - Giao diện form đẹp mắt
  - Bảng dữ liệu responsive
  - Alert messages
  - Loading states
  - Custom scrollbar

### JavaScript
- **main.js** - JavaScript chính của website
- **admin.js** - JavaScript riêng cho admin với:
  - Form validation
  - Table management
  - AJAX helpers
  - Utility functions

## Cách Sử Dụng

### 1. Truy Cập Admin
- Đăng nhập vào hệ thống
- Truy cập các trang admin thông qua menu navigation

### 2. Thêm Khóa Học
- Vào trang "Add Course"
- Điền đầy đủ thông tin bắt buộc
- Upload hình ảnh khóa học
- Nhấn "Submit" để lưu

### 3. Chỉnh Sửa Khóa Học
- Vào trang "Edit Course"
- Chọn khóa học cần chỉnh sửa
- Cập nhật thông tin
- Lưu thay đổi

### 4. Quản Lý Khóa Học
- Xem danh sách tất cả khóa học
- Sử dụng chức năng tìm kiếm
- Xóa hoặc chỉnh sửa khóa học

## Tính Năng Đặc Biệt

### Responsive Design
- Tất cả trang admin đều responsive
- Hoạt động tốt trên mobile và desktop

### Form Validation
- Validation real-time
- Hiển thị lỗi rõ ràng
- Hỗ trợ Bootstrap validation

### Giao Diện Hiện Đại
- Sử dụng gradient colors
- Shadow effects
- Smooth transitions
- Hover effects

### Loading States
- Hiển thị loading khi xử lý
- Spinner animation
- User feedback

## Troubleshooting

### Nếu CSS Không Load
1. Kiểm tra đường dẫn file CSS
2. Đảm bảo server.js serve static files đúng
3. Kiểm tra console browser để xem lỗi

### Nếu JavaScript Không Hoạt Động
1. Kiểm tra jQuery đã load chưa
2. Kiểm tra console browser
3. Đảm bảo file admin.js được include

### Nếu Hình Ảnh Không Hiển Thị
1. Kiểm tra đường dẫn hình ảnh
2. Đảm bảo file tồn tại trong thư mục public/img
3. Kiểm tra quyền truy cập file

## Cấu Trúc Thư Mục

```
public/
├── css/
│   ├── style.css          # CSS chính
│   └── admin.css          # CSS admin
├── js/
│   ├── main.js            # JavaScript chính
│   └── admin.js           # JavaScript admin
└── img/                   # Hình ảnh

src/views/admin/
├── adminHome.html         # Trang chủ admin
├── AddCoursePage.html     # Thêm khóa học
├── EditCoursePage.html    # Chỉnh sửa khóa học
├── CoursePage.html        # Quản lý khóa học
└── HomePage.html          # Trang chủ tổng quan
```

## Lưu Ý Quan Trọng

1. **Đường dẫn CSS/JS**: Tất cả đường dẫn đã được sửa từ `/public/` thành `/` để phù hợp với server.js
2. **Bootstrap**: Sử dụng Bootstrap 4.5.3
3. **Font Awesome**: Icons từ Font Awesome 5.10.0
4. **jQuery**: Sử dụng jQuery 3.4.1
5. **Responsive**: Tất cả trang đều responsive

## Hỗ Trợ

Nếu gặp vấn đề, hãy kiểm tra:
1. Console browser
2. Network tab trong Developer Tools
3. Đảm bảo server đang chạy
4. Kiểm tra đường dẫn file

---

**English Center Admin System** - Đã được sửa lỗi và cải thiện hoàn toàn! 