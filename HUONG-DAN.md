# Hướng dẫn sửa và chạy website

Mọi nội dung nằm trong **3 file**, bạn không cần đụng vào phần còn lại:

| Muốn sửa | Mở file |
|---|---|
| Tên, vai trò, email, GitHub, LinkedIn, menu | `src/lib/site.ts` |
| Giới thiệu, thế mạnh, kỹ năng, kinh nghiệm, học vấn, ảnh đại diện | `src/lib/profile.ts` |
| Dự án (mô tả, ảnh, link demo, mã nguồn) | `src/lib/projects.ts` |

Chỗ nào còn `TODO` hoặc `[CẦN BỔ SUNG]` sẽ hiện trên web thành **khung viền vàng**. Thay bằng nội dung thật là khung tự mất.
Lưu ý khi sửa: giữ nguyên dấu ngoặc kép `"..."` và dấu phẩy `,` ở cuối dòng.

## Ví dụ

**Thêm LinkedIn** (`src/lib/site.ts`):
```ts
linkedin: "https://www.linkedin.com/in/ten-cua-ban",
```

**Thêm kỹ năng** (`src/lib/profile.ts`, trong nhóm muốn thêm):
```ts
items: ["React", "Node.js", "PostgreSQL"],
```

**Điền kinh nghiệm** (`src/lib/profile.ts`): thay `TODO` bằng chữ trong ngoặc kép:
```ts
period: "2015 – nay",
org: "Tên công ty",
points: ["Việc đã làm 1", "Việc đã làm 2"],
```
Thêm công việc khác: chép nguyên khối `{ ... },` rồi dán ngay bên dưới và sửa.

**Điền dự án** (`src/lib/projects.ts`):
```ts
problem: "Người mới khó tìm hướng dẫn công nghệ dễ hiểu bằng tiếng Việt.",
solution: "Website tổng hợp hướng dẫn ngắn, có hình minh hoạ từng bước.",
tech: ["WordPress", "PHP"],
demo: "https://simpletech.example",
repo: "https://github.com/duyhien-dev/simple-technology",
```
(Đây chỉ là ví dụ cách viết, hãy ghi thông tin thật của bạn.)

## Thêm ảnh

- **Ảnh đại diện:** chép ảnh vào thư mục `public`, đặt tên `avatar.jpg`. Trong `src/lib/profile.ts` đổi `avatar: null` thành `avatar: "/avatar.jpg"`.
- **Ảnh dự án:** tạo thư mục `public/projects`, chép ảnh vào (ví dụ `simple-tech.png`). Trong dự án thêm:
  ```ts
  image: "/projects/simple-tech.png",
  imageAlt: "Trang chủ website Simple Technology",
  ```
  Không có ảnh thì web tự vẽ hình minh hoạ.

## Xem thử trên máy (PowerShell)

```powershell
cd đường-dẫn\tới\personal-site
npm install
npm run dev
```
Mở trình duyệt vào http://localhost:3000. Sửa file và lưu, trang tự cập nhật. Nhấn `Ctrl + C` trong PowerShell để dừng.

## Đưa lên mạng (Vercel tự deploy)

```powershell
git add -A
git commit -m "Cap nhat noi dung"
git push
```
Đợi 1–2 phút, Vercel tự cập nhật website.

## Đổi màu

Mở `src/app/globals.css`, sửa dòng `--primary:` (một chỗ cho giao diện sáng, một chỗ cho giao diện tối).
