import { QdrantClient } from "@qdrant/js-client-rest";
import { Ollama } from "ollama";

export async function createCollection(collectionName: string) {

    /* 1. Embedding (Ollama) */
    const ollama = new Ollama();
    const result = await ollama.embed({
      model: process.env.MODEL_NAME_EMBED!,
      input: "test"
    });

    /* 2. Get the dimension of the embedding */
    const dimensions = result.embeddings[0].length;
    
    /* 3. Establish connection with Qdrant */
    const qdrant = new QdrantClient({
      url: process.env.QDRANT_URL,
      apiKey: process.env.QDRANT_APIKEY,
    });

    /* 4. Create the collection */
    const collectionresult = await qdrant.createCollection(collectionName, {
      vectors: {
        size: dimensions,
        distance: "Cosine" // Cosine, Euclidean, DotProduct, Manhattan
      }
    });

    return collectionresult;
}