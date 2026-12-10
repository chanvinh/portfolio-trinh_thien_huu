# Portfolio — Trinh Thien Huu

Website portfolio thiết kế cho hồ sơ ứng tuyển **Department of Commercial Design — National Taichung University of Science and Technology (NTCUST)**.

Xây dựng bằng Next.js, React, TypeScript, Tailwind CSS và Framer Motion. Có sẵn chức năng xuất toàn bộ portfolio ra **1 file PDF khổ A4** (dưới 10MB).

## Yêu cầu

- [Node.js](https://nodejs.org/) **20 trở lên** (kiểm tra bằng `node -v`)
- **Google Chrome** hoặc **Microsoft Edge** (chỉ cần khi xuất PDF)

## Cài đặt

```bash
git clone https://github.com/chanvinh/portfolio-trinh_thien_huu.git
cd portfolio-trinh_thien_huu
npm install
```

## Chạy website

**Chế độ phát triển** (sửa code là trang tự cập nhật):

```bash
npm run dev
```

Mở trình duyệt tại http://localhost:3000

**Chế độ production** (giống bản thật, chạy nhanh hơn):

```bash
npm run build
npm start
```

## Xuất file PDF

1. Build và chạy server production (để nguyên cửa sổ terminal này):

   ```bash
   npm run build
   npm start
   ```

2. Mở **một terminal khác** trong cùng thư mục và chạy:

   ```bash
   npm run pdf
   ```

File được lưu tại `public/TRINH-THIEN-HUU-Portfolio.pdf`. Đây cũng là file mà nút **Download Portfolio PDF** trên website sẽ tải về. Lệnh sẽ báo lỗi nếu file từ 10MB trở lên.

> Nếu không tìm thấy Chrome/Edge, chỉ đường dẫn thủ công, ví dụ:
> `CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" npm run pdf`

Cách khác: mở website và bấm **Ctrl + P** → chọn *Save as PDF*, khổ A4, bật *Background graphics*.

## Chỉnh sửa nội dung

Toàn bộ nội dung nằm trong thư mục `data/`, không cần sửa giao diện:

| File | Nội dung |
| --- | --- |
| `data/profile.ts` | Thông tin cá nhân, giới thiệu, kinh nghiệm làm việc, học vấn, liên hệ |
| `data/skills.ts` | Phần mềm và kỹ năng |
| `data/projects.ts` | Các dự án trong *Selected Works* và trang chi tiết dự án |
| `data/gallery.ts` | Các tác phẩm trong *Creative Gallery* |

**Thêm tác phẩm mới:** chép ảnh vào `public/images/`, rồi thêm một mục vào `data/gallery.ts` (hoặc `data/projects.ts`) với đúng đường dẫn, chiều rộng và chiều cao của ảnh.

Sau khi sửa nội dung, nhớ **xuất lại PDF** theo các bước ở trên.

## Cấu trúc thư mục

```
app/          Các trang (trang chủ, trang chi tiết dự án /works/[slug])
components/   Các thành phần giao diện (Hero, About, Skills, ...)
data/         Nội dung portfolio
types/        Kiểu dữ liệu TypeScript
styles/       CSS chung và CSS dành cho in/PDF (print.css)
public/       Ảnh và file PDF
scripts/      Script xuất PDF
```
