import fs from "fs";
import XLSX from "xlsx";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localWorkbookPath = path.join(__dirname, "intern_assignment_support_pack_dev_only_v3.xlsx");
const sourceWorkbookPath = path.join(__dirname, "../../src/data/intern_assignment_support_pack_dev_only_v3.xlsx");

const filePath = fs.existsSync(localWorkbookPath)
  ? localWorkbookPath
  : sourceWorkbookPath;

const workbook = XLSX.readFile(filePath);

const excelDateToIsoString = (value: unknown) => {
  if (typeof value !== "number") return value;
  const parsed = XLSX.SSF.parse_date_code(value);
  if (!parsed) return value;

  const asUtc = new Date(
    Date.UTC(
      parsed.y,
      parsed.m - 1,
      parsed.d,
      parsed.H ?? 0,
      parsed.M ?? 0,
      Math.floor(parsed.S ?? 0),
      0,
    ),
  );

  return asUtc.toISOString();
};

const normalizeDates = <T extends Record<string, unknown>>(
  rows: T[],
  dateFields: string[],
) =>
  rows.map((row) => {
    const normalized: Record<string, unknown> = { ...row };
    for (const field of dateFields) {
      normalized[field] = excelDateToIsoString(normalized[field]);
    }
    return normalized as T;
  });

export const developers = XLSX.utils.sheet_to_json(
  workbook.Sheets["Dim_Developers"]
);

export const issues = normalizeDates(
  XLSX.utils.sheet_to_json<Record<string, unknown>>(
    workbook.Sheets["Fact_Jira_Issues"],
  ),
  ["created_at", "in_progress_at", "done_at"],
);

export const prs = normalizeDates(
  XLSX.utils.sheet_to_json<Record<string, unknown>>(
    workbook.Sheets["Fact_Pull_Requests"],
  ),
  ["opened_at", "first_review_at", "approved_at", "merged_at"],
);

export const deployments = normalizeDates(
  XLSX.utils.sheet_to_json<Record<string, unknown>>(
    workbook.Sheets["Fact_CI_Deployments"],
  ),
  ["started_at", "completed_at"],
);

export const bugs = XLSX.utils.sheet_to_json(
  workbook.Sheets["Fact_Bug_Reports"]
);
