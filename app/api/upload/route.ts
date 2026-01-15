import { NextRequest, NextResponse } from 'next/server';
import { parseExcel } from '@/lib/excel-parser';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const buffer = await file.arrayBuffer();
        const storeData = await parseExcel(buffer);

        return NextResponse.json(storeData);
    } catch (e) {
        console.error(e);
        return NextResponse.json({ error: 'Failed to process file' }, { status: 500 });
    }
}
