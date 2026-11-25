**Docker DCK6 (25/11/2026):** hoàn tất bộ lệnh vận hành, backup/restore DB + tài liệu, thử cập nhật/rollback hai image web và restart toàn stack. 9 container healthy; Docker hiện có 419 tài khoản, 400 học viên, 20 khóa, 40 lớp. Kiểm tra đạt: 13 backup/restore, 8 lifecycle, 23 chức năng/phân quyền và 38 HTTP/web. [Lệnh vận hành](../language-center-backend/language-center-backend/docs/docker/dck6-handoff.md).

**Docker DCK4 (24/11/2026):** Website công khai chạy tại http://localhost:13000, cùng stack Gateway/MySQL riêng. Từ backend root chạy `.\scripts\docker\compose.ps1 -Action up -Web -Assistant -Build` (các lần sau bỏ `-Build`). Database Docker hiện rỗng; dữ liệu/tài khoản cũ chờ phục hồi ở DCK5. [Hướng dẫn cấu hình và kiểm chứng](../language-center-backend/language-center-backend/docs/docker/dck4-handoff.md).

**Website U7 (20/11/2026):** hoàn tất nghiệm thu local với 5 service thật/MySQL bản sao, Chrome và Edge; zoom thật 200%, bàn phím và focus form đã kiểm tra. Build/TypeScript/lint đạt; nguồn DB không đổi, database tạm đã dọn. Điện thoại thật/Safari/Firefox chưa kiểm thử. [Bàn giao và kết quả](../language-center-backend/language-center-backend/docs/course-classification/u7-handoff.md).

**Website U4–U6 (20/11/2026):** chỉnh danh sách/bộ lọc, trang chi tiết và form tư vấn; giữ ngữ cảnh khi đổi trang, sửa tải tùy chọn và retry. Build/TypeScript/lint toàn website đạt, 207 kiểm tra fixture đạt. U7 còn nghiệm thu backend/MySQL và thiết bị thật. [Bàn giao và ảnh](../language-center-backend/language-center-backend/docs/course-classification/u4-u6-handoff.md).

**Website U1–U3 (20/11/2026):** font Việt local, token, header và trang chủ đã chuẩn hóa; 55 kiểm tra UI và 38 hồi quy đạt. Build và lint phần sửa đạt; U4–U7 còn mở. [Bàn giao, ảnh và cách kiểm tra](../language-center-backend/language-center-backend/docs/course-classification/u1-u3-handoff.md).

**Website D5–D8 (17/11/2026):** menu theo Mẫu giáo, Tiểu học, THCS, Người lớn, IELTS và TOEIC; dữ liệu lấy từ CMS đã xuất bản. Giữ nhóm/chi nhánh khi xem lớp và đăng ký tư vấn. Build đạt; 54 kiểm tra API, 59 kiểm tra Chrome và 6 unit test đạt.

Chạy local bằng `npm run dev` (mặc định http://localhost:3000), cùng auth/academic/teaching/finance/API Gateway ở backend. API và BFF key đã kiểm tra khớp, không cần đổi `.env.local`.

[Bàn giao D5–D8, ảnh giao diện, lệnh tái tạo và các giới hạn kiểm chứng](../language-center-backend/language-center-backend/docs/course-classification/d5-d8-handoff.md). Chưa thử lại APK trên điện thoại, model AI thật hoặc giao dịch VNPAY sandbox mới.

# Language Center Website

Website giới thiệu/tuyển sinh bằng Next.js 16.4.6, React 19.3, TypeScript, App Router và CSS Modules.
Logo sách mở lấy từ mobile app; bảng màu đồng bộ web quản lý: #2563EB, #1D4ED8, #F8FAFC, #1F2937, #64748B và #E2E8F0.

## Chạy local

Yêu cầu Node.js >=20.9; máy hiện dùng 22.20.0.

```powershell
cd D:\hoctap\KLTN\language-center\language-center-website
npm ci
npm run dev
```

Nếu đã cài dependencies chỉ cần npm run dev. Mở http://localhost:3000.
Khởi động academic-service và api-gateway để xem dữ liệu. Backend không sẵn sàng thì website báo lỗi hoặc thông tin tạm thời chưa tải được, không dùng dữ liệu mẫu dự phòng.

Trong .env.local:

```dotenv
WEBSITE_API_URL=http://localhost:8080/api/v1/academic/public/catalog/
WEBSITE_FORM_SECRET=<cùng giá trị riêng trên academic-service>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
WEBSITE_INDEXABLE=false
```

WEBSITE_API_URL và WEBSITE_FORM_SECRET chỉ dùng trên server, không cần JWT. Secret đã cấu hình local ở hai repo; restart để nạp. Không đưa secret vào NEXT_PUBLIC. Chỉ điền hotline/email công khai đã được xác nhận trong các biến ở .env.example.

## Trạng thái

- L1–L3: nền tảng, trang chủ, chương trình, giới thiệu, chi nhánh, tư vấn, bảo mật.
- L4–L5: metadata xuất bản và API công khai đã kết nối; danh sách/chi tiết chương trình, khóa học, lớp tuyển sinh và chi nhánh dùng nguồn thật.
- Dữ liệu cũ mặc định chưa xuất bản. Không có nội dung thì trang hiển thị đang cập nhật. Xem [cách xuất bản](docs/L4-L5.md).
- L6: form tư vấn thật, lưu đồng ý liên hệ, chống gửi trùng và tự phân Staff/Admin đúng chi nhánh; giữ dữ liệu khi lỗi. [Hướng dẫn](docs/L6-L7.md).
- L7: đã hoàn thiện tìm khóa học/lớp, trang chi nhánh, giáo viên công khai, form và giao diện mobile. Ảnh/thông tin chỉ hiện khi được duyệt; không tự xuất bản dữ liệu demo.
- L8–L10: màn hình quản lý nội dung, nghiệm thu toàn luồng trên dữ liệu thật và hosting còn lại. [Lộ trình](docs/ROADMAP.md).
- Chưa deploy hoặc mở index tìm kiếm.

## Cấu trúc

```text
src/app/                     Trang, metadata, error boundary
src/app/khoa-hoc/             Danh sách và chi tiết khóa, lớp tuyển sinh
src/app/tu-van/               Form tiếp nhận tư vấn thật
src/app/api/consultations/    BFF riêng, kiểm tra nguồn gửi và giới hạn body
src/app/chi-nhanh/[slug]/     Chi tiết chi nhánh
src/app/giao-vien/            Hồ sơ giáo viên đã duyệt
src/lib/catalog.ts           Server-only API client, timeout, no-store
src/lib/programs.ts          Ánh xạ chương trình API sang card giao diện
src/lib/site.ts              Thương hiệu, hotline/email, site URL và robots
src/components/              Header, footer, card và trạng thái điều hướng
public/brand/logo.svg        Logo chuẩn từ mobile app
docs/L4-L5.md                API, cấu hình, migration, quyền và xuất bản
docs/L6-L7.md                Tư vấn, phân lead, giáo viên và giao diện tuyển sinh
```

Tên, giá, thời lượng, địa chỉ và lịch lấy từ nguồn nghiệp vụ. Nội dung giới thiệu được biên tập trong website_publications. Học phí chỉ công khai khi được bật; lớp chỉ hiện khi đang tuyển sinh. Không cung cấp hồ sơ học viên, tài khoản, công nợ hoặc phiếu thu qua website.

## Kiểm tra

```powershell
npm run typecheck
npm run build
npm start
```

API dùng cache:no-store; thay đổi backend được đọc ở lần tải trang tiếp theo, không cần rebuild. Danh mục có phân trang, phản hồi lỗi, trạng thái trống và 404 cho nội dung đã ẩn. Báo hiệu chuyển trang dùng useLinkStatus.

Kết quả kiểm thử tại docs/validation/l4-l5/ và docs/validation/l6-l7/. Fixture chỉ nằm trong script kiểm thử ở backend, không nằm trong website hay MySQL.

## Nội dung và hình ảnh

Ảnh public/images/study-group.jpg là ảnh minh họa Unsplash (photo-1523240795612-9a054b0db644), không đại diện cơ sở hoặc nhân sự thật. Không sao chép logo/nội dung/thành tích VUS. Cần ảnh và nội dung đã xác nhận trước khi vận hành.

Không cài thêm dependencies trong L4–L5. Audit đợt cài nền: runtime không cảnh báo; dev tooling có 8 moderate gián tiếp minimatch/typescript-eslint, chưa force hạ major eslint-config-next. Kiểm tra lại trước khi deploy.

## L8–L9

Đã thêm CMS trong web quản lý tại /website-content; Superadmin duyệt/xuất bản, Admin chỉ sửa nháp trong phạm vi chi nhánh. 106 test backend và 35 kiểm tra Chrome đạt. Nghiệm thu MySQL/APK còn mở. Xem [bàn giao](docs/L8-L9.md).

## L10 — triển khai

Có Dockerfile, deployment/compose.yaml và Caddyfile, vercel.json, health/readiness và security headers. Bản standalone qua 37 kiểm tra; Docker Engine chưa chạy nên image/TLS thật chưa được nghiệm thu. Chưa deploy hoặc bật index. [Hướng dẫn cấu hình, backup và vận hành](docs/L10.md). NEXT_PUBLIC/domain/robots cần rebuild sau khi đổi cấu hình.

## Phân loại khóa học G5–G6

Website/CMS và mobile dùng chương trình/đối tượng chuẩn từ backend. Không tự suy đoán tuổi hoặc trình độ. Mã mobile đã cập nhật nhưng chưa build APK mới. [Bàn giao và giới hạn kiểm thử](docs/course-classification/g5-g6-handoff.md).
