#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
