# MyCV - Nền tảng tạo CV trực tuyến

Ứng dụng web tạo CV chuyên nghiệp dành cho sinh viên và freelancer, xây dựng bằng Next.js 14.

## Tính năng

- **Đăng ký/Đăng nhập**: Xác thực JWT với refresh token
- **Quản lý hồ sơ**: Cập nhật thông tin cá nhân, kỹ năng, kinh nghiệm
- **Mẫu CV**: Duyệt và sử dụng hàng trăm mẫu CV chuyên nghiệp
- **Tạo CV**: Tạo và tùy chỉnh CV theo phong cách riêng
- **Xuất PDF**: Tải xuống CV dạng PDF chất lượng cao
- **Chia sẻ online**: Tạo link chia sẻ CV công khai
- **Quản trị**: Quản lý người dùng, mẫu CV và báo cáo (Admin)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Form**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Bảng màu

| Màu | Hex | Mục đích |
|-----|-----|----------|
| Primary | `#0F172A` | Màu chủ đạo (Slate 900) |
| Accent | `#38BDF8` | Màu nhấn (Sky 400) |
| Background | `#FFFFFF` | Nền trắng |
| Section BG | `#F1F5F9` | Nền section |
| Text Main | `#020617` | Chữ chính |
| Text Sub | `#475569` | Chữ phụ |
| Border | `#CBD5E1` | Đường viền |

## Cấu trúc thư mục

```
src/
├── app/                    # App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Dashboard pages (protected)
│   ├── (main)/            # Public pages
│   ├── cv/                # Public CV view
│   └── page.tsx           # Landing page
├── components/
│   ├── layout/            # Layout components (Header, Footer, Sidebar)
│   ├── providers/         # Context providers
│   └── ui/                # UI components
├── lib/                   # Utilities
├── services/              # API services
├── store/                 # Zustand stores
└── types/                 # TypeScript types
```

## Cài đặt

1. Clone repository:
```bash
git clone <repo-url>
cd FE_MyCV
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5233
```

4. Chạy development server:
```bash
npm run dev
```

5. Mở [http://localhost:3000](http://localhost:3000)

## Scripts

| Script | Mô tả |
|--------|-------|
| `npm run dev` | Chạy development server |
| `npm run build` | Build production |
| `npm run start` | Chạy production server |
| `npm run lint` | Kiểm tra linting |

## API Endpoints

Backend chạy tại `http://localhost:5233`. Xem chi tiết tại [API Documentation](./API.md).

### Auth
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/refresh-token` - Refresh token
- `POST /api/auth/logout` - Đăng xuất

### Profile
- `GET /api/profile/me` - Lấy thông tin profile
- `PUT /api/profile/me` - Cập nhật profile
- `GET /api/profile/sections` - Lấy danh sách sections
- `POST /api/profile/sections` - Tạo section mới
- `PUT /api/profile/sections/{id}` - Cập nhật section
- `DELETE /api/profile/sections/{id}` - Xóa section

### Templates
- `GET /api/templates` - Danh sách mẫu CV
- `GET /api/templates/{id}` - Chi tiết mẫu CV
- `POST /api/templates/{id}/fork` - Sao chép mẫu CV

### Resumes
- `GET /api/resumes` - Danh sách CV
- `GET /api/resumes/{id}` - Chi tiết CV
- `POST /api/resumes` - Tạo CV mới
- `PUT /api/resumes/{id}` - Cập nhật CV
- `GET /api/resumes/{slug}/view` - Xem CV công khai
- `POST /api/resumes/{id}/export-pdf` - Xuất PDF

## Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Mở Pull Request

## License

MIT License - xem [LICENSE](LICENSE) để biết thêm chi tiết.

