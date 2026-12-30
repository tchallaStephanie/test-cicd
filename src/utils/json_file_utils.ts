import { readFile, writeFile } from 'node:fs/promises';

export async function writeJsonInto(
	filePath: string,
	data: JSON,
): Promise<undefined> {
	// Vérifier que le fichier exist
	await writeFile(filePath, JSON.stringify(data));
}

export async function readJsonFrom(
	filePath: string,
): Promise<JSON | undefined> {
	try {
		return JSON.parse(await readFile(filePath, 'utf-8')) as JSON;
	} catch (error) {
		console.log(error);
	}
}
