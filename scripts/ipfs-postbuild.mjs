import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');

async function walk(dir) {
	const entries = await readdir(dir, { withFileTypes: true });
	const files = [];

	for (const entry of entries) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await walk(path)));
		} else if (entry.name.endsWith('.html')) {
			files.push(path);
		}
	}

	return files;
}

const htmlFiles = await walk(distDir);

for (const file of htmlFiles) {
	let html = await readFile(file, 'utf8');
	html = html.replace(/href="\/([^"]*)"/g, 'href="./$1"');
	html = html.replace(/src="\/([^"]*)"/g, 'src="./$1"');
	await writeFile(file, html);
}

console.log(`ipfs-postbuild: patched ${htmlFiles.length} HTML file(s)`);
