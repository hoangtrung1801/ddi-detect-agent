# MEDLENS: kịch bản thuyết trình 5 phút (v4)

**Cuộc thi:** U-Invent 9, VNUK Innovation Challenge 2026–2027
**Định dạng:** 10 slide chính + 2 slide dự phòng, 16:9 tiếng Việt, khoảng 5:00
**Phong cách:** kết hợp hướng 1 (khung kính mờ, thẻ xanh hoàng gia, tiêu đề tách đôi) và hướng 2 (nền xanh đêm, mạng tương tác 3D, điểm nhấn san hô cho mức *Nghiêm trọng*).
**Nguyên tắc số liệu:** mọi con số lấy từ báo cáo thuyết minh v5, từ kho mã hoặc từ khảo sát chuyên môn.

> Thay đổi so với v3: chữ MEDLENS trên một hàng ở bìa; slide 2 có hình minh họa và đơn thuốc thật (Amlodipine, Glucosamine, Clarithromycin); M2 thành "Trích xuất và chuẩn hóa hoạt chất", M3 thành "Tra cứu cơ sở dữ liệu"; slide 4 chỉ còn số liệu (thêm 1.939 hoạt chất); ảnh hệ thống ở slide 5–6 to và dễ đọc; slide 6 giải thích ngắn gọn; slide 7 đổi tiêu đề khảo sát; slide 8 đổi thành "Hạn chế và lộ trình"; slide 9 nêu ý nghĩa với từng nhóm người; thêm 2 slide dự phòng (so sánh với chatbot AI đa dụng, kiến trúc hệ thống).

---

## Slide 1 · Bìa (0:00–0:10)

**Trên màn hình**
- **MEDLENS** trên một hàng, bên cạnh viên nang kính
- *Hệ thống cảnh báo tương tác thuốc hai chiều*
- U-Invent 9 · VNUK Innovation Challenge 2026–2027 · [Tên nhóm] · [Người hướng dẫn]

**Lời nói**
> "Xin chào hội đồng. Chúng em là nhóm [tên], và đây là MEDLENS, một hệ thống cảnh báo tương tác thuốc hai chiều."

---

## Slide 2 · Câu chuyện của bà (0:10–0:55)

**Trên màn hình.** Tiêu đề: *Bà mình uống thuốc từ nhiều phòng khám, vào viện mới biết là tương tác thuốc.* Bên trái là hình minh họa bà chóng mặt bên ba hộp thuốc. Bên phải là ba nhịp kể:
1. **Ba phòng khám, ba đơn thuốc:** Amlodipine 5 mg (tim mạch, huyết áp) · Glucosamine 1500 mg (cơ xương khớp) · Clarithromycin 500 mg (tai mũi họng, kháng sinh)
2. **Một ngày, bà chóng mặt.** Không ai nhìn thấy cả ba đơn cùng lúc, nên không ai nghĩ nguyên nhân nằm ngay trong tủ thuốc ở nhà.
3. **Vào viện mới biết:** **Amlodipine + Clarithromycin** là tương tác thuốc (DDInter 2.0: mức Trung bình). Kháng sinh làm tăng nồng độ thuốc huyết áp, gây tụt huyết áp và chóng mặt.

Dải chuyển ý: **Từ đó, hai câu hỏi:** thuốc của bà có tương tác không? · và cả nhà có hiểu đúng để làm đúng không?

**Lời nói**
> "Dự án bắt đầu từ chính bà của em. Bà khám ở ba nơi: phòng khám tim mạch kê amlodipine để hạ huyết áp, phòng khám xương khớp kê glucosamine, rồi tai mũi họng kê thêm kháng sinh clarithromycin. Một ngày bà bị chóng mặt. Vào bệnh viện, bác sĩ xem lại tất cả các thuốc mới biết: clarithromycin làm tăng nồng độ amlodipine, khiến huyết áp tụt. Không ai nhìn thấy cả ba đơn cùng lúc. Từ đó nhóm đặt ra hai câu hỏi: thuốc có tương tác không, và người nhà có hiểu đúng cảnh báo để làm đúng không."

---

## Slide 3 · Giải pháp: cảnh báo hai chiều (0:55–1:30)

**Trên màn hình.** Tiêu đề: *Không chỉ cảnh báo, mà kiểm tra người dùng đã hiểu đúng chưa.* Hai đường ống kính, mỗi đường trả lời một câu hỏi của slide 2:
- **Chiều 1 · Cảnh báo có nguồn** (*Thuốc này có tương tác không?*): M1 Tiếp nhận ảnh / tên thuốc → M2 Trích xuất và chuẩn hóa hoạt chất → M3 Tra cứu cơ sở dữ liệu → M4 Cảnh báo kèm nguồn
- **Chiều 2 · Kiểm tra cách hiểu** (*Người dùng đã hiểu đúng để làm đúng chưa?*): M5 Câu hỏi tình huống → M6 Phân loại hiểu sai E1–E4 → M7 Phản hồi đã thẩm định → M8 Đánh giá lại trên tình huống mới

Dải an toàn: **Câu trả lời của người dùng chỉ đổi phần giải thích, không đổi mức nghiêm trọng theo nguồn.**

**Lời nói**
> "MEDLENS trả lời hai câu hỏi đó bằng hai chiều. Chiều thứ nhất nhận ảnh hoặc tên thuốc, trích xuất và chuẩn hóa hoạt chất, tra cứu cơ sở dữ liệu và đưa ra cảnh báo có nguồn. Chiều thứ hai hỏi lại người dùng bằng một tình huống, nhận ra họ đang hiểu sai theo kiểu nào, đưa phản hồi đúng với lỗi đó, rồi kiểm tra lại bằng một tình huống mới. Câu trả lời của người dùng không bao giờ làm thay đổi mức nghiêm trọng gốc."

---

## Slide 4 · Bên trong: dữ liệu quyết định, AI giải thích (1:30–2:00)

**Trên màn hình** (nền tối, mạng tương tác 3D của warfarin là hình chính). Chỉ có số liệu, không có gạch đầu dòng:
- **1.939** hoạt chất trong danh mục chuẩn hóa
- **160.235** cặp tương tác từ DDInter 2.0
- Thanh mức độ: Nghiêm trọng 26.914 · Trung bình 96.675 · Nhẹ 6.833 · Chưa rõ 29.813

**Lời nói**
> "Nền tảng của cả hai chiều là dữ liệu: 1.939 hoạt chất và hơn 160 nghìn cặp tương tác từ DDInter 2.0. Mức nghiêm trọng do dữ liệu quyết định, AI không được thay đổi. AI chỉ viết phần giải thích, mọi câu phải dẫn nguồn, câu nào không có nguồn sẽ bị hệ thống xóa. Khi không có bản ghi, hệ thống không bao giờ nói là an toàn."

---

## Slide 5 · Chiều 1: cảnh báo có nguồn (2:00–2:30)

**Trên màn hình.** Bên phải là ảnh chụp lớn màn hình kết quả (Sildenafil + Nitroglycerin: kết luận, mức độ, gợi ý kèm nguồn [S1]). Bên trái là ca T1 (ảnh nhãn **Sildenafil 25 mg** + **Nitrostat 0,4 mg**) và thẻ số liệu: **2/2** hoạt chất đọc đúng · **1** cặp Nghiêm trọng · **3** tài liệu nguồn gốc · **18** ý có dẫn nguồn · **~11 giây** từ ảnh đến cảnh báo. Ô phụ: paracetamol + vitamin C → **"Chưa đủ dữ liệu"**.

**Lời nói**
> "Với chiều thứ nhất, chúng em chụp hai nhãn thuốc thật, Sildenafil và Nitrostat. MEDLENS đọc đúng cả hai hoạt chất, phát hiện một cặp mức nghiêm trọng và đưa ra kết luận: không nên dùng chung. Mỗi gợi ý đều có dẫn nguồn, tổng cộng 18 ý từ ba tài liệu gốc, trong khoảng 11 giây. Khi không có dữ liệu, hệ thống trả lời 'chưa đủ dữ liệu' chứ không kết luận là an toàn."

---

## Slide 6 · Chiều 2: kiểm tra cách hiểu (2:30–3:05)

**Trên màn hình.** Bên trái là bốn bước ngắn: ① Hỏi lại bằng một tình huống → ② Nhận ra người dùng hiểu sai kiểu nào → ③ Giải thích đúng chỗ sai → ④ Kiểm tra lại bằng tình huống mới. Bên dưới là bốn kiểu hiểu sai:
- **E1:** "Nghiêm trọng" là cấm dùng tuyệt đối
- **E2:** Chưa có triệu chứng là chưa sao
- **E3:** Có cảnh báo thì tự bỏ thuốc
- **E4:** Không có dữ liệu là an toàn

Bên phải là hai ảnh chụp lớn: chọn A → E2, chọn B → E3, mỗi lựa chọn nhận một lời giải thích khác nhau.

**Lời nói**
> "Chiều thứ hai rất đơn giản: hệ thống hỏi lại người dùng bằng một tình huống, nhận ra họ hiểu sai kiểu nào, giải thích đúng chỗ sai đó, rồi hỏi một tình huống mới để chắc rằng họ đã hiểu. Ví dụ, người nghĩ 'chưa có triệu chứng thì chưa sao' nhận lời giải thích E2; người nghĩ 'thấy cảnh báo thì bỏ thuốc' nhận lời giải thích E3. Cùng một cảnh báo, nhưng mỗi người nhận đúng điều mình cần."

---

## Slide 7 · Khảo sát chuyên môn (3:05–3:35)

**Trên màn hình.** Tiêu đề: *Nhóm đã khảo sát các chuyên gia, bác sĩ: 38/39 nhận xét đánh giá Đạt hoặc Tốt.* Hình chính là 39 viên kính, 38 màu xanh và 1 màu san hô. Số lớn **97,44%** (38/39 lượt nhận xét). Nhóm giữ lại 1 nhận xét "Không đạt" để rà soát và làm rõ nguyên nhân.

**Lời nói**
> "Nhóm đã khảo sát các chuyên gia và bác sĩ. 38 trên 39 nhận xét đánh giá Đạt hoặc Tốt, tức 97,44%. Nhóm giữ lại nhận xét Không đạt duy nhất để tìm nguyên nhân và cải thiện."

---

## Slide 8 · Hạn chế và lộ trình (3:35–4:10)

**Trên màn hình.** Tiêu đề: *Hạn chế và lộ trình.*

**Hạn chế hiện tại**
- **Dữ liệu:** chỉ cảnh báo được các cặp có trong DDInter 2.0; thuốc mới có thể chưa có
- **Đọc ảnh:** ảnh mờ, đơn viết tay có thể làm đọc sai hoạt chất
- **Nội dung chiều 2:** tình huống và phản hồi cần thêm chuyên gia dược thẩm định
- **Quy mô đánh giá:** mới có 39 nhận xét chuyên môn, chưa thử nghiệm rộng với người dùng

**Lộ trình**
1. Rà soát nhận xét Không đạt từ khảo sát và hoàn thiện nội dung giải thích
2. Chuyên gia dược thẩm định toàn bộ tình huống và phản hồi E1–E4
3. Thử nghiệm với người dùng: đo tỷ lệ hiểu đúng trên tình huống mới
4. Cập nhật dữ liệu theo phiên bản, lưu vết mọi thay đổi

Dải nguyên tắc: **MEDLENS hỗ trợ người dùng hỏi đúng câu hỏi; quyết định điều trị thuộc về bác sĩ.**

**Lời nói**
> "MEDLENS vẫn còn hạn chế. Hệ thống chỉ cảnh báo được những cặp có trong dữ liệu, ảnh quá mờ có thể bị đọc sai, nội dung chiều hai cần thêm chuyên gia dược thẩm định, và quy mô đánh giá mới là 39 nhận xét. Vì vậy bước tiếp theo là rà soát nhận xét chưa đạt, thẩm định nội dung, thử nghiệm với người dùng và cập nhật dữ liệu có lưu vết."

---

## Slide 9 · Ý nghĩa nhân văn (4:10–4:45)

**Trên màn hình.** Tiêu đề: *Ý nghĩa nhân văn.* Dòng phụ: để không người bà nào phải vào viện mới biết mình bị tương tác thuốc. Bốn thẻ 2×2:
- **Người cao tuổi:** thuốc từ nhiều phòng khám được kiểm tra cùng nhau; nguy cơ được phát hiện trước khi có triệu chứng
- **Bệnh nhân:** hiểu thuốc mình đang dùng; không tự ý bỏ thuốc, cũng không chủ quan, biết hỏi đúng câu hỏi
- **Người thân:** con cháu kiểm tra được tủ thuốc của ông bà ngay tại nhà, hiểu đúng cảnh báo để chăm sóc đúng và bớt lo lắng
- **Bác sĩ, dược sĩ:** người bệnh đến với danh sách thuốc và cảnh báo có nguồn, nên buổi tư vấn nhanh và chính xác hơn

Dải giá trị: **thông tin thuốc đến sớm hơn, được hiểu đúng hơn, cho mỗi gia đình.**

**Lời nói**
> "MEDLENS có ý nghĩa với nhiều người. Với người cao tuổi, thuốc từ nhiều nơi được kiểm tra cùng nhau, trước khi có triệu chứng. Với bệnh nhân, họ hiểu thuốc mình dùng và không tự ý bỏ thuốc. Với người thân, con cháu có thể kiểm tra tủ thuốc của ông bà ngay tại nhà. Và với bác sĩ, dược sĩ, người bệnh đến khám với danh sách thuốc và cảnh báo có nguồn, nên buổi tư vấn nhanh và chính xác hơn. Chúng em mong không người bà nào phải vào viện mới biết."

---

## Slide 10 · Kết (4:45–5:00)

**Trên màn hình.** **MEDLENS:** *Cảnh báo đúng. Hiểu đúng.* Đường dẫn ddi-detect-agent.pages.dev, mã QR, dòng "Cảm ơn hội đồng · Hỏi đáp".

**Lời nói**
> "MEDLENS không thay thế bác sĩ hay dược sĩ. Chúng em muốn mỗi cảnh báo thuốc không chỉ đúng mà còn được hiểu đúng. Xin cảm ơn hội đồng, chúng em sẵn sàng nhận câu hỏi."

---

## Slide dự phòng (chỉ dùng khi hội đồng hỏi)

### B1 · So sánh với chatbot AI đa dụng
Bảng ba cột (tiêu chí · chatbot AI đa dụng như ChatGPT, Gemini · MEDLENS):
- **Mức nghiêm trọng:** mô hình tự suy luận, có thể khác nhau giữa các lần hỏi · lấy từ DDInter 2.0, cố định mỗi cặp
- **Nguồn trích dẫn:** có thể không có hoặc khó kiểm chứng · mỗi ý có [S1], [S2]…; ý không nguồn bị xóa
- **Khi thiếu dữ liệu:** có thể vẫn trả lời chắc chắn · "Chưa đủ dữ liệu", không kết luận an toàn
- **Ảnh vỏ hộp thuốc:** đọc được chữ, không đối chiếu danh mục chuẩn · trích xuất và chuẩn hóa về 1.939 hoạt chất
- **Kiểm tra cách hiểu:** không có · chiều 2 nhận ra hiểu sai E1–E4

> Gợi ý trả lời: "MEDLENS cũng dùng mô hình ngôn ngữ, nhưng chỉ để đọc ảnh và viết giải thích. Mức nghiêm trọng luôn lấy từ cơ sở dữ liệu, nên cùng một cặp thuốc luôn cho cùng một mức, và mọi câu đều có nguồn."

### B2 · Kiến trúc hệ thống
Bốn cột: **Người dùng** (ảnh, đơn hoặc tên thuốc → cảnh báo có nguồn, PDF, gửi người thân) → **Web app** React + Vite (kiểm tra thuốc, kiểm tra cách hiểu, tủ thuốc, đồ thị 3D) ↔ **Máy chủ API Hono (Node.js)**: trích xuất từ ảnh (M1), chuẩn hóa hoạt chất bằng bí danh và vector ngữ nghĩa (M2), tác tử DDI pi-agent-core `resolve_drugs → check_interactions → submit_report` (M3–M4), bộ kiểm soát an toàn, chiều 2 (M5–M8) ↔ **Dữ liệu và nguồn**: DDInter 2.0 trên SQLite, nhãn thuốc FDA (openFDA, DailyMed), PubMed, tủ thuốc.

> Gợi ý trả lời: "AI chỉ đọc ảnh và viết giải thích; mức nghiêm trọng luôn lấy từ cơ sở dữ liệu. Bộ kiểm soát xóa mọi câu không có nguồn trước khi trả kết quả."

### Bảng thời gian

| # | Slide | Thời lượng |
|---|---|---|
| 1 | Bìa | 0:10 |
| 2 | Câu chuyện của bà | 0:45 |
| 3 | Giải pháp hai chiều | 0:35 |
| 4 | Bên trong | 0:30 |
| 5 | Chiều 1: cảnh báo có nguồn | 0:30 |
| 6 | Chiều 2: kiểm tra cách hiểu | 0:35 |
| 7 | Khảo sát chuyên môn | 0:30 |
| 8 | Hạn chế và lộ trình | 0:35 |
| 9 | Ý nghĩa nhân văn | 0:35 |
| 10 | Kết | 0:15 |
| | **Tổng** | **5:00** |

### Cần nhóm xác nhận
1. Tên nhóm, đơn vị và người hướng dẫn cho slide 1.
2. Đơn thuốc ở slide 2 (Amlodipine, Glucosamine, Clarithromycin) là ví dụ thực tế nhóm chọn để khớp câu chuyện: cặp Amlodipine + Clarithromycin có trong DDInter 2.0 (mức Trung bình) và gây tụt huyết áp, chóng mặt. Nếu bà dùng thuốc khác, thay bằng thuốc thật của bà.
3. Báo cáo thuyết minh v5 (mục 5 và 8.1) vẫn ghi M5–M8 "chưa được cài đặt"; deck trình bày chiều 2 là chức năng của hệ thống. Nên cập nhật báo cáo cho khớp.
4. Ảnh minh họa bà ở slide 2 là hình vẽ; có thể thay bằng ảnh thật nếu gia đình đồng ý.
