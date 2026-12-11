# MEDLENS · Kịch bản thuyết trình 5 phút

> Bản nháp để duyệt. Tốc độ nói ~140 từ/phút. Tổng ≈ 4 phút 50 giây, 8 slide.
> Chỗ trong `[ngoặc vuông]` là thông tin mình chưa có, bạn điền giúp.

**Giả định (sửa nếu sai):**
- Người nghe: hội đồng chấm / thầy cô và các nhóm khác, biết công nghệ nhưng không phải dược sĩ.
- Có demo trực tiếp trên web thật (https://ddi-detect-agent.pages.dev). Nếu mạng yếu thì slide 4 dùng ảnh chụp sẵn.
- Một người trình bày. Nếu nhiều người, chia theo các mốc ⏱.

---

## Slide 1 · Mở đầu  ⏱ 0:00 – 0:15 (15s)

**Trên slide:** MEDLENS · Phát hiện tương tác thuốc bằng AI · [Tên nhóm / thành viên / GVHD]

**Nói:**
> Chào thầy cô và các bạn. Nhóm em xin giới thiệu MEDLENS, một công cụ giúp người bệnh biết các thuốc mình đang dùng có tương tác với nhau hay không.

---

## Slide 2 · Vấn đề  ⏱ 0:15 – 0:55 (40s)

**Trên slide:** Hai hộp thuốc quen thuộc: Coumadin và Advil. Câu hỏi lớn: "Uống chung được không?"

**Nói:**
> Hãy tưởng tượng một người lớn tuổi đang dùng Coumadin để chống đông máu. Bị đau lưng, họ ra hiệu thuốc mua thêm Advil.
> Hai cái tên này không liên quan gì đến nhau. Nhưng Coumadin chính là warfarin, Advil là ibuprofen, và dùng chung hai thuốc này có thể gây xuất huyết nghiêm trọng.
> Người bệnh gặp ba khó khăn: tên biệt dược khác tên hoạt chất, tờ hướng dẫn dài và khó đọc, và họ không biết phải hỏi bác sĩ câu gì.

---

## Slide 3 · Giải pháp  ⏱ 0:55 – 1:25 (30s)

**Trên slide:** 3 bước: Nhập tên hoặc chụp ảnh → Tra từng cặp → Biết mức rủi ro và nên làm gì

**Nói:**
> MEDLENS làm việc đó trong khoảng một phút. Người dùng gõ tên thuốc, hoặc chỉ cần chụp hộp thuốc hay đơn thuốc. Hệ thống đổi tên biệt dược sang hoạt chất, tra từng cặp thuốc, rồi trả về một kết luận rõ ràng: mức rủi ro, giải thích dễ hiểu, và việc cụ thể nên làm.

---

## Slide 4 · Demo  ⏱ 1:25 – 2:40 (75s)

**Trên slide:** Ảnh chụp thật màn hình kết quả Warfarin + Ibuprofen + Omeprazole (hoặc demo trực tiếp).

**Nói:**
> Em thử với ba thuốc: warfarin, ibuprofen và omeprazole.
> *(bấm Kiểm tra)*
> Ngay trên cùng là kết luận: **Không nên dùng chung warfarin và ibuprofen**, nguy cơ cao. Bên dưới, ba cặp được tóm tắt: một nghiêm trọng, một cần theo dõi, và một cặp "chưa rõ mức độ". Chỗ này quan trọng: "chưa có dữ liệu" không có nghĩa là an toàn, và giao diện luôn nói rõ điều đó.
> Phần gợi ý không chung chung kiểu "hãy hỏi bác sĩ" mà rất cụ thể: kiểm tra chỉ số INR, để ý phân đen, chảy máu cam.
> Có thẻ dấu hiệu cần đi cấp cứu, nút gọi 115, tải báo cáo PDF để mang đi khám, và ô chat để hỏi thêm về đúng kết quả này.

---

## Slide 5 · Cách hệ thống hoạt động  ⏱ 2:40 – 3:40 (60s)

**Trên slide:** Sơ đồ: Ảnh / tên thuốc → Nhận diện hoạt chất → **Cơ sở dữ liệu quyết định mức độ** → **AI chỉ diễn giải, mỗi câu có nguồn** → Báo cáo

**Nói:**
> Nguyên tắc thiết kế quan trọng nhất của nhóm: **cơ sở dữ liệu quyết định, AI chỉ diễn giải.**
> Đầu tiên, mô hình thị giác đọc ảnh đơn thuốc, kể cả chữ viết tay và chỗ thay thuốc. Tên thuốc được khớp với cơ sở dữ liệu bằng vector ngữ nghĩa, nên gõ sai chính tả hay dùng tên biệt dược vẫn nhận ra.
> Mức độ của từng cặp do code tra trong cơ sở dữ liệu, AI không được phép thay đổi.
> Sau đó agent đọc tài liệu gốc, gồm trang DDInter và nhãn thuốc FDA, rồi viết giải thích tiếng Việt. Mỗi ý phải trích nguồn. Ý nào không có nguồn, hệ thống tự xoá. Nhờ vậy AI không thể bịa.

---

## Slide 6 · Dữ liệu  ⏱ 3:40 – 4:20 (40s)

**Trên slide:** **160.235** cặp tương tác · **1.939** hoạt chất (DDInter 2.0). Chia mức: Nghiêm trọng 26.914 · Trung bình 96.675 · Nhẹ 6.833 · Chưa rõ 29.813.

**Nói:**
> Dữ liệu lấy từ DDInter 2.0, một cơ sở dữ liệu tương tác thuốc đã được công bố khoa học: 160 nghìn cặp tương tác giữa gần 2.000 hoạt chất.
> Gần 27 nghìn cặp ở mức nghiêm trọng. Gần 30 nghìn cặp chưa rõ mức độ, và nhóm giữ nguyên là "chưa rõ" chứ không đoán thành "nhẹ".
> Nhóm còn bổ sung khoảng 135 nghìn cặp mà file xuất của DDInter bỏ sót, ví dụ Sildenafil với Nitroglycerin, một cặp chống chỉ định.

---

## Slide 7 · Giới hạn và hướng phát triển  ⏱ 4:20 – 4:45 (25s)

**Trên slide:** Hai cột: "MEDLENS giúp bạn" / "MEDLENS không thay thế" + 2–3 hướng tiếp theo.

**Nói:**
> MEDLENS không thay thế bác sĩ hay dược sĩ. Nó giúp người bệnh biết cặp thuốc nào cần chú ý và chuẩn bị đúng câu hỏi trước khi đi khám.
> Hướng tiếp theo: [đánh giá độ chính xác cùng dược sĩ], [ứng dụng di động], [nhắc nhở từ tủ thuốc cá nhân].

---

## Slide 8 · Kết  ⏱ 4:45 – 4:55 (10s)

**Trên slide:** "Biết trước khi uống." · ddi-detect-agent.pages.dev · mã QR · Cảm ơn

**Nói:**
> Biết trước khi uống. Mời thầy cô và các bạn thử MEDLENS qua mã QR. Em xin cảm ơn.

---

### Ghi chú nguồn số liệu
- 160.235 cặp, 1.939 hoạt chất, phân mức Major/Moderate/Minor/Unknown: README, bản xuất DDInter 2.0 ngày 2026-10-23.
- 134.929 cặp bổ sung từ danh sách trên web DDInter (tổng 295.164): README.
- Kết quả demo: chụp từ bản production ngày 11/12/2026.
- Mình **không** đưa số liệu thống kê y tế bên ngoài (VD tỉ lệ tai biến do tương tác thuốc) vì chưa có nguồn kiểm chứng. Nếu nhóm có số liệu có nguồn, thêm vào slide 2 sẽ mạnh hơn.
