import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const assets = (await readdir(root)).filter((name) => name.toLowerCase().endsWith('.png'));

if (assets.length !== 5) throw new Error(`예시 이미지 수가 달라졌습니다: expected 5, got ${assets.length}`);
for (const asset of assets) {
  const bytes = await readFile(path.join(root, asset));
  if (!bytes.subarray(0, pngSignature.length).equals(pngSignature)) throw new Error(`${asset}: PNG 시그니처가 아닙니다.`);
}
console.log(`예시 이미지 무결성 통과: PNG ${assets.length}개`);
