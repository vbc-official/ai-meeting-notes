# AI Meeting Notes

> **EN:** Summarize meetings and extract action items | **VI:** Tóm tắt cuộc họp và liệt kê việc cần làm
> **Target Users / Đối tượng:** Project Teams / Nhóm dự án | **Group:** Tiềm năng | **Categories:** `Business, Documents`

Summarize meetings and extract action items. Tóm tắt cuộc họp và liệt kê việc cần làm.

---

## When to Use / Khi nào sử dụng

- Người dùng cần **tóm tắt cuộc họp và liệt kê việc cần làm** từ transcript, ghi chú rời rạc hoặc tóm tắt hội thoại.
- Cần tách bạch giữa **thông tin trao đổi**, **quyết định đã chốt (Decisions Made)** và **câu hỏi còn mở (Open Questions)**.
- Cần lập **bảng Action Items** có người phụ trách, hạn chót, mức ưu tiên và điểm nghẽn (blocker).
- Cần soạn nhanh **email hoặc tin nhắn Zalo tổng kết sau họp** để gửi ngay cho cả nhóm hoặc các bên liên quan.
- Không kích hoạt khi người dùng chỉ muốn viết kịch bản hoặc lập chương trình nghị sự (agenda) trước cuộc họp chưa diễn ra.

## Workflow / Quy trình thực hiện

1. **Làm sạch & Chuẩn hóa ghi chú (Transcript Cleanup)**
2. **Trích xuất Nhật ký Quyết định (Decisions Made Log)**
3. **Lập Bảng Việc cần làm (Action Items Extraction)**
4. **Tổng hợp Câu hỏi mở & Rủi ro (Open Questions & Risks)**
5. **Soạn Bản tin Theo dõi (Follow-up Email / Zalo Summary)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-meeting-notes/SKILL.md](./skills/ai-meeting-notes/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-meeting-notes/references/templates.md](./skills/ai-meeting-notes/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-meeting-notes.git
```

### Antigravity (Plugin)
Copy `ai-meeting-notes/` into your plugins directory / Chép thư mục `ai-meeting-notes/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-meeting-notes\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-meeting-notes/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-meeting-notes/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-meeting-notes/SKILL.md` and bilingual templates in `skills/ai-meeting-notes/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần tóm tắt cuộc họp và liệt kê việc cần làm từ transcript, ghi chú rời rạc hoặc tóm tắt hội thoại"*
- *"Cần tách bạch giữa thông tin trao đổi, quyết định đã chốt (Decisions Made) và câu hỏi còn mở (Open Questions)"*
- *"Cần lập bảng Action Items có người phụ trách, hạn chót, mức ưu tiên và điểm nghẽn (blocker)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
