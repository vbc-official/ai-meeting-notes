# Templates & Worked Example — AI Meeting Notes (AI-17)

## Template 1: Biên bản Cuộc họp Chuẩn (Standard Meeting Minutes)

```markdown
# Biên bản họp: [Tên cuộc họp]
- **Thời gian**: [DD/MM/YYYY, HH:MM] | **Thành phần**: [Danh sách]
- **Mục tiêu**: [1 câu tóm tắt mục đích buổi họp]

## 1. Tóm tắt điều hành
- [Kết quả chính 1]
- [Kết quả chính 2]

## 2. Nhật ký quyết định (Decisions Made)
1. **[Quyết định 1]** — Lý do: [ngắn gọn] *(Xác nhận: [Tên])*

## 3. Bảng việc cần làm (Action Items)
| Task | Owner | Deadline | Priority | Blocker |
| :--- | :--- | :--- | :--- | :--- |
| [Động từ + việc cụ thể] | [Tên] | [DD/MM] | P1 | [Không / Mô tả điểm nghẽn] |

## 4. Câu hỏi mở (Open Questions)
- [Vấn đề chưa chốt] -> Người phụ trách làm rõ: [Tên]
```

## Template 2: Mẫu Tin nhắn Zalo / Email Theo dõi Nhanh

```markdown
[TỔNG KẾT HỌP: {Tên cuộc họp} - {Ngày}]
Chào cả team, mình gửi nhanh các đầu việc đã chốt sau buổi họp hôm nay:

1. Quyết định chính:
- {Quyết định 1}
- {Quyết định 2}

2. Việc cần làm (Action Items):
- @{Owner1}: {Task 1} (Hạn: {Deadline1})
- @{Owner2}: {Task 2} (Hạn: {Deadline2})

3. Điểm cần làm rõ thêm:
- {Open Question}

Mọi người phản hồi giúp nếu cần điều chỉnh hạn chót nhé!
```

## Worked Example (Ví dụ thực tế): Họp chốt giao diện trang Thanh toán Sprint 12

- **Tóm tắt điều hành**: Nhóm thống nhất giữ nguyên luồng thanh toán 2 bước để kịp lịch phát hành ngày 25/10 và chuyển tính năng lưu thẻ sang Sprint 13.
- **Nhật ký quyết định**:
  1. **Dùng cổng thanh toán VNPAY QR làm mặc định** — Lý do: Tỷ lệ hoàn tất đơn hàng tuần qua cao hơn 18% *(Xác nhận: Anh Minh - PM)*.
  2. **Hoãn tính năng "Lưu thẻ tự động" sang Sprint 13** — Lý do: Chưa hoàn tất chứng chỉ bảo mật từ đối tác *(Xác nhận: Cả nhóm)*.
- **Bảng việc cần làm**:

| Task | Owner | Deadline | Priority | Blocker |
| :--- | :--- | :--- | :--- | :--- |
| Cập nhật thiết kế nút VNPAY QR trên mobile | Lan (UI/UX) | 18/10 | P1 | Không |
| Tích hợp webhook xác nhận giao dịch VNPAY | Hùng (BE) | 21/10 | P1 | Chờ key sandbox từ đối tác |
| Viết test case kiểm tra trường hợp hết hạn QR | Trang (QA) | 22/10 | P2 | Không |

- **Câu hỏi mở**: Ai sẽ trực hỗ trợ đối soát giao dịch lỗi trong 3 ngày đầu ra mắt? *(Cần chốt với bộ phận CSKH trước 20/10)*.
