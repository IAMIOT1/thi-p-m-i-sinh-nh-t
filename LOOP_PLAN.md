# Kế hoạch thực thi — Thiệp mời sinh nhật

## 1. Mục tiêu

Xây dựng website thiệp mời sinh nhật tĩnh, responsive, đọc cấu hình tiệc từ Google Sheets, nhận RSVP/lời chúc vào Sheet và cung cấp giao diện Admin để cập nhật nội dung, xem phản hồi.

- Google Sheet ID: `1n0ypMrbUnoFBJ_d7ywcinwtvlACEwn7AffLAHHmp2AQ`
- URL: https://docs.google.com/spreadsheets/d/1n0ypMrbUnoFBJ_d7ywcinwtvlACEwn7AffLAHHmp2AQ/edit?hl=vi&gid=0#gid=0
- Apps Script cần được triển khai dưới dạng Web App với quyền truy cập phù hợp và URL triển khai được điền vào `SCRIPT_URL` trong `index.html`.

## 2. Danh sách công việc

| Mã | Công việc | Tiêu chí đạt | Trạng thái |
|---|---|---|---|
| B01 | Tạo cấu trúc Google Sheets và Apps Script | Có tab `Config` key-value, tab `Responses` đủ cột; `doGet` đọc cấu hình; `doPost` ghi RSVP, đọc dữ liệu Admin và cập nhật Config sau khi xác thực PIN | Đã xong |
| B02 | Dựng giao diện thiệp mời một trang | Hiển thị responsive; render cấu hình; có đếm ngược, thông tin tiệc, RSVP/lời chúc và hiệu ứng giảm chuyển động theo cài đặt hệ thống | Đã xong |
| B03 | Kết nối RSVP tới Apps Script | Gửi JSON bằng `text/plain;charset=utf-8`; chặn gửi trùng khi đang xử lý; thông báo kết quả và lỗi rõ ràng | Đã xong |
| B04 | Dựng giao diện Admin | Xác thực PIN qua Apps Script; sửa/lưu các trường cấu hình; xem danh sách RSVP | Đã xong |
| B05 | Kiểm thử, triển khai và nghiệm thu | Kiểm tra cấu hình, RSVP, PIN sai/đúng, lỗi kết nối và giao diện; triển khai Web App và xác minh ghi/đọc trên Sheet thật | Bị kẹt |
| B06 | Nâng cấp hiệu ứng hình ảnh và bánh sinh nhật tương tác | Admin cấu hình `hero_image`/`gallery_images`; ảnh có hiệu ứng float, reveal, hover/touch thân thiện reduced-motion; bánh có nút thổi nến kích hoạt pháo giấy | Đã xong |
| B07 | Thêm nút reset dữ liệu khi bàn giao | `reset_data` yêu cầu đúng `ADMIN_PIN`, xóa RSVP nhưng giữ header và đặt Config về mặc định; Admin xác nhận bằng hộp thoại và nhập cụm từ, khóa nút khi chạy, cập nhật giao diện và báo kết quả | Đã xong |
| B08 | Ghi nhận lượt xem và trạng thái RSVP | Modal chào nhập tên/Xem nhanh; sự kiện `visit` ghi một lần mỗi lượt mở; cùng mã khách liên kết lượt xem với RSVP; Sheet và Admin phân biệt Đã mở link/Đi/Không đi và có thống kê toàn bộ dữ liệu | Đã xong |
| B09 | Hiển thị đồng hồ hiện tại và nguồn giờ | Đồng hồ thiết bị cập nhật mỗi giây, hiển thị ngày và múi giờ thiết bị; đồng hồ đối chiếu múi giờ tiệc mặc định `Asia/Ho_Chi_Minh`; Admin cấu hình IANA timezone; đếm ngược dùng múi giờ tiệc và báo rõ giờ DST không hợp lệ | Đã xong |
| B10 | Bổ sung bộ sưu tập giao diện và bố cục thiệp | Có ít nhất 12 theme và 12 bố cục chuyển đổi riêng; dùng CSS variables, `data-theme`/`data-layout`; Admin lưu `theme`/`layout` vào Config; các tương tác hiện có còn hoạt động, responsive ở 375px/desktop và tôn trọng `prefers-reduced-motion` | Đã xong |
| B11 | Hiển thị khung xem trước trực quan cho theme và layout trong Admin | Ngay dưới bộ chọn Giao diện/Bố cục có thẻ mô phỏng màu sắc 12 theme và sơ đồ 12 layout bằng khối tiếng Việt; chọn để xem thử tức thì; lưu vào Config, đóng dialog chưa lưu sẽ khôi phục cấu hình đang lưu; responsive và reduced-motion | Đã xong |
| B12 | Gộp tên và preview vào custom dropdown cho Giao diện/Bố cục | Hai ô điều khiển đóng gọn dùng popover/listbox tùy chỉnh; mục xổ ra có tên, mô tả tiếng Việt và preview thu nhỏ; chọn bằng chuột/Enter/Arrow/Escape/click ngoài; lưu `theme`/`layout` như luồng cũ, responsive và reduced-motion | Đã xong |
| B13 | Sửa preview mini và thêm nút Xem trước cho bố cục | Khung mini bố cục cố định kích thước, overflow hidden và các khối không đè mô tả; nút Xem trước gắn khu vực Bố cục áp dụng theme/layout hiện tại, cuộn tới vùng xem thử, hiển thị nhãn/chức năng quay lại Admin/lưu Config | Đã xong |
| B14 | Thêm tải ảnh và nhạc vào Admin; upload media qua Drive | Admin tải ảnh hero/gallery, kiểm tra/nén/xem trước và điền URL; tải nhạc nền bằng file audio, kiểm tra dung lượng/MIME, nghe thử và điền musicUrl; Apps Script upload media qua action xác thực ADMIN_PIN, lưu Drive và trả link phát được | Đã xong |
| B15 | Nâng cấp khung nền thiệp mời và lời chào theo tên | Bọc lời mời trong khung thiệp trang trí hòa theme/layout; hỗ trợ placeholder `{name}` hoặc tự ghép lời chào cá nhân hóa; xem nhanh dùng lời chào chung không lỗi dấu câu; responsive/reduced-motion | Đã xong |
| B16 | Nâng cấp bộ hiệu ứng động cao cấp cho thiệp mời | Mở phong bì 3D, vệt sáng theo con trỏ trên thẻ, parallax cuộn nhẹ, xếp chồng/lật ảnh kỷ niệm, hạt nền theo theme và phản hồi nút bấm | Đã xong |
| B17 | Đồng bộ hiệu ứng động theo theme và layout | Motion variables, màu hạt/confetti, kiểu nút/thẻ và layout motion (Bento stagger, Split parallax, Timeline progress, Spotlight) theo data-theme/data-layout | Đã xong |
| B18 | Thu gọn bố cục và kích thước form RSVP | Thu nhỏ gap/padding/height, bố trí lưới 2 cột cho Tên/Số khách và Lời chúc gọn 72px trên màn hình rộng; responsive 375px/1440px không tràn | Đã xong |
| B19 | Thêm tương tác tinh tế cho form RSVP | Focus sáng theo theme, chuyển trạng thái radio tham dự mượt, đếm ký tự lời chúc, phản hồi/loading/success cho nút Gửi; reduced-motion | Đã xong |
| B20 | Thay nhãn topbar bằng cụm tiếng Việt có hiệu ứng và preview Admin | Mặc định M1 “MỘT BUỔI TỐI NHỎ XINH”, bộ chọn kiểu M1–M6 trong Admin, preview trực tiếp chữ/nền/hiệu ứng, lưu vào Config và đồng bộ theme | Đã xong |
| B21 | Hiển thị thống kê chi tiết trong khu vực Thống kê nhanh | Mở rộng thẻ thành tổng lượt mở, tham gia, không tham gia, tổng khách dự kiến, chưa phản hồi/tỷ lệ và số lời chúc; tính toàn bộ dữ liệu Sheet, không phụ thuộc danh sách 500 dòng; thẻ responsive 375px/1440px | Đã xong |
| B23 | Sửa dấu tiêu đề, cân lưới và làm đẹp form RSVP | Tiêu đề “Bạn sẽ đến chứ?” hiển thị dấu chuẩn; hàng Tên/Số khách thẳng hàng; hàng tham dự/Lý do cân đối; lời chúc full width 72–76px; hàng cuối gọn sạch và không cắt vệt sáng nút | Đã xong |
| B24 | Thêm lý do RSVP và bình luận lời chúc | Ô lý do optional ở hàng 2, backend lưu lý do trong cột Wish theo cấu trúc 6 cột; danh sách thẻ bình luận dưới tiêu đề RSVP cập nhật sau gửi thành công và giữ reduced-motion | Đã xong |
| B25 | Chia sẻ lời chúc công khai an toàn và chống vỡ khung | doGet trả publicWishes gồm timestamp/name/status/wish/reason, không Visitor ID; trang tải công khai, fallback offline và overflow-wrap cho chuỗi dài | Đã xong |
| B26 | Giới hạn chiều cao và cuộn khung lời chúc | Khung lời chúc 340px desktop/260px mobile, thanh cuộn tinh tế và thẻ mới cuộn vào tầm nhìn sau gửi | Đã xong |
| B27 | Sửa đồng bộ cấu hình địa điểm và bản đồ | Đọc tương thích `venue`/`location`, `mapUrl`/`map_url`; hiển thị đúng địa chỉ, tạo liên kết Google Maps an toàn từ URL, tọa độ hoặc địa chỉ; Admin nạp/lưu đúng dữ liệu và kiểm tra responsive | Đã xong |

## 3. Quy trình vòng lặp

1. Đọc mục tiêu, danh sách công việc, tiêu chí đạt và nhật ký hiện có.
2. Chọn một việc đang chờ; nếu phát hiện việc bắt buộc còn thiếu trong phạm vi, thêm vào danh sách cùng tiêu chí đạt.
3. Đổi trạng thái việc được chọn thành **Đang làm** trước khi thay đổi code.
4. Thực hiện thay đổi tối thiểu theo cấu trúc và quy ước dự án; cập nhật tài liệu liên quan.
5. Chạy kiểm tra đúng tiêu chí; nếu chưa đạt, tìm nguyên nhân, sửa và chạy lại. Sau ba lần sửa mà vẫn lỗi, đánh dấu **Bị kẹt**, ghi lý do và chuyển sang việc độc lập khác.
6. Khi đạt, cập nhật trạng thái và ghi nhật ký gồm thay đổi, cách kiểm tra/kết quả, việc tiếp theo; quay lại bước 2.

## 4. Điều kiện dừng và giới hạn triển khai

- Dừng khi hết việc có thể hoàn thành trong môi trường hiện tại; tổng kết rõ phần đã làm và phần cần người dùng thao tác.
- Không thể kiểm tra quyền truy cập, cập nhật dữ liệu, đặt Script Properties hoặc triển khai Web App nếu không có quyền truy cập Google Sheet/Apps Script trong phiên làm việc.
- PIN Admin phải được đặt trong **Project Settings → Script Properties** với tên `ADMIN_PIN`; không lưu PIN trong frontend hoặc tab `Config`.
- Sau khi deploy, đặt URL `/exec` vào hằng `SCRIPT_URL` trong `index.html`.

## 5. Nhật ký

| Mã việc | Đã làm gì | Cách kiểm tra và kết quả | Việc tiếp theo |
|---|---|---|---|
| — | Tạo kế hoạch 5 đầu việc và quy trình vòng lặp 6 mục | Đối chiếu yêu cầu; hoàn thành | B01 |
| B01 | Tạo `apps-script/Code.gs`: khởi tạo tab/cột; đọc Config công khai; ghi RSVP; cập nhật cấu hình và trả dữ liệu Admin sau khi kiểm tra `ADMIN_PIN` trong Script Properties. | `node` parse toàn bộ file thành công. Chưa thể chạy trên Google Apps Script/Sheet thật trong môi trường hiện tại; sẽ kiểm thử deploy tại B05. | B02 |
| B02 | Tạo `index.html` với trang thiệp mobile/desktop, render thông tin, đếm ngược, RSVP/lời chúc, nhạc nền tùy chọn và hiệu ứng có tôn trọng `prefers-reduced-motion`. | Node parse hai script nội tuyến; mở trang trên browser và xác nhận form/dialog; viewport 375px không tràn ngang. Chưa thể xác nhận cấu hình thật khi chưa có URL deploy. | B03 |
| B03 | Gửi RSVP/lời chúc bằng POST JSON với `Content-Type: text/plain;charset=utf-8`, khóa nút trong lúc gửi, và báo trạng thái/kết quả/lỗi cho người dùng. | Node kiểm tra cú pháp và yêu cầu; browser xác nhận lỗi URL chưa cấu hình được báo rõ và nút được mở lại; mock Apps Script xác nhận ghi RSVP hợp lệ và từ chối dữ liệu sai. Chưa thể gọi endpoint thật khi chưa deploy. | B04 |
| B04 | Thêm Admin dialog có PIN, form chỉnh sửa đủ trường cấu hình, lưu qua POST và danh sách RSVP render bằng text node an toàn. | Browser mở dialog, xác nhận trạng thái chưa cấu hình endpoint không làm mở quyền Admin; mock Apps Script xác nhận PIN sai bị từ chối, PIN đúng đọc danh sách và lưu cấu hình. Chưa thể kiểm tra trên Google Sheet thật. | B05 |
| B05 | Chạy kiểm thử mock cho các endpoint; xác nhận trang ở kích thước mobile/desktop không tràn ngang. | Kiểm thử mock và browser cục bộ đạt. Bị kẹt phần triển khai/xác minh mạng thật vì phiên này không có quyền truy cập Google Sheet/Apps Script và chưa có URL Web App. | Cần người dùng triển khai rồi kiểm thử endpoint thật |
| B06 | Thêm cấu hình ảnh chủ tiệc và gallery, giữ tương thích `imageUrl` cũ; thêm hiệu ứng ảnh, bánh SVG với nút thổi nến/pháo giấy và điều khiển tạm dừng chuyển động. | Node parse thành công hai script nội tuyến và `Code.gs`; mock Apps Script xác nhận lưu `hero_image`/`gallery_images` và xóa đồng bộ ảnh legacy; browser với Apps Script mock xác nhận Admin điền/lưu hai trường, gallery lọc URL không an toàn, nút thổi nến ẩn lửa/kích hoạt confetti, reduced-motion tắt animation, viewport 375px không tràn ngang và không có lỗi JS. Chưa xác minh Google Sheet/Apps Script đã deploy thật. | B05: kiểm thử triển khai thật khi có quyền truy cập |
| B07 | Thêm endpoint `reset_data` xác thực `ADMIN_PIN`, xóa các dòng RSVP nhưng giữ header và thay Config bằng toàn bộ giá trị mặc định; Admin dùng modal xác nhận và nhập `BAN GIAO` trước khi gửi. Sau thành công, tải lại cấu hình, xóa RSVP cũ khỏi giao diện và báo trạng thái. | Node parse thành công hai script nội tuyến và `Code.gs`; mock Apps Script xác nhận PIN sai bị từ chối, PIN đúng xóa RSVP nhưng giữ header và reset Config; browser mock xác nhận cụm từ sai không gửi request, nút bị khóa khi request chờ, cụm từ đúng gửi action kèm PIN, sau reset cấu hình được GET lại và danh sách RSVP trống. Không có lỗi JS, viewport 375px không tràn ngang. Chưa xác minh trên Google Apps Script/Sheet đã deploy thật. | B05: kiểm thử triển khai thật khi có quyền truy cập |
| B08 | Thêm modal nhập tên hoặc xem nhanh ẩn danh; gửi `visit` một lần mỗi lượt tải trang, dùng chung mã khách để cập nhật dòng đó khi RSVP; tự bổ sung cột `Visitor ID` cho tab `Responses` cũ, ghi trạng thái tiếng Việt và thêm thống kê Admin tính trên toàn bộ sheet. | Node kiểm tra cú pháp thành công; mock Apps Script xác nhận migration giữ dữ liệu cũ, visit không tạo dòng trùng, RSVP cập nhật dòng visit, PIN sai bị từ chối, thống kê tính đủ 507 lượt dù danh sách giới hạn 500 và reset vẫn giữ header. Browser mock xác nhận modal, tự điền tên, xem nhanh ẩn danh, RSVP dùng cùng mã khách, trạng thái/thống kê Admin và viewport 375px không tràn ngang; không có lỗi JS. Chưa xác minh trên Google Apps Script/Sheet đã deploy thật. | B05: kiểm thử triển khai thật khi có quyền truy cập |
| B09 | Thêm đồng hồ thời gian thực theo múi giờ thiết bị và múi giờ tiệc; Admin cấu hình `eventTimeZone` (mặc định `Asia/Ho_Chi_Minh`), Sheet tự bổ sung trường này; hiển thị ngày/giờ và GMT offset của hai nơi, tính countdown trong múi giờ tiệc bằng `Temporal` và nạp polyfill có điều kiện khi cần. | Node parse thành công; Apps Script mock xác nhận setup thêm mặc định, Admin lưu múi giờ và reset khôi phục `Asia/Ho_Chi_Minh`. Browser mock xác nhận clock hiển thị theo device/party zones khác nhau, giờ sự kiện và countdown khớp múi giờ cấu hình, Admin chặn múi giờ sai và áp dụng múi giờ hợp lệ; clock cập nhật từng giây, viewport 375px không tràn ngang và không có lỗi JS. Chưa xác minh trên Google Apps Script/Sheet đã deploy thật. | B05: kiểm thử triển khai thật khi có quyền truy cập |
| B10 | Thêm 12 theme và 12 layout riêng, bộ chọn xem trước trong Admin, lưu `theme`/`layout` vào Config và cấu hình mặc định tương thích Sheet cũ. | Node parse hai script nội tuyến và Apps Script thành công. Mock xác nhận `setupSheets` thêm khóa mới, Admin cập nhật và đọc lại theme/layout, Apps Script từ chối theme ngoài allowlist mà không sửa Config; hai allowlist client/server khớp 12 giá trị. Browser với fetch mock xác nhận chọn preview và submit Admin gửi đúng `theme`/`layout` trong payload `update_config`, mock Config nhận giá trị và trang giữ giao diện đã chọn. RSVP/bánh/clock vẫn hiện; quét cả 144 cặp theme-layout ở 375px và desktop 1440px không tràn ngang; `prefers-reduced-motion` tắt animation/scroll behavior. Chưa ghi lên Sheet thật; cần deploy Apps Script và trang tĩnh để kiểm tra trên tài khoản thật. | Người dùng deploy Apps Script bản mới và xác minh Config theo mục 6; B05 vẫn chờ nghiệm thu thật |
| B11 | Tạo khung Xem trước trực quan trong Admin với thẻ mô phỏng 12 giao diện, sơ đồ 12 bố cục và mô tả tiếng Việt. Preview cập nhật `data-theme`/`data-layout` khi chọn; preview tạm thời được phục hồi theo Config đã lưu khi đóng dialog; luồng submit tiếp tục gửi `theme`/`layout`. | Node parse HTML thành công; diagnostics không có lỗi. Browser fetch mock xác nhận tạo đủ 12 thẻ theme và 12 thẻ layout, chọn thẻ Neon/Bento cập nhật root và preview selection, payload lưu chứa đúng theme/layout. Tại 375px preview không tràn trang; `prefers-reduced-motion` báo animation hero là `none` và scroll behavior `auto`. Chưa ghi Sheet thật. | Deploy trang mới, đăng nhập Admin và kiểm tra preview/save/đóng dialog trên Web App thật |
| B12 | Thay hai `<select>` và preview tách rời bằng hai custom picker/popover gộp tên-mô tả-preview trong từng mục. | Node parse HTML thành công; không còn `<select>` cho theme/layout. Browser mock xác nhận 12 tùy chọn mỗi popover, chọn Neon/Cyberpunk và Bento cập nhật giá trị/thiệp, đóng menu, gửi đúng `theme`/`layout` khi lưu và Config mock nhận giá trị. Bấm ra ngoài/Escape/ARIA keyboard được hỗ trợ; popover 375px nằm trong 12px mép, không tràn; desktop không tràn; reduced-motion tắt animation và smooth scroll. Chưa ghi Sheet thật. | Phát hành trang mới và kiểm tra custom dropdown/save/đóng menu trên Google Web App thật |
| B13 | Khóa khung preview mini của dropdown Bố cục và thêm thanh chế độ Xem trước cùng nút quay lại/lưu. | Node parse HTML thành công. Browser mock xác nhận 12 mini preview bố cục dùng khung 112×64px desktop hoặc 82×64px mobile, `overflow:hidden`, không vượt khung mô tả. Chọn Neon/Bento rồi bấm Xem trước áp dụng đúng theme/layout, mở thanh chế độ xem trước, cuộn tới Hero và hiển thị tên cặp đang xem. Nút Lưu vào Config gửi `update_config` và mock nhận cấu hình mới; nút quay lại mở form Admin. Kiểm thử 375px và 1440px không tràn ngang; reduced-motion báo scroll auto và hero animation none. Chưa kiểm tra Web App/Sheet thật. | Phát hành trang mới và xác minh xem trước/lưu/quay lại trên Google Web App thật |
| B14 | Tải ảnh và nhạc trong Admin, upload media lên Google Drive qua Apps Script. | HTML có input ảnh đơn/nhiều và input audio; kiểm tra MIME/dung lượng, nén ảnh Canvas, xem trước ảnh, hiển thị tên/audio preview cho nhạc và điền URL. Apps Script hỗ trợ `upload_image` và `upload_media`, xác thực `ADMIN_PIN`, dùng `UPLOAD_FOLDER_ID` nếu có hoặc thư mục gốc, chia sẻ any-link/view và trả URL phát/tải. Mock Apps Script xác nhận PIN sai bị từ chối, upload nhạc đúng folder/chia sẻ/URL. Browser mock xác nhận tải nhạc điền `musicUrl`, hiện tên/audio preview và giữ nút bật/tắt nhạc; 375px không tràn, reduced-motion. Chưa deploy Google/Drive thật. | Cập nhật Script Properties/deploy Web App nếu dùng Drive, kiểm thử quyền truy cập media và lưu Config trên Sheet thật |
| B15 | Bọc lời mời trong khung thiệp và cá nhân hóa lời chào theo tên người nhận. | HTML thêm khung thiệp trang trí với border/padding/shadow theo theme và card, dòng lời chào chung/cá nhân; hàm thay `{name}` bằng tên hoặc “bạn thân mến” cho xem nhanh. Browser xác nhận nhập “Lan Anh” hiển thị “Xin chào Lan Anh!”, xem nhanh hiển thị “Xin chào bạn thân mến!”, ô RSVP nhận cùng tên, khung không tràn 375px/1440px, RSVP/clock/cake vẫn tồn tại và reduced-motion tắt animation. | Phát hành trang mới và kiểm thử placeholder/nội dung lời mời trên Sheet/Web App thật |
| B16–B19 | Nâng cấp Envelope Seal, themes/layouts, particles/ripple/tilt và micro-blow. | HTML/JS/CSS bổ sung phong bì 3D, dải theme mới, layout Split Showcase/Story Timeline/Spotlight Center, particle canvas, 3D tilt, ripple/magnetic hover, nút thổi micro có fallback. Apps Script thêm alias `admin_data` và PIN check trước setup. Syntax Node thành công; browser mock 375px xác nhận envelope, tên RSVP, micro button, particles và không tràn; 1440px xác nhận Midnight Gala/Split Showcase và hai cột; reduced-motion tắt hero/envelope animation. Chưa nghiệm thu endpoint/mic/Web App thật. | Deploy bản mới; thử micro trên HTTPS, các theme/layout mới, Admin PIN/admin_data, RSVP/đếm ngược/bánh và Sheet thật |
| B16 | Hiệu ứng động cao cấp cho thiệp mời. | Node syntax đạt. Browser 375px xác nhận Envelope Seal, vệt sáng khung thiệp, particle canvas, ripple/nút và 3D tilt; 1440px xác nhận không tràn. Hình ảnh kỷ niệm có hiệu ứng nổi/xếp chồng và hover; reduced-motion tắt animation/scroll. | Phát hành và kiểm thử pointer/cuộn thật |
| B17 | Đồng bộ hiệu ứng theo theme/layout. | Browser thử 20 cặp theme/layout ở 375px không tràn; các theme đổi được ease/duration/confetti khi dùng hàm applyAppearance; layout Bento có stagger/hover, Split có parallax, Timeline có biến progress, Spotlight hoạt động dạng one-column. Reduced-motion tắt particle/hero/envelope. | Kiểm thử Admin Preview đổi qua lại nhiều lần để xác nhận không rác animation |
| B18 | Thu gọn form RSVP hai cột. | Browser 375px xác nhận form một cột, 336px rộng, không tràn; 1440px xác nhận Tên/Số khách mỗi ô ~289px cùng 2 cột, textarea tối đa 72px, lưới không tràn. Logic visitorId/action rsvp giữ nguyên. | Kiểm thử thêm các layout khác và dữ liệu RSVP thật |
| B19 | Thêm tương tác/focus/counter/status cho RSVP. | Ô lời chúc có đếm 20/1000, radio có style checked, input/textarea có focus glow theo theme, nút Gửi chuyển is-sending/is-success và trả phản hồi; browser mock xác nhận success; reduced-motion tắt animation. | Kiểm thử gửi thật/connection timeout và nhiều theme |
| B20 | Thay nhãn topbar bằng cụm tiếng Việt và preview Admin M1–M6. | Topbar mặc định hiển thị “MỘT BUỔI TỐI NHỎ XINH”; Admin có ô nhập text, 6 kiểu preview trực tiếp, chọn M3 đang đổi topbar màu/hiệu ứng và gửi labelText/labelStyle. Browser 375px xác nhận không tràn, preview 2 cột; 1440px topbar không tràn; reduced-motion tắt animation nhãn. Cần deploy để lưu Config thật. | Kiểm thử lưu/đọc labelText và labelStyle trên Sheet/Web App thật |
| B21 | Mở rộng Thống kê nhanh thành thẻ chi tiết. | `readResponseStats_` tính toàn bộ `getDataRange()`: visits, attending, declined, pending unique, totalGuests, wishCount và responseRate. Admin có 6 thẻ plus dòng tóm tắt. Browser mock 375px xác nhận 2 cột không tràn; 1440px xác nhận 3 cột không tràn. | Triển khai Apps Script mới và xác minh số liệu trên Sheet thật |
| B23 | Sửa tiêu đề dấu và layout RSVP cân đối. | Tiêu đề “Bạn sẽ đến chứ?” giữ dấu chuẩn với line-height 1.02; desktop Tên/Số khách thẳng hàng, tham dự/Lý do cùng hàng, textarea 72px và submit row gọn. Browser 375px/1440px không tràn. | Kiểm thử trên các theme/layout thật |
| B24 | Thêm lý do RSVP và thẻ bình luận lời chúc. | Ô lý do optional ở hàng 2; payload reason lưu cùng Wish trong cấu trúc 6 cột; feed thẻ dưới tiêu đề RSVP hiển thị tên, trạng thái, lý do và wish; gửi thành công thêm thẻ mới tức thì. | Kiểm thử reason/wish trên Sheet thật |
| B25 | Chia sẻ lời chúc công khai an toàn và chống vỡ khung. | doGet bổ sung publicWishes gồm timestamp/name/status/wish/reason, không Visitor ID; loadConfig nạp danh sách công khai; thẻ dùng overflow-wrap/word-break. Browser mock nhiều lời chúc và chuỗi dài không tràn ở 375px/1440px. | Deploy Apps Script mới và kiểm thử publicWishes trên Web App thật |
| B26 | Giới hạn và cuộn khung lời chúc. | Feed lời chúc dùng 340px desktop/260px mobile, overflow-y auto, scrollbar theme và overscroll contain; gửi mới cuộn thẻ mới vào tầm nhìn với smooth/auto theo reduced-motion. Browser xác nhận scrollHeight > max-height nhưng trang không tràn. | Kiểm thử thao tác cuộn và gửi nhiều lời chúc thật |
| B27 | Đồng bộ hiển thị địa điểm và liên kết bản đồ. | Nguyên nhân: `readConfig_()` chỉ nhận khóa chuẩn nên bỏ qua `location`/`map_url`; frontend chỉ lấy `venue`/`mapUrl` và chỉ mở bản đồ khi có URL hợp lệ trực tiếp. Đã thêm alias tương thích hai chiều khi đọc/lưu, Admin nạp được khóa cũ; trường bản đồ nhận URL/tọa độ/địa chỉ, tạo Google Maps search URL đã mã hóa, và thẻ hiển thị địa chỉ hoặc nhãn bản đồ thay cho placeholder khi chỉ có link. Node parse 2 script nội tuyến và `Code.gs`; mock Sheet xác nhận đọc alias, lưu chuẩn hóa/đồng bộ alias và xóa không hồi sinh dữ liệu cũ. Browser mock kiểm tra Admin nạp/lưu, địa chỉ, tọa độ, URL trực tiếp và trường hợp rỗng; 375px/1440px không tràn ngang, không có lỗi JS. Chưa xác minh Sheet/Web App đã triển khai thật. | Deploy `Code.gs` và `index.html`, sau đó xác nhận đọc/lưu các hàng Config và mở bản đồ trên Web App thật |

### Nhật ký bổ sung — B07: xử lý lỗi triển khai

| Đã làm gì | Cách kiểm tra và kết quả | Việc tiếp theo |
|---|---|---|
| Đối chiếu `index.html` và `Code.gs`: frontend gửi đúng `{ action: 'reset_data', adminPin }`; `doPost` nhận action này, xác thực Script Property `ADMIN_PIN`, xóa nội dung `Responses` từ hàng 2 và ghi lại `Config` mặc định. Thêm thông báo hướng dẫn cập nhật khi máy chủ trả `"Hành động không được hỗ trợ."`. | Node parse hai script thành công. Mock `doPost` xác nhận PIN sai không thay đổi sheet; PIN đúng giữ nguyên header `Responses`, xóa dữ liệu bên dưới và khôi phục Config mặc định. Chưa xác nhận phiên bản Web App thật. | Người dùng cập nhật và kiểm tra bản Web App theo mục 6 |

## 6. Việc tiếp theo

B07 khớp ở mã nguồn/mock; thông báo `"Hành động không được hỗ trợ."` vẫn có thể xuất hiện nếu Web App chưa được cập nhật. Lần smoke test Admin trong phiên trước không xác nhận được request đã được mock chặn hay thực sự gọi Web App; hãy kiểm tra tab `Responses` và tạo bản sao lưu trước lần reset thật.

B10 đã hoàn tất kiểm tra cục bộ. Để áp dụng tới khách mời và Sheet thật:
1. Sao lưu Sheet và kiểm tra dữ liệu hiện có trước khi triển khai, nhất là sau lưu ý reset B07 ở trên.
2. Trong Apps Script, xác nhận `Code.gs` mới có mặc định `theme`/`layout`, kiểm tra **Project Settings → Script Properties** có `ADMIN_PIN`.
3. Vào **Triển khai → Quản lý bản triển khai → Chỉnh sửa → Phiên bản mới → Triển khai**; chấp thuận quyền nếu được yêu cầu. `setupSheets()`/`ensureSheets_()` sẽ bổ sung hai khóa mặc định vào Config hiện hữu.
4. Kiểm tra URL `/exec`; cập nhật `SCRIPT_URL` trong `index.html` nếu URL đổi, rồi phát hành bản `index.html` mới lên hosting.
5. Đăng nhập Admin, chọn một giao diện và bố cục, lưu, tải lại trang để xác nhận giá trị còn trong Config và ngoài trang. Kiểm tra RSVP/đồng hồ/bánh cùng hoạt động, sau đó hoàn tất B05 bằng kiểm thử deploy thật.

B11 đã hoàn tất kiểm tra cục bộ. Việc tiếp theo:
1. Phát hành `index.html` mới; không đổi cấu trúc Apps Script vì `theme`/`layout` đã được hỗ trợ ở B10.
2. Đăng nhập Admin và xác nhận dưới hai bộ chọn xuất hiện đủ 12 thẻ Giao diện và 12 sơ đồ Bố cục bằng tiếng Việt.
3. Chọn một theme/layout chưa lưu và kiểm tra thiệp cùng preview thay đổi tức thì; đóng dialog bằng nút đóng hoặc thao tác đóng hộp thoại rồi xác nhận thiệp quay về theme/layout đang lưu trong Config.
4. Chọn theme/layout mong muốn, bấm **Lưu thông tin**, tải lại trang và xác nhận Admin/thiệp dùng đúng cấu hình đã lưu.
5. Kiểm tra lại ở 375px và desktop, bật `prefers-reduced-motion`, rồi ghi kết quả triển khai thật vào nhật ký B05/B11.

B13 đã hoàn tất kiểm tra cục bộ:
1. Phát hành `index.html` mới; các mục bố cục giữ mini preview cố định 112×64px desktop hoặc 82×64px mobile với `overflow:hidden`.
2. Trong khu Bố cục, chọn theme/layout rồi bấm **Xem trước**; xác nhận thanh xem trước xuất hiện, trang cuộn tới Hero, nhãn hiển thị đúng cặp Giao diện + Bố cục.
3. Kiểm tra nút **Quay lại Admin** mở lại form; nút **Lưu vào Config** gửi cấu hình đang xem để lưu theo luồng hiện tại.
4. Kiểm tra 375px và 1440px không tràn ngang; bật `prefers-reduced-motion` để xác nhận không animation/smooth-scroll.

B12 đã hoàn tất kiểm tra cục bộ:
1. Phát hành `index.html` mới; không thay đổi Apps Script hoặc tên trường `theme`/`layout`.
2. Đăng nhập Admin, xác nhận hai ô Giao diện/Bố cục đóng gọn và mỗi mục mở ra gồm tên, mô tả tiếng Việt và preview thu nhỏ.
3. Kiểm tra chuột, Enter/Space, mũi tên, Escape, Tab và bấm ra ngoài để mở/đóng menu; bấm một mục phải áp dụng xem trước và đóng menu.
4. Bấm Lưu thông tin, tải lại trang và xác nhận Config ghi đúng theme/layout mới; đóng dialog chưa lưu vẫn được phục hồi theo Config đang lưu.
5. Kiểm tra 375px/desktop không tràn, popover vừa khung, bàn phím/ARIA rõ ràng và reduced-motion được tôn trọng.

B14 đã hoàn tất ở mã nguồn/mock:
1. Cập nhật `apps-script/Code.gs` và triển khai phiên bản mới; nếu dùng thư mục Drive riêng, đặt `UPLOAD_FOLDER_ID` trong Script Properties.
2. Đăng nhập Admin, chọn ảnh hero bằng nút Tải ảnh lên và chọn nhiều ảnh gallery; xác nhận giới hạn 10 MB/MIME, nén nhẹ bằng Canvas và trạng thái tải.
3. Chọn nhạc bằng nút Tải nhạc lên; xác nhận giới hạn 20 MB/MIME audio, tên file và phần nghe thử hiện trong Admin.
4. Xác nhận URL Drive được điền vào `hero_image`/`gallery_images`/`musicUrl`, preview hiện và link media mở công khai.
5. Lưu Config, reload trang thiệp và xác nhận ảnh/gallery và nút bật/tắt nhạc hoạt động; thử URL HTTP/HTTPS nhập tay vẫn hoạt động.
6. Kiểm tra 375px/1440px không tràn, upload không làm vỡ Admin và bật reduced-motion.

B15 đã hoàn tất ở mã nguồn/mock:
1. Phát hành `index.html`, xác nhận phần lời mời nằm trong khung thiệp có viền trang trí và bo góc theo theme/layout.
2. Mở thiệp, nhập tên và xác nhận dòng `Xin chào <Tên>!` cùng tên được điền vào RSVP.
3. Reload và chọn Xem nhanh, xác nhận dòng chung `Xin chào bạn thân mến!` không còn thiếu tên/dấu câu.
4. Thử Config lời mời có placeholder `{name}`; xác nhận thay đúng tên/“bạn thân mến” khi xem nhanh.
5. Kiểm tra 375px/1440px không tràn và các khu RSVP, đồng hồ, bánh sinh nhật, Admin vẫn hoạt động.

B16–B19 đã hoàn tất ở mã nguồn/mock:
1. Deploy Apps Script mới để hỗ trợ alias `admin_data` và giữ tất cả action cũ; xác minh `ADMIN_PIN` trước setup dữ liệu.
2. Thử Envelope Seal 3D trên HTTPS, nhập tên và Xem nhanh; xác nhận visit/RSVP và lời chào.
3. Chọn các theme mới và Split Showcase/Story Timeline/Spotlight Center, kiểm tra custom dropdown preview và không tràn.
4. Xác nhận particle, shimmer/ripple/magnetic, 3D tilt hero và reveal hoạt động hoặc tắt theo reduced-motion.
5. Thử thổi nến bằng nút và micro; kiểm tra quyền micro, fallback thông báo và confetti.

B16–B17 đã hoàn tất kiểm thử cục bộ:
1. Kiểm tra Envelope Seal, invitation spotlight, hero tilt, gallery hover và particle canvas ở 375px/1440px.
2. Chuyển qua lại các theme mới và các layout Bento/Split/Timeline/Spotlight; không có tràn ngang hoặc lỗi syntax.
3. Xác nhận applyAppearance cập nhật `--ease-theme`, `--duration-theme`, bảng particle/confetti và layout motion variables.
4. Bật reduced-motion và công tắc tạm dừng: hero/envelope/particle giảm tắt đúng.
5. Đánh dấu B16/B17 hoàn thành; việc tiếp theo là chạy smoke test trên Web App/Sheet thật và micro HTTPS.

B18–B19 đã hoàn tất ở mã nguồn/mock:
1. 375px: form một cột, không tràn; Tên/Số khách/RSVP/status/xác nhận tham dự giữ logic cũ.
2. 1440px: Tên và Số khách cùng hai cột; textarea lời chúc ~72px; form không tràn.
3. Radio tham dự chuyển trạng thái bằng border/background/motion nhẹ; input/textarea có focus theo theme.
4. Lời chúc có đếm ký tự thời gian thực; nút Gửi có is-sending/is-success và browser mock trả phản hồi thành công.
5. Kiểm thử tiếp trên Google Sheets thật, mobile thật và các theme tối/sáng để xác nhận viền/focus rõ.

B20 đã hoàn tất ở mã nguồn/mock:
1. Topbar không còn cụm tiếng Anh mặc định, hiển thị M1 “MỘT BUỔI TỐI NHỎ XINH”.
2. Admin có ô text và 6 preview M1–M6; chọn/đổi text cập nhật topbar tức thì.
3. Browser mock xác nhận M3 được chọn, topbar đổi chữ và gửi labelText/labelStyle vào payload Config.
4. 375px preview 2 cột không tràn, topbar vẫn vừa; 1440px không tràn.
5. Deploy Apps Script/Sheet, lưu và reload để xác nhận labelText/labelStyle được đọc từ Config.

B21 đã hoàn tất ở mã nguồn/mock:
1. Backend quét toàn bộ `getDataRange()` để tính visits, attending, declined, pending unique, totalGuests, wishCount và responseRate.
2. Admin hiển thị 6 thẻ: Đã mở link, Tham gia, Không tham gia, Tổng khách dự kiến, Chưa phản hồi, Số lời chúc.
3. Thêm dòng tóm tắt tỷ lệ phản hồi bằng tiếng Việt.
4. Mobile 375px dùng lưới 2 cột, desktop 1440px dùng lưới 3 cột; không tràn.
5. Deploy Apps Script/Sheet và kiểm thử thống kê sau reset, thêm RSVP, thêm lời chúc và nhiều hơn 500 dòng hiển thị.

B25–B26 đã hoàn tất ở mã nguồn/mock:
1. doGet trả publicWishes an toàn: timestamp, name, status, wish, reason; không trả Visitor ID.
2. loadConfig nạp publicWishes; bài chúc cũ và mới hiển thị công khai, fallback offline giữ trạng thái hiện tại.
3. Tên, reason, wish dùng overflow-wrap/word-break để chuỗi dài không tràn.
4. Feed giới hạn 340px desktop/260px mobile, cuộn dọc và gửi mới cuộn tới thẻ mới theo reduced-motion.

B23–B24 đã hoàn tất ở mã nguồn/mock:
1. Tiêu đề RSVP giữ dấu chuẩn, form desktop Tên/Số khách thẳng hàng và tham dự/Lý do cân hàng 2.
2. Lời chúc full width cao 72px, nút và ghi chú cuối form xếp gọn; 375px/1440px không tràn.
3. Payload RSVP bổ sung reason, Apps Script lưu trong Wish với tiền tố “Lý do:” nhưng giữ 6 cột Responses.
4. Feed bình luận dưới tiêu đề cập nhật thẻ mới ngay khi gửi; thẻ hiển thị tên, trạng thái, lý do và lời chúc.

B25–B26 việc tiếp theo:
1. Deploy Apps Script mới để doGet trả publicWishes trên Web App thật.
2. Kiểm thử 375px/1440px với 12+ lời chúc, chuỗi tên/wish/reason dài không dấu cách.
3. Xác nhận feed không làm trang kéo dài, thanh cuộn hoạt động và thẻ mới tự cuộn vào tầm nhìn.
5. Reduced-motion tắt animation thẻ/bình luận, layout và visitorId vẫn giữ.

B27 đã hoàn tất ở mã nguồn/mock:
1. Nguyên nhân là khóa cũ `location`/`map_url` không nằm trong allowlist `CONFIG_DEFAULTS`, còn giao diện chỉ đọc `venue`/`mapUrl`; liên kết bản đồ chỉ được dựng khi giá trị là URL HTTP(S).
2. `Code.gs` giờ đọc các khóa cũ, chuẩn hóa khi cập nhật và đồng bộ khóa cũ nếu tồn tại để việc xóa/sửa không làm giá trị cũ xuất hiện lại.
3. Admin và thẻ địa điểm hỗ trợ URL, tọa độ hoặc địa chỉ tìm kiếm; nếu chỉ có link thì thẻ vẫn hiển thị “Địa điểm trên bản đồ”, không kẹt ở placeholder.
4. Kiểm thử mock ở 375px và 1440px không tràn ngang, xác nhận Admin nạp/lưu và không có lỗi JS.
5. Việc tiếp theo: deploy `Code.gs`/`index.html` và xác nhận dữ liệu cùng thao tác mở Google Maps trên Web App/Sheet thật.
