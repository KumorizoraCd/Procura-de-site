import { mkdir, copyFile, writeFile } from 'node:fs/promises';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error('Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY em .env.local ou na Vercel.');
if (new URL(url).protocol !== 'https:') throw new Error('SUPABASE_URL deve usar HTTPS.');
if (!key.startsWith('sb_publishable_')) throw new Error('Use somente uma chave publishable do Supabase.');
await mkdir('dist', { recursive: true });
await copyFile('src/index.html', 'dist/index.html');
await writeFile('dist/config.json', JSON.stringify({ supabaseUrl: url, supabasePublishableKey: key }, null, 2));
console.log('Build concluído em dist/.');
