# Flix.id — Mục 9.10

Bản sửa dựa trên ZIP gốc. Giữ các migrations cũ, SQL Server, Identity, Session và checkout. Slider sử dụng JavaScript/CSS nội bộ, không cần Swiper CDN.

## Chạy trên máy Windows
1. Sao lưu source cũ và DB. Mở thư mục chứa csproj.
2. Cấu hình lại secrets (không có mật khẩu trong ZIP):
```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "CHUOI_KET_NOI_SOMEE_CUA_BAN"
dotnet user-secrets set "Email:Address" "GMAIL_CUA_BAN"
dotnet user-secrets set "Email:AppPassword" "APP_PASSWORD_MOI"
dotnet restore
dotnet build
dotnet ef migrations add FeaturedMovieBanner
dotnet ef database update
```
Chỉ chạy migrations add một lần. Nếu đã tạo migration cùng tên, kiểm tra trước.
3. SSMS: chọn đúng database, mở DatabaseSeed.sql rồi Execute. Script không xóa dữ liệu; thêm phim còn thiếu, cập nhật trạng thái/banner cho phim trùng tên.
4. `dotnet run --launch-profile https` rồi truy cập URL terminal.
5. Create/Edit: chọn thể loại, nhập ID số tương ứng trong Genre (như tài liệu thầy), upload poster/banner, tick Phim nổi bật, đặt thứ tự.

## Ảnh
Hai banner cắt từ ảnh mẫu người dùng, độ phân giải giới hạn. Ảnh Dragon trong danh sách là crop minh họa. Ba phim còn lại dùng ảnh mặc định, cần tự upload poster/banner có quyền sử dụng. Chỉ hai phim có banner được bật nổi bật mặc định. Dữ liệu giá, điểm, ngày phát hành là dữ liệu demo.

## Kiểm thử
Chưa chạy .NET/SQL Server trong môi trường tạo ZIP. Kiểm tra build, migration, seed, slider 2 phim, next/prev, autoplay/pause, mobile swipe, filter, Buy now, giỏ, checkout, email và CRUD. Không dùng ảnh minh họa thay minh chứng thực tế. Hosting cần cấu hình secrets riêng; user-secrets chỉ dùng local Development.

## Bảo mật
ZIP gốc có cấu hình kết nối/email; đã loại bỏ giá trị thật khỏi bản mới. Nên đổi mật khẩu SQL và thu hồi App Password cũ nếu đã chia sẻ hoặc commit. Không đưa secrets vào GitHub. Các trang CRUD vẫn theo mô hình bài tập, chưa phân quyền admin; không dùng cho cửa hàng thật.
