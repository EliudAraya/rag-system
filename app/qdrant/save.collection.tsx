import { QdrantClient } from "@qdrant/js-client-rest";
import { Ollama } from "ollama";
import { createCollection } from "./create.collection";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function saveCollection(chunks: string[], file: File) {
  const COLLECTION_NAME = process.env.COLLECTION_NAME ?? 'test1';

  /* if (!COLLECTION_NAME) {
    return NextResponse.json({ error: 'COLLECTION_NAME environment variable is not set' }, { status: 500 });
  } */

  // 1. Connect to Qdrant + auto-create collection if missing
  const qdrant = new QdrantClient({
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_APIKEY,
  });

  try {
    await qdrant.getCollection(COLLECTION_NAME);
  } catch {
    await createCollection(COLLECTION_NAME);
  }

  // 2. Embed all chunks in batch
  const ollama = new Ollama();
  let embeddings: number[][];

  try {
    const result = await ollama.embed({
      model: process.env.MODEL_NAME_EMBED!,
      input: chunks,
    });
    embeddings = result.embeddings;
  } catch {
    return NextResponse.json({ error: 'Failed to generate embeddings' }, { status: 500 });
  }

  // 3. Upsert points into Qdrant
  const points = chunks.map((chunk, i) => ({
    id: crypto.randomUUID(),
    vector: embeddings[i],
    payload: {
      text: chunk,
      fileName: file.name,
      chunkIndex: i,
    },
  }));

  // 4. Upsert points into Qdrant
  try {
    await qdrant.upsert(COLLECTION_NAME, { points });
  } catch {
    return NextResponse.json({ error: 'Failed to store data in Qdrant' }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    fileName: file.name,
    chunksInserted: chunks.length,
  });
}
