'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StoreData } from '@/lib/types';
import DiagnosisCard from '@/components/DiagnosisCard';
import ChecklistTable from '@/components/ChecklistTable';
import { FadeIn } from '@/components/FadeIn';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
    const [data, setData] = useState<StoreData | null>(null);
    const router = useRouter();

    useEffect(() => {
        const stored = sessionStorage.getItem('storeData');
        if (!stored) {
            router.push('/');
            return;
        }
        try {
            setData(JSON.parse(stored));
        } catch (e) {
            console.error("Failed to parse data", e);
            router.push('/');
        }
    }, [router]);

    if (!data) return null;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <FadeIn className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <Link href="/" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 mb-2 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Upload
                        </Link>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Diagnosis Report
                        </h1>
                        <p className="text-slate-500">
                            {data.storeName} (ID: {data.storeId}) • Period: {data.month}
                        </p>
                    </div>

                    {/* Summary Stats Placeholder or Overall Score */}
                    <div className="flex gap-4">
                        <div className="px-4 py-2 bg-white dark:bg-slate-900 rounded-lg border shadow-sm">
                            <div className="text-xs text-slate-500 uppercase">Items Evaluated</div>
                            <div className="text-2xl font-bold">{data.diagnoses.length}</div>
                        </div>
                    </div>
                </FadeIn>

                {/* Grid of Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.diagnoses.map((item, index) => (
                        <DiagnosisCard key={index} item={item} index={index} />
                    ))}
                </div>

                {/* Detailed Checklists */}
                <FadeIn delay={0.3}>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                        Detailed Action Plan & Audit
                    </h2>
                    <ChecklistTable items={data.checklists} />
                </FadeIn>

            </div>
        </div>
    );
}
