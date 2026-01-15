import { parseExcel } from '../lib/excel-parser';
import * as fs from 'fs';
import * as path from 'path';

async function test() {
    const filename = "副本7月+127545+4WHY诊断表_2025.xlsx";
    const filepath = path.join(process.cwd(), filename);

    if (!fs.existsSync(filepath)) {
        console.error("File not found:", filepath);
        return;
    }

    const buffer = fs.readFileSync(filepath);
    // Convert Node Buffer to ArrayBuffer
    const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);

    const result = await parseExcel(arrayBuffer);
    console.log(JSON.stringify(result, null, 2));
}

test();
