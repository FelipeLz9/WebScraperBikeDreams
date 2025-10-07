import { readFileSync, existsSync } from "fs";
import path from "path";

export function readJSON(fileName: string) {
    const filePath = path.join(process.cwd(), "../scraper/data", fileName);

    if (!existsSync(filePath)) {
        console.warn(`⚠️ Archivo ${fileName} no encontrado en /data`);
        return [];
    }

    try {
        const rawData = readFileSync(filePath, "utf-8");
        return JSON.parse(rawData);
    } catch (err) {
        console.error(`❌ Error leyendo archivo ${fileName}:`, err);
        return [];
    }
}

export function readCSV(fileName: string) {
    const filePath = path.join(process.cwd(), "../data", fileName);

    if (!existsSync(filePath)) {
        console.warn(`⚠️ Archivo ${fileName} no encontrado en /data`);
        return "";
    }

    try {
        return readFileSync(filePath, "utf-8");
    } catch (err) {
        console.error(`❌ Error leyendo archivo ${fileName}:`, err);
        return "";
    }
}
