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
| B28 | Sửa lỗi bộ đếm ngược báo ngày/giờ không hợp lệ và rà soát toàn diện nút/thông tin trang & Admin | Bộ đếm parse an toàn nhiều định dạng theo múi giờ cấu hình, không báo lỗi giả; rà soát mở thiệp/hiệu ứng/tạm dừng, thẻ thông tin, RSVP/feed, Admin/PIN/stats/theme/layout/save, cú pháp responsive 375px/1440px và reduced-motion | Đã xong |
| B29 | Sửa xem trước nhạc nền và ảnh Google Drive | Nhận diện YouTube để báo rõ không hỗ trợ thẻ audio; nhạc trực tiếp mp3/m4a/ogg xem trước được; chuẩn hóa link Drive hình ảnh, fallback tải thay thế, ẩn ảnh lỗi; kiểm tra preview Admin và Album kỷ niệm ở 375px/1440px | Đã xong |
| B30 | Hỗ trợ phát nhạc nền YouTube và file âm thanh trực tiếp | Trích videoId an toàn cho watch, youtu.be và shorts; dùng YouTube IFrame API cho nút bật/tắt, giữ `<audio>` cho mp3/m4a/ogg, hiển thị preview rõ ràng trong Admin và không tràn ở 375px/1440px | Đã xong |
| B31 | Mở rộng ảnh chủ tiệc và Album kỷ niệm | Cho phép hero tối đa 5 ảnh + 4 hiệu ứng chuyển đổi, giữ tương thích URL cũ; gallery tối đa 100 ảnh dạng grid lazy và Lightbox có đếm, điều hướng, phím mũi tên/Esc, vuốt; responsive 375px/1440px | Đã xong |
| B32 | Tự động phát và điều khiển nhạc nền | Khi tải cấu hình có nhạc, thử autoplay; nếu bị chặn thì phát ở tương tác đầu tiên; bấm Tắt đánh dấu thủ công, không tự bật lại; Bật phát ngay; hỗ trợ `<audio>` và YouTube YT.Player, an toàn khi đổi link/ẩn tab | Đã xong |
| B33 | Tải nhiều ảnh theo hạn mức và căn khung | Hero/gallery chọn nhiều ảnh, hiển thị số lượng và slot còn lại, khóa tải thêm khi đầy; chỉ thay thế/xóa; bộ căn khung zoom/pan bằng Canvas trước khi upload; responsive 375px/1440px và reduced-motion | Đã xong |
| B34 | Làm gọn giao diện quản lý ảnh trong Admin | Đưa chọn/tải/thay/sửa/xóa lên thanh công cụ phía trên, thu gọn link thô, sửa nút bị cắt; chỉ Hero dùng crop zoom/pan, Gallery giữ ảnh đầy đủ không ép crop | Đã xong |
| B35 | Chuẩn hóa giờ 24h và tách luồng nút Sửa ảnh | Format Thời gian/đếm ngược dùng HH:mm h23; Sửa khung Hero mở crop ảnh đang chọn không mở file picker; Sửa Gallery mở hộp chỉnh sửa URL/ảnh đang chọn không mở file picker; kiểm tra 375px/1440px | Đã xong |
| B36 | Sửa bộ chọn ngày giờ và tương tác Admin ảnh | Thay datetime-local bằng ngày + giờ/phút 24h (00–23, 00–59), đồng bộ eventDateTime; sửa Sửa khung Hero không chặn click; thu gọn modal Gallery và cố định nút Lưu | Đã xong |
| B37 | Kiểm tra triệt để nút Sửa khung Hero | Fallback về ảnh đầu tiên nếu chưa chọn, giữ nút hoạt động ở 5/5, chống chặn sự kiện, mở/crop/pan/zoom và lưu đúng vị trí ảnh đang chọn; test thực tế 375px/1440px | Đã xong |
| B38 | Sửa Sửa khung khi ảnh Drive/CORS trên Live Preview | Nút Hero không bị chặn bởi CORS; thử URL Drive chuẩn hóa/lh3/fallback, mở crop trực tiếp để xem/zoom/pan và thông báo rõ khi link không thể crop/upload | Đã xong |
| B39 | Bộ sưu tập mẫu bánh sinh nhật | Thêm 9 mẫu bánh SVG, thanh chọn cuộn ngang trên trang, giữ logic thổi nến/confetti/micro; Admin lưu và tải mặc định qua `cake_style` | Đã xong |
| B40 | Chuyển mẫu bánh/số tầng về Admin và thêm Đốt nến | Ẩn picker bánh trên trang khách, Admin chọn mẫu+tầng, render số tầng 1–4; sau thổi tắt hiển thị Đốt nến để thắp lại và thổi tiếp | Đã xong |
| B41 | Thêm mã QR cho thiệp mời | Admin bật/tắt QR, nhập tiêu đề/ghi chú/nội dung hoặc ảnh QR; trang hiển thị card gọn và nút phóng to quét; responsive 375px/1440px và reduced-motion | Đã xong |
| B42 | QR động đồng bộ tên và lời chúc | Tạo QR realtime từ tên/lời chúc, đọc/sync params guest/sender/wish khi mở link, bổ sung payload senderName/senderWish gửi Sheet; test 375px/1440px | Đã xong |
| B43 | Xác nhận chuyển khoản bằng mã tham chiếu | Sinh mã TN/..., backend Transactions lưu pending/success/failed và webhook/doGet/doPost đối chiếu, trang tự poll hiển thị Đã nhận quà | Đã xong |
| B44 | Ghép tên/lời chúc vào ảnh QR chủ tiệc | Admin tải ảnh QR, ghép tên/lời chúc cập nhật realtime ngoài vùng QR, xem/trên tải composite, tránh làm hỏng mã; đồng bộ Sheet | Đã xong |
| B45 | Hiển thị QR trong khung Quà mừng | Đồng bộ khóa qrEnabled/qrImageUrl/qrContent, render QR trong card mã tham chiếu kèm tên/lời chúc/mã TN, tự cập nhật và không tràn 375px/1440px | Đã xong |
| B46 | Sửa lặp khung QR quà mừng | Gộp fallback QR thành một canvas duy nhất, loại img rỗng/alt lỗi, ẩn wrap khi tải thất bại/CORS, giữ mã tham chiếu và sao chép | Đã xong |
| B47 | Kiểm tra QR không hiển thị khi gửi quà | Rà config qrEnabled/qrDynamic/qrImageUrl, trạng thái QR gift sau tạo mã, CORS/load và fallback; test Live Preview 375px/1440px | Đã xong |
| B48 | Khôi phục QR quà bằng fallback ảnh trực tiếp | Giữ canvas composite khi tải được; fallback về một `<img>` duy nhất khi CORS/canvas lỗi, ẩn nó khi load thất bại và không hiện alt rỗng | Đã xong |
| B49 | Sửa khung QR lỗi và mã hóa dữ liệu quà | Ẩn QR section trùng phía trên gift, tạo QR gift từ URL params sender/wish/ref, mở link tự điền tên/lời chúc/mã, chỉ giữ một QR trong card quà | Đã xong |
| B50 | Sửa đúng nguồn mã QR quà mừng | Ưu tiên qrImageUrl/qr_image/qrSource do chủ tiệc tải/paste; chỉ sinh QR tự động khi nguồn chủ tiệc lỗi; đồng bộ alias Admin/Config/Code.gs | Đã xong |
| B51 | Chỉ hiển thị ảnh QR trong thẻ quà | Giữ duy nhất khung QR ảnh; ẩn label/mã tham chiếu/trạng thái/nút sao chép; canvas chỉ vẽ mã QR không ghép tên/lời chúc/mã | Đã xong |
| B52 | Sửa trùng khung và hiển thị thông tin quà | Chống img/canvas cùng hiện bằng `[hidden] !important`; giữ một QR duy nhất, hiển thị tên người gửi/lời chúc/mã tham chiếu ngoài khung | Đã xong |
| B53 | QR quà mã hóa sender/wish/ref | Dựng URL QR bằng sender/wish/ref UTF-8, mở link tự điền tên/lời chúc/mã; payload RSVP gửi thêm ref/senderWish/senderName | Đã xong |
| B54 | Chỉ dùng mã QR chủ tiệc cho quà mừng | Không sinh QR thay thế; ảnh chủ tiệc tải lên hoặc link chủ tiệc dán vào được ưu tiên; link text nối sender/wish/ref và text hiển thị ngoài QR | Đã xong |
| B55 | Nhận diện tên/lời chúc qua ref và dữ liệu QR | Nhận sender/wish/ref, tra cứu Transactions theo ref, điền tên/lời chúc/mã, giữ nguyên QR thanh toán và gửi senderRef về Backend | Đã xong |
| B56 | Tra cứu ref từ localStorage và Apps Script | Lưu record {ref,sender,wish,amount,timestamp} khi tạo mã, tra cứu local trước rồi fallback transaction_status/doGet, điền tên/lời chúc; giữ QR chủ tiệc | Đã xong |
| B57 | Tách QR chuyển khoản khỏi quà tặng | Đưa QR optional lên trước RSVP, bỏ mã/ref/QR khỏi gift, form quà gọn chỉ tên/lời chúc/số tiền và lưu action gift trong Responses | Đã xong |
| B58 | Xóa quà mừng và đặt QR trên nút RSVP | Gỡ toàn bộ gift DOM/render, đặt QR optional ngay trên nút Gửi hồi đáp trong khu RSVP, giữ mã QR nguồn chủ tiệc, theme/layout/reduced-motion responsive | Đã xong |
| B59 | Tinh chỉnh độ rõ QR RSVP | Tăng kích thước/nền trắng/margin vùng QR trong RSVP, giữ nút Gửi riêng và không tràn 375px/1440px | Đã xong |
| B60 | Số khách mặc định 0 và tên người đi cùng | Guest count value/min 0, hiện field đi cùng khi >0, lưu Companion trong Wish, reset về 0, responsive/reduced-motion | Đã xong |
| B61 | Giới hạn người đi cùng và giữ riêng tư lời chúc | Giới hạn companion 0–2 ở giao diện/backend, cập nhật ghi chú, lưu thông tin companion trong Sheet nhưng loại khỏi lời chúc công khai | Đã xong |
| B62 | Thêm chip gợi ý cho người đi cùng và lời chúc | Thêm 7 chip gợi ý người đi cùng và 8 chip lời chúc; chip chỉ điền trường tương ứng, đồng bộ bộ đếm ký tự, không submit form, responsive/reduced-motion | Đã xong |
| B63 | Sửa hiển thị dấu tiếng Việt và font chữ | Kiểm tra NFC và rà font/letter-spacing ở lời mời, nhãn nghiêng, tiêu đề, nút, thống kê/phản hồi; chuẩn hóa dữ liệu động nếu cần; responsive/reduced-motion | Đã xong |
| B64 | Rà toàn bộ từ tiếng Việt bị tách dấu | Quét từ `đến/nhất/nến/Thống/hồi`, chuỗi NFD/ký tự ẩn trong HTML/JS/config; chuẩn hóa trước render và sửa nguyên nhân font/spacing còn sót | Đã xong |
| B65 | Sửa khoảng cách chữ Việt trong lời mời | Giữ nội dung NFC, đổi riêng font phần lời mời khỏi serif gây giãn glyph tiếng Việt; kiểm tra 375px/1440px và reduced-motion | Đã xong |
| B66 | Rà lại các từ tiếng Việt trên giao diện | Kiểm tra mọi vị trí hiển thị `đến/nhất/nến/Thống/hồi` trong trang và Admin, xác nhận text/Unicode/font/letter-spacing và sửa nếu còn lỗi | Đã xong |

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

B28 — việc tiếp theo:
1. Deploy lại `index.html` đã sửa bộ đếm để thay phiên bản đang phục vụ hosting.
2. Kiểm tra trên dữ liệu Sheet thật cả `2027-01-07T20:00`, `2027-01-07 20:00`, `07/01/2027 20:00` và ISO có `+07:00`/`Z`; xác nhận không xuất thông báo false alarm.
3. Đăng nhập Admin bằng `ADMIN_PIN` thật, thử PIN sai/đúng, thống kê, sửa Config, preview theme/layout và lưu, rồi tải lại trang.
4. Thử RSVP thật, cập nhật danh sách lời chúc công khai, mở bản đồ, thổi nến bằng nút/micro và tạm dừng chuyển động trên thiết bị thật.

B28 đã hoàn tất ở mã nguồn/browser:
1. Nguyên nhân false alarm là hàm parse chỉ nhận một mẫu `YYYY-MM-DDTHH:mm`; luồng hiển thị thời gian đã nhận dữ liệu nhưng countdown không dựng được target từ các dạng cấu hình khác và còn gọi mẫu nghiêm ngặt.
2. Đã thay bằng parser hỗ trợ `YYYY-MM-DDTHH:mm`, `YYYY-MM-DD HH:mm`, `YYYY-MM-DD`, `DD/MM/YYYY`, ISO có hoặc không offset; chuyển giờ local qua múi giờ IANA bằng fallback tính offset nội bộ, không phụ thuộc mạng/polyfill. Định dạng ISO có offset vẫn giữ instant gốc.
3. Đã rà các nút mở thiệp, hiệu ứng thổi nến/micro, tạm dừng chuyển động, thẻ thời gian/địa điểm/bản đồ/trang phục, RSVP/radio/số khách/lý do/lời chúc/đếm ký tự/gửi, feed công khai và khu Admin/PIN/stats/theme/layout/lưu. Không phát hiện lỗi logic hoặc handler mồ côi trong các luồng đã rà.
4. Node parse inline script và `apps-script/Code.gs` thành công; browser cục bộ tải cấu hình thật và hiển thị đếm ngược bằng số, không còn `--` hoặc thông báo ngày/giờ không hợp lệ.
5. Viewport browser: 375px có `scrollWidth 360`, không tràn; 1440px có `scrollWidth 1425` do thanh cuộn và không tràn nội dung. `prefers-reduced-motion: reduce` làm tắt nút Tạm dừng chuyển động và animation theo CSS.

B29 đã hoàn tất ở mã nguồn/browser:
1. Nguyên nhân nhạc YouTube bị gắn trực tiếp vào `<audio>` là chưa phân loại YouTube; người dùng chỉ thấy trạng thái `0:00 / 0:00`. Đã nhận diện `youtube.com`, `youtu.be` và youtube-nocookie, khóa nút phát công khai và báo rõ cần dùng link audio trực tiếp.
2. Xem trước Admin giờ nhận link trực tiếp `.mp3`, `.m4a`, `.aac`, `.ogg`, `.wav`, `.flac`, `.opus`; link `.mp3` thử metadata/readyState thành công và không còn `0:00 / 0:00`.
3. Link Google Drive được trích File ID từ dạng `/file/d/<ID>/` hoặc `?id=<ID>`, chuẩn hóa thành `lh3.googleusercontent.com/d/<ID>`; tự thử tiếp `drive.google.com/uc?export=view&id=<ID>` và `drive.usercontent.google.com/download?id=<ID>&export=view`.
4. Khi ảnh đã thử hết fallback, thẻ `<img>` bị ẩn thay vì để icon ảnh vỡ; cả ảnh hero, Admin preview hero/gallery và Album kỷ niệm dùng cơ chế fallback này.
5. Browser cục bộ kiểm tra YouTube và ảnh Drive tại 375px/1440px: không tràn ngang (`scrollWidth` 360/1425), không lỗi JS và preview nhạc trực tiếp tải metadata thành công.

B29 — việc tiếp theo:
1. Phát hành lại `index.html` có xử lý media mới lên hosting.
2. Khi dùng ảnh Drive thật, bật chia sẻ “bất kỳ người có liên kết” hoặc phân quyền xem công khai; kiểm tra ảnh load trong môi trường ngoài máy chủ.
3. Với nhạc YouTube, theo chính sách nhúng video cần tích hợp iframe/YouTube IFrame API hoặc dùng file âm thanh trực tiếp; trang hiện sẽ báo rõ thay vì hiển thị audio trống.
4. Đăng nhập Admin và kiểm tra link Drive thật cho ảnh chủ tiệc, từng URL gallery và link audio `.mp3/.m4a/.ogg`; xác nhận ảnh không vỡ và feed bên ngoài vẫn không tràn.

B30 đã hoàn tất ở mã nguồn/browser:
1. Thêm trích xuất `videoId` YouTube cho `youtube.com/watch?v=`, `youtu.be/<id>`, `youtube.com/shorts/<id>`, đồng thời có kiểm tra embed/live và loại ký tự không hợp lệ.
2. Dùng YouTube IFrame API khi cấu hình là YouTube; player công khai chạy trong khung 1px ẩn, nút `Phát nhạc/Tắt nhạc` gọi `playVideo/pauseVideo`, phát lại vòng lặp và báo lỗi nhúng rõ ràng.
3. Giữ `<audio>` cho file trực tiếp mp3/m4a/aac/ogg/wav/flac/opus; link rỗng hoặc URL sai không làm hỏng nút, player hoặc layout.
4. Admin hiển thị preview YouTube bằng IFrame khi link hợp lệ, trạng thái tải/sẵn sàng/lỗi rõ ràng; file trực tiếp vẫn dùng phần nghe thử `<audio>`.
5. Node kiểm tra cú pháp inline JS thành công. Browser tại 375px có `scrollWidth 360`, tại 1440px `scrollWidth 1425`; YouTube IFrame khởi tạo, nút công khai ở trạng thái Phát nhạc, file `.mp3` đạt `readyState=4`, reduced-motion giữ giao diện không animation.

B30 — việc tiếp theo:
1. Phát hành lại `index.html` có YouTube IFrame API; kiểm tra trên HTTPS vì một số chính sách nhúng video chỉ cho phép môi trường được xác thực.
2. Đăng nhập Admin bằng `ADMIN_PIN` thật, lưu từng dạng link YouTube watch/youtu.be/shorts và bấm tải lại trang để thử nút bật/tắt thật.
3. Kiểm tra một video YouTube cho phép nhúng và có nội dung hợp lệ; video bị giới hạn quyền riêng tư, xóa hoặc không cho phép embed phải báo trạng thái lỗi thay vì treo nút.
4. Thử file `.mp3/.m4a/.ogg` công khai trên hosting thật, xác nhận `<audio>` phát/dừng và không làm tràn ở 375px/1440px.

B31 đã hoàn tất ở mã nguồn/browser:
1. `hero_image` và `imageUrl` cũ được chuẩn hóa thành danh sách ảnh tối đa 5 URL; Admin hiển thị bộ đếm và cảnh báo khi vượt giới hạn; tải ảnh chủ tiệc sẽ thêm vào danh sách thay vì ghi đè.
2. Thêm `heroEffect` fade/zoom/slide/flip và lưu vào Config; trang tự chuyển 2–5 ảnh theo chu kỳ khi không bật reduced-motion, còn 1 ảnh hiển thị tĩnh.
3. `gallery_images` mở rộng tối đa 100 ảnh, preview Admin hiển thị đúng bộ đếm và cắt đầu 100 URL; grid công khai dùng lazy-load, khung 4:3, cuộn nội bộ giới hạn chiều cao để trang không kéo dài vô hạn.
4. Lightbox mở ảnh bằng button, dùng `object-fit: contain`, hiển thị `X / Tổng`, nút Trước/Sau, phím mũi tên/Esc và vuốt trái/phải trên mobile.
5. Node kiểm tra cú pháp `index.html` và `apps-script/Code.gs` thành công. Browser xác nhận Lightbox `1 / 9`, điều hướng sang `2 / 9`, đóng bằng Esc; 375px không tràn (`scrollWidth 360`), 1440px không tràn nội dung (`scrollWidth 1425`), reduced-motion làm animation hero là `none`.

B31 — việc tiếp theo:
1. Deploy phiên bản `index.html` và `apps-script/Code.gs`; xác nhận `heroEffect` và tối đa 5/100 URL được đọc/lưu trong Config thật.
2. Đăng nhập Admin bằng `ADMIN_PIN`, nhập 5 hero URLs và 100 gallery URLs, kiểm tra tải thêm/cảnh báo vượt giới hạn cùng theme/layout/sổ dọc.
3. Kiểm thử hero fade/zoom/slide/flip trên mobile và desktop thật; bật reduced-motion và xác nhận chỉ giữ ảnh tĩnh không chạy slideshow.
4. Dùng 100 ảnh thật trong Album, thử lazy-load, Lightbox 1/100 đến 100/100, phím trái/phải/Esc và vuốt trên điện thoại không tràn.

B32 đã hoàn tất ở mã nguồn/browser:
1. Thêm trạng thái `musicManuallyMuted`, nguồn nhạc `audio/youtube/none`, cờ tương tác đầu tiên và trạng thái phát trước khi ẩn trang.
2. Khi có nhạc, trang thử phát ngay sau khi player/audio sẵn sàng; nếu autoplay bị chặn, đăng ký pointerdown/keydown đầu tiên nhưng bỏ qua bấm trực tiếp nút nhạc để tránh xung đột.
3. Nút Tắt nhạc đặt cờ thủ công và gọi `pauseVideo()` hoặc `audio.pause()`; cuộn/chuyển phần không tự phát lại. Nút Bật nhạc bỏ cờ và phát ngay bằng `playVideo()` hoặc `audio.play()`.
4. Khi chuyển tab, player đang phát được tạm dừng và chỉ được tiếp tục khi tab trở lại nếu người nhận chưa chủ động tắt. Đổi Config hoặc tắt nhạc không để player cũ tự phát lại.
5. Node kiểm tra cú pháp inline JS thành công. Browser mock YouTube xác nhận tự hiện Tắt nhạc sau tải, bấm Tắt giữ Phát nhạc sau cuộn, bấm Bật chuyển lại Tắt nhạc; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, không tràn.

B32 — việc tiếp theo:
1. Deploy `index.html` và thử bằng HTTPS trên thiết bị thật vì Safari/Chrome có thể yêu cầu tương tác dù API đã hỗ trợ fallback.
2. Xác nhận với link YouTube watch/youtu.be/shorts và file `.mp3/.m4a/.ogg`: tải trang, tương tác đầu tiên, bấm Tắt/Bật, chuyển tab, reload và đổi link trong Admin.
3. Kiểm tra người nhận chủ động tắt không bị autoplay lại sau cuộn, chuyển section, reload hoặc ẩn/hiện tab; không gọi lại nhạc khi link rỗng.

B33 đã hoàn tất ở mã nguồn/browser:
1. Nút tải Hero và Gallery hỗ trợ chọn nhiều file cùng lúc; Hero giới hạn 5, Gallery giới hạn 100; Admin hiển thị `Đã đăng / tối đa · Còn slot`.
2. Khi đạt 5/5 hoặc 100/100, nút tải thêm bị vô hiệu hóa; preview từng ảnh có nút Thay/Xóa để thay thế vị trí hoặc mở lại slot.
3. Thêm dialog căn khung Canvas với zoom/pan kéo chạm; tỷ lệ vùng lấy ảnh là 900×1100 cho Hero và 900×675 cho Gallery, trước upload ảnh được crop thành JPEG và gửi qua action upload_image hiện có.
4. Apps Script đã kiểm giới hạn hero/gallery khi lưu Config; frontend cắt và chặn thêm vượt 5/100, upload gallery chỉ lấy số slot còn trống.
5. Node kiểm tra cú pháp inline JS và Apps Script thành công. Browser tại 375px xác nhận 5/5, 100/100, hai nút tải bị khóa, 5+100 nút Thay/Xóa xuất hiện; 1440px không tràn (`scrollWidth 1425`) và reduced-motion làm animation hero là `none`.

B33 — việc tiếp theo:
1. Deploy `index.html` và `Code.gs`, đăng nhập Admin bằng `ADMIN_PIN` thật rồi chọn nhiều ảnh Hero/Gallery để kiểm upload, crop, thay thế và xóa trên Sheet/Drive thật.
2. Thử ảnh PNG/WebP/GIF lớn/lệch khung; xác nhận crop zoom/pan giữ vùng mong muốn, output JPEG tải lên không vỡ và preview công khai hiển thị đúng.
3. Tại 375px/1440px thử danh sách 5 Hero, 100 Gallery, mở crop, vuốt canvas và bấm Thay/Xóa; xác nhận không tràn, không gửi vượt giới hạn và reduced-motion tôn trọng.

B34 đã hoàn tất ở mã nguồn/browser:
1. Mỗi khu Hero/Gallery có thanh công cụ sticky phía trên preview: Chọn ảnh, Thay thế, Sửa, Xóa; ảnh preview có thể chọn bằng chuột hoặc bàn phím rồi điều khiển từ toolbar.
2. Vùng nhập URL thô được bọc trong `<details>` thu gọn; mặc định không hiện textarea dài và Config vẫn lưu đồng bộ tên field `hero_image`/`gallery_images`.
3. Bỏ nút Thay/Xóa nằm dưới từng ảnh để tránh bị cắt ở đầu danh sách; thay bằng hàng công cụ trên cùng, preview chỉ chọn ảnh và khóa overflow ngang.
4. Chỉ Hero mở công cụ crop zoom/pan khi thay/sửa ảnh. Gallery tải/thay/sửa trực tiếp bằng ảnh gốc, không ép crop hoặc cắt khung trong hộp chọn.

B34 — việc tiếp theo:
1. Deploy `index.html`; mở Admin trên điện thoại 375px và desktop 1440px, chọn ảnh Hero/Gallery để kiểm thanh công cụ sticky, Thay/Sửa/Xóa và không cắt nút.
2. Xác nhận `<details>` link thô mặc định đóng; nhập URL trong trạng thái mở, lưu Config và reload vẫn giữ đúng danh sách.
3. Thử Hero với nhiều ảnh và chỉnh crop; Gallery với nhiều ảnh dài, xác nhận tải/thay giữ ảnh đầy đủ, không ép cắt và không tràn ngang/theme/layout.

B35 đã hoàn tất ở mã nguồn/browser:
1. Chuẩn hóa tất cả text thời gian sự kiện bằng `Intl` h23; thẻ Thời gian và đếm ngược hiển thị ví dụ `20:00`, không còn `CH`/kiểu 12 giờ.
2. Nút **Sửa khung** của Hero không gọi file picker; lấy ảnh đang chọn, tải blob và mở dialog crop zoom/pan có thanh kéo vùng.
3. Nút **Sửa** của Gallery không gọi file picker; mở dialog riêng chứa ảnh hiện tại và ô chỉnh URL, lưu URL thay thế đúng vị trí đang chọn.
4. Hai dialog crop/edit được đóng đồng bộ để không mở chồng nhau; nút Thay thế vẫn là luồng duy nhất mở file picker.
5. Node kiểm tra cú pháp inline JS thành công. Browser xác nhận thẻ thời gian `Thứ Năm, 7 tháng 1, 2027 lúc 20:00`, Gallery edit mở đúng URL; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, không tràn.

B35 — việc tiếp theo:
1. Deploy `index.html`, cấu hình ngày `2027-01-07T20:00` và xác nhận thẻ Thời gian/các nhãn đồng hồ luôn dùng `20:00` không có AM/PM/CH.
2. Đăng nhập Admin, chọn một Hero và bấm Sửa khung để xác nhận crop ảnh thực qua URL/Drive, không mở hộp chọn file.
3. Chọn ảnh kỷ niệm và bấm Sửa để kiểm dialog URL/preview/lưu, bấm Thay thế mới chọn file; kiểm 375px/1440px và reduced-motion.

B36 đã hoàn tất ở mã nguồn/browser:
1. Thay `datetime-local` bằng input ngày + hai select giờ/phút; giờ có đúng 24 giá trị `00`–`23`, phút có `00`–`59`, giá trị ẩn `eventDateTime` đồng bộ thành `YYYY-MM-DDTHH:mm`.
2. Sửa luồng **Sửa khung** Hero: lấy URL ảnh đang chọn, ưu tiên fetch blob để mở crop Canvas; có fallback Image URL khi CORS và không kích hoạt input file.
3. Modal **Chỉnh sửa ảnh kỷ niệm** đặt chiều rộng gọn 520px/94vw, ảnh xem trước cao tối đa 220px, URL text gọn và nút Lưu sticky/cùng hàng full width dễ bấm.
4. Khi mở Sửa của một loại, đóng dialog loại còn lại để tránh chồng modal và sai trạng thái.
5. Node kiểm tra cú pháp inline JS thành công. Browser xác nhận hidden `2027-01-07T20:05`, Hero Sửa mở crop, Gallery Sửa mở modal gọn; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, reduced-motion tắt animation.

B36 — việc tiếp theo:
1. Deploy `index.html`, đăng nhập Admin và chọn ngày/giờ bằng select 24h; lưu Config rồi reload để xác nhận thẻ Thời gian/đếm ngược dùng đúng giờ 00–23.
2. Bấm Sửa khung trên ảnh Hero thật (Drive/hosting công khai) để kiểm fetch/fallback Crop và upload kết quả thay thế vị trí.
3. Bấm Sửa ảnh kỷ niệm, sửa/giữ URL, kiểm ảnh preview không kéo cao, nút Lưu luôn thấy và lưu đúng vị trí; thử 375px/1440px với theme tối/sáng.

B37 đã hoàn tất ở mã nguồn/browser:
1. Đã gỡ nút `Sửa` khỏi toolbar Ảnh kỷ niệm; Gallery chỉ còn Chọn ảnh, Thay thế và Xóa, không còn modal hay luồng chỉnh URL riêng.
2. Đã gỡ mọi DOM/CSS/handler `gallery-edit-*` còn sót để tránh kích hoạt sai hoặc chồng modal.
3. Nút `Sửa khung` Hero không bị khóa theo mức 5/5; nó chỉ disabled khi chưa chọn ảnh, và mở crop bằng URL đang chọn dù đã đủ 5 ảnh.
4. Luồng crop giữ zoom/pan và vùng crop; bấm Dùng khung thay thế ảnh hiện tại trong vị trí đang chọn thay vì thêm ảnh mới.
5. Node kiểm tra cú pháp inline JS thành công. Browser xác nhận Gallery không có nút/modal Sửa, Hero 5/5 vẫn bật Sửa khung và mở crop; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, reduced-motion tắt animation.

B37 — việc tiếp theo:
1. Deploy `index.html`, đăng nhập Admin và xác nhận Gallery toolbar chỉ còn 3 nút Chọn/Thay/Xóa ở 375px và 1440px.
2. Với danh sách Hero 5/5, chọn từng ảnh và bấm Sửa khung; kiểm crop zoom/pan, bấm Dùng khung và xác nhận ảnh thay đúng vị trí không thêm thứ 6.

B37 — kiểm thử lại nút Sửa khung:
1. Rà lại trạng thái `selectedHeroIndex`: nút Sửa khung được bật khi có ít nhất 1 ảnh dù chưa chọn, và tự fallback `selectedHeroIndex = 0`; khi có chọn index hợp lệ thì giữ đúng ảnh đang chọn.
2. Khi danh sách Hero là 5/5, nút Tải thêm vẫn khóa đúng nhưng nút Sửa khung không bị khóa; handler dùng `preventDefault/stopPropagation`, lấy URL hiện tại và gọi `openExistingHeroCrop`.
3. Browser test tại 375px xác nhận 5/5, nút Sửa khung enabled, fallback chọn ảnh đầu, crop dialog mở đúng 322px viewport; zoom đổi từ 1.0 lên 1.5, Dùng khung giữ dialog ở trạng thái `"Đang tải ảnh đã căn khung…"` khi endpoint `SCRIPT_URL` chưa cấu hình (không có lỗi JS).
4. Browser test tại 1440px xác nhận không tràn (`scrollWidth 1425`), reduced-motion tắt animation; dialog crop không làm hỏng layout Admin.

B37 — việc tiếp theo thực tế:
1. Deploy `SCRIPT_URL`/Apps Script mới và thử lại Dùng khung để xác nhận upload ảnh crop thành công và URL thay đúng vị trí Hero đang chọn.
2. Xác nhận pan/zoom trên ảnh thật, lưu và reload; ảnh công khai phải hiển thị đúng vùng đã crop và không tăng tổng số ảnh vượt 5.

B38 đã hoàn tất ở mã nguồn/Live Preview:
1. Nguyên nhân Live Preview không mở crop là URL Google Drive bị CORS khi `fetch`; fallback `lh3.googleusercontent.com/d/<ID>`/`uc`/`usercontent` trước đây không được dùng trong luồng mở crop.
2. Đã cập nhật `openExistingHeroCrop` thử chuỗi URL Drive có thể xem, nếu fetch bị CORS vẫn tạo `Image` trực tiếp và mở dialog crop thay vì báo lỗi hoặc treo nút.
3. Test Live Preview 375px: 2 ảnh hero, nút Sửa khung enabled, chọn ảnh đầu, dialog crop mở rộng 322px, zoom chuyển 1.0 → 1.5 và không tràn.
4. Test Dùng khung: request upload được gửi; môi trường Live Preview chưa có PIN/endpoint hợp lệ nên trả `"Mã PIN quản trị không đúng."`; nút được mở lại sau lỗi, không treo hoặc đóng dialog sai.
5. Test 1440px: không tràn (`scrollWidth 1425`) và crop dialog vẫn hiển thị.

B38 — việc tiếp theo:
1. Đăng nhập Admin bằng `ADMIN_PIN` thật trong Live Preview/hosting, chọn ảnh Hero rồi bấm Sửa khung với URL Google Drive công khai.
2. Xác nhận pan/zoom và Dùng khung upload thành công, URL tại vị trí đang chọn được thay mới, tổng Hero không vượt 5.

B39 đã hoàn tất ở mã nguồn/Live Preview:
1. Thêm 9 mẫu bánh SVG: truyền thống, sô-cô-la, confetti, trái cây, vintage, hoa tươi, dâu kem, Bento Hàn Quốc, gấu/mèo.
2. Thêm thanh cuộn ngang thumbnail tròn ngay trên bánh; 375px có 9 nút và `pickerScrollWidth=643` trong khung 336px nên cuộn ngang không làm trang tràn.
3. Chọn Strawberry/Bear-Cat đổi SVG và tiêu đề bánh trực tiếp; nút Thổi nến giữ logic cũ, tạo thông báo chúc mừng và 28 confetti.
4. Admin có select `Mẫu bánh sinh nhật mặc định` với đủ 9 giá trị, value mặc định `classic-tier`; change trực tiếp preview trang và payload Config lưu khóa `cake_style`.
5. Node kiểm tra cú pháp inline JS và `Code.gs` thành công; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, reduced-motion tắt animation đổi bánh.

B39 — việc tiếp theo:
1. Deploy Apps Script có `cake_style` và phát hành `index.html`; đăng nhập Admin, lưu từng mẫu và reload để xác nhận mặc định đọc từ Config.
2. Xác nhận trên 375px/1440px thanh 9 mẫu cuộn mượt, không kéo trang; thử thổi nến nút/micro với mỗi mẫu và reduced-motion.

B40 đã hoàn tất ở mã nguồn/Live Preview:
1. Gỡ thanh chọn mẫu bánh khỏi trang khách; người nhận không còn thay đổi mẫu bằng picker, mẫu được điều khiển hoàn toàn từ Admin qua `cake_style`.
2. Thêm select `Số tầng bánh` với 1–4 tầng; mỗi thay đổi cập nhật SVG động, tách từng tầng theo 1–4 và đặt nến/candle theo chiều cao tổng.
3. Sau thổi nến, nút Thổi chuyển trạng thái disabled và nút `Đốt nến` hiện ngay khu điều khiển; bấm Đốt nến bỏ lớp tắt, mở lại nút Thổi và cho phép thổi/micro thêm lần nữa.
4. Apps Script thêm khóa `cake_tiers`, chấp nhận giá trị `1`–`4` và kiểm tra `cake_style` trong allowlist.
5. Node kiểm tra cú pháp HTML inline JS và `Code.gs` thành công; Live Preview 375px xác nhận thổi/tắt/đốt lại, Admin chọn Bear-Cat/4 tầng; 1440px không tràn (`scrollWidth 1425`) và reduced-motion không animation đổi bánh.

B40 — việc tiếp theo:
1. Deploy Apps Script và `index.html`; đăng nhập Admin, chọn mẫu bánh/số tầng rồi lưu Config và reload để xác nhận trang khách dựng đúng.
2. Xác nhận thổi bằng nút/micro, sau khi nến tắt bấm Đốt nến và thổi lại nhiều vòng; thử 375px/1440px và theme/tầng 1–4.

B41 đã hoàn tất ở mã nguồn/Live Preview:
1. Thêm Config `qrEnabled`, `qrTitle`, `qrNote`, `qrContent`, `qrImageUrl` và Admin checkbox/text/textarea để bật, đặt tiêu đề, ghi chú và nguồn QR.
2. Nếu có `qrImageUrl`, trang ưu tiên ảnh QR người dùng cung cấp; nếu không có, tự tạo ảnh QR 360×360 bằng nội dung/URL trong `qrContent`.
3. Trang có QR card gọn sau Album, nút thumbnail bấm mở dialog phóng to và nút Đóng; ảnh dùng object-fit contain, không cắt mã QR.
4. Apps Script thêm allowlist và mặc định năm trường QR; `qrEnabled` chỉ lưu `true/false`.
5. Node kiểm tra cú pháp HTML inline JS và `Code.gs` thành công. Live Preview 375px xác nhận QR tự sinh, card 336px, dialog 322px, không tràn; 1440px card 420px và `scrollWidth 1425`, reduced-motion.

B41 — việc tiếp theo:
1. Deploy Apps Script có năm trường QR và phát hành `index.html`; đăng nhập Admin, bật QR, nhập nội dung/URL hoặc ảnh QR và lưu.
2. Reload trang thiệp, quét thử QR bằng điện thoại, bấm thumbnail phóng to ở 375px/1440px và xác nhận modal không tràn.

B42 đã hoàn tất ở mã nguồn/Live Preview:
1. Trang đọc params `guest`/`sender` cho tên và `wish`/`message` cho lời chúc, điền `#guest-name`, `#guest-wish`, đếm ký tự và lời chào cá nhân hóa.
2. QR động tạo URL thiệp với params `guest`/`wish`, mã hóa đầy đủ dấu tiếng Việt bằng `encodeURIComponent`; thay đổi tên/lời chúc cập nhật QR ngay và nút Làm mới tạo lại ảnh.
3. RSVP gửi thêm `senderName`, `senderWish` và `qrLinked`; Apps Script fallback dùng chúng khi `name/wish` thiếu và vẫn ghi tên/lời chúc vào cột 6 cột hiện có.
4. Admin có checkbox `qrDynamic`, toggle lưu `true/false`; khi bật dùng QR động, khi tắt có thể dùng `qrImageUrl` hoặc `qrContent` tĩnh.
5. Live Preview test 375px xác nhận URL params điền đúng tên/lời chúc, QR src cập nhật với Unicode, dialog phóng to 321px, không tràn `scrollWidth 360`; 1440px card 420px, `scrollWidth 1425`, reduced-motion.

B42 — việc tiếp theo:
1. Deploy Apps Script có fallback `senderName/senderWish` và trường QR động, phát hành `index.html`.
2. Tạo QR thật từ tên/lời chúc, quét bằng điện thoại 375px, mở lại trang và xác nhận tên/lời chúc điền đúng.
3. Gửi RSVP thật từ link QR và kiểm tab Responses: tên/lời chúc nằm đúng cột Name/Wish, không thêm cột gây vỡ cấu trúc Sheet.

B43 đã hoàn tất ở mã nguồn/Live Preview:
1. Apps Script thêm tab `Transactions` với header Timestamp/Reference/Name/Wish/Amount/Status/Updated At/Visitor ID.
2. doPost hỗ trợ `create_transaction`, `update_transaction` và `webhook_transaction`; webhook xác thực `WEBHOOK_SECRET` hoặc fallback `ADMIN_PIN`.
3. doGet hỗ trợ `transaction_status&reference=TN-...`, trả tên/lời chúc/số tiền/trạng thái thời gian.
4. Trang có form Quà mừng sinh mã tham chiếu `TN-...`, đồng bộ tên/lời chúc, sao chép mã và poll trạng thái mỗi 10 giây.
5. Live Preview 375px tạo mã `TN-NGUY0OBTEUR3`, card 336px không tràn `scrollWidth 360`; 1440px card 760px và `scrollWidth 1425`, reduced-motion. Web App Live Preview trả Hành động không hỗ trợ do chưa deploy bản Apps Script mới; endpoint/status thật cần deploy.

B43 — việc tiếp theo:
1. Deploy Apps Script phiên bản mới, tạo tab `Transactions`, đặt `WEBHOOK_SECRET` tùy chọn trong Script Properties để webhook an toàn.
2. Gửi doPost `create_transaction`, gọi doGet `transaction_status`, rồi webhook `update_transaction/webhook_transaction` với status `success/received/failed/pending`.
3. Kiểm tra trang tự chuyển sang Đã nhận quà, mã đúng tên/lời chúc/số tiền; thử 375px/1440px không tràn và không treo polling.

B44 đã hoàn tất ở mã nguồn/Live Preview:
1. Admin có nút `Tải ảnh QR chủ tiệc`, tải qua action upload_image hiện có và điền `qrImageUrl`; `qrDynamic` vẫn có thể tạo QR động nếu không dùng ảnh.
2. Trang tạo canvas composite 600×700, giữ vùng QR 520×520 ở 48–552px không đè bằng chữ, tên/lời chúc render dưới vùng QR và cập nhật realtime khi nhập.
3. Nút `Tải ảnh QR kèm lời chúc` xuất PNG composite; dialog phóng to dùng composite nếu Canvas vẽ được, fallback về ảnh gốc khi CORS/nguyên nhân tải.
4. RSVP/gift vẫn gửi `senderName`/`senderWish`, không thay đổi cấu trúc 6 cột Responses hoặc tab Transactions.
5. Node kiểm tra inline JS và `Code.gs` thành công. Live Preview 375px canvas 201px, nút tải hiện, tên/lời chúc đồng bộ; 1440px không tràn `scrollWidth 1425`, reduced-motion.

B44 — việc tiếp theo:
1. Upload ảnh QR thật bằng Admin, nhập tên/lời chúc, kiểm QR trước/sau composite bằng điện thoại để xác nhận vùng quét không bị chữ che.
2. Bấm Tải ảnh QR kèm lời chúc và xác nhận file PNG; Deploy Apps Script mới nếu hành động upload/image endpoint chưa hỗ trợ.

B45 đã hoàn tất ở mã nguồn/Live Preview:
1. Rà khóa QR: Admin dùng `qrEnabled`, `qrDynamic`, `qrImageUrl`, `qrContent`; frontend render cùng tên khóa và Apps Script allowlist `qrEnabled/qrDynamic`, Config mặc định có đủ trường.
2. Khi bật QR, card Quà mừng hiển thị vùng `gift-qr-wrap` ngay dưới mã tham chiếu; ưu tiên `qrImageUrl`, nếu trống dùng QR tự sinh từ URL gồm tên/lời chúc/mã tham chiếu.
3. Composite 600×700 giữ vùng mã QR ở 520×520 ở phía trên, render tên người gửi/lời chúc/mã TN ngoài vùng quét và cập nhật realtime.
4. Live Preview 375px: mã tham chiếu hiển thị, QR wrap 250px, canvas hiện, `scrollWidth 360`; 1440px card 760px, `scrollWidth 1425`, reduced-motion.
5. Mã tạo mới báo trạng thái Apps Script cũ chưa hỗ trợ action; UI không treo, mã QR và card đã render trước kết quả tạo giao dịch.

B45 — việc tiếp theo:
1. Deploy Apps Script mới để action `create_transaction` hoạt động, sau đó quét QR trong card Quà mừng bằng điện thoại.
2. Xác nhận QR mở đúng URL có tên/lời chúc/mã tham chiếu, upload ảnh QR thật và kiểm vùng quét không bị chữ che.

B46 đã hoàn tất ở mã nguồn/Live Preview:
1. Loại `<img>` fallback khỏi khu gift QR; card chỉ còn một `<canvas id="gift-qr-composite">`, không tạo khung trống thứ hai hay hiển thị alt lỗi.
2. Khi tải nguồn QR thành công, canvas composite vẽ mã ở 520×520 phía trên và tên/lời chúc/mã TN ngoài vùng quét; khi CORS/tải thất bại, wrapper được ẩn thay vì để ảnh rỗng.
3. Mã tham chiếu và nút Sao chép nằm ngoài wrapper QR nên không bị ảnh hưởng bởi lỗi tải.
4. Live Preview 375px xác nhận wrap 250px, canvas count 1, img count 0, `scrollWidth 360`; 1440px card 760px, `scrollWidth 1425`, reduced-motion.

B46 — việc tiếp theo:
1. Deploy Apps Script mới rồi tạo mã tham chiếu thực và quét QR trong card Quà mừng.
2. Xác nhận khi ảnh QR Drive/CORS tải được chỉ có một canvas composite; khi nguồn lỗi wrapper phải ẩn hoàn toàn và mã/sao chép vẫn hoạt động.

B47 đã hoàn tất ở mã nguồn/Live Preview:
1. Nguyên nhân test bị mất QR là cấu hình thực tế có thể đọc `false`/khóa alias không khớp; đã thêm `getQrEnabled` và alias `qr_enabled`, `qr_show`, `qr_show_enabled` trong Apps Script.
2. `resolveGiftQrUrl` giờ dùng trạng thái QR hiệu quả; nếu bật và có ảnh QR dùng ảnh đó, nếu trống dùng QR tự sinh kèm tên/lời chúc/mã tham chiếu.
3. Gift submit render canvas ngay sau khi tạo mã, không phụ thuộc kết quả trạng thái giao dịch; QR wrap hiện khi canvas tải được, ẩn khi CORS/lỗi.
4. Live Preview 375px bật QR qua Admin, tạo mã, canvas 250px hiện, wrap/canvas không trống; 1440px card 760px, `scrollWidth 1425`, reduced-motion.

B47 — việc tiếp theo:
1. Deploy Apps Script alias mới và phát hành trang; bật `qrEnabled=true` trong Admin/Sheet, tạo mã quà thật.
2. Xác nhận QR quà hiện ngay sau tạo mã, quét nội dung tên/lời chúc/mã tham chiếu và thử ảnh Drive thật.

B48 đã hoàn tất ở mã nguồn/Live Preview:
1. Thêm fallback hai trạng thái: canvas composite ưu tiên; nếu canvas/CORS thất bại, `<img>` trực tiếp làm fallback thứ hai và tự thử chuỗi QuickChart/QRServer/Google Chart.
2. Link QR Drive được chuẩn hóa qua `normalizeGoogleDriveImageUrl()` sang `lh3.googleusercontent.com/d/<ID>` trước khi composite.
3. Test Live Preview mới xác nhận gift tạo mã `TN-NGUY0KUSOYJ6`, QR wrap hiện, canvas visible và img hidden sau khi composite tải được; 375px không tràn `scrollWidth 360`.

B48 — việc tiếp theo:
1. Deploy trang mới và thử quét mã composite trên điện thoại 375px/1440px.
2. Xác nhận ảnh QR upload/Drive thật không bị CORS và vùng 520×520 trong canvas không bị tên/lời chúc che.

B49 đã hoàn tất ở mã nguồn/Live Preview:
1. CSS/markup `.qr-section` đã bị ẩn hoàn toàn, khung QR chung không còn hiển thị phía trên khu Quà mừng.
2. Gift QR mã hóa URL gồm `guest/sender`, `wish/message`, `ref/reference` vào QR, và mở link tự điền tên/lời chúc/mã tham chiếu.
3. `resolveGiftQrUrl` tạo URL QR gift trực tiếp, không dùng ảnh QR tĩnh; canvas fallback/ảnh fallback chỉ giữ một khung trong card.
4. Test với URL `/index.html?guest=Nguyen An&wish=Chuc mung&ref=TN-NGUY123456` xác nhận tên/lời chúc/mã điền đúng và QR section `display:none`.
5. Test tạo mã mới tại 375px: QR gift hiện trong card, `scrollWidth 360`; 1440px card 760px và `scrollWidth 1425`, reduced-motion.

B49 — việc tiếp theo:
1. Deploy trang mới và quét thật mã gift, xác nhận mở đúng tên/lời chúc/mã tham chiếu.
2. Xác nhận không còn khung QR tĩnh lặp phía trên card quà ở 375px/1440px.

B50 đã hoàn tất ở mã nguồn/Live Preview:
1. `resolveGiftQrUrl` ưu tiên `qrImageUrl`, alias `qrImage/qr_image/qrSource/qr_source`, rồi mới sinh QR tự động khi nguồn chủ tiệc lỗi.
2. Apps Script bổ sung alias `qr_image_url`, `qrSource`, `qr_source`; `renderConfig/fillConfigForm` chuẩn hóa mọi tên khóa về `qrImageUrl`.
3. Link Drive chủ tiệc được chuẩn hóa LH3 trước composite; ảnh QR chủ tiệc/paste không bị thay bằng QR sinh tự động nếu nguồn tải thành công.
4. Live Preview 375px tạo mã `TN-NGUY0TDZ86XA`, canvas QR chủ tiệc hiện 250px, img fallback ẩn; 1440px card 760px và `scrollWidth 1425`, reduced-motion.

B50 — việc tiếp theo:
1. Deploy Apps Script alias mới và phát hành trang; kiểm ảnh QR tải lên/paste thật trong Admin.
2. Tạo mã quà và quét QR hiển thị để xác nhận đúng mã QR chủ tiệc, tên/lời chúc/mã tham chiếu vẫn nằm ngoài vùng quét.

B51 đã hoàn tất ở mã nguồn/Live Preview:
1. Card quà giờ ẩn label “Mã tham chiếu”, strong mã, trạng thái và nút Sao chép; chỉ wrapper QR/canvas còn hiển thị.
2. Canvas gift chuyển kích thước vuông 600×600 và chỉ vẽ mã QR; không ghép tên người gửi/lời chúc/mã tham chiếu vào ảnh.
3. Ảnh fallback vẫn có thể hiện duy nhất nếu Canvas/CORS lỗi; không tạo khung text phụ hoặc khung trống thứ hai.
4. Live Preview 375px canvas 250px, label/ref/status/copy đều hidden, `scrollWidth 360`; 1440px card 760px, `scrollWidth 1425`, reduced-motion.

B51 — việc tiếp theo:
1. Deploy trang mới và tạo mã quà, xác nhận card chỉ còn ảnh QR/canvas.
2. Quét ảnh QR chủ tiệc thật và xác nhận không có tên/lời chúc/mã hiển thị trên card hoặc che vùng quét.

B52 đã hoàn tất ở mã nguồn/Live Preview:
1. Nguyên nhân trùng khung là CSS `.gift-qr-wrap img/canvas { display:block }` có thể ghi đè thuộc tính `hidden`; đã thêm `[hidden] { display:none !important }` trong wrapper.
2. Khi canvas được vẽ thành công, img.hidden=true và canvas.hidden=false; khi fallback, ngược lại; do đó chỉ có 1 phần tử QR visible.
3. Card hiển thị tên người gửi/lời chúc/mã tham chiếu ngoài khung, copy vẫn hoạt động; canvas chỉ giữ mã QR.
4. Live Preview 375px: 1 canvas visible, 0 img visible, mã/ref và lời chúc hiển thị, `scrollWidth 360`; 1440px 1 canvas visible, `scrollWidth 1425`, reduced-motion.

B52 — việc tiếp theo:
1. Deploy trang, tạo mã quà, xác nhận chỉ thấy một khung QR và text bên ngoài không đè vào mã.
2. Thử ảnh QR Drive/upload và fallback tự sinh, xác nhận không xuất hai khung cùng lúc ở 375px/1440px.

B53 đã hoàn tất ở mã nguồn/Live Preview:
1. Gift QR được dựng từ URL trang với `sender`, `wish`, `ref`; tham số được mã hóa bằng `URLSearchParams/encodeURIComponent`, giữ dấu tiếng Việt.
2. Khi mở link có `sender/wish/ref` hoặc alias `guest/message/reference`, trang điền tên/lời chúc/mã tham chiếu vào RSVP và khu quà.
3. Payload RSVP gửi `senderName/senderWish/reference/senderRef/qrLinked`; Apps Script lưu mã tham chiếu trong cột Wish dưới dòng `Mã tham chiếu:` trong cấu trúc 6 cột cũ.
4. Test browser xác nhận mở sender/wish/ref điền đúng `Nguyễn Văn An`, `Chúc mừng Sinh nhật`, `TN-NGUY123456`; tạo mã mới có src QR chứa đầy đủ params UTF-8.
5. Node parse inline JS và Apps Script thành công; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, reduced-motion.

B53 — việc tiếp theo:
1. Deploy Apps Script lưu ref trong cột Wish và phát hành trang mới.
2. Quét QR gift thật, mở URL có sender/wish/ref, xác nhận điền form và gửi RSVP ghi đúng tên/lời chúc/mã trong Sheet.

B54 đã hoàn tất ở mã nguồn/Live Preview:
1. `resolveGiftQrUrl` giờ chỉ lấy nguồn QR chủ tiệc (`qrImageUrl/qrImage/qrSource/qrContent`); bỏ sinh QR QuickChart/QRServer/Google Chart thay thế.
2. Khi tải thất bại/CORS, wrapper được ẩn thay vì thay mã mới; không thể hiển thị tên/lời chúc trong ảnh QR nhưng text ngoài được giữ.
3. Ảnh QR chủ tiệc test bằng `https://api.qrserver.com/...QR-CHU-TIEC` xuất canvas đúng, không đổi thành mã sinh theo sender/wish/ref.
4. Live Preview 375px `scrollWidth 360`, canvas hiển thị, 1440px `scrollWidth 1425`, card 760px, reduced-motion.

B54 — việc tiếp theo:
1. Deploy trang và Admin QR mới, dán/upload mã QR chủ tiệc thật.
2. Tạo mã tham chiếu, xác nhận card dùng đúng ảnh QR chủ tiệc và không còn mã QR tự sinh thay thế.

B55 đã hoàn tất ở mã nguồn/Live Preview:
1. Trang phân tích params URL `sender/guest`, `wish/message`, `ref/reference` và nội dung text với nhãn `Người gửi/Sender`, `Lời chúc/Wish/Message`, `Mã tham chiếu/Ref/Reference`.
2. Với ref hợp lệ, trang gọi `transaction_status&reference=...` để tra cứu Transactions; dữ liệu sheet điền tên/lời chúc khi params thiếu.
3. Payload RSVP/gift giữ `senderName/senderWish/reference/senderRef/qrLinked`; Apps Script lưu ref trong cột Wish khi gửi RSVP mà không thay đổi cấu trúc Sheet.
4. Browser xác nhận URL sender/wish/ref điền tên/lời chúc/mã và text gift; QR thanh toán gốc không bị sửa hay thay bằng mã sinh.
5. 375px `scrollWidth 360`, 1440px `scrollWidth 1425`, reduced-motion.

B55 — việc tiếp theo:
1. Deploy Apps Script có tra cứu transaction mới và trang mới.
2. Quét QR thanh toán thật có QR-only, sau đó mở link có sender/wish/ref để xác nhận điền form và ghi đúng ref trong Sheet.

B56 đã hoàn tất ở mã nguồn/Live Preview:
1. Khi tạo mã quà, lưu JSON `{ref,sender,wish,amount,timestamp}` dưới key `gift_ref_<ref>` và khóa trực tiếp `<ref>` trong localStorage.
2. Mở URL `?ref=...` đọc local trước; nếu thiếu, fallback `lookupGiftReference` gọi `transaction_status`/`lookup_gift` trên Apps Script.
3. Kết quả điền tên/lời chúc vào RSVP, gift form, text person/wish và ref; payload POST/transaction giữ senderName/senderWish/reference/senderRef.
4. Live Preview tạo mã `TN-NGUY00RU3HV5`, reload `?ref=...` điền lại `Nguyễn Văn An / Chúc sinh nhật vui vẻ`; 375px `scrollWidth 360`, 1440px `scrollWidth 1425`.

B56 — việc tiếp theo:
1. Deploy Apps Script có alias `lookup_gift` và `transaction_status`, xác nhận fallback ref trên máy/chrome khác.
2. Xóa localStorage và mở URL chỉ có `?ref=...`; xác nhận backend tra cứu name/wish và điền form.

B57 đã hoàn tất ở mã nguồn/Live Preview:
1. Khối QR optional được đưa trực tiếp trước khu RSVP; nếu bật vẫn hiển thị mã chuyển khoản, có ghi chú không bắt buộc và không chặn RSVP.
2. Xóa mã tham chiếu, QR, ref và gift status khỏi khu quà tặng; form chỉ còn Tên/Lời chúc/Số tiền và nút Gửi lời chúc & quà.
3. Gift submit dùng action `gift` và backend lưu dòng trong tab Responses với Wish dạng `Quà tặng: <amount>\nLời chúc: <wish>`, giữ 6 cột hiện có.
4. Đã guard listener/QR optional để phần tử không tồn tại không gây TypeError; QR section trước RSVP, gift sau RSVP.
5. Live Preview 375px/1440px không tràn, gift 760px desktop/one-col mobile, reduced-motion.

B57 — việc tiếp theo:
1. Deploy Apps Script có action `gift`, phát hành trang mới.
2. Gửi quà từ form và xác nhận một dòng Responses mới lưu tên, quà/số tiền, lời chúc; kiểm QR optional chỉ xuất khi `qrEnabled=true`.

B58 đã hoàn tất ở mã nguồn/Live Preview:
1. Đã gỡ toàn bộ gift DOM/CSS/JS khỏi trang: không còn form quà, gift card, gift ref/QR hoặc action gift.
2. Apps Script bỏ action gift/saveGift; luồng RSVP Responses giữ nguyên.
3. QR chuyển khoản được đặt trong khu RSVP ngay trước nút Gửi hồi đáp và ghi chú tùy chọn không bắt buộc.
4. Block QR lấy nguồn `qrImageUrl/qrImage/qrSource/qrContent` chủ tiệc, không thay QR bằng QR tự sinh.
5. Live Preview 375px/1440px xác nhận QR block trước nút RSVP, gift không tồn tại, không tràn và reduced-motion.

B58 — việc tiếp theo:
1. Deploy Apps Script phiên bản cuối (không action gift) và trang mới.
2. Bật QR trong Admin, kiểm mã QR nằm ngay trước nút Gửi hồi đáp, tải lại trang và xác nhận không có khu quà.

B59 đã hoàn tất ở mã nguồn/Live Preview:
1. Nút QR trong RSVP tăng kích thước desktop 160px và mobile 140px, dùng nền trắng, viền nhẹ và bóng vừa mắt.
2. QR ở grid riêng phía trên form-note/nút Gửi; không đẩy hoặc che nút Gửi ở desktop/mobile.
3. Syntax JS kiểm tra thành công; mobile submit width 336px tại 375px, desktop submit 170px tại 1440px, không tràn `scrollWidth 360/1425`, reduced-motion giữ layout.

B59 — việc tiếp theo:
1. Bật QR trong Admin và phát hành trang; quét ảnh thực trên điện thoại để xác nhận nền trắng, viền/margin đủ rõ.

B60 đã hoàn tất ở mã nguồn/Live Preview:
1. Ô Số khách đi cùng dùng `value="0"` và `min="0"`; khi tải trang và sau RSVP reset `guest-count` về 0.
2. Field Đi cùng ai xuất hiện khi giá trị >0, ẩn và xóa text khi về 0; desktop full width theo lưới RSVP, mobile một cột.
3. Payload RSVP gửi thêm `companion`; Apps Script lưu prefix `Đi cùng: <text>` trong cột Wish giữ cấu trúc 6 cột.
4. Browser 375px xác nhận 0/0, companion hiện khi 2, ẩn khi 0, `scrollWidth 360`; 1440px `guestValue=0`, `min=0`, `scrollWidth 1425`, reduced-motion.

B60 — việc tiếp theo:
1. Deploy Apps Script lưu Companion trong cột Wish và phát hành trang; gửi RSVP thật với 2 khách và nhập Đi cùng ai.
2. Kiểm tab Responses thấy dòng Đi cùng và reset form guest-count 0 sau gửi thành công.

B61 đã hoàn tất ở mã nguồn và kiểm thử cục bộ:
1. Giới hạn trường số khách đi cùng thành `min=0`, `max=2`; ghi chú form cập nhật tối đa 2 người. Backend từ chối giá trị ngoài 0–2 và giới hạn nội dung companion tối đa 300 ký tự.
2. Khi có khách đi cùng, Apps Script vẫn lưu `Đi cùng: ...` cùng dữ liệu RSVP trong cột Wish; parser cho trang công khai chỉ xuất riêng lời chúc và lý do, loại dòng mã tham chiếu/đi cùng. Cả feed khách và feed trong Admin dùng parser này.
3. Node xác nhận cú pháp 2 script nội tuyến và `Code.gs`; 4 trường hợp parser đạt, backend từ chối 3 khách, chấp nhận 2 khách và giữ dữ liệu companion trong bản ghi nhưng không trả nó thành lời chúc công khai.
4. Browser tại 375px/1440px xác nhận companion hiện khi số khách >0, ẩn và xóa nội dung khi về 0, giá trị 3 không hợp lệ; không tràn ngang (`scrollWidth` 360/1425). Reduced-motion được bật và không ảnh hưởng layout. Trên `file://`, trình duyệt còn báo lỗi cấu hình iframe YouTube 153 và cảnh báo policy bên ngoài; không liên quan đến RSVP.

B61 — việc tiếp theo:
1. Deploy `Code.gs` và phát hành `index.html`; gửi RSVP thật với 2 khách và thông tin đi cùng, xác nhận chi tiết được lưu trong tab Responses.
2. Kiểm tra feed lời chúc trên trang khách chỉ có lời chúc/lý do, không có dòng `Đi cùng`; xác minh giới hạn 3 khách bị từ chối từ endpoint đã triển khai.

B62 đã hoàn tất ở mã nguồn và Live Preview:
1. Thêm 7 chip chọn nhanh bên dưới ô Đi cùng ai? cùng placeholder có ví dụ; chọn chip điền vào trường companion hiện có, không đổi số khách hoặc gửi form.
2. Thêm 8 gợi ý lời chúc sinh nhật; chọn chip thay nội dung ô lời chúc, phát sự kiện `input` để cập nhật bộ đếm ký tự và QR động, đồng thời giữ quyền sửa nội dung trước khi gửi.
3. Tất cả 15 chip đặt `type="button"`, dùng màu/bề mặt theo CSS variables của theme; bố cục flex-wrap, focus-visible và reduced-motion tắt transition.
4. Node xác nhận cú pháp hai script nội tuyến và đủ số lượng/loại nút. Live Preview 375px/1440px xác nhận chọn companion/wish đúng giá trị, counter `70/1000`, không submit nhầm; không tràn ngang (`scrollWidth` 360/1425). Reduced-motion bật xác nhận transition `0s`, chip không vượt viewport. Không cần đổi `Code.gs`; companion vẫn chỉ lưu trong Sheet và bị loại khỏi feed lời chúc công khai theo B61.

B62 — việc tiếp theo:
1. Phát hành `index.html` mới; thử các chip trên điện thoại và desktop, sửa lại nội dung gợi ý nếu chủ tiệc muốn dùng cách xưng hô riêng.
2. Gửi RSVP thử để xác nhận nội dung chip được lưu đúng, companion chỉ xuất hiện trong Responses/Admin và không xuất hiện trong feed công khai.

B63 đã hoàn tất ở mã nguồn và Live Preview:
1. Quét 6.010 dòng `index.html`: không có dòng khác NFC hoặc ký tự dấu tổ hợp rời. Thêm chuẩn hóa NFC cho config/field Admin, lời chào và lời mời cá nhân hóa, nội dung URL QR, payload RSVP, trạng thái và lời chúc/phản hồi khách/Admin để xử lý dữ liệu cũ hoặc dữ liệu dán vào từ nguồn decomposed.
2. Nới tracking ở wordmark/nhãn/nút tiếng Việt, giảm letter-spacing âm và tăng line-height ở hero/tiêu đề section/bánh; thêm kerning và text rendering chuẩn, vẫn dùng font theo theme.
3. Node xác nhận cú pháp 2 script nội tuyến. Browser gửi thử tên/lời chúc/người đi cùng dạng NFD qua fetch mock; payload và lời chào được chuẩn hóa NFC, feed hiển thị lời chúc nhưng không hiển thị người đi cùng. 375px/1440px không tràn ngang (`scrollWidth` 360/1425); reduced-motion giữ hero animation `0s`.

B63 — việc tiếp theo:
1. Phát hành `index.html` mới và rà các theme/layout chủ tiệc thường dùng trên thiết bị thật, tập trung chữ tiêu đề, nhãn nghiêng và nút tiếng Việt.
2. Kiểm tra lại cấu hình/lời chúc cũ sau khi tải từ Apps Script; ghi nhận riêng nếu còn lỗi glyph do font không có trên thiết bị cụ thể.

B64 đã hoàn tất ở mã nguồn và Live Preview:
1. Rà tất cả vị trí từ khóa trong nội dung, cấu hình mặc định và JS: `đến` 7, `nhất` 2, `nến` 10, `Thống` 4, `hồi` 15. Toàn bộ dòng nguồn là NFC; không tìm thấy dấu tổ hợp rời hay ký tự ẩn trong HTML.
2. Nguyên nhân còn có thể tái xuất hiện từ dữ liệu copy/QR/config là dấu NFD đi kèm ký tự zero-width/soft-hyphen. `normalizeDisplayText()` nay loại ký tự ẩn và khoảng trắng NBSP trước khi chuẩn hóa NFC, dùng nhất quán trước render/lưu; tiêu đề bỏ hẳn tracking âm, nhãn tiếng Việt dùng tracking thấp, line-height vẫn thoáng.
3. Node parse 2 script nội tuyến; 5 chuỗi mục tiêu tạo thử ở dạng NFD kèm ký tự ẩn đều phục hồi đúng NFC. Browser RSVP mock xác nhận tên/lời chúc/người đi cùng dạng lỗi được chuẩn hóa, feed hiển thị lời chúc không lộ người đi cùng; 375px/1440px không tràn ngang (`scrollWidth` 360/1425), reduced-motion giữ animation `0s`.

B64 — việc tiếp theo:
1. Phát hành `index.html` mới rồi kiểm tra lại các từ mục tiêu trên trình duyệt/thiết bị đang gặp lỗi, đặc biệt cấu hình lời mời cũ và nội dung dán từ nguồn khác.
2. Nếu còn lệch dấu sau khi phát hành, ghi lại theme, font được trình duyệt chọn và ảnh chụp đúng vùng chữ để xác định vấn đề font hệ điều hành cụ thể.

B65 đã hoàn tất:
1. Xác nhận nội dung lời mời `Trân trọng mời bạn đến chung vui cùng mình!` là NFC và không có dấu cách/ký tự ẩn trong DOM. Khoảng hở chỉ xuất hiện ở cách trình duyệt render font serif Georgia với glyph tiếng Việt; kiểm tra ký tự cho thấy `đến` bị nới bề ngang so với Times New Roman.
2. Đổi riêng phần lời mời trong khung thiệp sang `var(--sans)` của theme, trùng họ font với lời chào. Trình duyệt xác nhận Segoe UI, `letter-spacing: normal` và các ký tự `đế`/`n` liền nhau.
3. Browser kiểm tra ở 375px và 1440px: không tràn ngang (`scrollWidth` 360/1425), nội dung nguyên vẹn; `prefers-reduced-motion` vẫn bật đúng. Node parse 2 script nội tuyến thành công.

B65 — việc tiếp theo:
1. Phát hành `index.html` mới và xác nhận lời mời hiển thị đúng trên thiết bị/theme đang gặp lỗi.

B66 đã hoàn tất:
1. Rà tất cả vị trí từ khóa ở nội dung trang, trạng thái/nút, cấu hình mặc định và phần Admin; xác nhận `index.html`/`Code.gs` đều NFC, không có ký tự zero-width/NBSP hoặc tracking bất thường trong các dòng nguồn.
2. Browser xác nhận các vị trí hiển thị của `đến`, `nhất`, `nến`, `Thống`, `hồi` dùng `letter-spacing: normal`. Ngoài lời mời đã sửa ở B65, đổi font serif sang sans cho ghi chú “Có bạn là vui nhất”, tiêu đề phần bánh “Cùng thổi nến mừng sinh nhật” và các tiêu đề Admin “Thống kê nhanh”/“Phản hồi RSVP”; nút và tiêu đề RSVP vốn đã dùng sans.
3. Kiểm tra DOM và ảnh chụp giao diện ở 375px/1440px; Admin được mở tạm thời trong trình duyệt để kiểm tra các tiêu đề thống kê/phản hồi. Không tràn ngang (`scrollWidth` 360/1425); reduced-motion bật; Node parse 2 script nội tuyến và `git diff --check` đạt.

B66 — việc tiếp theo:
1. Phát hành `index.html` mới; kiểm tra lại các từ mục tiêu trên theme/layout và thiết bị gặp lỗi, đặc biệt font fallback thực tế trên thiết bị đó.
