import fs from 'node:fs';
import path from 'node:path';

// Drop your photo into /public as avatar.jpg (or .jpeg/.png/.webp). Falls back to the placeholder.
const found = ['jpg', 'jpeg', 'png', 'webp'].find((e) => fs.existsSync(path.join(process.cwd(), 'public', `avatar.${e}`)));
export const photo = found ? { src: `/avatar.${found}`, isPlaceholder: false } : { src: '/avatar.svg', isPlaceholder: true };
