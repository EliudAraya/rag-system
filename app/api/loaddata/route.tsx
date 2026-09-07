import { NextResponse } from 'next/server';
import { PDFParse } from 'pdf-parse';
import { chunkText } from '../../qdrant/chunk';
import { saveCollection } from '@/app/qdrant/save.collection';


const ALLOWED_TYPES: Record<string, string> = {
  'application/pdf': 'pdf',
  'text/plain': 'txt',
  'text/markdown': 'md',
};
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

function getExtension(name: string): string | null {
  const ext = name.split('.').pop()?.toLowerCase();
  if (ext === 'pdf' || ext === 'txt' || ext === 'md') return ext;
  return null;
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get('file') as File;

  /* if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: 'File too large (max 10MB)' }, { status: 400 });
  }

  const mimeKey = file.type || '';
  const ext = getExtension(file.name);
  const kind = ALLOWED_TYPES[mimeKey] || ext;

  if (!kind) {
    return NextResponse.json(
      { error: 'Unsupported file type. Upload .pdf, .txt, or .md' },
      { status: 400 }
    );
  } */

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // 1. Extract text
  let text: string;
  let pages: number | undefined;

  // 2. Parse the file
  try {
    /* if (kind === 'pdf') {
      const parser = new PDFParse({ data: arrayBuffer });
      const result = await parser.getText();
      text = result.text;
      pages = result.total;
    } else {
      text = buffer.toString('utf-8');
    } */
    text = buffer.toString('utf-8');
  } catch {
    return NextResponse.json({ error: 'Failed to parse file' }, { status: 500 });
  }

  // 3. Check if the text is empty
  /* if (!text.trim()) {
    return NextResponse.json({ error: 'No text content found in file' }, { status: 400 });
  } */

  // 4. Chunk
  const chunks = chunkText(text, 500, 50);

  // 5. Save collection
  const result = await saveCollection(chunks, file);

  return result;
}

export const runtime = 'nodejs';
