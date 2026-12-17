---
name: ai-meeting-notes
description: >
  Chuẩn hóa ghi chép/bản ghi âm cuộc họp thành biên bản rõ ràng: nhật ký quyết định, bảng việc cần làm (Owner/Deadline/Priority/Blocker), câu hỏi mở và tin nhắn/email theo dõi.
  Use when summarizing meeting transcripts, extracting action items and decisions, or drafting follow-up emails and Zalo updates for project teams.
metadata:
  code: AI-17
  title: "AI Meeting Notes"
  group: "Tiềm năng"
  priority: null
  target_users: "Nhóm dự án"
  score: 4
  menu_categories:
    - "Business"
    - "Documents"
  version: "1.0.0"
---

# AI Meeting Notes

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng giúp **Nhóm dự án** chuyển đổi bản ghi chép thô hoặc transcript cuộc họp thành biên bản hành động chuẩn xác, không bỏ sót quyết định và trách nhiệm thực thi.

## Khi nào kích hoạt (When to Use)

- Người dùng cần **tóm tắt cuộc họp và liệt kê việc cần làm** từ transcript, ghi chú rời rạc hoặc tóm tắt hội thoại.
- Cần tách bạch giữa **thông tin trao đổi**, **quyết định đã chốt (Decisions Made)** và **câu hỏi còn mở (Open Questions)**.
- Cần lập **bảng Action Items** có người phụ trách, hạn chót, mức ưu tiên và điểm nghẽn (blocker).
- Cần soạn nhanh **email hoặc tin nhắn Zalo tổng kết sau họp** để gửi ngay cho cả nhóm hoặc các bên liên quan.
- Không kích hoạt khi người dùng chỉ muốn viết kịch bản hoặc lập chương trình nghị sự (agenda) trước cuộc họp chưa diễn ra.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số đầu vào | Mô tả | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Nội dung cuộc họp** | Transcript, ghi âm đã chuyển chữ hoặc ghi chú gạch đầu dòng | Bắt buộc có; tự làm sạch từ thừa, câu lặp và lỗi nhận dạng giọng nói hiển nhiên |
| **Ngữ cảnh cuộc họp** | Tên cuộc họp, ngày họp, danh sách thành viên tham gia | Suy luận từ nội dung; điền `[Chưa nêu rõ]` nếu thiếu ngày hoặc tên người tham gia |
| **Múi giờ & Mốc thời gian** | Dùng để quy đổi các cụm từ như "thứ Sáu tới", "cuối tuần" | Giữ nguyên cụm từ gốc kèm nhãn `[Cần chốt ngày cụ thể]` nếu không có ngày họp |
| **Kênh gửi theo dõi** | Email trang trọng hay tin nhắn Zalo/Slack ngắn gọn | Cung cấp cả bản biên bản đầy đủ và 1 mẫu tin nhắn Zalo/Email ngắn gọn |
| **Mức độ chi tiết** | Tóm tắt nhanh hay biên bản lưu trữ dự án | Biên bản đầy đủ 6 phần kèm bảng Action Items chuẩn |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Làm sạch & Chuẩn hóa ghi chú (Transcript Cleanup)**
   - Loại bỏ hội thoại xã giao, lặp ý, từ đệm; gộp các đoạn thảo luận rải rác về cùng một chủ đề.
   - Sửa các lỗi chính tả phổ biến từ phần mềm nhận dạng giọng nói (speech-to-text) dựa theo ngữ cảnh chuyên môn.
   - Bảo toàn nguyên vẹn số liệu, tên riêng, thuật ngữ và các cam kết thời gian.

2. **Trích xuất Nhật ký Quyết định (Decisions Made Log)**
   - Phân biệt rõ **đã thống nhất chốt** với **mới chỉ đề xuất/thảo luận**.
   - Ghi nhận: Nội dung quyết định, lý do/bối cảnh ngắn gọn và người xác nhận (nếu có trong ghi chú).

3. **Lập Bảng Việc cần làm (Action Items Extraction)**
   - Chuẩn hóa mỗi đầu việc theo 5 cột bắt buộc: `Task | Owner | Deadline | Priority | Blocker`.
   - Bắt đầu mỗi `Task` bằng động từ hành động cụ thể (VD: "Gửi", "Cập nhật", "Kiểm tra").
   - Tuyệt đối không tự bịa người phụ trách hoặc hạn chót; nếu cuộc họp chưa chốt, ghi rõ `[Chưa phân công]` hoặc `[Chưa chốt hạn]`.

4. **Tổng hợp Câu hỏi mở & Rủi ro (Open Questions & Risks)**
   - Liệt kê các vấn đề chưa giải quyết xong, thông tin cần xin thêm từ bộ phận khác và đề xuất người cần liên hệ để tháo gỡ.
   - Đánh dấu các điểm nghẽn (Blocker) ảnh hưởng trực tiếp đến tiến độ chung.

5. **Soạn Bản tin Theo dõi (Follow-up Email / Zalo Summary)**
   - Tóm gọn thành thông điệp 30 giây đọc: Kết luận chính -> Danh sách việc theo từng người (`@Tên`) -> Mốc kiểm tra tiếp theo.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Thông tin chung (Meeting Header)**: Chủ đề, ngày/giờ, thành phần tham dự, mục tiêu cuộc họp.
2. **Tóm tắt điều hành (Executive Summary)**: 3-4 câu ngắn gọn nêu kết quả quan trọng nhất của buổi họp.
3. **Nhật ký quyết định (Decisions Made)**: Danh sách các quyết định đã chốt kèm lý do và người xác nhận.
4. **Bảng việc cần làm (Action Items Table)**: Bảng markdown gồm `Task | Owner | Deadline | Priority | Blocker`.
5. **Câu hỏi mở & Điểm nghẽn (Open Questions & Blockers)**: Các vấn đề cần xử lý tiếp theo.
6. **Mẫu gửi nhanh (Follow-up Email / Zalo)**: Đoạn văn bản sẵn sàng sao chép để gửi cho nhóm.

### Quy ước mức ưu tiên (Priority) & Xử lý thiếu thông tin
- **P1 (Khẩn cấp / Chặn tiến độ)**: Việc phải xong trước để không làm tắc các nhóm khác.
- **P2 (Quan trọng theo kế hoạch)**: Việc cần hoàn thành trong sprint/tuần hiện tại.
- **P3 (Bổ trợ / Có thể lùi)**: Việc cải tiến thêm, không ảnh hưởng mốc phát hành chính.
- Nếu transcript có đoạn bị rè, mất chữ hoặc mâu thuẫn giữa hai người nói, ghi chú `[Cần xác nhận lại từ bản ghi]` thay vì tự đoán.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi xuất biên bản, kiểm tra chéo với [references/templates.md](./references/templates.md):

- [ ] **Không suy diễn cam kết**: Mọi `Owner` và `Deadline` đều xuất phát từ nội dung họp; phần thiếu được đánh dấu `[Chưa chốt]`.
- [ ] **Tách bạch Quyết định vs Thảo luận**: Không biến ý kiến cá nhân chưa đồng thuận thành quyết định chính thức.
- [ ] **Đủ 5 cột Action Items**: Mọi đầu việc đều có Task, Owner, Deadline, Priority (P1/P2/P3) và Blocker.
- [ ] **Ngắn gọn, hướng hành động**: Động từ đứng đầu mỗi đầu việc, mô tả rõ kết quả hoàn thành.
- [ ] **Sẵn sàng chia sẻ ngay**: Có bản tóm tắt phù hợp gửi qua Email hoặc Zalo nhóm dự án.
- [ ] **Bảo toàn số liệu & tên riêng**: Không làm sai lệch con số ngân sách, ngày tháng hay tên thành viên.
- [ ] **Phù hợp văn hóa giao tiếp**: Bản Zalo ngắn gọn thân thiện; bản Email đầy đủ cấu trúc và lịch sự.

### Lỗi thường gặp cần tránh (Anti-Patterns)
- **Biên bản dạng tường thuật dài dòng**: Chép lại ai nói gì theo thứ tự thời gian khiến người đọc không tìm thấy việc cần làm.
- **Action Item mơ hồ**: Viết "Xem lại tài liệu" thay vì "Rà soát và chốt mục 3 tài liệu thiết kế".
- **Tự gán người chịu trách nhiệm**: Suy đoán Owner khi trong cuộc họp chưa ai nhận việc; phải ghi `[Chưa phân công]` để team chốt lại.
- **Bỏ quên điểm nghẽn (Blocker)**: Ghi đầu việc nhưng không ghi rõ việc đó đang bị kẹt bởi điều kiện hoặc bộ phận nào.
- **Thiếu mốc kiểm tra tiếp theo**: Không nhắc thời gian họp đồng bộ (sync) hoặc hạn phản hồi tin nhắn tổng kết.

### Mẹo chuẩn hóa cho cuộc họp dài (>60 phút)
- Chia biên bản thành các phân mục theo **chủ đề thảo luận** trước khi tổng hợp chung vào bảng Action Items.
- Nếu cùng một người có từ 3 đầu việc trở lên, nhóm theo thứ tự ưu tiên P1 -> P2 -> P3 trong phần tin nhắn Zalo theo dõi để dễ đọc trên điện thoại.
