# Quản Lý Chi Tiêu

Ứng dụng web quản lý ngân sách cá nhân bằng tiếng Việt. Dữ liệu lưu trên **localStorage**, không cần backend.

## Tính năng

- **Trang chủ:** Tổng thu/chi/số dư, progress bar, biểu đồ tròn & cột, cảnh báo chi ≥ 80% thu
- **Thêm giao dịch:** Form thu/chi, danh mục mặc định + tùy chỉnh, validate
- **Lịch sử:** Lọc, tìm kiếm, sửa/xóa, phân trang 10/trang
- **Ngân sách:** Hạn mức theo danh mục/tháng, màu theo % sử dụng
- **Báo cáo:** So sánh 6 tháng, top danh mục, chi theo ngày trong tuần, xuất CSV

## Chạy dự án (trên máy)

```bash
npm install
npm run dev
```

## Đăng lên internet miễn phí (Vercel + GitHub)

Cách phổ biến nhất: **GitHub** lưu code, **Vercel** host website miễn phí + HTTPS + tên miền riêng.

### Bước 1 — Cài Git

Tải và cài: [https://git-scm.com/download/win](https://git-scm.com/download/win)  
(Mở lại terminal/Cursor sau khi cài.)

### Bước 2 — Tạo repository trên GitHub

1. Đăng ký [https://github.com](https://github.com)
2. **New repository** → tên ví dụ `quan-ly-chi-tieu` → **Create** (không cần README)

### Bước 3 — Đẩy code lên GitHub

Trong thư mục dự án (PowerShell):

```bash
cd c:\Users\admin\Documents\HoangWebsiteProject
git init
git add .
git commit -m "Initial commit: Quản lý chi tiêu"
git branch -M main
git remote add origin https://github.com/TEN-GITHUB-CUA-BAN/quan-ly-chi-tieu.git
git push -u origin main
```

Thay `TEN-GITHUB-CUA-BAN` và tên repo bằng đúng tài khoản của bạn.

### Bước 4 — Deploy lên Vercel

1. Đăng ký [https://vercel.com](https://vercel.com) → **Continue with GitHub**
2. **Add New…** → **Project** → chọn repo vừa push
3. Giữ mặc định (Vercel tự nhận Vite):
   - Build: `npm run build`
   - Output: `dist`
4. **Deploy** → đợi 1–2 phút

Bạn sẽ có link dạng: `https://quan-ly-chi-tieu.vercel.app` — gửi link này là người ngoài dùng được.

### Bước 5 — Gắn tên miền riêng (tùy chọn)

1. Mua tên miền (Inet, Tenten, Namecheap…)
2. Vercel → Project → **Settings** → **Domains** → nhập tên miền
3. Copy DNS mà Vercel hiển thị → dán vào trang quản lý tên miền
4. Đợi 5 phút–24 giờ → truy cập `https://tenmien.com`

### Cập nhật website sau này

```bash
git add .
git commit -m "Mô tả thay đổi"
git push
```

Vercel tự build và cập nhật site.

> **Lưu ý:** Dữ liệu giao dịch nằm trên trình duyệt từng người (localStorage), không lưu chung trên server.

## Công nghệ

- React + TypeScript + Vite
- Tailwind CSS v4
- Recharts
- Lucide React
- localStorage

## Cấu trúc

```
src/
  components/
    Dashboard.tsx
    TransactionForm.tsx
    TransactionList.tsx
    BudgetGoals.tsx
    Reports.tsx
    layout/
    ui/
  context/BudgetContext.tsx
  data/sampleData.ts
  utils/
```
