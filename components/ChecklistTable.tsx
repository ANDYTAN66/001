'use client';

import { ChecklistItem } from '@/lib/types';
import { motion } from 'framer-motion';
import { Check, X, AlertCircle } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function ChecklistTable({ items }: { items: ChecklistItem[] }) {
    // Sort: Low score first
    const sortedItems = [...items].sort((a, b) => a.score - b.score);

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase font-medium">
                    <tr>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Assessment Item</th>
                        <th className="py-3 px-4 w-20 text-center">Score</th>
                        <th className="py-3 px-4">Action Plan</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {sortedItems.map((item, idx) => (
                        <motion.tr
                            key={idx}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className={cn(
                                "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors",
                                item.score < 2 ? "bg-red-50/10 dark:bg-red-900/10" : ""
                            )}
                        >
                            <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                                {item.category}
                            </td>
                            <td className="py-3 px-4 text-slate-900 dark:text-white">
                                <div className="font-semibold">{item.item}</div>
                                <div className="text-xs text-slate-500 mt-1 line-clamp-1">{item.description}</div>
                            </td>
                            <td className="py-3 px-4 text-center">
                                <div className="inline-flex items-center justify-center">
                                    {item.score === 2 && <Check className="w-5 h-5 text-green-500" />}
                                    {item.score === 1 && <AlertCircle className="w-5 h-5 text-yellow-500" />}
                                    {item.score === 0 && <X className="w-5 h-5 text-red-500" />}
                                </div>
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-300 whitespace-pre-line">
                                {item.score < 2 ? (
                                    <span className="font-medium text-red-600 dark:text-red-400">{item.actionPlan || "Improvement needed"}</span>
                                ) : (
                                    <span className="text-slate-400">Target met</span>
                                )}
                            </td>
                        </motion.tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
