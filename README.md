# Website cá nhân (Next.js + TypeScript)

Khung website cá nhân cho dân công nghệ: Trang chủ, Giới thiệu, Dự án, Blog (MDX), CV và Liên hệ.

## Công nghệ

| Phần | Công cụ |
| --- | --- |
| Ngôn ngữ | TypeScript |
| Front end | Next.js 16 (App Router), React 19, Tailwind CSS 4, component kiểu shadcn/ui, lucide-react |
| Blog | MDX trong `content/blog`, tô màu code bằng rehype-pretty-code + Shiki |
| Back end | Server Actions (form liên hệ), Route Handler (`/api/views/[slug]` đếm lượt xem) |
| Database | PostgreSQL (Neon hoặc Supabase) qua Drizzle ORM |
| Email | Resend |
| SEO | Metadata, Open Graph image, `sitemap.xml`, `robots.txt`, `rss.xml` |
| Hosting | Vercel |

Website chạy được ngay cả khi **chưa có database hay Resend**: form liên hệ vẫn hoạt động (chỉ ghi log), lượt xem bị ẩn.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
cp .env.example .env.local   # rồi điền giá trị (có thể để trống lúc đầu)
npm run dev                  # mở http://localhost:3000
```

## Cấu trúc thư mục

```
content/blog/          Bài viết .mdx (frontmatter: title, description, date, tags, draft)
drizzle/               File migration SQL do drizzle-kit sinh ra
src/app/               Các trang và API (App Router)
  actions/contact.ts   Server Action xử lý form liên hệ (zod + DB + Resend)
  api/views/[slug]/    API đếm lượt xem bài viết
src/components/        Component giao diện (ui/ là các component kiểu shadcn)
src/db/                Kết nối DB và schema Drizzle
src/lib/site.ts        Tên, mô tả, mạng xã hội, menu  ← sửa đầu tiên
src/lib/projects.ts    Danh sách dự án
src/app/about, src/app/cv   Nội dung Giới thiệu và CV
```

## Tuỳ chỉnh nội dung

1. Sửa `src/lib/site.ts`: tên, chức danh, email, link GitHub/LinkedIn/X.
2. Sửa `src/lib/projects.ts`: dự án của bạn.
3. Sửa nội dung trong `src/app/about/page.tsx` và `src/app/cv/page.tsx`.
4. Viết bài: tạo file `content/blog/ten-bai.mdx`:

   ```mdx
   ---
   title: "Tiêu đề"
   description: "Mô tả ngắn"
   date: "2026-12-01"
   tags: ["nextjs"]
   ---

   Nội dung bài viết...
   ```

   Thêm `draft: true` để bài chỉ hiện khi chạy `npm run dev`.

## Các bước bạn cần tự làm (tài khoản dịch vụ)

### 1. Database (tuỳ chọn, miễn phí)
- Tạo project trên [Neon](https://neon.tech) hoặc [Supabase](https://supabase.com).
- Copy connection string vào `DATABASE_URL` trong `.env.local` (Supabase: dùng "Transaction pooler", cổng 6543).
- Tạo bảng: `npm run db:migrate`
- Xem dữ liệu (tin nhắn liên hệ, lượt xem): `npm run db:studio`
- Khi sửa `src/db/schema.ts`: chạy `npm run db:generate` rồi `npm run db:migrate`.

### 2. Email cho form liên hệ (tuỳ chọn, miễn phí)
- Tạo tài khoản [Resend](https://resend.com), lấy API key → `RESEND_API_KEY`.
- `CONTACT_TO_EMAIL` = email bạn muốn nhận tin.
- Lúc đầu dùng `CONTACT_FROM_EMAIL=Website <onboarding@resend.dev>` (chỉ gửi được tới email đăng ký Resend). Khi có tên miền, xác minh nó trên Resend rồi đổi thành `Website <hello@tenmien.com>`.

### 3. Đưa lên mạng với Vercel
- Đẩy code lên GitHub.
- Vào [vercel.com/new](https://vercel.com/new), chọn repo, bấm Deploy.
- Vào Settings → Environment Variables, thêm các biến giống `.env.local` và đặt `NEXT_PUBLIC_SITE_URL` là địa chỉ thật (ví dụ `https://tenmien.com`).
- Từ giờ mỗi lần `git push`, Vercel tự deploy.

### 4. Tên miền
- Mua tên miền ở Cloudflare hoặc Namecheap.
- Vercel → Settings → Domains → thêm tên miền, rồi tạo bản ghi DNS theo hướng dẫn của Vercel.

### 5. Thống kê (tuỳ chọn)
- Bật Vercel Analytics trong dashboard Vercel, rồi `npm i @vercel/analytics` và thêm `<Analytics />` vào `src/app/layout.tsx`.

## Lệnh hữu ích

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy chế độ phát triển |
| `npm run build` / `npm start` | Build và chạy bản production |
| `npm run lint` / `npm run typecheck` | Kiểm tra code |
| `npm run db:generate` / `db:migrate` / `db:studio` | Quản lý database |

## Thêm component shadcn/ui

File `components.json` đã có sẵn, nên có thể thêm component bằng:

```bash
npx shadcn@latest add dialog
```

Các component trong `src/components/ui` được viết tay theo phong cách shadcn, bạn có thể ghi đè bằng bản chính thức nếu muốn.
