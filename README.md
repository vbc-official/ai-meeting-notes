# AI Meeting Notes (`AI-17`)

> **Tóm tắt cuộc họp và liệt kê việc cần làm.** — Dành cho **Nhóm dự án** | Phân nhóm: **Tiềm năng** | Danh mục: `Business, Documents`

Tóm tắt cuộc họp và liệt kê việc cần làm.

---

## Khi nào sử dụng (When to Use)

- Người dùng cần **tóm tắt cuộc họp và liệt kê việc cần làm** từ transcript, ghi chú rời rạc hoặc tóm tắt hội thoại.
- Cần tách bạch giữa **thông tin trao đổi**, **quyết định đã chốt (Decisions Made)** và **câu hỏi còn mở (Open Questions)**.
- Cần lập **bảng Action Items** có người phụ trách, hạn chót, mức ưu tiên và điểm nghẽn (blocker).
- Cần soạn nhanh **email hoặc tin nhắn Zalo tổng kết sau họp** để gửi ngay cho cả nhóm hoặc các bên liên quan.
- Không kích hoạt khi người dùng chỉ muốn viết kịch bản hoặc lập chương trình nghị sự (agenda) trước cuộc họp chưa diễn ra.

## Quy trình thực hiện (Workflow)

1. **Làm sạch & Chuẩn hóa ghi chú (Transcript Cleanup)**
2. **Trích xuất Nhật ký Quyết định (Decisions Made Log)**
3. **Lập Bảng Việc cần làm (Action Items Extraction)**
4. **Tổng hợp Câu hỏi mở & Rủi ro (Open Questions & Risks)**
5. **Soạn Bản tin Theo dõi (Follow-up Email / Zalo Summary)**

## Tài liệu bên trong

- [skills/ai-meeting-notes/SKILL.md](./skills/ai-meeting-notes/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-meeting-notes/references/templates.md](./skills/ai-meeting-notes/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-meeting-notes.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-meeting-notes/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-meeting-notes\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-meeting-notes/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-meeting-notes/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
