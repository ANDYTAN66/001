'use client';

import { useState, useCallback } from 'react';
import { UploadCloud, FileSpreadsheet, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function UploadZone() {
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const router = useRouter();

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const processFile = async (file: File) => {
        setIsUploading(true);

        // Convert file to base64 or send as FormData
        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            if (res.ok) {
                const data = await res.json();
                sessionStorage.setItem('storeData', JSON.stringify(data));
                router.push('/dashboard');
            } else {
                alert('Upload failed');
                setIsUploading(false);
            }
        } catch (e) {
            console.error(e);
            alert('Error uploading file');
            setIsUploading(false);
        }
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            processFile(files[0]);
        }
    }, []);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
          relative border-2 border-dashed rounded-3xl p-12 text-center transition-all duration-200 cursor-pointer
          ${isDragging
                        ? 'border-blue-500 bg-blue-50/10'
                        : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 hover:bg-slate-50/5'
                    }
        `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload')?.click()}
            >
                <div className="flex flex-col items-center justify-center space-y-4">
                    <div className={`p-4 rounded-full ${isUploading ? 'bg-blue-100' : 'bg-slate-100'} dark:bg-slate-800`}>
                        {isUploading ? (
                            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                        ) : (
                            <UploadCloud className="w-10 h-10 text-slate-500 dark:text-slate-400" />
                        )}
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                            {isUploading ? 'Analyzing Store Data...' : 'Upload Operation Data'}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Drag & drop your Excel file here, or click to browse
                        </p>
                    </div>
                </div>

                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".xlsx,.xls"
                    onChange={handleFileSelect}
                />
            </motion.div>

            <div className="mt-8 flex justify-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Support .xlsx</span>
                </div>
            </div>
        </div>
    );
}
