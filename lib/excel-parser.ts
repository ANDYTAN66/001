import * as XLSX from 'xlsx';
import { StoreData, DiagnosisResult, ChecklistItem } from './types';

export async function parseExcel(fileBuffer: ArrayBuffer): Promise<StoreData> {
    const workbook = XLSX.read(fileBuffer, { type: 'array' });

    // 1. Basic Info
    let storeName = "Unknown Store";
    let storeId = "Unknown ID";
    let month = "Unknown Month";

    const resourceSheet = workbook.Sheets['Data Resources'];
    if (resourceSheet) {
        const data = XLSX.utils.sheet_to_json(resourceSheet, { header: 1 }) as any[][];
        for (let row of data) {
            if (row && row.length > 4 && typeof (row[3]) === 'string' && row[3].match(/^\d+$/)) {
                storeId = row[3];
                storeName = row[4];
                month = row[0];
                break;
            }
        }
    }

    // 2. High-level Diagnosis
    const diagnoses: DiagnosisResult[] = [];
    const diagnosisSheet = workbook.Sheets['季·诊断结果'];

    if (diagnosisSheet) {
        const data = XLSX.utils.sheet_to_json(diagnosisSheet, { header: 1 }) as any[][];

        let lastCategory = "";
        for (let i = 2; i < data.length; i++) {
            const row = data[i];
            if (!row || row.length < 7) continue;

            let category = row[0];
            if (category) lastCategory = category;
            else category = lastCategory;

            const item = row[1];
            const statusVal = row[6]; // Typically 0, 1, 2

            let status: 'Green' | 'Yellow' | 'Red' = 'Red';
            if (statusVal === 2) status = 'Green';
            else if (statusVal === 1) status = 'Yellow';
            else status = 'Red';

            const actualValue = typeof row[5] === 'number' ? row[5] : parseFloat(row[5]);

            if (item) {
                diagnoses.push({
                    category,
                    item,
                    score: statusVal,
                    actualValue: isNaN(actualValue) ? 0 : actualValue,
                    thresholdGreen: row[2],
                    thresholdYellow: row[3],
                    status,
                    recommendation: typeof row[7] === 'string' ? row[7] : ""
                });
            }
        }
    }

    // 3. Checklists
    const checklists: ChecklistItem[] = [];

    const checklistSheets = ['季·Checklist-Why Tyre ', '季·Checklist-Why MI']; // Note spacing

    checklistSheets.forEach(sheetName => {
        const sheet = workbook.Sheets[sheetName];
        if (!sheet) return;

        const data = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];
        // Skip header (row 0)
        for (let i = 1; i < data.length; i++) {
            const row = data[i];
            if (!row || row.length < 4) continue;

            const assessmentItem = row[1];
            const description = row[2];
            const score = row[3];
            const actionPlan = row[5];

            if (assessmentItem && typeof score === 'number') {
                checklists.push({
                    category: sheetName.replace('季·Checklist-', '').trim(),
                    item: assessmentItem,
                    description: description,
                    score,
                    actionPlan: actionPlan || "",
                    owner: row[6],
                    deadline: row[7]
                });
            }
        }
    });

    return {
        month: String(month),
        storeId,
        storeName,
        turnover: 0,
        grossProfit: 0,
        diagnoses,
        checklists
    };
}
