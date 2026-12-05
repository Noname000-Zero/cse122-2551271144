# Đối chiếu bộ sưu tập thực hành — 28/11/2026

## Kết quả hiện hành

Tiếp tục trên bản nháp, không làm lại từ đầu. Đã đọc quy tắc cá nhân 2.4, DuLieuNguon/Chung/README.md, toàn bộ 24 trang của tám PDF (04–11) và quy chuẩn cuối từng PDF. Đúng repository Noname000-Zero/cse122-2551271144, nhánh main. Sản phẩm dùng exNN/index.html, CSS ngoài css/style.css, ảnh nội bộ images/; bỏ đường dẫn cũ trong đề.

| Bài | Kết quả kỹ thuật / nội dung | Đồng bộ |
| --- | --- | --- |
| ex04 | Đã kiểm tra, có ảnh thật do Hà bổ sung; khác ảnh gốc PDF | Thuộc đợt commit/push này |
| ex05 | Đã kiểm tra, có ảnh thật do Hà bổ sung; khác Rose.gif gốc | Thuộc đợt commit/push này |
| ex06 | Đã kiểm tra, đủ 8 món và có ảnh thật do Hà bổ sung; khác Bat.gif gốc | Thuộc đợt commit/push này |
| ex07 | Đã nhận ảnh Double Rich Hà bổ sung; nội dung, bố cục và ảnh thật đã kiểm tra cuối | Thuộc đợt đồng bộ ex07 hiện tại |
| ex08 | Hoàn thiện 7 bài/7 ảnh thay thế có nguồn, tác giả, giấy phép; Du lịch theo quyết định Hà | Đã kiểm tra desktop/mobile, thuộc đợt đồng bộ này |
| ex09 | Đã bổ sung Orbit Academy theo README; 6 dự án, giữ nguyên học vấn vì không có năm nhập học trong CV | Cập nhật trong đợt rà soát cuối |
| ex10 | Đã kiểm tra đủ yêu cầu HTML5 Form và mô phỏng gửi/reset | Đã có trên GitHub; không sửa mã trong đợt này |
| ex11 | Đã kiểm tra đủ 6 ảnh theo danh thắng và thứ tự, nguồn ảnh 6 có ghi công | Thuộc đợt commit/push hiện tại |

“Đã kiểm tra” là kết quả kiểm tra sản phẩm; không phải xác nhận chấm đạt hay đã nộp LMS. ex04–ex06 dùng ảnh bổ sung khác ảnh gốc nên không khẳng định khớp từng điểm ảnh của mẫu. Giữ nguyên bố cục và kỹ thuật theo đề, không đổi thiết kế.

## Kiểm kê và bảo toàn tài nguyên

Đã mở đủ 9 ảnh trong BoSung và đọc CV PDF. Sao chép 8 ảnh Hà cung cấp vào sản phẩm, giữ định dạng thật; bổ sung 1 ảnh Động Phong Nha có mô tả tác giả và giấy phép từ Wikimedia Commons. Đã so hash toàn bộ đầu vào hiện hữu trước khi cập nhật tài liệu quản lý: không thay đổi tệp đề, CV, ảnh hoặc README BoSung. Sau đó chỉ cập nhật DuLieuNguon/README.md để phản ánh tài liệu đã nhận; tạo thêm publication-review.md local cho Hà duyệt ex09. Không di chuyển nguồn.

| Đầu vào trong DuLieuNguon | Bản sao trong sản phẩm |
| --- | --- |
| ex04/BoSung/-laho-bSuW.png | ex04/images/da-nang.png |
| ex05/BoSung/e4985ff08447306f943d16bbace60e61.jpg | ex05/images/rose.jpg |
| ex06/BoSung/images.jpg | ex06/images/bowl.jpg |
| ex11/BoSung/Vinh-Ha-Long-1.jpg | ex11/images/1-vinh-ha-long.jpg |
| ex11/BoSung/images.jpg | ex11/images/2-son-doong.jpg |
| ex11/BoSung/images (1).jpg | ex11/images/3-thac-ban-gioc.jpg |
| ex11/BoSung/dinh-nui-fansipan.jpg | ex11/images/4-fansipan.jpg |
| ex11/BoSung/images (2).jpg | ex11/images/5-mekong.jpg |

Ảnh mới images.jpg trong BoSung đã được mở và kiểm tra; chưa xác minh được địa danh độc lập từ nguồn tệp nên không dùng để gán chú thích Động Phong Nha. Giữ nguyên ảnh mới (đã so SHA-256 trước/sau). Ảnh 6 hiện dùng Phong nha cave.jpg của Tonguc Ozluk, nguồn https://commons.wikimedia.org/wiki/File:Phong_nha_cave.jpg, CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/. Dùng thumbnail 1280×854, không chỉnh sửa nội dung tệp, cắt hiển thị bằng CSS; ghi công và giấy phép ngay dưới gallery và trong ex11/README.md. Không khẳng định ảnh người dùng bổ sung sai địa danh khi chưa có đủ căn cứ. Các ảnh cung cấp được sử dụng trong phạm vi bài học theo yêu cầu Hà; chưa xác minh độc lập bản quyền/nguồn xuất xứ của từng ảnh từ Internet.

## Kiểm tra thực tế

Chrome headless qua Playwright, desktop 1366×900, tablet 768×900 và mobile 390×900: 18 lượt mở sáu bài. Đo computed style và kích thước thật, chụp ảnh và xem giao diện. Sáu bài không tràn ngang ở các kích thước đã thử, CSS tải được, không lỗi JavaScript. Không có CSS inline trong mã nguồn; không có thư viện/font ngoài. Mọi tài nguyên đang tham chiếu có tệp thật và đường dẫn đúng chữ hoa/thường; không phụ thuộc DuLieuNguon hoặc bài khác.

### ex04

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| h1 + span hai dòng | Đạt: span display:block, cỡ 0.7em; h1 26px, #1565C0, uppercase, căn giữa |
| Hai drop cap đỏ và nội dung | Đạt: đúng hai đoạn bắt đầu Đ/M; ::first-letter #C62828, float:left, 48px, đậm. Bà Nà Hills / bán đảo Sơn Trà dùng strong; văn bản giữ đúng đề |
| Thanh phụ căn phải | Đạt: đúng nội dung “Cầu Rồng – biểu tượng sông Hàn”, nền #1565C0, chữ trắng, text-align:right |
| Banner thật | Đạt kỹ thuật: PNG 800×418 tải được, desktop 860×280, object-fit:cover, bo 8px. Điểm cắt chỉnh để cân bằng chữ và cầu trong ảnh có sẵn; mobile không méo ảnh |
| So với mẫu | Ảnh mới có chữ ĐÀ NẴNG in sẵn và là cảnh ban ngày; khác ảnh đêm trong PDF. Không xóa/sửa chữ trên nguồn |

### ex05

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| Grid 220px 1fr, gap 24px | Đạt: desktop đo 220px / 616px; mobile một cột |
| Danh sách và nội dung | Đạt: ul square/circle đúng thứ tự, đủ 4 dòng giới thiệu và 2 dòng liên hệ; line-height:1.9 |
| Tiêu đề / nhãn / copyright | Đạt: h1 #C2185B 26px căn giữa; h2 nền #FFC0CB; copyright #0000EE gạch chân căn giữa |
| Ảnh thật | Đạt tải và tỷ lệ: JPG hoa hồng 236×354, hiển thị 220×330. Không giả đổi JPG thành GIF |
| So với mẫu | Hoa hồng đỏ nền hồng khác Rose.gif hoa hồng nhạt trong PDF; dùng ảnh Hà cung cấp, không khẳng định trùng ảnh gốc |

### ex06

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| Bảng semantic | Đạt: table/thead/tbody/tr/th/td, th scope=col, border-collapse:collapse |
| Tám món / thứ tự | Đạt so sánh đầy đủ: Bánh cuốn Thanh Trì; Xôi Hà Nội; Chả cá Lã Vọng; Cháo Cóc; Bánh Gai Ninh Giang; Bún Thang Hà Nội; Canh Lằng; Vịt quay Lạng Sơn. STT 1–8 đúng |
| Zebra chỉ trong tbody | Đạt: tbody tr:nth-child(even); đo lẻ #FFFFFF, chẵn #FDF8EF; đường kẻ #E0D6C2 |
| Cột STT / màu / bố cục | Đạt: STT đo 60px và căn giữa; tên món căn trái; body #FAF3E0, h1/thead #E65100; Grid trái 220px |
| Ảnh thật | JPG tô món ăn 554×554 tải được, hiển thị 220×220 không méo. Đây là hình Hà bổ sung, khác Bat.gif trong PDF |

### ex09

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| Khung và Grid | Đạt bố cục: 860px, desktop 280px / 580px; bo 12px; mobile một cột |
| Avatar CSS / cột trái | Đạt: chữ viết tắt từ tên CV, không ảnh chân dung; 110×110px, flex căn giữa, border-radius:50%, nền trắng/chữ #1565C0; aside gradient #1565C0 → #0D3F7A |
| Năm chip | Đủ 5 chip border-radius:999px, nội dung rút gọn từ năng lực/công cụ ghi trong CV; không lấy năm kỹ năng nhân vật mẫu làm năng lực của Hà |
| Nội dung cá nhân hóa | Đã dùng phần giới thiệu, học vấn, liên hệ và hai URL có trong CV. Không thêm thành tích/chứng chỉ/số liệu; không tự điền địa chỉ, năm nhập học, GitHub/Facebook/LinkedIn còn thiếu |
| Liên kết | mailto/tel đúng cú pháp và giá trị từ CV; không thực hiện gửi thư/gọi điện. URL dự án trả HTTP 200. TryHackMe trả 429, chưa xác minh truy cập thành công trang đích; không coi 429 là link chết |
| Quyền công khai | Hà đã duyệt nội dung publication-review.md ngày 28/11/2026; đã bỏ thông báo chờ duyệt trên trang. Chỉ công khai HTML/CSS sản phẩm; CV gốc và bản duyệt tiếp tục bị Git bỏ qua |

CV là nguồn tự khai do Hà cung cấp, chưa xác minh độc lập các nhận định trong CV. Không dùng mốc “năm 2” để suy ra năm học hiện tại vì CV chưa cập nhật. Không đưa hoạt động riêng tư ngoài phần bài cần dùng. Hà đã duyệt danh sách công khai; đã bỏ ignore riêng sản phẩm ex09 để commit/push. Không cần bổ sung ảnh.

### ex10

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| Khung và header | Đạt: 660px desktop, header #0F766E, đúng tiêu đề/mô tả |
| Hai hàng hai cột | Đạt: desktop mỗi cột 296px, gap 16px; mobile một cột |
| Các control | Đạt: input text/email/tel, 6 control đều có label-for-id tương ứng; select đúng 3 lựa chọn Hỏi về khoá học / Hỗ trợ kỹ thuật / Khác; textarea rows=4; checkbox; submit/reset |
| Tương tác thực tế | Đạt thử required, email sai, nhập hợp lệ, đổi chủ đề, chọn checkbox, submit minh họa và reset xóa dữ liệu/bỏ chọn |
| Gửi demo | Thông báo nói rõ chưa gửi tới máy chủ; không có backend hoặc gửi email thật. Không lưu dữ liệu người dùng, không cần ảnh hoặc thư viện ngoài |

### ex11

| Tiêu chí theo đề | Bằng chứng / kết luận |
| --- | --- |
| Sáu figure/figcaption | Đạt cấu trúc và văn bản: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha đúng thứ tự, đánh số 1–6 |
| Grid ba cột, gap 18px | Đạt: desktop khung 1000px, ba cột khoảng 321.33px; 3×2 hàng; gap 18px. Mobile một cột |
| Nền và figure | Đạt: body #0F172A, chữ #E2E8F0; figure #1E293B, margin:0, bo 10px |
| Ảnh thật | Đạt: 6/6 ảnh tải được, đường dẫn đúng thứ tự 1–6; đo từng ảnh cao 170px, rộng theo cột, object-fit:cover và display:block; không kéo méo. Giữ nguyên chữ/logo có sẵn trên ảnh Fansipan |
| Vị trí thứ sáu | Đạt: ảnh cửa Động Phong Nha có nguồn tác giả mô tả rõ địa danh, có ghi công CC BY-SA 4.0; không còn vùng chờ. object-position:center 70% giữ cửa động trong khung cắt |

## Giới hạn và bước còn lại

- ex04–ex06 đạt kiểm tra mã, nội dung và ảnh mới cung cấp; không đạt mức ảnh trùng tuyệt đối với mẫu PDF. Nếu giảng viên bắt buộc đúng ảnh gốc, cần bộ ảnh gốc tương ứng.
- ex09 đã được Hà duyệt công khai; TryHackMe từng trả HTTP 429 khi kiểm tra, nên chưa xác nhận truy cập thành công trang đích.
- ex11 đã đủ sáu ảnh và được bỏ ignore riêng bài để đồng bộ; nguồn ảnh 6 và giới hạn nhận diện ảnh mới được ghi rõ phía trên.
- Mới kiểm tra Chrome ở ba kích thước nêu trên; chưa thử mọi trình duyệt/thiết bị, chưa có kết quả chấm LMS.
- Đề/CV gốc, README BoSung và ghi chú duyệt cá nhân không nằm trong commit. ex01–ex03, BTTH01, bai01–bai03 giữ nguyên; ex07–ex08 đã hoàn thiện, xem kết quả bổ sung phía cuối; không thao tác LMS.

## Bổ sung đã kiểm tra trong đợt cập nhật ex11 và CV

- Mở ảnh mới trong BoSung; dùng ảnh Phong Nha có nguồn địa danh/giấy phép rõ ràng thay vì khẳng định danh tính của ảnh chưa xác minh. Đã xem lại cả sáu ảnh trên trang theo thứ tự Vịnh Hạ Long → Sơn Đoòng → Thác Bản Giốc → Fansipan → Đồng bằng sông Cửu Long → Động Phong Nha.
- Ex11: thử lại Chrome 1366×900, 768×900, 390×900; đủ sáu figure/img/figcaption, không vùng chờ, tất cả ảnh tải được, cao đúng 170px/cover, gap 18px, ba cột desktop và một cột mobile; xem ảnh chụp desktop/mobile, không tràn ngang.
- Ex09: giữ khung 860px, cột trái 280px, avatar CSS và năm chip. Bổ sung một mục dự án gồm đúng năm liên kết repository, vẫn là một trang CV, không thêm thư viện hoặc trang con. Đã kiểm tra ba viewport, không tràn ngang.
- Đã đọc metadata và README công khai: Quangbk47/acid-base-titration-simulator; Noname000-Zero/classical-cryptography-learning-lab; Noname000-Zero/cse122-physicssim; Noname000-Zero/konoha-network-academy; README bộ sưu tập CSE122 hiện hành. URL đều truy xuất được bằng GitHub API; không suy năng lực cá nhân từ ngôn ngữ hoặc chủ sở hữu repo. README là căn cứ mô tả sản phẩm; phần đóng góp cá nhân dựa xác nhận của Hà.
- Giới thiệu CV nêu rõ AI hỗ trợ triển khai, Hà xác định yêu cầu, kiểm tra kết quả và điều chỉnh. Dự án chuẩn độ và PhysicsSim ghi là dự án nhóm; không nhận dự án Quangbk47 là cá nhân. Không thêm thành tích/số người dùng/số liệu mới, không tuyên bố thành thạo ngôn ngữ.
- publication-review.md đã được Hà duyệt trong đợt chốt ex09; chỉ sản phẩm được bỏ ignore và đồng bộ. CV PDF và bản duyệt gốc vẫn ngoài Git.

## Chốt công khai ex09 sau khi Hà duyệt

- Hà đã cho phép công khai nội dung bản duyệt; không cần cấp quyền lại. Bỏ thông báo chờ duyệt trên trang, không thêm thông tin cá nhân mới.
- Kiểm tra cuối Chrome ở 1366×900, 768×900, 390×900: khung 860px và cột 280px/580px ở desktop; avatar CSS 110×110px/flex/50%; đúng 5 chip, 5 URL dự án ở lần chốt trước khi bổ sung Orbit Academy; không ảnh chân dung, không thư viện ngoài, không CSS inline; không tràn ngang. Đã xem ảnh chụp desktop/mobile sau khi bỏ thông báo chờ duyệt.
- Giữ nội dung cá nhân hóa Hà duyệt thay nhân vật mẫu; không tự suy ra năm học, địa chỉ hoặc năng lực ngôn ngữ. Chuẩn độ và PhysicsSim được ghi rõ dự án nhóm; phần phối hợp AI được mô tả đúng xác nhận.
- Mục lục có liên kết ex09; các đường dẫn local tồn tại. CV PDF gốc giữ nguyên hash và bị ignore; commit không chứa PDF, publication-review.md hoặc thư mục nguồn riêng tư.
- Các bài mới đã hoàn thiện và có mã nguồn local/GitHub: ex04, ex05, ex06, ex09, ex10, ex11. ex01–ex03 giữ nguyên và Hà đã xác nhận nộp lại trước đó. BTTH01 giữ nguyên; ex07–ex08 đã được hoàn thiện trong các đợt tiếp theo, xem phía dưới. Không thao tác nộp LMS, không xác nhận chấm đạt.

## Ex07 và ex08 — triển khai theo hai PDF mới

Đã đọc đủ 6 trang (mỗi bài 3 trang), gồm ảnh mẫu và trang quy chuẩn cuối. Sản phẩm local có exNN/index.html, exNN/css/style.css, exNN/images/. ex07/images có ảnh Double Rich mới Hà cung cấp; ex08/images có 7 tệp ảnh thật được cấp phép; không hotlink hoặc img lỗi. Không sửa các bài khác hoặc BTTH01.

### ex07 — kết quả từng tiêu chí

| Tiêu chí | Bằng chứng / trạng thái |
| --- | --- |
| Khung và hai dải tiêu đề | Đã kiểm tra phần có thể thực hiện: khung 860px, nền trắng, shadow 0 12px 30px rgba(0,0,0,.15); header #C8102E, chữ trắng, padding 14px; dải phụ #FBE3E8/#C8102E, font-weight 700, padding 7px; đúng văn bản |
| Kỹ thuật chia cột | Grid 1fr 1px 1fr, desktop đo 381.5px / 1px / 381.5px; vạch giữa rõ. Mobile xếp dọc, vạch ngang phân cách. Làm theo đặc tả chữ, không lặp lỗi vị trí cột bị rơi trong ảnh mẫu |
| Nội dung | Đủ Sản phẩm khuyến mãi / Đối tượng tham gia ở trái, Cách thức nhận giải ở phải; đúng 200ml/400ml, hai điều kiện đối tượng, các mốc 15/06/2005, 17h ngày 12/08/2005, trước 31/07/2005 và dấu bưu điện |
| Ảnh nổi góc phải | Đạt kiểm tra thực tế: ảnh JPEG Double Rich 400×400, hiển thị 140×140 desktop/mobile 390px và 110×110 tại 320px; float:right, đo đúng góc phải/trên cột trái, không méo; không còn vùng chờ |

**Ex07 đã hoàn thiện với tài nguyên mới Hà cung cấp**: đã nhận double-rich.jpg, mở ảnh thực tế nhận diện sản phẩm đúng thương hiệu, sao chép nguyên byte sang images/double-rich.jpg và kiểm tra desktop/mobile. Không khẳng định ảnh trùng tuyệt đối ảnh gốc PDF.

### ex08 — kết quả từng tiêu chí

| Tiêu chí | Bằng chứng / trạng thái |
| --- | --- |
| Sidebar + nội dung | Grid 210px 1fr; desktop đo 210px / 790px. Tiêu đề Ai? Cái gì? Ở đâu? …; màu thanh chuyên mục #1668C1, chữ trắng |
| 7 bài đúng thứ tự | Trầu cau; Xây dựng hạnh phúc gia đình qua những bữa cơm hàng ngày; 10 lời khuyên trong dinh dưỡng; Làm sao để bỏ thuốc lá?; Các món ăn dân dã; Nhạc thiếu nhi; Dân ca. Đoạn tóm tắt chép từ ảnh mẫu, không tự tạo bài viết dài hoặc thêm dữ kiện |
| Lưới từng bài | Đã kiểm tra: nội dung trái, 7 ảnh thật rộng 140px bên phải desktop, height:auto đúng tỷ lệ; mobile xếp dọc; không còn vùng chờ ảnh |
| Neo và cuộn mượt | Có đủ 5 nav link trỏ id tồn tại, mỗi chuyên mục có Về đầu trang trỏ #top. html scroll-behavior:smooth; có tôn trọng prefers-reduced-motion. Đã bấm thật cả 5 link và 5 lần quay về đầu trang ở desktop/mobile, hash và vị trí cuộn đúng |
| Du lịch — quyết định Hà | Giữ neo hoạt động và thông báo ngắn “Chuyên mục Du lịch chưa có nội dung trong đề.” Không thêm article, không tính thành bài thứ tám; không còn chờ hướng dẫn bổ sung |

**Ex08 đã hoàn thiện theo phạm vi Hà chốt**: tự tìm và lưu 7 ảnh thay thế vào BoSung, sao chép sang images với tên tiếng Anh chữ thường. Nguồn, tác giả, giấy phép và URL tải ghi ở ex08/assets.md (public), DuLieuNguon/ex08/BoSung/sources.md và assets.json (local). Không khẳng định khớp tuyệt đối ảnh mẫu.

### Phép thử và giới hạn hiện tại

Chrome headless/Playwright: 1366×900, 768×900, 390×900, 320×900, đã chụp và xem desktop/mobile. Không tràn ngang, không lỗi JavaScript; CSS ngoài nạp được, HTML không CSS inline; tham chiếu tệp CSS tương đối có thật, không dùng CDN/thư viện ngoài hoặc phụ thuộc bài khác. Đã đo thông số nêu trên và thử neo thực tế. Hai PDF nguồn giữ nguyên hash SHA-256.

Ex07 đã nhận ảnh mới và hoàn tất kiểm tra tải ảnh/tỷ lệ, không còn giữ ở trạng thái thiếu ảnh. Ex08 đã được bổ sung ảnh và thử lại theo kết quả dưới đây; được bỏ ignore để commit/push riêng. Không thao tác nộp LMS.

## Hoàn thiện ex08 với tài nguyên tự tìm theo yêu cầu Hà

- Đã kiểm kê repository và bản repository cũ; không có bộ ảnh/ZIP bài 07–08. ZIP local PhysicsSim_KhoDuLieu_ChoCodex.zip không có entry phù hợp tên tài nguyên của đề; không trích xuất hoặc sửa nguồn.
- Đã dùng Commons API để đọc mô tả, tác giả, giấy phép và URL tệp; tải ảnh vào BoSung, kiểm tra Content-Type image/jpeg hoặc image/png, giải mã kích thước và mở từng ảnh để xem nội dung. Chọn 7 ảnh đúng chủ đề. Ứng viên ảnh thiếu nhi mờ bị loại khỏi sản phẩm và được giữ nguyên trong nguồn.
- Tác giả/giấy phép: Eraheem (CC BY-SA 3.0), BigBrotherMouse (CC BY-SA 3.0), juliette.dnl (CC BY 4.0), AIGA (Public domain theo trang nguồn), Christophe95 (CC BY-SA 4.0), ashbrookeMEDIA (CC BY 2.0), Chrisvomberg (CC BY-SA 3.0). URL nguồn và tải trực tiếp ghi trong ex08/assets.md; trang có mục ghi công mở rộng bằng details/summary.
- Ảnh minh họa theo chủ đề: ảnh trầu/cau theo văn hóa Nam Á; ảnh gia đình tại Lào; ảnh thiếu nhi là dàn hợp xướng Watoto. Không nhận là nhân vật/địa điểm Việt Nam hoặc ảnh đúng bài hát. Ảnh dân ca là biểu diễn Quan họ. Không khẳng định trùng ảnh gốc của đề.
- Không chỉnh nội dung tệp; dùng bản thumbnail do Wikimedia cung cấp và sao chép nguyên byte từ BoSung sang images. SHA-256 nguồn/bản sao của cả 7 ảnh khớp. Không ảnh nào tải từ website bên ngoài khi chạy trang; liên kết ngoài chỉ dành cho nguồn và giấy phép.
- Đã kiểm tra Chrome 1366×900, 768×900, 390×900, 320×900: tất cả 7 ảnh tải được, rộng đúng 140px, tỷ lệ hiển thị khớp tỷ lệ gốc; đủ 7 article và đúng thứ tự tiêu đề. Sidebar 210px desktop; menu 5 neo; 5 link về đầu trang; cuộn mượt. Đã bấm mọi neo và link về đầu trang ở cả bốn kích thước. Ghi công mở/đóng được, nội dung không tràn ngang kể cả khi mở. Đã xem ảnh chụp desktop/mobile, không lỗi JavaScript hoặc CSS inline.
- Hai PDF gốc giữ nguyên hash. Không sửa ex01–ex06, ex09–ex11 hoặc BTTH01. Mục lục công khai đã bổ sung link ex07 khi sản phẩm được đưa vào đợt đồng bộ hiện tại.

### Lịch sử tìm ảnh ex07 — đã được giải quyết bằng nguồn mới

Trước khi Hà bổ sung, ứng viên Flickr https://www.flickr.com/photos/21158869@N06/5234049409 ghi All rights reserved / license:0 nên không sử dụng. Kết quả này không phải trạng thái tài nguyên mới. Không tải hoặc thay đổi ảnh Flickr đó.

## Hoàn thiện ex07 sau kiểm kê tài nguyên mới

- Kiểm kê mới toàn bộ tệp đệ quy (không lọc tên hoặc định dạng): H:\HocTap\NhiemVuHeThong\Cac_Bai_Tap\cse122-2551271144\DuLieuNguon\ex07\BoSung có double-rich.jpg, README.md, resource-search.md; không có tệp ảnh khác trong các thư mục con.
- Đã mở double-rich.jpg để xem: hai sản phẩm Double Rich màu đỏ, có chai dầu gội. Xác minh chữ ký JPEG, kích thước 400×400, 16.592 byte. Giữ nguyên bản nguồn; bản sao ex07/images/double-rich.jpg có cùng SHA-256 trước/sau.
- Ảnh do Hà cung cấp và yêu cầu sử dụng để hoàn thiện/commit/push. Không có URL tác giả/giấy phép mở đi kèm nên không tự gán giấy phép CC; hồ sơ nguồn ở ex07/assets.md. Không tuyên bố trùng tuyệt đối ảnh gốc PDF.
- Thay đúng vùng chờ bằng img có alt; xóa CSS chỉ dành cho vùng chờ. Giữ toàn bộ văn bản theo đề, cấu trúc HTML/CSS ngoài và Grid 1fr 1px 1fr; bỏ ignore riêng sản phẩm ex07, tiếp tục ignore DuLieuNguon.
- Chrome/Playwright tại 1366×900, 768×900, 390×900, 320×900: ảnh local tải được, đúng tỷ lệ vuông; float:right, cạnh trên/phải ảnh trùng cạnh trên/phải cột trái; khung desktop 860px, Grid đo 381.5px / 1px / 381.5px. Mobile chuyển một cột; không tràn ngang hoặc lỗi JavaScript. Đã xem ảnh chụp desktop/mobile.
- Đã đối chiếu h1 và dải phụ, màu #C8102E/#FBE3E8, padding 14px/7px, chữ trắng/đỏ và font-weight:700. Đủ ba mục và nội dung 200ml/400ml, điều kiện đối tượng, thời hạn 15/06/2005 → 17h ngày 12/08/2005, trước 31/07/2005 theo dấu bưu điện. Không thay ngày tháng bằng dữ liệu mới.
- Mục lục có link ex07, mọi link local tồn tại. Chỉ commit sản phẩm ex07 và tài liệu quản lý; không đưa PDF đề, CV hoặc BoSung gốc lên Git, không sửa mã các bài khác, không thao tác nộp LMS.
- Hiện không còn tài nguyên bắt buộc đang thiếu cho ex07. Các bài ex04–ex11 đã có sản phẩm hoàn thiện theo phạm vi đã chốt; ex01–ex03 giữ nguyên và đã được Hà xác nhận nộp lại trước đó.

## Rà soát cuối Orbit Academy, học vấn, ảnh Hạ Long và ex07

### Orbit Academy trong ex09

- Đã truy xuất metadata và đọc toàn bộ README công khai tại https://github.com/Noname000-Zero/oop-universe ngày 28/11/2026. Đúng tên Orbit Academy; repository không có homepage hosting.
- Bổ sung một bullet thứ sáu vào cùng mục dự án trên trang CV: Website học lập trình hướng đối tượng C++ bằng tiếng Việt, hỗ trợ soạn thảo và chạy thử mã qua GCC. Chỉ chạy local, chưa triển khai hosting công khai. Link trỏ đúng repository oop-universe. Không đổi mô tả năm dự án cũ hoặc ngôn ngữ/khả năng của Hà.
- README nêu Node.js/GCC, backend bind loopback, không phải sandbox cách ly; ghi kết quả tự báo cáo 15/24 ca kiểm thử đạt, còn lỗi chạy EXE trên Windows. Đợt này chỉ kiểm chứng mô tả từ README, không chạy lại ứng dụng hoặc kiểm thử GCC của Orbit Academy. Không tuyên bố toàn bộ runner đã đạt hoặc website đã deploy.
- Giữ avatar CSS, năm chip và bố cục một trang 860px, cột trái 280px. Đã kiểm tra Chrome 1366×900, 768×900, 390×900, 320×900, đúng sáu dự án/URL, không tràn ngang. Đã xem screenshot desktop/mobile.

### Mốc học vấn từ CV nguồn

- Đã mở đọc lại đủ trang CV_Nguyen_Bac_Ha.pdf trong DuLieuNguon/ex09/BoSung. Phần học vấn chỉ ghi Đại học Thủy Lợi, CNTT/An ninh mạng, Sinh viên năm 2; không có năm nhập học, năm tốt nghiệp hay khoảng thời gian học.
- Mốc Khoảng 09/2026 – nay thuộc dự án nghiên cứu khoa học, không phải học vấn. Không dùng mốc dự án, mã số sinh viên hoặc năm học hiện tại để suy ra năm nhập học.
- Vì CV trước đây được xác nhận chưa cập nhật, không tự chuyển Sinh viên năm 2 thành khẳng định mới về thời điểm hiện tại. Giữ nguyên phần học vấn đã duyệt trong sản phẩm; không thêm ngày/năm thiếu căn cứ. CV gốc và bản duyệt vẫn ngoài Git.

### Tối ưu ảnh Hạ Long ex11

- Chỉ thay ex11/images/1-vinh-ha-long.jpg: từ 6.040.369 byte / 3000×2001 thành JPEG 104.307 byte / 900×600, chất lượng 82; giảm 98,27% dung lượng file hiện hành. Không cắt nội dung ảnh trong bước tối ưu; CSS gallery giữ nguyên.
- Bản nguồn DuLieuNguon/ex11/BoSung/Vinh-Ha-Long-1.jpg giữ nguyên, hash SHA-256 trước/sau khớp. Không tối ưu lại hoặc thay các ảnh khác. Giới hạn: đây là nén JPEG có mất mát, không phải sao chép nguyên byte; bản 6 MB vẫn giữ local và trong lịch sử Git trước đó. Không tuyên bố đã làm nhỏ toàn bộ lịch sử repository.
- Chrome ở bốn viewport nêu trên: cả sáu ảnh tải được, vẫn cao đúng 170px với object-fit:cover; ảnh Hạ Long có naturalWidth 900px, đủ hơn 2× chiều rộng ô gallery ở các kích thước thử. Đã xem ảnh tối ưu độc lập và ảnh trong gallery, không thấy tràn ngang. Giữ đúng thứ tự và chú thích sáu danh thắng.

### Đối chiếu riêng ex07 đủ ba trang PDF

| Trang PDF | Đối chiếu bản hiện có | Kết quả |
| --- | --- | --- |
| Trang 1 — tiêu đề, trọng tâm kỹ thuật, ảnh mẫu | Header + dải phụ, Grid 1fr 1px 1fr, ảnh Float phải; ảnh Double Rich do Hà cung cấp đúng thương hiệu | Qua kiểm tra kỹ thuật; không khẳng định trùng ảnh mẫu |
| Trang 2 — nội dung và bảng thông số | Khung 860px trắng/shadow, header #C8102E chữ trắng/padding14px, dải phụ #FBE3E8 chữ đỏ/700/padding7px; đủ 3 mục, 200ml/400ml, điều kiện đối tượng và ba mốc 2005 đúng văn bản | Qua đối chiếu |
| Trang 3 — quy chuẩn LMS | ex07/index.html, css/style.css, images/double-rich.jpg; tên sản phẩm tiếng Anh chữ thường; CSS ngoài, đường dẫn tương đối, không CSS inline | Đúng cấu trúc hiện hành |

- Đã đọc lại văn bản và xem ảnh render của cả ba trang. Ảnh mẫu trang 1 có vị trí cột khác phần mô tả; giữ theo đặc tả cột và Grid được nêu rõ ở trang 1–2, không dựng lại trang.
- Kiểm tra lại Chrome 1366×900, 768×900, 390×900, 320×900: khung desktop 860px, Grid 381.5px / 1px / 381.5px; ảnh 400×400 tải được, hiển thị đúng tỷ lệ, float:right và đúng cạnh trên/phải cột trái. Mobile chuyển một cột, không tràn ngang. Đã xem giao diện và xác minh nội dung/màu/thời hạn; không phát hiện lỗi mới cần sửa mã ex07.

Chỉ sửa nội dung ex09 để thêm Orbit Academy, tối ưu một ảnh ex11 và cập nhật hồ sơ hỗ trợ/VERIFICATION. Không thay mã hay nội dung các bài khác; không sửa dữ liệu nguồn và không thao tác nộp LMS. Kết quả trình duyệt thuộc Chrome ở các viewport đã nêu; không thay cho chấm bài LMS hoặc kiểm thử đa trình duyệt.


## Sáu bài mới: ex17, ex25, ex21, ex26, ex14, ex22 — 05/12/2026

### Phạm vi, tài liệu và cách đối chiếu

Đã kiểm tra repository/remote/nhánh main và trạng thái sạch trước khi tạo sản phẩm; đọc quy tắc hiện hành phiên bản 2.4 tại H:/QuyTac - NguyenBacHa/01_QUY_TAC_GOC.md và quy định trong DuLieuNguon/Chung/README.md. Thực hiện theo thứ tự Hà giao, không sửa mã các bài cũ hoặc BTTH01.

Đã đọc đủ 18 trang của sáu PDF: ex17 3 trang (nội dung sách 128–129 + quy chuẩn); ex25 4 trang (185–187 + quy chuẩn); ex21 2 trang (157 + quy chuẩn); ex26 4 trang (192–194 + quy chuẩn); ex14 3 trang (104–105 + quy chuẩn); ex22 2 trang (164 + quy chuẩn). Tất cả trang được render; đã xem ảnh mẫu và đọc văn bản/trang quy chuẩn. Ưu tiên exNN/index.html, css/style.css và js/script.js hoặc images/ theo quy chuẩn cuối, thay đường dẫn baiNN.html và Anh/BaiNN cũ.

PDF ex21 dừng sau mô tả banner/menu; PDF ex22 dừng giữa câu về nút gạt. Hà đã xác nhận **chốt theo phần đề và ảnh mẫu hiện có**. Không đánh dấu đã đọc các phần không xuất hiện trong tệp. ex22 đủ tài nguyên trong phạm vi này; ex21 vẫn thiếu 4 ảnh và chỉ giữ local.

### Đối chiếu ex17 — hoàn thiện, đã kiểm tra

| Yêu cầu PDF | Sản phẩm và phép kiểm tra | Kết quả |
| --- | --- | --- |
| Form 4 trường: tên ít nhất 2 ký tự, email, mật khẩu ít nhất 6, xác nhận khớp và không rỗng | JavaScript kiểm tra từng điều kiện; tên trim khoảng trắng, email dùng biểu thức chính quy, mật khẩu không tự trim | Qua thử rỗng/ngắn/sai và đúng |
| Kiểm tra submit và input; thông báo từng trường | Mỗi input có thông báo liên kết aria-describedby; đổi mật khẩu kiểm tra lại xác nhận để tránh trạng thái đúng cũ | Qua thao tác thực tế |
| Viền lỗi 2px #dc2626, nền #fef2f2, ✗ lý do; đúng 2px #16a34a, nền trắng, ✓ Hợp lệ | Đối chiếu CSS và màu computed khi nhập; thông báo cụ thể | Qua kiểm tra |
| Khung 560px, viền #fed7aa, radius12, nền trắng trên #fff7ed; nút #c2410c trắng radius8 rộng100% | Đo form desktop 560px, co theo mobile; đối chiếu stylesheet và giao diện | Qua kiểm tra |
| Cấu trúc LMS | index.html + css/style.css + js/script.js; không inline CSS/JS | Đúng |

Thử email abc@, abc@domain, a@@b.vn, a b@c.vn; thử tên 1 ký tự và mật khẩu 5 ký tự, xác nhận cũ sau đổi mật khẩu; chặn gửi sai, hiển thị đúng sau sửa. Thành công chỉ thông báo dữ liệu hợp lệ trong bản thực hành; không tạo tài khoản hoặc gửi máy chủ, không lưu mật khẩu.

### Đối chiếu ex25 — hoàn thiện, đã kiểm tra

| Yêu cầu PDF | Sản phẩm và phép kiểm tra | Kết quả |
| --- | --- | --- |
| Bootstrap 5.3 thật, navbar-expand-lg/navbar-dark/bg-primary; brand CSE.TLU Travel, ms-auto, 3 liên kết | Bản 5.3.3 chính thức; đúng lớp, Trang chủ active; nút toggler điều khiển collapse bằng data-bs-* | Qua kiểm tra menu mở/đóng mobile |
| Hero container py-4; p-4 mb-4 bg-white rounded-3 shadow-sm; h1 display-6 fw-bold và mô tả | Đúng nội dung và lớp theo phần đặc tả trang187 | Qua đối chiếu |
| row g-4, 3 col-md-4, card h-100 shadow-sm | Đo 3 cột cùng hàng tại 1366 và 768; một cột tại390/320 | Qua kiểm tra breakpoint |
| Hạ Long, Bản Giốc, Fansipan đúng thứ tự, mô tả và nút Xem thêm; ảnh180px cover | 3 ảnh local độc lập, tải thành công; cả ba nút mở modal chứa lại nội dung/ảnh tương ứng, đóng được | Qua kiểm tra |
| Footer bg-dark text-white text-center py-3, © 2026 CSE.TLU - Bootstrap 5 | Đúng văn bản và lớp | Qua đối chiếu |
| CSS ngoài, ảnh local tương đối | style.css nạp Bootstrap local; images riêng, script ngoài | Đúng |

Khác biệt nguồn: ảnh mẫu trang186 có mục Tour, nút hero và footer khác đặc tả. Ưu tiên danh sách **3** mục, hero và footer nêu rõ ở trang187; không tự thêm tour hoặc thông tin liên hệ. Liên hệ là neo tới footer, không giả có dữ liệu liên hệ/đặt tour. Hộp Xem thêm chỉ trình bày lại dữ liệu đề, không thêm bài viết du lịch.

### Đối chiếu ex21 — bản nháp local, chưa hoàn thành

| Yêu cầu hiện có | Sản phẩm và phép kiểm tra | Trạng thái |
| --- | --- | --- |
| Bốn vùng CSS Grid Areas banner/menu/main/qc, banner toàn hàng | grid-template-areas: "banner banner banner" "menu main qc"; menu200px; không dùng frameset/frame | Đã kiểm tra layout |
| Banner #c62828, logo và nền ảnh; menu đỏ đậm, 4 liên kết | Có nền màu và menu/neo tới bốn mục; chưa có logo/ảnh nền | Thiếu 2 ảnh |
| Hai ảnh quảng cáo Qcao01.gif/Qcao02.gif | Hai vùng chờ có nhãn rõ, không gắn URL ảnh lỗi hoặc báo đã đủ | Thiếu 2 ảnh |
| Nội dung chính theo phần nhìn được của mẫu | Tiêu đề HTML, dải phụ và khung chào mừng; chuyên mục chưa có nội dung ghi thông báo ngắn | Đúng phạm vi Hà chốt, chưa tự viết bài học |
| Desktop/mobile và đường dẫn | Đã thử bố cục4 kích thước, neo đúng id; mobile chuyển một cột, không tràn ngang | Chỉ xác minh phần đã có |

Cần đúng **4 tệp** tại H:/HocTap/NhiemVuHeThong/Cac_Bai_Tap/cse122-2551271144/DuLieuNguon/ex21/BoSung: logo (LogoTT.gif), nền banner (Nen_banner.jpg), quảng cáo thứ nhất (Qcao01.gif), quảng cáo thứ hai (Qcao02.gif). README tại đó ghi nội dung, tên đề nghị và định dạng. Không tìm thấy ảnh gốc phù hợp trong nguồn local đã kiểm kê; mẫu PDF chứa vùng ảnh lỗi. ex21/ được ignore riêng, không đưa bản nháp/vùng chờ lên GitHub.

### Đối chiếu ex26 — hoàn thiện, đã kiểm tra

| Yêu cầu PDF | Sản phẩm và phép kiểm tra | Kết quả |
| --- | --- | --- |
| Bootstrap card giữa trang max720, header xanh lá trắng fw-bold fs-5 | Đúng lớp, tiêu đề và đo720px desktop | Qua kiểm tra |
| form.row.g-3, hai hàng col-md-6 tên/mã SV rồi email/lớp | Đúng vị trí, label-for-id; email type=email; placeholder Nguyễn Văn A, 2251172001, sv@tlu.edu.vn | Qua đối chiếu |
| Select đúng4 lớp và3 radio inline | 64KTPM1,64KTPM2,64CNTT1,64HTTT1; HTML5 / CSS3 mặc định, JavaScript, Bootstrap5 | Qua thao tác lựa chọn |
| Textarea3 dòng, mục tiêu; checkbox cam kết; reset/submit căn phải | Đúng nội dung, rows=3, type và Bootstrap classes | Qua kiểm tra/reset |
| Kiểm tra bắt buộc, alert-success xác nhận | Tên/mã SV/email/lớp/cam kết bắt buộc; tên/mã toàn khoảng trắng bị chặn; mục tiêu tùy chọn; thông báo textContent chứa lựa chọn thật | Qua ca sai/đúng |
| CSS/JS ngoài theo LMS | index.html, css/style.css, js/script.js; Bootstrap CSS local kèm MIT | Đúng |

Ảnh mẫu trang193 có thêm điện thoại/trình độ, lớp khác và thương hiệu khác. Bám đặc tả trang192/194 thay vì sao chép các trường mâu thuẫn trong mẫu. Không tự thêm ràng buộc số chữ số mã SV. Nhập lại xóa dữ liệu/trạng thái lỗi và trả radio/select về mặc định; sửa dữ liệu sau thành công ẩn thông báo cũ. Thông báo ghi rõ chưa gửi đăng ký tới máy chủ.

### Đối chiếu ex14 — hoàn thiện, đã kiểm tra

| Yêu cầu PDF | Sản phẩm và phép kiểm tra | Kết quả |
| --- | --- | --- |
| 6 kỳ quan, đủ mô tả và thứ tự 1–6 | Mảng đối tượng JS kết xuất6 article: Hạ Long, Sơn Đoòng, Bản Giốc, Fansipan, ĐBSCL, Phong Nha | Qua đối chiếu văn bản/ảnh |
| Header #2e7d32, chữ #ffeb3b giữa, padding18 | Đúng CSS và giao diện | Qua kiểm tra |
| Dẫn nhập nghiêng #1b5e20, viền dưới #e0e6df, padding14px24px | Đúng CSS/nội dung mẫu | Qua kiểm tra |
| Grid3 cột ×2 hàng, gap18, padding20px24px | Đúng desktop; bổ sung2/1 cột ở màn hình hẹp | Qua đo và xem giao diện |
| Article border1px #e0e6df radius8; ảnh150px cover border-bottom3px #2e7d32 | Đủ6 ảnh thật tải local, đo đúng150px | Qua kiểm tra |
| Cấu trúc LMS và tài nguyên độc lập | index.html + css/style.css + js/script.js + images riêng; không phụ thuộc ex11 khi chạy | Đúng |

Ảnh ex14 và ex25 tận dụng bộ ảnh đã có, giữ nguyên nguồn và bản sản phẩm bài cũ; không khẳng định trùng tuyệt đối ảnh mẫu PDF. Ghi công ảnh Phong Nha của Tonguc Ozluk / Commons / CC BY-SA4.0 ở giao diện và ex14/assets.md. Mô tả địa danh/độ cao giữ văn bản đề, không tự sửa thành dữ liệu mới chưa được giao.

### Đối chiếu ex22 — hoàn thiện theo phạm vi Hà chốt, đã kiểm tra

| Yêu cầu hiện có | Sản phẩm và phép kiểm tra | Kết quả |
| --- | --- | --- |
| 5 biến :root chế độ sáng | --nen #ffffff, --chu #0f172a, --the #f1f5f9, --vien #e2e8f0, --nhan #2563eb | Khớp đề |
| body.toi ghi đè chế độ tối | #0f172a, #e2e8f0, #1e293b, #334155, #60a5fa tương ứng | Khớp đề, đo màu sau chuyển |
| Tiêu đề trái, nút gạt phải64×32, chấm trắng trượt | Nút button role=switch aria-checked, con trỏ trắng24px, di chuyển32px | Qua kích thước/click/Space/Enter |
| JS bật tắt class, chuyển màu mượt và nội dung mẫu | Ba khối nội dung, trạng thái sáng/tối đồng bộ; transition .3s, tôn trọng reduced-motion | Qua kiểm tra hai chế độ |
| Cấu trúc LMS, không ảnh ngoài | index.html + css/style.css + js/script.js | Đúng |

Không thêm yêu cầu lưu chế độ hoặc suy đoán phần mô tả thiếu. Phạm vi nghiệm thu chỉ gồm phần đề/ảnh mẫu hiện có theo xác nhận của Hà.

### Bằng chứng kiểm tra và giới hạn chung

- Chrome thật qua Playwright ở 1366×900,768×900,390×900,320×900: **24 ca bố cục** cho sáu bài, không tràn ngang hoặc pageerror; mọi img có src trong sản phẩm đều tải được. Đã xem ảnh chụp desktop/mobile, gồm trạng thái tối ex22. ex21 chưa có ảnh thật vẫn là nháp, không tính thành bài hoàn thiện.
- Đã thử các tương tác mô tả trên, không chỉ chụp trang. Không dùng thư viện giả Bootstrap. ex25/ex26 dùng Bootstrap5.3.3 phân phối chính thức và giữ LICENSE MIT; nguồn/phiên bản ghi trong dependencies.md. Mục tiêu chương nêu CDN, nhưng theo yêu cầu Hà dùng đường dẫn tương đối và có đủ mã local, thư viện được lưu cùng bài; style.css import CSS cùng thư mục, JS dùng tệp local. Đây là lựa chọn triển khai có chủ đích.
- Kiểm tra JavaScript syntax, tài nguyên/neo tương đối, hash sáu PDF nguồn và bản sao ảnh trước commit; không đưa node_modules, công cụ tạm, PDF đề, CV hoặc BoSung nguồn vào Git. Công cụ kiểm tra/screenshot đặt tại C:/Windows/Temp/cse122-tools, không trộn vào sản phẩm.
- Năm bài hoàn thiện trong đợt này: **ex17,ex25,ex26,ex14,ex22**. Chỉ commit/push năm sản phẩm này và tài liệu quản lý; ex21 giữ local. Không sửa sản phẩm cũ, không thao tác LMS, không báo đã được chấm đạt. Kết quả kiểm tra giới hạn ở Chrome và các viewport nêu trên, chưa kiểm thử đa trình duyệt.


## Hoàn thiện ex21 bằng tài nguyên tự tạo theo Hà chấp thuận

Kết luận hiện hành: **ex21 hoàn thiện và qua kiểm tra trong phạm vi đề + ảnh mẫu được Hà chốt**. Kết luận này thay trạng thái nháp/thiếu 4 ảnh trong phần kiểm tra sáu bài trước. Không còn yêu cầu Hà tìm ảnh theo các tên nguồn không xác định được.

### Căn cứ và tài nguyên thay thế

Đã mở lại cả hai trang PDF ex21: trang nội dung sách157 và trang quy chuẩn. Đề không xác định được ảnh gốc: mẫu hiện ảnh lỗi với chữ thay thế Logo, Quảng cáo1, Quảng cáo2; tệp nền chỉ nêu tên Nen_banner.jpg, không mô tả chủ đề. Chữ Trung Tâm Tin học – ĐH KHTN nằm trong bài HTML, không đủ để nhận logo của đơn vị đó. Kiểm kê lại repository không có ZIP/bộ ảnh gốc; ZIP PhysicsSim lân cận không có tài nguyên ảnh phù hợp. Giữ nguyên PDF và tài nguyên nguồn.

Hà đã cho phép dùng bốn tài nguyên tự tạo. Không khẳng định khớp tuyệt đối ảnh mẫu, không nhận là ảnh gốc hoặc logo của trường/đơn vị thật.

| Tệp thật trong ex21/images | Nội dung và cách dùng | Kết quả |
| --- | --- | --- |
| code-logo.svg | Dấu ngoặc mã và dấu gạch chéo trung tính, SVG64×64, img cạnh tiêu đề | Đã mở/hiển thị đúng |
| banner-background.svg | Họa tiết mã trắng mờ7%, nền SVG trong suốt; background-image từ ../images/ trên nền CSS #C62828 | Đã tải/render đúng, tiêu đề trắng dễ đọc |
| html-css-banner.svg | Banner minh họa Thực hành HTML & CSS, SVG320×320, cột phải | Đã mở/hiển thị đúng |
| javascript-banner.svg | Banner minh họa Luyện tập JavaScript, SVG320×320, dưới banner HTML/CSS | Đã mở/hiển thị đúng |

SVG được Codex tạo trực tiếp bằng mã vector theo yêu cầu Hà, không dùng ảnh/logo bên thứ ba. Tệp XML/SVG thật, đúng đuôi .svg, không script, font hoặc tài nguyên tải ngoài. Không thêm thương hiệu, ưu đãi, liên kết dịch vụ hoặc quảng cáo giả; hai banner chỉ là hình minh họa học tập, không có liên kết. Hồ sơ chi tiết: ex21/assets.md.

### Đối chiếu và kiểm tra thực tế

- Giữ CSS Grid Areas desktop: "banner banner banner" / "menu main qc", menu200px; banner kéo dài toàn hàng, đỏ #C62828 và chữ trắng; menu gradient #C62828 → #8E0000. Không frameset/frame.
- Giữ nguyên nội dung bài, tiêu đề, menu và phần mẫu đã triển khai. Ba chuyên mục không có nội dung trong đề tiếp tục thông báo ngắn đúng phạm vi chốt, không tự viết bài học hoặc coi đó là dữ liệu được cung cấp.
- Chrome/Playwright tại1366×900,768×900,390×900,320×900: logo và hai banner img tải thành công, background SVG decode thành công; không tràn ngang hoặc lỗi trang/tài nguyên. Ở mobile chuyển grid một cột; hai banner cạnh nhau không méo tỷ lệ.
- Thử click đủ4 neo #html, #javascript, #objects, #css ở mỗi viewport: fragment đúng, đích tồn tại/hiện được. Mở ex21 từ mục lục gốc hoạt động. Đã xem screenshot desktop1366 và mobile390/320, cùng bản xem bốn SVG; không còn vùng chờ ảnh.
- Toàn bộ tài nguyên được gọi bằng đường dẫn tương đối; Chrome chỉ yêu cầu file local, không hotlink. index.html dùng css/style.css, ảnh trong images riêng. Không inline CSS/JS trong HTML; SVG dùng thuộc tính đồ họa của chính tệp vector.
- Bỏ ignore riêng /ex21/, cập nhật mục lục và README nhận tài nguyên để không tiếp tục báo thiếu ảnh. Chỉ commit sản phẩm ex21 và hồ sơ quản lý liên quan; không sửa mã bài khác, không đưa PDF/CV/BoSung gốc lên Git.

Giới hạn: tài nguyên là bản thay thế được Hà duyệt, không phải phục dựng ảnh gốc. Đề chỉ có phần mô tả/ảnh mẫu hiện có; chưa kiểm thử đa trình duyệt hoặc được LMS chấm. Không thao tác nộp LMS. Bộ kiểm tra/screenshot nằm trong C:/Windows/Temp/cse122-tools, không commit công cụ tạm.


## Ex13, ex30, ex18, ex16, ex19, ex20 — 05/12/2026

Kết quả hiện hành: **ex13, ex30, ex16, ex20 hoàn thiện và qua kiểm tra; ex18, ex19 là nháp local còn thiếu ảnh**. Không coi vùng chờ là bài hoàn thành. Không sửa sản phẩm cũ hoặc BTTH01; không nộp LMS.

### Kiểm kê và nguồn đối chiếu

- Bắt đầu từ main sạch, đúng remote Noname000-Zero/cse122-2551271144. Đã đọc lại quy tắc hiện hành2.4 và DuLieuNguon/Chung/README.md. Chưa có sản phẩm sáu bài này trước đợt triển khai.
- Đọc đủ16 trang và render tất cả trang PDF, gồm quy chuẩn cuối: ex13 2 trang (sách99 + LMS), ex30 4 (217–219 + LMS), ex18 3 (138–139 + LMS), ex16 3 (119–120 + LMS), ex19 2 (145 + LMS), ex20 2 (150 + LMS). Đã mở xem ảnh mẫu của cả sáu bài; không suy nội dung từ số bài.
- ex30 trang217 còn đuôi ví dụ phân trang của bài trước: không đưa thành yêu cầu ex30. Ảnh mẫu ex30 khác phần đặc tả ở tiêu đề, menu, nút và phần trăm; ưu tiên nội dung nêu rõ ở trang218–219.
- ex13 dừng sau mô tả khung/GIF rồi sang LMS; lời chào chỉ thể hiện trong mẫu. ex19 dừng giữa câu mô tả đoạn1; hai đoạn vẫn đọc được trong ảnh mẫu, đã chép từ mẫu và ghi rõ căn cứ. Không khẳng định đã đọc phần không có trong PDF.
- Kiểm kê toàn bộ tài nguyên local: chưa có bộ11 GIF, ảnh điên điển hoặc đồi cát Mũi Né. Ảnh mẫu tương ứng bị lỗi tải, không dùng ảnh lỗi làm sản phẩm. ex20 đã có ảnh hoa hồng thật phù hợp trong ex05, đã mở và sao chép độc lập. Mọi PDF và ảnh nguồn cũ giữ nguyên, hash PDF trước/sau khớp.

### Ex13 — đồng hồ GIF, hoàn thiện theo phạm vi hiện có và phương án Hà duyệt

Hà đã xác nhận **đồng ý tự tạo bộ GIF LED**. Trạng thái nháp/thiếu GIF ghi lúc kiểm kê ban đầu được thay bằng kết quả đã đủ tài nguyên hiện tại. Không còn yêu cầu Hà tìm bộ ảnh chưa xác định từ mẫu.

| Tiêu chí | Đối chiếu sản phẩm | Kết quả |
| --- | --- | --- |
| Nền đen, hh:mm:ss gồm6 chữ số và2 dấu hai chấm | Sáu img chữ số và2 img colon.gif trong khung #000; có aria-label thời gian đồng bộ | Qua kiểm tra |
| GIF00–09, chữ số ánh xạ Math.floor(n/10) và n%10 | Đúng10 tệp GIF89a64×100; mở/giải mã đủ10 trên Chrome; đã xem cả10 hình chữ số | Qua kiểm tra |
| Hai chấm nhấp nháy | colon.gif24×100,2frame, mỗi frame0.5giây, lặp vô hạn; chụp thực tế ghi nhận2 trạng thái khác nhau | Hoạt động thật |
| setInterval1000, hiển thị ngay khi mở | update() chạy trước tạo interval; luôn lấy new Date thay vì tự cộng giây | Qua kiểm tra |
| Không phát sinh nhiều interval | start() có guard, stop() dọn timer; pagehide dừng/pageshow khởi động lại; tải lại script không tạo interval thứ hai | Đo được1 timer chạy,0 khi stop |
| Chuyển phút/giờ/ngày | Thử09:59:58→10:00:00,10:03:59→10:04:00,11:59:59→12:00:00,17:59:59→18:00:00,23:59:59→00:00:00 bằng đồng hồ giả trong trình duyệt | Đúng từng chữ số/thời gian |
| Lời chào theo giờ | Mẫu thể hiện Chào buổi sáng; lựa chọn triển khai: trước12 sáng,12–17 chiều,18–23 tối | Đã thử các ranh giới; ngưỡng là lựa chọn triển khai, không nhận là đặc tả bị thiếu |
| Cấu trúc LMS | index.html, css/style.css, js/script.js, images/; dấu hai chấm đổi tên tiếng Anh colon.gif thay haicham.gif cũ | Đúng đường dẫn tương đối |

GIF LED đỏ#FF3B30 trên nền đen, thanh tắt#220908, do Codex tạo bằng mã vector vị trí/raster hóa thành ảnh GIF thật, không dùng ảnh bên thứ ba hoặc đổi đuôi giả. Màu/nét gốc không xác định từ PDF; không khẳng định khớp tuyệt đối mẫu. Nguồn và phương án tự tạo tại ex13/assets.md. Giới hạn: không xác minh các yêu cầu nằm ngoài tệp PDF được cung cấp; chưa thử đa trình duyệt.

### Ex30 — Admin Dashboard, hoàn thiện và đã kiểm tra

| Tiêu chí trang218–219 | Sản phẩm/kiểm tra | Kết quả |
| --- | --- | --- |
| Bootstrap5.3, container-fluid > row min-vh-100, sidebar230px và main.col.p-4 | Bootstrap5.3.3 CSS thật lưu local; desktop đo sidebar230px, main co giãn; mobile sidebar lên trên | Qua kiểm tra |
| aside.bg-dark.text-white.p-3; h5.fw-bold.border-bottom.pb-2 | Đúng lớp và chữ CSE.TLU Admin | Qua đối chiếu |
| ul.nav.flex-column.gap-1,4 mục Tổng quan/Sinh viên/Bài tập/Báo cáo | Đúng tên/lớp; click tới mục có nội dung, cập nhật active/aria-current, không link chết | Qua thao tác cả4 mục |
| h3.fw-bold.mb-0 Bảng điều khiển học phần Web; nút + Thêm bài tập btn-primary btn-sm | Đúng tiêu đề/nút; mở dialog thêm tên bài minh họa, kiểm tra rỗng/khoảng trắng; thêm text an toàn; Hủy/Escape hoạt động | Qua kiểm tra |
| row.g-3.mb-4,4 cột col-md-3, số128/96/32/7.8 với màu primary/success/warning/danger | Đúng số/lớp màu theo đặc tả; chỉ dùng số liệu được cho, không tự tạo danh sách sinh viên | Qua đối chiếu |
| Progress80/75/25/78%, các màu tương ứng | Đo chiều rộng thanh và aria-valuenow khớp; width nằm trong CSS ngoài | Qua kiểm tra |
| card.shadow-sm Tiến độ theo chương; list-group-flush và4 dòng justify-content-between | Đủ Chương1:HTML5 Cơ bản—Hoàn thành100%; Chương2:JavaScript DOM—Đang học85%; Chương3:CSS3 Hiện đại—Đang học70%; Chương4:Bootstrap5—Mới mở50%; đúng badge success/primary/info/warning | Qua đối chiếu |
| Cấu trúc LMS và tài nguyên | index.html + css/style.css; thêm js/script.js phục vụ tương tác Hà yêu cầu, Bootstrap CSS và LICENSE MIT local | Độc lập, không cần backend |

Số liệu là **demo theo đề**, được ghi trên giao diện. Thêm bài chỉ tồn tại trong phiên thực hành, không tạo trên LMS và không tự thay các số thống kê mẫu thành dữ liệu dịch vụ thật. Sidebar mở tóm tắt số liệu được cho/danh sách bài demo; không dựng danh tính sinh viên. Hộp thoại và các phần tóm tắt là lựa chọn triển khai để điều khiển có tác dụng; không nhận đây là yêu cầu chức năng chi tiết của PDF. Không thêm nút Xuất báo cáo/3 bài mới từ ảnh mẫu vì phần đặc tả yêu cầu nút + Thêm bài tập. Không kết nối máy chủ hoặc lưu sau tải lại.

### Ex18 — bố cục/nội dung đã làm, chưa hoàn thành vì thiếu1 ảnh

| Tiêu chí | Đối chiếu nháp local | Trạng thái |
| --- | --- | --- |
| h1 + span,30px cam#E65100; dòng2 .6em/400/display:block | Đúng hai dòng Bông điên điển / Món ngon mùa nước nổi | Đã kiểm tra |
| Grid2fr1fr, gap24px | Cột trái2 đoạn nguyên văn theo trang139; phải chờ ảnh | Bố cục đã kiểm tra |
| Chỉ dropcap đoạn đầu, màu cam3rem, dùng first-of-type::first-letter | Chữ M được phóng48px và float; đoạn2 không nhận dropcap | Đã kiểm tra selector và computed style |
| Ảnh Diendien.jpg bo8px | Chưa có ảnh hoa điên điển vàng; chỉ vùng chờ có nhãn, không img lỗi | **Chưa hoàn thành** |
| Aside viền2px#2E7D32, nền#f4fbf4, tiêu đề nghiêng xanh, ul columns2 | Đủ7 mục theo đúng thứ tự/nội dung đề; desktop2 cột, mobile1 cột để đọc | Đã kiểm tra phần có dữ liệu |

Cần1 ảnh đúng hoa điên điển vàng, gợi ý sesbania-flowers.jpg (JPG/PNG/WebP), hướng dẫn tại DuLieuNguon/ex18/BoSung/README.md. Mẫu PDF lỗi ảnh nên không xác định góc chụp gốc; không yêu cầu Hà tìm khớp một ảnh không nhìn thấy. Chưa commit/push ex18.

### Ex16 — To-do List, hoàn thiện và đã kiểm tra

| Tiêu chí | Sản phẩm/kiểm tra | Kết quả |
| --- | --- | --- |
| Khung600px trắng radius12, overflow:hidden, shadow0 14px34px rgba(0,0,0,.1) | Đúng CSS và đo600px desktop; mobile co theo màn hình | Qua kiểm tra |
| Header tím#6d28d9 trắng, padding18px24px, tiêu đề và mô tả | Đúng chữ và màu/bố cục trong mẫu | Qua đối chiếu |
| Form input flex1 + nút Thêm, hỗ trợ Enter, xóa input sau thêm | Thử cả nút và Enter; trim tên, chặn rỗng/toàn khoảng trắng bằng thông báo; giữ focus nhập | Qua kiểm tra |
| Mảng trạng thái, toggle từ dòng hoặc ô vuông | Ba việc ban đầu theo mẫu; click text/checkbox và Space chỉ đổi trạng thái1 lần; checked/class đồng bộ | Qua kiểm tra |
| done: ô tím, chữ gạch ngang xám#9ca3af; li viền1px dashed#ede9fe | Đúng lớp và CSS; cập nhật bộ đếm ngay | Qua kiểm tra |
| Xoá nền#fde2e2 chữ#b91c1c radius6 padding5px12px | Xóa việc đã xong hoặc chưa xong không toggle nhầm; thử xóa toàn bộ | Qua kiểm tra |
| Chân danh sách Còn X việc chưa hoàn thành | Đúng sau thêm, toggle và xóa; danh sách rỗng có thông báo và số0 | Qua kiểm tra |
| Nội dung nhập và lưu sau reload | textContent giữ HTML như văn bản; đề không yêu cầu persistence nên chỉ dùng bộ nhớ phiên, reload trở về3 việc mẫu | Đúng phạm vi |
| Cấu trúc LMS | index.html + css/style.css + js/script.js; không ảnh ngoài | Đúng |

Các việc mẫu lấy từ ảnh PDF (Đọc chương HTML5 cơ bản, Làm bài tập CSS Grid, Quay video OBS nộp bài), không phải khẳng định công việc thực của Hà; việc OBS trong ví dụ không dẫn tới thao tác nộp LMS. Không thực hiện lưu ngoài trình duyệt hoặc backend.

### Ex19 — nội dung/bố cục đã làm, chưa hoàn thành vì thiếu1 ảnh

| Tiêu chí hiện có | Đối chiếu nháp local | Trạng thái |
| --- | --- | --- |
| Grid300px1fr ảnh trái/chữ phải; ảnh radius8 và shadow | Đo cột300px desktop; mobile1 cột; CSS ảnh chuẩn bị sẵn nhưng chưa ảnh thật | Thiếu ảnh |
| Tiêu đề Mũi Né – Huyền bí và quyến rũ,28px#C9A227, text-shadow kép | Đúng chữ, màu, kích thước; CSS có hai lớp bóng | Đã kiểm tra |
| Nội dung border2px dashed#E07B00 radius8,2 đoạn | Phần đặc tả cắt giữa câu; chép hai đoạn đọc được trong ảnh mẫu, không viết thêm bài | Đã kiểm tra phần nguồn đọc được |
| Nhấn địa danh | Phan Thiết và Hòn Rơm in đậm đỏ theo mẫu | Đã đối chiếu |

Cần1 ảnh **đồi cát Mũi Né**, gợi ý mui-ne-sand-dunes.jpg (JPG/PNG/WebP), hướng dẫn tại DuLieuNguon/ex19/BoSung/README.md. Không thay bằng sa mạc bất kỳ. Những thông tin khí hậu/địa danh là văn bản đề, không tự tuyên bố đã cập nhật địa lý thực tế. Chưa commit/push ex19; chưa xác minh yêu cầu không có trong PDF.

### Ex20 —13 hiệu ứng ảnh, hoàn thiện và đã kiểm tra

| Tiêu chí trang150 | Đối chiếu sản phẩm | Kết quả |
| --- | --- | --- |
| Khung giữa nền#1c2226 radius12, hoa hồng và Special For You nghiêng ánh kim | Ảnh local rose.jpg; chữ linear-gradient + background-clip:text | Đúng kỹ thuật, đã xem desktop/mobile |
| Đủ13 nút đúng thứ tự, mặc định Gray grayscale(1), active#0d6efd | Gray,Xray,Invert,FlipH,FlipV,Glow,Shadow,Bold Shadow,DropShadow,Blur,Wave,Mask,Alpha; mỗi lần chỉ1 active/aria-pressed | Qua thao tác từng nút và bàn phím |
| filter/transform và transition | CSS ngoài đổi theo class, transition .3s; FlipH/FlipV dùng scaleX(-1)/scaleY(-1), alpha dùng opacity | Qua computed style và ảnh thực tế |
| SVG filter id=song cho Wave | feTurbulence + feDisplacementMap scale18, CSS filter:url('#song'); không chỉ có nút đổi nhãn | Đã kiểm chứng pixel thật |
| Ảnh và đường dẫn | Sao chép rose.jpg từ nguồn local phù hợp; giữ đuôi JPG đúng định dạng, không giả thành GIF | Tải độc lập từ images của bài |
| Cấu trúc LMS | index.html + css/style.css + images/; js/script.js ngoài phục vụ13 nút theo yêu cầu tương tác | Đúng đường dẫn tương đối |

PDF không đưa thông số riêng từng hiệu ứng. Các tham số sau là **lựa chọn triển khai**, không nhận là thông số giảng viên: Gray=grayscale(1); Xray=grayscale(1) invert(1) contrast(1.25); Invert=invert(1); FlipH/FlipV lật trục tương ứng; Glow=drop-shadow vàng12px; Shadow=bóng đen8px8px blur2; Bold Shadow=hai lớp bóng đen12px12px và4px; DropShadow=bóng cyan lệch-8px10px blur6; Blur=3px; Wave=nhiễuSVG(0.012,0.065) + displacement18; Mask=clip-path ellipse; Alpha=opacity0.4. Hiệu ứng được thay thế độc lập, không cộng dồn ngoài ý muốn.

Đã so sánh ảnh chụp khung với ảnh chưa hiệu ứng: đủ13 chế độ có pixel thay đổi. Riêng Wave, giữ nguyên class/nút rồi đổi scale của feDisplacementMap từ18 về0 trong phiên kiểm tra: **14638 pixel ảnh thay đổi**; sau đó trả scale18. Điều này kiểm chứng bộ lọc SVG thực sự render, không suy kết quả từ tên class. Đã xem bảng ảnh13 hiệu ứng, ảnh gợn sóng mobile và giao diện desktop. Mẫu PDF lỗi ảnh gốc; ảnh hoa hồng đang dùng đúng chủ đề, không khẳng định khớp tuyệt đối hoahong.gif gốc. Hồ sơ nguồn tại ex20/assets.md.

### Kiểm tra chung, đồng bộ và giới hạn

- Chrome qua Playwright tại1366×900,768×900,390×900,320×900:24 ca bố cục cho6 bài; không tràn ngang hoặc lỗi JavaScript/request. Mọi img thực có src tải được. Vùng chờ ex18/ex19 vẫn được ghi rõ là thiếu ảnh, không tính thành bài hoàn thiện.
- Đã xem giao diện desktop/mobile của các bài hoàn thiện; xem thêm bố cục nháp và ảnh mẫu. Kiểm tra thực tế chức năng như trên, không chỉ chụp trang. Công cụ/screenshot/JSON trong C:/Windows/Temp/cse122-tools, không commit file tạm.
- Kiểm tra syntax JS, CSS/ảnh/script/neo tương đối, mục lục và hash6 PDF trước commit. Bootstrap CSS ex30 giống bản chính thức5.3.3 đã có trong bộ sưu tập, có LICENSE MIT, không tải CDN khi chạy. Không sửa tệp bài cũ hoặc BTTH01.
- Chỉ đưa **ex13/ex30/ex16/ex20** và hồ sơ quản lý vào commit/push. ex18/ex19 ignore riêng, giữ đầy đủ nháp local; PDF/CV/BoSung nguồn tiếp tục ngoài Git. Không công khai vùng chờ, không thực hiện nộp LMS, không nhận là đã được chấm đạt.
- Kết quả giới hạn ở Chrome/các viewport đã nêu; không bao phủ phần đề không được cung cấp hoặc kiểm thử đa trình duyệt. ex18/ex19 cần ảnh thật trước khi xác nhận hoàn thiện.


## Hoàn thiện ex18 và ex19 với ảnh Hà bổ sung trực tiếp

**Kết luận hiện hành: ex18 và ex19 đã hoàn thiện, qua kiểm tra trong phạm vi đề và ảnh mẫu hiện có; không còn thiếu ảnh.** Kết luận này thay trạng thái nháp local/thiếu ảnh ở lần kiểm kê trước. Các bài khác và BTTH01 giữ nguyên.

### Kiểm kê ảnh thực tế và bảo toàn nguồn

Kiểm kê đệ quy mới cả ex18/images và ex19/images, không chỉ DuLieuNguon: mỗi thư mục có đúng1 tệp ảnh Hà vừa bổ sung, không có ảnh khác trong thư mục con. Đã mở cả hai tệp để nhận diện trước khi tích hợp.

| Bài | Tệp Hà bổ sung trực tiếp | Tệp sản phẩm dùng | Nội dung/kích thước |
| --- | --- | --- | --- |
| ex18 | ex18/images/dien-dien-3286.jpg | ex18/images/sesbania-flowers.jpg | Hoa vàng thành chùm trên cành lá xanh; JPEG1200×900,159.053byte; giữ watermark có sẵn |
| ex19 | ex19/images/0sm6ao7xebt1693753714201.jpg | ex19/images/mui-ne-sand-dunes.jpg | Đồi cát vàng cạnh mặt nước do Hà cung cấp cho bài Mũi Né; JPEG800×535,75.276byte |

Chỉ sao chép nguyên byte thành tên tiếng Anh, không đổi đuôi giả, không cắt/nén ảnh hoặc xóa watermark. Hai tệp ban đầu giữ nguyên tên và nội dung ngay trong images trên máy; SHA-256 trước/sau khớp bản sao. Bỏ ignore cấp bài và ignore riêng đúng hai tên tệp ban đầu để tránh commit trùng; mã HTML/CSS, ảnh chuẩn hóa và assets.md được đồng bộ. Hồ sơ hash và nguồn ở ex18/assets.md, ex19/assets.md. Không tự gán tác giả/giấy phép mở; mẫu PDF lỗi ảnh nên không khẳng định trùng tuyệt đối ảnh gốc đề.

### Đối chiếu đầy đủ ex18 —3 trang PDF

Đọc lại trang138–139 và quy chuẩn cuối, xem lại cả ba trang render; PDF có cùng hash với bản đã đọc. Giữ văn bản và bố cục bản nháp, chỉ thay vùng chờ bằng img thật và xóa CSS vùng chờ không còn dùng.

| Yêu cầu | Kết quả thực tế |
| --- | --- |
| h1 + span, tiêu đề30px#E65100, dòng2 .6em/400/display:block | Đúng hai dòng Bông điên điển / Món ngon mùa nước nổi; đo30px và18px |
| Grid2fr1fr, gap24px, trái2 đoạn/phải ảnh | Đo tỉ lệ2:1 tại1366 và768px; đối chiếu chính xác toàn bộ2 đoạn theo trang139 |
| Drop cap chỉ đoạn đầu p:first-of-type::first-letter | Chữ M màu cam,48px(3rem),float:left; đoạn2 không nhận dropcap |
| Ảnh điên điển thật, bo8px | sesbania-flowers.jpg tải local,1200×900; giữ đúng tỷ lệ4:3,bo8px |
| Aside viền2px solid#2E7D32, nền#f4fbf4, tiêu đề xanh nghiêng | Đúng computed style và ảnh chụp |
| ul columns2, đủ7 mục đúng thứ tự | Đúng Bánh tráng Mỹ Lồng/bánh phồng Sơn Đốc (cùng1 mục), Dồi lươn rim nước cốt dừa, Bún mắm, Bún nước lèo Sóc Trăng, Nem lai Vung, Cốm dẹp, Bưởi Tân Triều |
| LMS index.html + css/style.css + images/, đường dẫn tương đối | Đúng; không CSS inline, không script hoặc ảnh tải ngoài |

### Đối chiếu đầy đủ ex19 —2 trang PDF

Đọc lại trang145 và quy chuẩn cuối, xem lại cả hai trang render; PDF không đổi hash. Phần mô tả gốc vẫn cắt giữa câu sau “du”; hai đoạn đọc được trong ảnh mẫu đã được chép và đối chiếu chính xác. Không tự tạo phần mô tả giảng viên không cung cấp hoặc thêm bài viết mới.

| Yêu cầu hiện có | Kết quả thực tế |
| --- | --- |
| Grid300px1fr ảnh trái, nội dung phải | Đo cột trái300px tại1366/768; giữ vị trí hai cột desktop |
| Ảnh đồi cát bo8px và box-shadow | mui-ne-sand-dunes.jpg tải local800×535; đúng tỷ lệ,bo8px và có shadow |
| Tiêu đề28px#C9A227, hai lớp text-shadow | Đúng chữ Mũi Né – Huyền bí và quyến rũ; đo28px và xác minh cả hai lớp bóng |
| Khung2px dashed#E07B00, radius8,2 đoạn | Đúng computed style; văn bản giữ đúng phần đọc được trong mẫu |
| Từ khóa Phan Thiết/Hòn Rơm nổi bật | Đúng hai strong, in đậm đỏ theo mẫu |
| LMS index.html + css/style.css + images/, đường dẫn tương đối | Đúng; không CSS inline/script/tài nguyên ngoài |

### Kiểm tra trình duyệt và bàn giao

- Chrome thật qua Playwright ở1366×900,768×900,390×900,320×900: **8 ca bố cục**; cả hai ảnh decode thành công, không méo tỷ lệ, không tràn ngang hoặc lỗi JavaScript/request. Mobile chuyển bài viết1 cột; danh sách ex18 chuyển1 cột để đọc dễ hơn, desktop vẫn đúng2 cột đề yêu cầu.
- Đã mở ảnh gốc riêng và xem screenshot sản phẩm desktop/mobile. Không còn phần tử pending-image hoặc thông báo Bản nháp/Chờ ảnh trong hai bài. Hai trang là nội dung tĩnh theo đề, không thêm nút hoặc liên kết dịch vụ giả.
- Cập nhật mục lục gốc/README thành link thật tới hai bài, kiểm tra link mở đúng; cập nhật kiểm kê nguồn và README trong BoSung để không tiếp tục yêu cầu ảnh đã nhận.
- Chỉ commit/push ex18,ex19 và hồ sơ quản lý liên quan. Không sửa mã bài khác, không đưa PDF/CV/BoSung gốc lên Git. Hai ảnh ban đầu vẫn giữ local tại đúng chỗ Hà đặt. Không thao tác nộp LMS.

Giới hạn: ảnh do Hà cung cấp, không xác nhận trùng tuyệt đối ảnh mẫu lỗi tải; ex19 vẫn thiếu phần mô tả không có trong PDF, chỉ đối chiếu được nội dung hiện có và ảnh mẫu. Chưa kiểm thử đa trình duyệt hoặc được LMS chấm. Công cụ và kết quả kiểm tra tại C:/Windows/Temp/cse122-tools/final-ex18-ex19-tests.json; không commit file tạm.


## Ex24, ex27, ex28, ex29, ex12, ex15 — 05/12/2026

**Cả sáu bài đã hoàn thiện và qua kiểm tra trong phạm vi đề và quyết định Hà xác nhận.** Không còn tài nguyên bắt buộc đang thiếu hoặc vùng chờ. Mã sản phẩm cũ, gồm ex20 và BTTH01, giữ nguyên.

### Tài liệu, phạm vi đã chốt và nguyên vẹn nguồn

- Bắt đầu từ main sạch, đúng remote Noname000-Zero/cse122-2551271144. Đọc lại quy tắc cá nhân2.4 và quy định chung. Không có sản phẩm sáu bài trước khi triển khai; thực hiện đúng thứ tự ex24→ex27→ex28→ex29→ex12→ex15.
- Đọc đủ16 trang: ex24 2 trang(sách177+LMS), ex27 3(199–200+LMS), ex28 3(206–207+LMS), ex29 3(212–213+LMS), ex12 3(92–93+LMS), ex15 2(111+LMS). Đã trích xuất văn bản, render mọi trang và mở xem mẫu. Trang cuối quy định exNN/index.html, css/style.css và js/script.js/images tương ứng, thay tên/đường dẫn cũ.
- Những phần mẹo/còn sót của bài trước trên đầu ex27/ex28/ex29 không được biến thành yêu cầu mới của bài tiếp theo.
- Hà đã duyệt ba quyết định: **ex29 đúng5 sinh viên, chia3 trang2/2/1**; **ex12 tự tạo GIF nền nhẹ**; **ex28 chỉ dùng phần Chi phí đọc đầy đủ được “Trọn gói4.900.000đ/người”**, không thêm khoản bao gồm bị cắt. README nguồn trong BoSung đã cập nhật các quyết định, không tiếp tục báo chờ tài nguyên.
- Sáu PDF có SHA-256 trước/sau khớp; không sửa đề, ảnh hoặc mã bài cũ. Bootstrap5.3.3 CSS/bundle chính thức và các ảnh được sao chép nguyên byte thành bản độc lập trong từng bài, giữ LICENSE MIT và ghi công ảnh Commons; không hotlink hoặc gọi tài nguyên qua DuLieuNguon.

### Ex24 — ba gói Pricing Table

| Yêu cầu/nguồn | Kết quả đối chiếu |
| --- | --- |
| Bảng giá khoá học, Grid repeat(3,1fr) | Ba thẻ Starter/Pro/Team theo thứ tự; đo3 cột desktop,1 cột mobile |
| Starter CƠ BẢN,0đ,12 bài HTML/CSS,Video hướng dẫn,Hỗ trợ qua email,Bắt đầu | Đủ văn bản/giá/nút theo mô tả trang177 |
| Pro PHỔ BIẾN NHẤT,499k/tháng,30 bài HTML/CSS/JS,Bootstrap5,Chấm bài+phản hồi,Hỗ trợ1-1,Đăng ký ngay | Đúng nội dung/nút tím chàm trắng |
| Gói3 không nằm trong phần mô tả còn lại | Đọc từ mẫu: Team,NÂNG CAO,1.2tr/tháng,Mọi quyền lợi gói Pro,Dự án nhóm,Mentor riêng,Liên hệ; không tự dựng gói |
| Gói giữa viền2px solid#4f46e5,translateY(-10px),shadow rgba(79,70,229,.22) | Đúng CSS và computed style desktop; mobile giữ viền/shadow, bỏ dịch chuyển để xếp1 cột |
| Điều khiển có tác dụng, bàn phím | Cả3 nút mở dialog thông tin đúng gói; Enter mở/đóng, Escape đóng. Chỉ là chọn xem minh họa, không đăng ký, thanh toán hoặc gửi liên hệ thật |
| LMS | index.html + css/style.css; thêm js/script.js ngoài cho tương tác. Không cần ảnh/thư viện |

Đề không quy định chi tiết hành động nghiệp vụ của nút; dialog chỉ trình bày lại nội dung gói và xác nhận đây là minh họa. Không tự tạo dịch vụ hoặc địa chỉ liên hệ. Đã xem desktop/mobile và đối chiếu nội dung với mẫu.

### Ex27 — Card, Modal và Accordion

| Yêu cầu trang199–200 | Kết quả đối chiếu |
| --- | --- |
| row.g-4; col-sm-6.col-lg-4; card.h-100.shadow-sm | Đúng lớp Bootstrap thật; desktop3 cột,768px2 cột,390/320px1 cột |
| Ảnh175px object-fit:cover; card-body.d-flex.flex-column; h5/card-text.text-muted | Đủ3 ảnh đúng thứ tự: Sơn Đoòng,Đồng bằng sông Cửu Long,Phong Nha; đo175px ở mọi viewport |
| Mô tả3 Card | Đúng từng văn bản trang200, không dùng mô tả khác còn sót trong ảnh mẫu |
| btn.btn-danger.mt-auto Chi tiết,data-bs-toggle=modal,target#md | Cả3 nút mở đúng Modal chung; title,description và img được lấy từ đúng Card vừa bấm |
| .modal.fade#md; nút Đóng secondary,dismiss | Thử nút chân Modal,nút X và Escape; đóng xong phục hồi tương tác trang |
| .accordion#ac mt-4,2 mục,đầu mở/sau đóng,data-bs-parent=#ac | Đúng mặc định. Mở Chi phí tự khép Kinh nghiệm và ngược lại; thử Enter trên nút |
| Nội dung Accordion | Đúng “Nên đặt vé trước 2 tuần và chuẩn bị trang phục phù hợp theo mùa.” và “Chi phí trung bình từ 2.500.000đ đến 5.500.000đ/người.” |
| LMS và tài nguyên | index.html,css/style.css,images riêng; bundle Bootstrap và script ngoài local để điều khiển tương tác |

Không tự thêm lịch trình/giá vé từng địa danh khi đề không cung cấp; Modal chỉ trình bày lại dữ liệu Card. Ảnh từ bộ sưu tập đã có, không khẳng định khớp tuyệt đối ảnh mẫu. Ảnh Phong Nha của Tonguc Ozluk/Commons/CC BY-SA4.0 được ghi công ở giao diện và ex27/assets.md. Nội dung du lịch và giá là ví dụ theo đề, không phải dịch vụ thật.

### Ex28 — Carousel và Tabs theo phạm vi Hà chốt

| Yêu cầu trang206–207 | Kết quả đối chiếu |
| --- | --- |
| .container max900px,#trinh.carousel.slide rounded overflow-hidden shadow | Đúng lớp/kích thước900px desktop |
| 3 indicators0/1/2,3 slide,ảnh360px cover | Đủ3 ảnh local Hạ Long/Sơn Đoòng/Bản Giốc, đúng thứ tự,slide1 active; đo height360px |
| Caption .bg-dark.bg-opacity-50.rounded | Đúng tiêu đề và mô tả: Kỳ quan thiên nhiên thế giới / Khám phá lòng đất kỳ vĩ / Vẻ đẹp biên cương Việt Nam |
| Nút prev/next và chuyển nhanh | Thử cả hai chiều,quay vòng và đủ3 indicator; ArrowRight khi focus Carousel hoạt động |
| Tự chạy và điều khiển dừng | Tự đổi slide sau5 giây; nút Tạm dừng/Tiếp tục hoạt động. Sau khi dừng và bấm next, vẫn dừng cho tới khi bấm Tiếp tục; thử bằng đồng hồ giả |
| ul.nav.nav-pills.mt-4 + .tab-content,3 tab data-bs-toggle=pill | Đúng t1/t2/t3; từng tab chỉ hiện nội dung tương ứng,không reload. ArrowRight chuyển tab và aria-selected đúng |
| Giới thiệu / Lịch trình | Chép đúng phần đặc tả: dịch vụ tiêu chuẩn4 sao và lịch3 ngày Hà Nội-Hạ Long,Quảng Bình-Sơn Đoòng,Cao Bằng-Bản Giốc |
| Chi phí bị cắt giữa “vé tham…” | Hà đã chốt chỉ dùng Trọn gói4.900.000đ/người; không tự thêm vé/vận chuyển/khách sạn hoặc khoản bao gồm |
| LMS/tài nguyên | index.html,css/style.css,images riêng; Bootstrap bundle và script ngoài local |

Ảnh mẫu có ảnh bãi biển gắn tên Hạ Long và nội dung giới thiệu khác đặc tả. Ưu tiên đúng chủ đề ảnh Hạ Long đã có và văn bản phần mô tả. Ghi rõ dữ liệu/giá chỉ là minh họa; không tạo đặt tour. Nút tạm dừng là bổ sung để người dùng kiểm soát Carousel tự chạy, không làm thay cấu trúc bài.

### Ex29 — đúng5 sinh viên và phân trang2/2/1 được Hà duyệt

| Yêu cầu trang213/phạm vi chốt | Kết quả đối chiếu |
| --- | --- |
| .card.shadow-sm; h4.fw-bold.mb-0 Bảng kết quả học tập; badge.bg-primary.fs-6 Học kỳ2-2026 | Đúng tiêu đề/lớp/badge theo phần đặc tả, không lấy Tổng42 từ mẫu làm dữ liệu |
| .table-responsive > table.table.table-striped.table-hover.align-middle; thead.table-dark | Đúng cấu trúc semantic,6 tiêu đề #/Mã SV/Họ và tên/Lớp/Điểm TB/Trạng thái; th có scope |
| Đúng5 dòng dữ liệu | 2251172001 Nguyễn Văn An64KTPM1 8.6 Đạt;2002 Trần Thị Bình64KTPM1 7.9 Đạt;2003 Lê Hoàng Cường64KTPM2 6.5 Đạt;2004 Phạm Minh Dũng64KTPM2 4.2 Thi lại;2005 Hoàng Thu Hà64CNTT1 9.1 Đạt (mọi mã có tiền tố225117) |
| Badge Đạt success / Thi lại warning | Đúng text-bg-* và nội dung, không tự tính trạng thái bằng ngưỡng chưa được đề định nghĩa |
| Trước,1,2,3,Sau trong pagination.justify-content-center | Chuyển thật,2/2/1 dòng; không lặp/chế thêm sinh viên. Trang3 chỉ có Hoàng Thu Hà,STT5,mã2251172005 |
| Biên/phím và thống kê | Trước disabled ở trang1,Sau disabled ở trang3; active/aria-current đúng; click/Enter chuyển trang; dòng tóm tắt có số5 thật và khoảng hiển thị |
| Mobile | Chỉ vùng bảng cuộn ngang có chủ đích,không tràn toàn trang; có tabindex/nhãn vùng và đã thử ArrowRight cuộn để xem cột bên phải |
| LMS | index.html + css/style.css; thêm js/script.js ngoài để phân trang thật,không cần ảnh |

Khác mẫu: phần mô tả chỉ cho5 sinh viên,ảnh mẫu có tên/mã/lớp/điểm khác và Tổng42. Hà đã chọn5 dòng của phần đặc tả và3 trang2/2/1, nên số dòng trang đầu khác hình5 dòng; đây là điều chỉnh được duyệt, không nhận là bộ dữ liệu15/42 sinh viên. Không có bộ lọc cụ thể trong đặc tả nên không tự dựng ô lọc hoặc thêm dữ liệu.

### Ex12 — In lịch theo ngày/tháng/năm với nền GIF tự tạo

| Yêu cầu trang92–93 | Kết quả đối chiếu |
| --- | --- |
| Nền lặp GIF; khung420px rgba(255,255,255,.94),radius10,shadow | GIF89a thật32×32 tự tạo theo Hà duyệt; background-repeat:repeat; đo420px desktop,co trên mobile |
| Tờ lịch border1px#ccc,trắng,4 div năm/tháng/ngày/thứ | Đúng cấu trúc; năm14px đỏ#C62828,tháng/thứ18px xanh#1565C0,ngày52px đậm đỏ |
| Form3 input number và In lịch,viền2px#1565C0,radius8,flex gap10 | Đúng label/for/id,submit cập nhật tại chỗ bằng preventDefault; Enter ở input cũng hoạt động |
| new Date(year,monthIndex,day) và Intl.DateTimeFormat vi-VN weekday long | Dùng đúng kỹ thuật; so lại thành phần ngày/tháng/năm sau tạo Date để chặn ngày tự rollover |
| Ngày/tháng/năm hợp lệ | Chặn rỗng,thập phân,0/âm,tháng13,năm ngoài1–9999,31/4,31/6,30/2; lỗi giữ nguyên tờ lịch hợp lệ trước đó |
| Năm nhuận | 29/2/2024 và2000 hợp lệ;1900/2100 không hợp lệ; năm4 hợp lệ,không bị Date tự đổi thành1904; năm1 hiển thị năm1 |
| Thứ đúng lịch | 24/12/2026→Thứ Năm,29/2/2024→Thứ Năm,29/2/2000→Thứ Ba,31/1/2026→Thứ Bảy,30/4/2026→Thứ Năm |
| Chào theo giờ thực,không theo ngày lịch đang tra | Đúng trước12 sáng,12–17 chiều,từ18 tối; đã thử ranh giới11:59/12:00/18:00 bằng đồng hồ giả;17px đỏ nghiêng margin16px0 |
| LMS | index.html,css/style.css,js/script.js; bổ sung images/background.gif dùng CSS tương đối |

Ảnh mẫu ghi Thứ hai khi hiển thị24/12/2026,khác ví dụ Thứ Năm trong phần mô tả và tính toán Date/Intl. Sản phẩm dùng kết quả thực Thứ Năm. Nút **In lịch** theo đặc tả là kết xuất tờ lịch lên trang,không có yêu cầu mở hộp thoại máy in; không tự gọi window.print(). Khoảng năm1–9999 là ràng buộc triển khai được nêu trong thông báo,không nhận là số liệu giảng viên đã cho. Nền GIF nhẹ là tài nguyên tự tạo được Hà duyệt,không nhận là Nen.gif gốc; xem ex12/assets.md.

### Ex15 — Calculator an toàn và đúng lưới

| Yêu cầu trang111 | Kết quả đối chiếu |
| --- | --- |
| Vỏ320px nền#111827 radius16,shadow0 20px50px rgba(0,0,0,.5) | Đúng CSS/kích thước desktop,co dưới320px để không tràn |
| Màn hình#022c22,chữ#4ade80 monospace,căn phải,biểu thức + kết quả34px | Đúng hai dòng,phép nhân/chia/trừ hiển thị ký hiệu theo nút,kết quả cập nhật |
| Lưới4×5,nút0 span2 |19 nút chiếm20 ô; nút ngoặc kết hợp ( ) chọn mở/đóng theo ngữ cảnh,không bỏ ngoặc hoặc thêm hàng thứ6 |
| Số0–9/dấu chấm #25313f,phép toán #0d6efd,C#dc2626,=#16a34a | Đúng màu/nhóm nút; đủ +,−,×,÷,%,ngoặc |
| Tính biểu thức an toàn | Bộ phân tích recursive-descent cho số/ngoặc/unary và ưu tiên nhân-chia-dư trước cộng-trừ; không eval/Function hoặc thực thi chuỗi người dùng |
| Chuột/bàn phím | Thử cả nhập bàn phím và tính hoàn toàn bằng nút,Enter/= để tính,Escape/Delete/C đặt lại,Backspace xóa ký tự; nút native hoạt động Enter/Space |
| Phép tính |12+8×3=36;(12+8)×3=60;0.1+0.2=0.3;.5+.25=.75;−5+2=−3;2×−3=−6;7÷2=3.5;10%3=1;biểu thức lồng nhau tính đúng |
| Dữ liệu lỗi/phục hồi |1÷0,0÷0,7%0 báo lỗi;biểu thức dang dở/thiếu ngoặc báo lỗi,không Infinity/NaN;gõ số sau lỗi bắt đầu lại;không chèn hai chấm thập phân trong cùng số |
| Tiếp tục/đặt lại | Phép toán sau dấu= nối kết quả trước,nhập số sau= bắt đầu phép mới;C xóa biểu thức/kết quả và cờ lỗi |
| LMS | index.html + css/style.css + js/script.js,không ảnh/thư viện ngoài |

Đề không định nghĩa nghĩa của %,nên triển khai **phép chia lấy dư nhị phân**,đã ghi aria-label và README; không tự nhận đây là yêu cầu phần trăm của giảng viên. Kết quả làm tròn12 chữ số có nghĩa để hạn chế sai số số thực trong bài cơ bản;giới hạn biểu thức200 ký tự và chặn kết quả không hữu hạn. Các ràng buộc này là lựa chọn triển khai,không phải thông số đề. Nút ngoặc kết hợp là cách đáp ứng đồng thời đủ phép toán,4×5 và nút0 chiếm2 ô.

### Bằng chứng chung và đồng bộ

- Chrome qua Playwright tại1366×900,768×900,390×900,320×900: **24 ca bố cục** cho6 bài,không tràn ngang toàn trang,lỗi JavaScript hoặc request thất bại; mọi ảnh có src tải local thành công. ex29 có cuộn ngang trong vùng bảng theo chủ đích responsive.
- Đã xem ảnh chụp desktop/mobile của cả6 sản phẩm; kiểm tra trực tiếp chức năng như từng mục trên,bàn phím,ảnh và đường dẫn. Bộ kiểm tra/kết quả JSON tại C:/Windows/Temp/cse122-tools/batch3-tests.json và final-batch3.cjs;không commit công cụ/file tạm.
- Kiểm tra syntax JS,tất cả đường dẫn tương đối/mục lục,hash6 PDF,hash ảnh sao chép và Bootstrap trước commit. Thư viện5.3.3 thật giữ nguyên byte kèm MIT;CSS tùy chỉnh trong css/style.css,JS tương tác ngoài. Các tệp bổ sung js/thư viện/nguồn ảnh phục vụ chạy độc lập,không thay đường dẫn LMS bắt buộc.
- Cập nhật README,index và kiểm kê nguồn; chỉ commit/push **ex24/ex27/ex28/ex29/ex12/ex15** cùng tài liệu quản lý. Đề PDF,CV và BoSung nguồn vẫn ngoài Git. Không sửa ex20 hoặc bài khác;không có thay đổi phụ thuộc dùng chung cần làm lại ex20.
- Giới hạn: Chrome tại các viewport trên,chưa kiểm thử đa trình duyệt/được LMS chấm. Phần Chi phí ex28 và phân trang ex29 theo quyết định Hà duyệt;nền ex12 và ảnh tận dụng không khẳng định trùng mẫu. Không tự nộp LMS hoặc tạo dịch vụ/đăng ký/thanh toán thật.


## Ex23 — Thư viện ảnh với Hover Zoom

**ex23 hoàn thiện và qua kiểm tra trong phạm vi PDF/ảnh mẫu hiện có.** Đã xác minh repo main sạch trước khi làm,đọc lại quy tắc cá nhân2.4 và quy định chung. Không có thư mục sản phẩm ex23 trước lượt này. Đã đọc và mở cả2 trang PDF: sách171 và quy chuẩn cuối. PDF/ảnh nguồn cũ giữ nguyên hash.

### Đối chiếu yêu cầu với sản phẩm

| Yêu cầu/nguồn | Kết quả thực tế |
| --- | --- |
| Tiêu đề Thư viện ảnh — Hiệu ứng Hover và hướng dẫn dưới theo mẫu | Đúng nội dung; h1 và đoạn hướng dẫn căn giữa |
| Sáu ảnh trên Grid3 cột | Đủ Hạ Long,Sơn Đoòng,Bản Giốc,Fansipan,Đồng bằng sông Cửu Long,Phong Nha theo thứ tự mẫu; desktop3×2 |
| Ô ảnh radius12px,shadow mềm,overflow:hidden | Đúng computed style; phần ảnh phóng ra ngoài được cắt trong ô |
| img cao180px,object-fit:cover | Đúng cả6 ảnh tại1366/768/600/390/320px; ảnh thật decode thành công |
| Hover transform:scale(1.12),chuyển mượt | Thử hover cả6 ô,đo ma trận scale1.12; transition.4s; chú thích không dịch chuyển |
| Lớp phủ position:absolute + linear-gradient ở đáy | figcaption.overlay nằm đáy trong figure position:relative; gradient trong suốt→đen, chữ trắng đọc được |
| Bàn phím | Sáu figure có tabindex,Tab đi lần lượt; focus-visible có viền và cùng hiệu ứng zoom1.12,không giả nút không có hành động |
| Responsive và reduced-motion | 3 cột tại1366/768,2 cột600,1 cột390/320; không tràn ngang. Reduced-motion bỏ transition nhưng giữ chú thích/focus |
| LMS | ex23/index.html + css/style.css đúng trang cuối; bổ sung images riêng vì nội dung cần6 ảnh. Không inline CSS,không cần JavaScript/thư viện |

### Nguồn ảnh và giới hạn đề

Sáu ảnh được sao chép nguyên byte từ ex11/images sang ex23/images,không phụ thuộc đường dẫn bài khác khi chạy và không sửa nguồn. Ảnh1–5 do Hà cung cấp trước đây; ảnh6 Phong Nha của Tonguc Ozluk/Commons/CC BY-SA4.0 có ghi công tại giao diện và ex23/assets.md. Không khẳng định trùng tuyệt đối ảnh mẫu; ảnh mẫu gắn ảnh bãi biển với tên Hạ Long nên dùng ảnh Hạ Long phù hợp đã có. Không thiếu tài nguyên bắt buộc,không cần yêu cầu Hà bổ sung ảnh.

Trang171 dừng giữa câu “lớp phủ … nền chuyển sắc từ trong suốt sang”,sau đó là trang quy chuẩn; không có phần tiếp theo. Lớp phủ tối/chữ trắng đọc được trong mẫu và trọng tâm đã yêu cầu absolute+linear-gradient. Opacity.82,transition.4s,gap16px,khung1000px và breakpoint760/480 là lựa chọn triển khai,không nhận là thông số bị thiếu do giảng viên cung cấp. Không tự dựng tính năng lightbox hoặc hành động click ảnh không được yêu cầu.

### Bằng chứng kiểm thử ex23

Chrome/Playwright tại1366×900,768×900,600×900,390×900,320×900:5 ca bố cục; đủ ảnh/chú thích đúng thứ tự,ảnh180px,bo góc12,overflow hidden và gradient. Đã xem ảnh chụp desktop/mobile,thử6 hover và6 đích Tab với zoom thật,đo lớp phủ giữ nguyên vị trí khi ảnh biến đổi; thử reduced-motion. Không lỗi JavaScript/request; chỉ tải tài nguyên local,liên kết ngoài chỉ là nguồn/giấy phép ghi công. PDF và6 ảnh sao chép có hash trước/sau khớp. Công cụ/kết quả tại C:/Windows/Temp/cse122-tools/ex23-tests.json,không commit file tạm. Chưa kiểm thử đa trình duyệt hoặc được LMS chấm.

## Kiểm kê cấu trúc ex01–ex30

**Phân biệt phạm vi:** đây là kiểm kê tệp và đường dẫn tĩnh,không phải chạy lại chức năng30 bài. Lượt này chỉ kiểm thử trình duyệt/chức năng **ex23**. Các trạng thái chức năng bài khác trong hồ sơ là kết quả đợt trước,không được coi là kết quả kiểm thử lại ở lượt này.

- Cả30 bài có index.html và css/style.css,link CSS ngoài đúng.
- ex04–ex30: đọc cây cấu trúc trang cuối của27 PDF local để xác định tệp/thư mục bắt buộc;27/27 đủ theo cây đó.
- ex01–ex03: không có PDF trong thư mục DuLieuNguon/exNN tương ứng; chỉ xác minh đủ cấu trúc chung đã có,không tự nhận đã đối chiếu quy chuẩn riêng chưa được cung cấp. Không yêu cầu Hà cung cấp lại để sửa bài đã nộp; chỉ ghi giới hạn căn cứ.
- Không có mục bắt buộc bị thiếu theo nguồn hiện có; không phát hiện tài nguyên/liên kết literal local gãy trong HTML/CSS tùy chỉnh hoặc CSS inline. Kiểm tra này không giải mã mọi ảnh,không chạy JS,không bao phủ URL dựng động/API/liên kết ngoài hoặc tương tác.

Ký hiệu: H=index.html,C=css/style.css,J=js/script.js,I=images/. Cột cấu trúc là các mục bắt buộc theo nguồn kiểm kê;các tệp bổ sung hợp lệ vẫn giữ nguyên. Riêng images của ex12/ex14/ex23 không được liệt kê ở cây LMS cuối nhưng có trong sản phẩm để đáp ứng nội dung cần ảnh.

| Bài | Cấu trúc bắt buộc | Căn cứ/kết quả | Kiểm thử chức năng lượt này | Giới hạn còn lại theo hồ sơ |
| --- | --- | --- | --- | --- |
| ex01 | H+C | Đủ theo quy định chung;không có PDF local | Không chạy lại | Không có PDF trong DuLieuNguon/ex01; đủ theo quy định chung; Hà từng xác nhận nộp lại. |
| ex02 | H+C | Đủ theo quy định chung;không có PDF local | Không chạy lại | Không có PDF trong DuLieuNguon/ex02; đủ theo quy định chung; Hà từng xác nhận nộp lại. |
| ex03 | H+C | Đủ theo quy định chung;không có PDF local | Không chạy lại | Không có PDF trong DuLieuNguon/ex03; đủ theo quy định chung; Hà từng xác nhận nộp lại. |
| ex04 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh Hà cung cấp; không khẳng định trùng ảnh gốc mẫu. |
| ex05 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh hoa Hà cung cấp; không khẳng định trùng ảnh gốc mẫu. |
| ex06 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh món ăn Hà cung cấp; không khẳng định trùng ảnh gốc mẫu. |
| ex07 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh Double Rich do Hà cung cấp, đúng thương hiệu; không nhận trùng mẫu tuyệt đối. |
| ex08 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Bảy ảnh thay thế có nguồn/giấy phép; Du lịch chỉ thông báo ngắn theo Hà chốt. |
| ex09 | H+C | Đủ theo PDF cuối | Không chạy lại | CV đã được Hà duyệt công khai; CV gốc ngoài Git; Orbit Academy chỉ chạy local theo README. |
| ex10 | H+C | Đủ theo PDF cuối | Không chạy lại | Gửi biểu mẫu là demo, không gửi email thật. |
| ex11 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Đủ sáu ảnh theo hồ sơ trước; ảnh Phong Nha Commons có ghi công, không nhận trùng mẫu tuyệt đối. |
| ex12 | H+C+J | Đủ theo PDF cuối | Không chạy lại | GIF nền tự tạo được Hà duyệt; In lịch kết xuất trên trang, không mở hộp thoại máy in. |
| ex13 | H+C+J+I | Đủ theo PDF cuối | Không chạy lại | 11 GIF LED tự tạo được Hà duyệt; PDF cắt phần mô tả, ngưỡng lời chào là lựa chọn triển khai đã ghi. |
| ex14 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Ảnh tận dụng từ bộ sưu tập; mô tả/độ cao theo đề, không coi là cập nhật địa lý độc lập. |
| ex15 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Dấu % là chia lấy dư; ngoặc kết hợp, làm tròn12 chữ số có nghĩa; các lựa chọn đã ghi rõ. |
| ex16 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Dữ liệu chỉ trong phiên, không lưu sau tải lại vì đề không yêu cầu. |
| ex17 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Kiểm tra dữ liệu phía trình duyệt; không tạo tài khoản thật. |
| ex18 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh Hà cung cấp có watermark được giữ nguyên; không nhận trùng ảnh gốc mẫu. |
| ex19 | H+C+I | Đủ theo PDF cuối | Không chạy lại | PDF mô tả bị cắt, hai đoạn lấy từ ảnh mẫu đọc được; ảnh đồi cát Hà cung cấp. |
| ex20 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ảnh hoa hồng local dạng JPG; mức hiệu ứng là lựa chọn triển khai; đã có bằng chứng SVG ở đợt trước. |
| ex21 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Bốn SVG tự tạo theo Hà duyệt; PDF thiếu phần mô tả, chuyên mục chưa có bài chỉ thông báo ngắn theo phạm vi chốt. |
| ex22 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Phạm vi phần đề/ảnh mẫu hiện có được Hà chốt; không suy yêu cầu không có trong PDF. |
| ex23 | H+C | Đủ theo PDF cuối | Đã thử Chrome,5 viewport,hover/Tab | PDF dừng giữa câu gradient; phần còn thấy và mẫu đã được đối chiếu; ảnh tận dụng, không nhận khớp tuyệt đối. |
| ex24 | H+C | Đủ theo PDF cuối | Không chạy lại | Gói Team đọc từ ảnh mẫu; các nút mở thông tin gói demo, không đăng ký/thanh toán thật. |
| ex25 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Ưu tiên đặc tả văn bản khi mẫu khác; Bootstrap local và ảnh tận dụng. |
| ex26 | H+C+J | Đủ theo PDF cuối | Không chạy lại | Biểu mẫu CLB demo, không gửi đăng ký tới máy chủ. |
| ex27 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Modal dùng đúng dữ liệu Card; giá/nội dung là minh họa, không dịch vụ đặt tour thật. |
| ex28 | H+C+I | Đủ theo PDF cuối | Không chạy lại | Chi phí bị cắt đã được Hà chốt phần đọc được; không thêm khoản bao gồm. |
| ex29 | H+C | Đủ theo PDF cuối | Không chạy lại | Đúng5 sinh viên, phân trang2/2/1 được Hà duyệt; không tạo thêm sinh viên hoặc giả tổng42. |
| ex30 | H+C | Đủ theo PDF cuối | Không chạy lại | Admin dùng số liệu mẫu; thêm bài chỉ trong phiên demo, không tạo bài trên LMS. |

Tệp còn thiếu: **không phát hiện theo các yêu cầu có căn cứ ở trên**. Giới hạn không đồng nghĩa lỗi chức năng hoặc yêu cầu bổ sung bắt buộc;không gán “đã nộp/đạt” từ việc đủ tệp. Hồ sơ JSON kiểm kê local tại C:/Windows/Temp/cse122-tools/collection-30-inventory.json. 29 sản phẩm cũ và BTTH01 giữ nguyên,không thao tác LMS.
