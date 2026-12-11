# MEDLENS: kịch bản thuyết trình 5 phút (v3)

**Cuộc thi:** U-Invent 9, VNUK Innovation Challenge 2026–2027
**Định dạng:** 10 slide 16:9 tiếng Việt, khoảng 5:00
**Phong cách:** kết hợp hướng 1 (khung kính mờ, thẻ xanh hoàng gia, tiêu đề tách đôi) và hướng 2 (nền xanh đêm, mạng tương tác 3D, điểm nhấn san hô cho mức *Nghiêm trọng*).
**Nguyên tắc số liệu:** mọi con số lấy từ báo cáo thuyết minh v5, từ kho mã hoặc từ khảo sát chuyên môn.

> Thay đổi so với v2: slide 2 kể câu chuyện thật về bà; chiều 2 được trình bày là chức năng của hệ thống (bỏ các nhãn "đặc tả", "giao diện dự kiến"); slide "Bên trong" chuyển lên ngay sau giải pháp; bỏ chữ "ứng dụng thật" ở slide chiều 1; bỏ nhãn "đánh giá tổng thể" ở slide khảo sát; thay slide "kiểm chứng tiếp theo" bằng slide **Giới hạn và lộ trình**; thêm slide **Ý nghĩa nhân văn**.

---

## Slide 1 · Bìa (0:00–0:10)

**Trên màn hình**
- **MED / LENS**: tiêu đề tách đôi quanh viên nang kính
- *Hệ thống cảnh báo tương tác thuốc hai chiều*
- U-Invent 9 · VNUK Innovation Challenge 2026–2027 · [Tên nhóm] · [Người hướng dẫn]

**Lời nói**
> "Xin chào hội đồng. Chúng em là nhóm [tên], và đây là MEDLENS, một hệ thống cảnh báo tương tác thuốc hai chiều."

---

## Slide 2 · Câu chuyện của bà (0:10–0:55)

**Trên màn hình.** Tiêu đề: *Bà mình uống thuốc từ nhiều phòng khám, vào viện mới biết là tương tác thuốc.* Ba nhịp kể từ trái sang phải:
1. **Nhiều phòng khám, nhiều đơn.** Mỗi nơi kê thêm thuốc cho bà (đơn 1, 2, 3 từ phòng khám A, B, C). Không ai nhìn thấy toàn bộ những thuốc bà đang uống cùng lúc.
2. **Một ngày, bà chóng mặt.** Triệu chứng xuất hiện trước khi ai kịp nghi ngờ; nguyên nhân lại nằm ngay trong những hộp thuốc ở nhà.
3. **Đến bệnh viện mới biết.** Bác sĩ xem lại toàn bộ thuốc: **tương tác thuốc**, phát hiện khi bà đã có triệu chứng. Thông tin này lẽ ra có thể biết sớm hơn, ngay tại nhà.

Dải chuyển ý: **Từ đó, hai câu hỏi:** thuốc của bà có tương tác không? · và cả nhà có hiểu đúng để làm đúng không?

**Lời nói**
> "Dự án bắt đầu từ chính bà của em. Bà khám ở nhiều phòng khám, mỗi nơi kê thêm một ít thuốc, và không ai nhìn thấy toàn bộ những gì bà đang uống. Một ngày bà bị chóng mặt. Phải đến khi vào bệnh viện, bác sĩ xem lại tất cả các thuốc, cả nhà mới biết đó là tương tác thuốc. Thông tin ấy lẽ ra có thể biết sớm hơn, ngay tại nhà. Từ đó nhóm đặt ra hai câu hỏi: thuốc có tương tác không, và người nhà có hiểu đúng cảnh báo để làm đúng không."

---

## Slide 3 · Giải pháp: cảnh báo hai chiều (0:55–1:30)

**Trên màn hình.** Tiêu đề: *Không chỉ cảnh báo, mà kiểm tra người dùng đã hiểu đúng chưa.* Hai đường ống kính, mỗi đường trả lời một câu hỏi của slide 2:
- **Chiều 1 · Cảnh báo có nguồn** (*Thuốc này có tương tác không?*): M1 Tiếp nhận ảnh / tên thuốc → M2 Chuẩn hóa hoạt chất → M3 Tra DDInter 2.0 → M4 Cảnh báo kèm nguồn
- **Chiều 2 · Kiểm tra cách hiểu** (*Người dùng đã hiểu đúng để làm đúng chưa?*): M5 Câu hỏi tình huống → M6 Phân loại hiểu sai E1–E4 → M7 Phản hồi đã thẩm định → M8 Đánh giá lại trên tình huống mới

Dải an toàn: **Câu trả lời của người dùng chỉ đổi phần giải thích, không đổi mức nghiêm trọng theo nguồn.**

**Lời nói**
> "MEDLENS trả lời hai câu hỏi đó bằng hai chiều. Chiều thứ nhất nhận ảnh hoặc tên thuốc, chuẩn hóa hoạt chất, tra DDInter 2.0 và đưa ra cảnh báo có nguồn. Chiều thứ hai hỏi lại người dùng bằng một tình huống, nhận ra họ đang hiểu sai theo kiểu nào, đưa phản hồi đúng với lỗi đó, rồi kiểm tra lại bằng một tình huống mới. Câu trả lời của người dùng không bao giờ làm thay đổi mức nghiêm trọng gốc."

---

## Slide 4 · Bên trong: dữ liệu quyết định, AI giải thích (1:30–2:00)

**Trên màn hình** (nền tối, mạng tương tác 3D của warfarin là hình chính):
- **DDInter 2.0:** 160.235 cặp tương tác, 1.939 hoạt chất (Nghiêm trọng 26.914 · Trung bình 96.675 · Nhẹ 6.833 · Chưa rõ 29.813)
- **Mức nghiêm trọng do mã nguồn quyết định**; AI không được đổi
- **Mỗi ý giải thích phải có trích dẫn [S1], [S2]…**; ý không có nguồn bị xóa tự động
- **Không có bản ghi ≠ an toàn**; "Chưa rõ" không bị coi là "Nhẹ"

**Lời nói**
> "Nền tảng của cả hai chiều là dữ liệu. Tri thức không đến từ trí nhớ của mô hình ngôn ngữ mà từ DDInter 2.0: hơn 160 nghìn cặp tương tác giữa gần 2.000 hoạt chất. Mức nghiêm trọng do dữ liệu quyết định, AI không được thay đổi. AI chỉ viết phần giải thích, mọi câu phải dẫn nguồn, câu nào không có nguồn sẽ bị hệ thống xóa."

---

## Slide 5 · Chiều 1: cảnh báo có nguồn (2:00–2:30)

**Trên màn hình.** Ảnh chụp màn hình (Hình 2 và 4) với ca T1: ảnh nhãn **Sildenafil 25 mg** + **Nitrostat 0,4 mg**. Thẻ số liệu:
- **2/2** hoạt chất đọc đúng từ ảnh
- **1** cặp mức Nghiêm trọng
- **3** tài liệu nguồn (2 nhãn FDA, 1 chuyên khảo)
- **18** ý giải thích có dẫn nguồn
- **~11 giây** từ ảnh vỏ hộp đến cảnh báo có nguồn

Ô phụ: Paracetamol + Vitamin C → **"Chưa đủ dữ liệu"**, không bao giờ kết luận là an toàn.

**Lời nói**
> "Với chiều thứ nhất, chúng em chụp hai nhãn thuốc thật, Sildenafil và Nitrostat. MEDLENS đọc đúng cả hai hoạt chất, phát hiện một cặp mức nghiêm trọng, đọc ba tài liệu gốc và đưa ra 18 ý đều có dẫn nguồn, trong khoảng 11 giây. Khi không có dữ liệu, như paracetamol với vitamin C, hệ thống trả lời 'chưa đủ dữ liệu' chứ không kết luận là an toàn."

---

## Slide 6 · Chiều 2: bốn dạng hiểu sai (2:30–3:05)

**Trên màn hình.** Tiêu đề: *Cùng một cảnh báo, hai cách hiểu sai nhận hai lời giải thích khác nhau.* Dòng phụ: mỗi câu trả lời được phân loại theo kiểu hiểu sai, rồi nhận đúng lời giải thích cho lỗi đó. Thẻ 2×2:
- **E1:** "Nghiêm trọng" = cấm dùng tuyệt đối → phân biệt mức nghiêm trọng với khuyến cáo xử trí
- **E2:** Chưa có triệu chứng = chưa có nguy cơ → nguy cơ có thể tồn tại trước khi có biểu hiện
- **E3:** Thấy cảnh báo thì phải tự ngừng thuốc → trao đổi với bác sĩ, dược sĩ trước khi thay đổi điều trị
- **E4:** Không có bản ghi = an toàn → giới hạn của dữ liệu và của khâu nhận diện

Bên phải: màn hình M6–M7 (Hình 9 và 10), lựa chọn A dẫn đến E2, lựa chọn B dẫn đến E3, hai phản hồi khác nhau.

**Lời nói**
> "Chiều thứ hai dựa trên bốn dạng hiểu sai thường gặp. Ví dụ, người nhà nghĩ 'bà chưa có triệu chứng thì chưa sao' là E2, còn 'thấy cảnh báo thì bỏ thuốc ngay' là E3. Cùng một cảnh báo, nhưng mỗi lỗi nhận một lời giải thích riêng, có nguồn. Sau đó người dùng làm một tình huống khác để kiểm tra họ thật sự vận dụng được, chứ không chỉ nhớ đáp án."

---

## Slide 7 · Khảo sát chuyên môn (3:05–3:35)

**Trên màn hình.** Tiêu đề: *38 trên 39 nhận xét từ chuyên môn đánh giá Đạt hoặc Tốt.* Hình chính là 39 viên kính, 38 màu xanh và 1 màu san hô. Số lớn **97,44%** (38/39 lượt nhận xét).
- Nhóm giữ lại 1 nhận xét "Không đạt" để rà soát và làm rõ nguyên nhân.
- Nguồn: đánh giá từ người khai báo chuyên môn y tế, 05–07/12/2026 (n = 39).

**Lời nói**
> "Chúng em đã mời những người có chuyên môn y tế dùng thử và đánh giá hệ thống. 38 trên 39 nhận xét đánh giá Đạt hoặc Tốt, tức 97,44%. Nhóm giữ lại nhận xét Không đạt duy nhất để tìm nguyên nhân và cải thiện."

---

## Slide 8 · Giới hạn và lộ trình (3:35–4:10)

**Trên màn hình.** Tiêu đề: *Nói rõ điều MEDLENS không làm, và những bước tiếp theo.*

**Giới hạn**
- Không chẩn đoán, không kê đơn, không thay thế bác sĩ hay dược sĩ
- Không khuyên tự ngừng hay đổi thuốc; mọi thay đổi cần hỏi nhân viên y tế
- Chỉ biết những cặp có trong dữ liệu: không có bản ghi nghĩa là "chưa đủ dữ liệu", không phải an toàn
- Ảnh mờ, đơn viết tay có thể làm đọc sai tên hoạt chất

**Lộ trình**
1. Rà soát nhận xét Không đạt từ khảo sát và hoàn thiện nội dung giải thích
2. Chuyên gia dược thẩm định toàn bộ tình huống và phản hồi E1–E4
3. Thử nghiệm với người dùng: đo tỷ lệ hiểu đúng trên tình huống mới
4. Cập nhật dữ liệu theo phiên bản, lưu vết mọi thay đổi

Dải nguyên tắc: **MEDLENS giúp người dùng hỏi đúng câu hỏi, còn quyết định điều trị thuộc về bác sĩ.**

**Lời nói**
> "Chúng em muốn nói rõ giới hạn. MEDLENS không chẩn đoán, không kê đơn và không bao giờ khuyên tự ngừng thuốc. Hệ thống chỉ biết những gì có trong dữ liệu, và ảnh quá mờ có thể bị đọc sai. Bước tiếp theo: rà soát nhận xét chưa đạt, nhờ chuyên gia dược thẩm định toàn bộ nội dung chiều hai, thử nghiệm với người dùng trên tình huống mới, và cập nhật dữ liệu có lưu vết."

---

## Slide 9 · Ý nghĩa nhân văn (4:10–4:45)

**Trên màn hình.** Tiêu đề: *Để không người bà nào phải vào viện mới biết.* Dòng phụ: người cao tuổi thường dùng nhiều thuốc, và người chăm sóc là người đầu tiên muốn kiểm tra. Ba thẻ:
- **01 · Phát hiện sớm, ngay tại nhà:** kiểm tra những hộp thuốc của ông bà trước khi có triệu chứng, không phải sau khi vào viện
- **02 · Người nhà hiểu đúng:** không hoảng sợ tự ngừng thuốc, cũng không chủ quan vì "chưa thấy gì"
- **03 · Đi khám với câu hỏi đúng:** mang danh sách thuốc và cảnh báo có nguồn để hỏi bác sĩ, dược sĩ

Dải giá trị: **thông tin thuốc đến sớm hơn, được hiểu đúng hơn, cho mỗi gia đình.**

**Lời nói**
> "Điều chúng em mong nhất là không người bà nào phải vào viện mới biết mình bị tương tác thuốc. Với MEDLENS, người nhà có thể kiểm tra ngay tại nhà, trước khi có triệu chứng; hiểu đúng cảnh báo, không hoảng sợ mà cũng không chủ quan; và đi khám với đúng câu hỏi cho bác sĩ, dược sĩ."

---

## Slide 10 · Kết (4:45–5:00)

**Trên màn hình.** **MEDLENS:** *Cảnh báo đúng. Hiểu đúng.* Đường dẫn ddi-detect-agent.pages.dev, mã QR, dòng "Cảm ơn hội đồng · Hỏi đáp".

**Lời nói**
> "MEDLENS không thay thế bác sĩ hay dược sĩ. Chúng em muốn mỗi cảnh báo thuốc không chỉ đúng mà còn được hiểu đúng. Xin cảm ơn hội đồng, chúng em sẵn sàng nhận câu hỏi."

---

### Bảng thời gian

| # | Slide | Thời lượng |
|---|---|---|
| 1 | Bìa | 0:10 |
| 2 | Câu chuyện của bà | 0:45 |
| 3 | Giải pháp hai chiều | 0:35 |
| 4 | Bên trong | 0:30 |
| 5 | Chiều 1: cảnh báo có nguồn | 0:30 |
| 6 | Chiều 2: E1–E4 | 0:35 |
| 7 | Khảo sát chuyên môn | 0:30 |
| 8 | Giới hạn và lộ trình | 0:35 |
| 9 | Ý nghĩa nhân văn | 0:35 |
| 10 | Kết | 0:15 |
| | **Tổng** | **5:00** |

### Cần nhóm xác nhận
1. Tên nhóm, đơn vị và người hướng dẫn cho slide 1.
2. Chi tiết câu chuyện của bà ở slide 2 (số phòng khám, có muốn nêu tên thuốc không). Slide hiện chỉ dùng những gì nhóm kể: nhiều phòng khám, chóng mặt, vào viện mới biết là tương tác thuốc.
3. Báo cáo thuyết minh v5 (mục 5 và 8.1) vẫn ghi M5–M8 "chưa được cài đặt" và các hình 8–11 là "giao diện dự kiến"; deck nay trình bày chiều 2 là chức năng của hệ thống. Nên cập nhật báo cáo cho khớp trước khi hội đồng đọc.
