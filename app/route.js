import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Serve one document: language selection and invitation share the same DOM.
export const dynamic = 'force-static';
export async function GET() {
  const html = await readFile(join(process.cwd(), 'public', 'invitation.html'), 'utf8');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
