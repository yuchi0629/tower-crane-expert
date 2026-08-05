import fs from "node:fs/promises";
import path from "node:path";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const [inputPath, outputPath, snapshotDate] = process.argv.slice(2);

if (!inputPath || !outputPath || !snapshotDate) {
  throw new Error(
    "Usage: node import_standard_list.mjs <input.xlsx> <output.csv> <snapshot-date>",
  );
}

const categoryByNo = {
  1: "塔机主标准",
  2: "通道与防坠",
  3: "安全装置与限位",
  4: "通用设计",
  5: "载荷作用",
  6: "钢结构承载能力",
  7: "轮轨接触",
  8: "机械部件-轴承",
  9: "机械部件-液压缸",
  10: "设备设计",
  11: "操纵与控制",
  12: "通道与接近",
  13: "人员提升设备",
  14: "防碰撞",
  15: "电气设备",
  16: "光电保护",
  17: "光电保护",
  18: "光电保护",
  19: "无线控制",
  20: "噪声",
  21: "液压系统",
  22: "噪声",
  23: "安全标志",
  24: "噪声",
  25: "噪声",
  26: "风险评估",
  27: "控制系统安全",
  28: "控制系统验证",
  29: "压敏保护",
  30: "压敏保护",
  31: "压敏保护",
  32: "安全距离",
  33: "联锁装置",
  34: "防护装置",
  35: "说明书",
  36: "安全标志",
  37: "安全标志",
  38: "安全标志",
  39: "安全标志",
  40: "起重机分级",
  41: "塔机分级",
  42: "通用术语",
  43: "塔机术语",
  44: "塔机图形符号",
  45: "塔机操纵布置",
  46: "塔机司机室",
  47: "轮轨公差",
  48: "钢丝绳卷筒滑轮",
};

// Keep the source designation unchanged for traceability while publishing
// user-confirmed corrections in a separate normalized field.
const confirmedDesignationByNo = {
  19: "IEC 62745:2017",
};

function csvCell(value) {
  if (value == null) return "";
  const text = String(value).replace(/\r?\n/g, " ").trim();
  return `"${text.replaceAll('"', '""')}"`;
}

const input = await FileBlob.load(path.resolve(inputPath));
const workbook = await SpreadsheetFile.importXlsx(input);
const sheet = workbook.worksheets.getItem("Normative references");
const rows = sheet.getRange("B3:H50").values;

const header = [
  "序号",
  "来源标准号",
  "确认标准号",
  "英文名称",
  "体系分类",
  "已归档PDF",
  "清单辅助列",
  "主要技术变化",
  "GB对应",
  "知识状态",
  "快照日期",
  "来源文件",
  "来源工作表",
  "来源行",
];

const outputRows = rows
  .filter((row) => row[0] != null && row[1])
  .map((row, index) => {
    const [no, designation, title, pdf, helper, change, gb] = row;
    return [
      no,
      designation,
      confirmedDesignationByNo[Number(no)] || designation,
      title,
      categoryByNo[Number(no)] || "待分类",
      pdf,
      helper,
      change,
      gb,
      "目录级；内容范围待正文学习",
      snapshotDate,
      path.basename(inputPath),
      "Normative references",
      index + 3,
    ];
  });

const csv = [header, ...outputRows]
  .map((row) => row.map(csvCell).join(","))
  .join("\r\n");

await fs.mkdir(path.dirname(path.resolve(outputPath)), { recursive: true });
await fs.writeFile(path.resolve(outputPath), `\uFEFF${csv}\r\n`, "utf8");
console.log(`Imported ${outputRows.length} standards -> ${path.resolve(outputPath)}`);
