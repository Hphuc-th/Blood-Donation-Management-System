# Admin Dashboard

## Tổng quan

Dashboard admin được thiết kế để quản lý hệ thống hiến máu với các tính năng báo cáo thống kê và quản lý dữ liệu.

## Cấu trúc

- `AdminDashboardLayout.jsx` - Layout chính với sidebar và content area
- `AdminDashboardComponents/` - Các component con cho từng trang
  - `DashboardOverview.jsx` - Tổng quan dashboard với thống kê chính
  - `UsersManagement.jsx` - Quản lý người dùng
  - `BloodSupplyManagement.jsx` - Quản lý kho máu
  - `BloodRequestManagement.jsx` - Quản lý yêu cầu máu
  - `EventsManagement.jsx` - Quản lý sự kiện hiến máu

## Tính năng

### 1. Dashboard Overview

- Hiển thị thống kê tổng quan (số người hiến máu, đơn vị máu có sẵn, yêu cầu đang chờ, sự kiện đang hoạt động)
- Biểu đồ thống kê hiến máu theo tháng
- Biểu đồ phân bố nhóm máu

### 2. Users Management

- Danh sách người dùng với tìm kiếm và lọc theo vai trò
- Quản lý trạng thái người dùng (Active/Inactive)
- Phân trang và thống kê

### 3. Blood Supply Management

- Quản lý kho máu theo nhóm máu
- Theo dõi giao dịch nhập/xuất máu
- Cảnh báo kho máu thấp
- Báo cáo tồn kho

### 4. Blood Request Management

- Quản lý yêu cầu máu từ bệnh viện
- Phân loại theo mức độ khẩn cấp
- Theo dõi trạng thái xử lý
- Thống kê yêu cầu

### 5. Events Management

- Quản lý sự kiện hiến máu
- Theo dõi tiến độ đăng ký
- Chế độ xem danh sách và lịch
- Thống kê sự kiện

## Cách sử dụng

1. Sidebar bên trái chứa menu điều hướng
2. Click vào từng menu item để chuyển đổi nội dung
3. Mỗi trang có các tính năng tìm kiếm, lọc và quản lý riêng
4. Responsive design hỗ trợ mobile và desktop

## Công nghệ sử dụng

- React.js với hooks
- Tailwind CSS cho styling
- Mock data cho demo (có thể thay thế bằng API thực)
- Component-based architecture
