'use client';

import { DiagnosisResult } from '@/lib/types';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { cn } from "@/lib/utils";

const statusConfig = {
    Green: {
        icon: CheckCircle,
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-200 dark:border-green-900"
    },
    Yellow: {
        icon: AlertTriangle,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-200 dark:border-yellow-900"
    },
    Red: {
        icon: XCircle,
        color: "text-red-500",
        bg: "bg-red-500/10",
        border: "border-red-200 dark:border-red-900"
    }
};

export default function DiagnosisCard({ item, index }: { item: DiagnosisResult, index: number }) {
    const config = statusConfig[item.status] || statusConfig.Red;
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
                "rounded-2xl p-6 border backdrop-blur-sm bg-white/50 dark:bg-slate-900/50",
                config.border
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div>
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                        {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {item.item}
                    </h3>
                </div>
                <div className={cn("p-2 rounded-full", config.bg)}>
                    <Icon className={cn("w-6 h-6", config.color)} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <span className="text-sm text-slate-500">Actual</span>
                    <div className="text-lg font-mono font-semibold">
                        {(item.actualValue * 100).toFixed(1)}%
                    </div>
                </div>
                <div>
                    <span className="text-sm text-slate-500">Target (Green)</span>
                    <div className="text-lg font-mono font-semibold">
                        {">"}{(item.thresholdGreen * 100).toFixed(0)}%
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-200">
                    Diagnosis & Action Plan
                </h4>
                <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap">
                    {item.recommendation || "No specific recommendation available."}
                </div>
            </div>

        </motion.div>
    );
}
