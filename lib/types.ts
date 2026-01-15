export interface DiagnosisResult {
    category: string;
    item: string;
    score: number; // 0, 1, 2 typically. Or the raw number for percentages.
    actualValue: number;
    thresholdGreen: number;
    thresholdYellow: number;
    status: 'Green' | 'Yellow' | 'Red';
    recommendation: string;
}

export interface ChecklistItem {
    category: string; // e.g., 'Why Tyre', 'Why MI'
    item: string; // e.g., '首推米其林'
    description: string;
    score: number; // 0, 1, 2
    actionPlan: string;
    owner?: string;
    deadline?: string;
}

export interface StoreData {
    month: string;
    storeId: string;
    storeName: string;
    turnover: number;
    grossProfit: number;
    diagnoses: DiagnosisResult[];
    checklists: ChecklistItem[];
}
