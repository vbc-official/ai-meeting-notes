import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-meeting-notes",
  "title": "AI Meeting Notes - Summarize meetings and extract action items | Tóm tắt cuộc họp và liệt kê việc cần làm",
  "description": "Summarize meetings and extract action items. Tóm tắt cuộc họp và liệt kê việc cần làm. Target: Project Teams / Nhóm dự án.",
  "prompts": [
    "Người dùng cần tóm tắt cuộc họp và liệt kê việc cần làm từ transcript, ghi chú rời rạc hoặc tóm tắt hội thoại",
    "Cần tách bạch giữa thông tin trao đổi, quyết định đã chốt (Decisions Made) và câu hỏi còn mở (Open Questions)",
    "Cần lập bảng Action Items có người phụ trách, hạn chót, mức ưu tiên và điểm nghẽn (blocker)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
