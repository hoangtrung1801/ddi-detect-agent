# MEDLENS: kịch bản thuyết trình 5 phút (v2)

**Cuộc thi:** U-Invent 9, VNUK Innovation Challenge 2026–2027
**Định dạng:** 9 slide 16:9 tiếng Việt, khoảng 5:00
**Phong cách:** kết hợp hướng 1 (khung kính mờ, thẻ xanh hoàng gia, tiêu đề tách đôi) và hướng 2 (nền xanh đêm, mạng tương tác 3D, điểm nhấn san hô cho mức *Nghiêm trọng*).
**Nguyên tắc số liệu:** mọi con số lấy từ báo cáo thuyết minh v5, từ kho mã hoặc từ khảo sát chuyên môn. Phân hệ chiều 2 (M5–M8) luôn được ghi là *giao diện dự kiến*, vì báo cáo nói rõ phân hệ này chưa được cài đặt.

> Thay đổi so với v1: slide vấn đề kể bằng một câu chuyện; slide giải pháp trình bày hệ thống **hai chiều**; thêm slide riêng cho chiều 2 (E1–E4) và slide **khảo sát chuyên môn 38/39**; bỏ slide công nghệ riêng và gộp phần đó vào slide "Bên trong".

---

## Slide 1 · Bìa (0:00–0:15)

**Trên màn hình**
- **MED / LENS**: tiêu đề tách đôi quanh viên nang kính chứa mạng tương tác
- *Hệ thống cảnh báo tương tác thuốc hai chiều*
- U-Invent 9 · VNUK Innovation Challenge 2026–2027 · [Tên nhóm] · [Người hướng dẫn]

**Lời nói**
> "Xin chào hội đồng. Chúng em là nhóm [tên]. Dự án của chúng em là MEDLENS, một hệ thống cảnh báo tương tác thuốc **hai chiều**."

---

## Slide 2 · Câu chuyện: cảnh báo đúng chưa chắc đã được hiểu đúng (0:15–1:05)

**Trên màn hình.** Ba nhịp kể từ trái sang phải:
1. **Hai đơn thuốc, hai thời điểm.** Bố của Lan, 68 tuổi, đang dùng *spironolactone*. Một phòng khám khác kê thêm *lisinopril*.
2. **Một cảnh báo.** Lan tra cứu và gặp nhãn **Nghiêm trọng: nguy cơ tăng kali máu.**
3. **Hai phản ứng, cả hai đều chưa đúng:**
   - 💬 "Bố vẫn khỏe mà, chắc không sao." → chủ quan
   - 💬 "Phải bỏ ngay một thuốc!" → tự ý ngừng thuốc

Dải kết luận: **Khoảng trống không nằm ở chỗ thiếu thông tin, mà ở chỗ hiểu sai thông tin.**
Chú thích nhỏ: *Tình huống giả định để mô tả nhu cầu.*

**Lời nói**
> "Hãy hình dung bố của Lan, 68 tuổi. Bác sĩ tim mạch kê spironolactone, sau đó một phòng khám khác kê thêm lisinopril cho huyết áp. Lan cẩn thận tra cứu và thấy cảnh báo 'Nghiêm trọng, nguy cơ tăng kali máu'. Thông tin đó đúng. Nhưng Lan có thể phản ứng theo hai cách: 'Bố vẫn khỏe, chắc không sao', hoặc 'phải bỏ ngay một thuốc'. Cả hai đều chưa đúng. Cảnh báo đúng không đồng nghĩa với hiểu đúng, và đó là khoảng trống MEDLENS muốn giải quyết."

---

## Slide 3 · Giải pháp: cảnh báo hai chiều (1:05–1:45)

**Trên màn hình.** Tiêu đề: *MEDLENS: không chỉ cảnh báo, mà kiểm tra người dùng đã hiểu đúng chưa.* Hai đường ống kính chạy song song:
- **Chiều 1 · Cảnh báo có nguồn** (đã chạy trên web): M1 Tiếp nhận ảnh / tên thuốc → M2 Chuẩn hóa hoạt chất → M3 Tra DDInter 2.0 → M4 Cảnh báo kèm nguồn
- **Chiều 2 · Kiểm tra cách hiểu** (đã đặc tả, giao diện dự kiến): M5 Câu hỏi tình huống → M6 Phân loại hiểu sai E1–E4 → M7 Phản hồi đã thẩm định → M8 Đánh giá lại trên tình huống mới

Dải an toàn: **Câu trả lời của người dùng chỉ thay đổi phần giải thích, không bao giờ thay đổi mức nghiêm trọng theo nguồn.**

**Lời nói**
> "MEDLENS hoạt động theo hai chiều. Ở chiều thứ nhất, hệ thống nhận ảnh hoặc tên thuốc, chuẩn hóa hoạt chất, tra cứu DDInter 2.0 và hiển thị cảnh báo có nguồn. Phần này đã chạy trên web. Ở chiều thứ hai, hệ thống hỏi lại người dùng bằng một tình huống, nhận ra họ đang hiểu sai theo kiểu nào, đưa phản hồi đúng với lỗi đó, rồi kiểm tra lại bằng một tình huống mới. Câu trả lời của người dùng không bao giờ làm thay đổi mức nghiêm trọng gốc."

---

## Slide 4 · Chiều 1 trên ứng dụng thật (1:45–2:25)

**Trên màn hình.** Tiêu đề: *Từ ảnh vỏ hộp đến cảnh báo có nguồn trong khoảng 11 giây.* Ảnh chụp màn hình thật (Hình 2–4) với ca T1: ảnh nhãn **Sildenafil 25 mg** + **Nitrostat 0,4 mg**. Dải số liệu:
- **2/2** hoạt chất đọc đúng từ ảnh
- **1** cặp mức Nghiêm trọng
- **3** tài liệu nguồn (2 nhãn FDA, 1 chuyên khảo)
- **18** ý có dẫn nguồn
- **~11 giây** xử lý

Ô phụ (Hình 7): Paracetamol + Vitamin C → **"Chưa đủ dữ liệu"**. Không có ghi nhận không có nghĩa là an toàn.

**Lời nói**
> "Đây là chiều thứ nhất trên ứng dụng thật. Chúng em chụp hai nhãn thuốc thật, Sildenafil và Nitrostat. MEDLENS đọc đúng cả hai hoạt chất, phát hiện một cặp mức nghiêm trọng, đọc ba tài liệu gốc và đưa ra 18 ý đều có dẫn nguồn, trong khoảng 11 giây. Khi không có dữ liệu, như paracetamol với vitamin C, hệ thống trả lời 'chưa đủ dữ liệu' chứ không kết luận là an toàn."

---

## Slide 5 · Chiều 2: bốn dạng hiểu sai (2:25–3:10)

**Trên màn hình.** Tiêu đề: *Cùng một cảnh báo, hai cách hiểu sai cần hai lời giải thích khác nhau.* Thẻ 2×2:
- **E1:** "Nghiêm trọng" = chống chỉ định tuyệt đối → phân biệt mức nghiêm trọng với khuyến cáo xử trí
- **E2:** Chưa có triệu chứng = không có nguy cơ → nguy cơ có thể tồn tại trước khi có biểu hiện
- **E3:** Thấy cảnh báo thì phải tự ngừng thuốc → trao đổi với bác sĩ, dược sĩ trước khi thay đổi điều trị
- **E4:** Không có bản ghi = an toàn → giới hạn của dữ liệu và của khâu nhận diện

Bên cạnh là giao diện dự kiến M6–M7 (Hình 9 và 10): lựa chọn A dẫn đến E2, lựa chọn B dẫn đến E3, hai phản hồi khác nhau. Nhãn: **Giao diện dự kiến, nội dung chờ chuyên gia dược rà soát.**

**Lời nói**
> "Chiều thứ hai dựa trên bốn dạng hiểu sai thường gặp. Ví dụ, phản ứng 'bố vẫn khỏe' trong câu chuyện là E2, còn 'bỏ thuốc ngay' là E3. Cùng một cảnh báo, nhưng mỗi lỗi nhận một lời giải thích riêng đã được thẩm định, có nguồn và có phiên bản. Sau đó người dùng làm một tình huống khác để xem họ có thật sự vận dụng được hay chỉ nhớ đáp án. Đây là giao diện dự kiến; nội dung sẽ được chuyên gia dược rà soát trước khi thử nghiệm."

---

## Slide 6 · Bên trong: dữ liệu quyết định, AI giải thích (3:10–3:45)

**Trên màn hình** (nền tối, mạng tương tác 3D của warfarin là hình chính):
- **DDInter 2.0:** 160.235 cặp tương tác, 1.939 hoạt chất (Nghiêm trọng 26.914 · Trung bình 96.675 · Nhẹ 6.833 · Chưa rõ 29.813)
- **Mức nghiêm trọng do mã nguồn quyết định**; AI không được đổi
- **Mỗi ý giải thích phải có trích dẫn [S1], [S2]…**; ý không có nguồn bị xóa tự động
- **Không có bản ghi ≠ an toàn**; "Chưa rõ" không bị coi là "Nhẹ"

**Lời nói**
> "Bên trong, tri thức không đến từ trí nhớ của mô hình ngôn ngữ mà từ DDInter 2.0: hơn 160 nghìn cặp tương tác giữa gần 2.000 hoạt chất. Mức nghiêm trọng do mã nguồn quyết định và AI không được thay đổi. AI chỉ viết phần giải thích, và mọi câu đều phải dẫn nguồn; câu nào không có nguồn sẽ bị hệ thống xóa."

---

## Slide 7 · Khảo sát chuyên môn (3:45–4:15)

**Trên màn hình.** Tiêu đề: *38 trên 39 nhận xét từ chuyên môn đánh giá Đạt hoặc Tốt.* Hình chính là 39 viên kính, trong đó 38 màu xanh và 1 màu san hô. Số lớn **97,44%** (38/39 lượt nhận xét).
- Nhóm giữ lại 1 nhận xét "Không đạt" để rà soát và làm rõ nguyên nhân.
- Nhãn: *Đánh giá tổng thể, không phải độ chính xác.*
- Nguồn: đánh giá từ người khai báo chuyên môn y tế, 05–07/12/2026 (n = 39).

**Lời nói**
> "Chúng em đã mời những người có chuyên môn y tế dùng thử và đánh giá. 38 trên 39 nhận xét đánh giá Đạt hoặc Tốt, tức 97,44%. Đây là đánh giá tổng thể, chưa phải thước đo độ chính xác. Nhóm giữ lại nhận xét Không đạt duy nhất để tìm nguyên nhân."

---

## Slide 8 · Kiểm chứng tiếp theo (4:15–4:45)

**Trên màn hình.** Tiêu đề: *Hiệu quả của chiều 2 là giả thuyết cần kiểm chứng.*
- **Thử nghiệm đối chứng:** 30–40 người trưởng thành không có chuyên môn dược, phân ngẫu nhiên vào nhóm A (cảnh báo một chiều) và nhóm B (MEDLENS hai chiều)
- **Chỉ số chính:** tỷ lệ hiểu đúng trên tình huống mới. **Chỉ số phụ:** hành động phù hợp, tự tin sai lệch, thời gian hoàn thành
- **Lộ trình:** ① Tích hợp M5–M8 → ② Chuyên gia dược rà soát ngân hàng tình huống → ③ Thử nghiệm → ④ Báo cáo trung thực, kể cả khi kết quả không như mong đợi
- Giới hạn: MEDLENS không chẩn đoán, không kê đơn, không đề nghị tự ngừng hay đổi thuốc

**Lời nói**
> "Chúng em không coi hiệu quả của chiều thứ hai là điều đã chứng minh. Bước tiếp theo là hoàn thiện M5 đến M8, nhờ chuyên gia dược rà soát nội dung, rồi thử nghiệm đối chứng với 30 đến 40 người: một nhóm chỉ đọc cảnh báo, một nhóm dùng MEDLENS hai chiều. Chỉ số chính là tỷ lệ hiểu đúng trên một tình huống hoàn toàn mới."

---

## Slide 9 · Kết (4:45–5:00)

**Trên màn hình.** **MEDLENS:** *Cảnh báo đúng. Hiểu đúng.* Đường dẫn ddi-detect-agent.pages.dev, mã QR, dòng "Cảm ơn hội đồng · Hỏi đáp".

**Lời nói**
> "MEDLENS không thay thế bác sĩ hay dược sĩ. Chúng em muốn mỗi cảnh báo thuốc không chỉ đúng mà còn được hiểu đúng. Xin cảm ơn hội đồng, chúng em sẵn sàng nhận câu hỏi."

---

### Bảng thời gian

| # | Slide | Thời lượng |
|---|---|---|
| 1 | Bìa | 0:15 |
| 2 | Câu chuyện | 0:50 |
| 3 | Giải pháp hai chiều | 0:40 |
| 4 | Chiều 1 trên ứng dụng thật | 0:40 |
| 5 | Chiều 2: E1–E4 | 0:45 |
| 6 | Bên trong | 0:35 |
| 7 | Khảo sát chuyên môn | 0:30 |
| 8 | Kiểm chứng tiếp theo | 0:30 |
| 9 | Kết | 0:15 |
| | **Tổng** | **5:00** |

### Cần nhóm xác nhận
1. Tên nhóm, đơn vị và người hướng dẫn cho slide 1.
2. Có nói về số ca kiểm thử tự động không? Báo cáo ghi hai số khác nhau (101/101 ở mục 6.1 và 115/115 ở bảng 6.1), nên deck hiện chưa dùng con số này.
3. Tên nhân vật "Lan" trong câu chuyện có thể đổi.
