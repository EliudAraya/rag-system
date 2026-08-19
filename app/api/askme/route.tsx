import { Ollama } from "ollama";
import { NextRequest, NextResponse } from "next/server";
import { QdrantClient } from "@qdrant/js-client-rest";

async function queryDatabase (params:string) {
    const ollama = new Ollama();
    const embeddings = await ollama.embed({ model: process.env.MODEL_NAME_EMBED!, input: params });

    const qdrant = new QdrantClient({
      url: process.env.QDRANT_URL,
      apiKey: process.env.QDRANT_APIKEY,
    });

    const collectionName = process.env.COLLECTION_NAME;
    if (!collectionName) {
      return null;
    }
    
    const search = await qdrant.query(collectionName, {
      query: embeddings.embeddings[0],
      with_vector: false,
      with_payload: true,
      limit: 5
    });
    
    const clearData = search.points
      .map((item) => item.payload?.text)
      .join("\n\n");
      
    return clearData;
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    // Validate input
    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'Invalid or empty text provided' }, { status: 400 });
    }

    //1. Search DB
    const result = await queryDatabase(text);
    if (!result) {
      return NextResponse.json({ error: 'Not able to connect to DB' }, { status: 500 });
    }

    //2. Generate Response
    try{
        const ollama = new Ollama();
        const response = await ollama.chat({
          model: process.env.MODEL_NAME!,
          messages: [
            {
              role: 'user',
              content: `Based on the following context, answer the question.
              Context: ${result}
              Question: ${text}
              Answer:`,
            }
          ],
          stream: false,
        }); 
        return NextResponse.json(response.message.content);
    } catch (error) {
        return NextResponse.json(error, { status: 500 });
    }

  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}