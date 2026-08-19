# System RAG local
RAG local para entender realmente qué ocurre detrás de un sistema de IA.

## Initializacion

# Create environment variables
cp .env

- MODEL_NAME: Nombre del modelo a usar en Ollama
- MODEL_NAME_EMBED: Nombre del modelo de embedding a usar en Ollama
- COLLECTION_NAME: Nombre de la colección en Qdrant
- QDRANT_APIKEY: API key de Qdrant
- QDRANT_URL: URL de Qdrant

# Start qdrant and ollama
docker compose up -d

## Run
npm run dev

## Links
- Qdrant: http://localhost:6333
- Ollama: http://localhost:11434

- WEB INTERFACE: http://localhost:3000

