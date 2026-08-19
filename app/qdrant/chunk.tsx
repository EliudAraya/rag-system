/**
 * This function is used to chunk the text into smaller chunks
 * This is done to ensure that the text is not too long to be processed by the embedding model
 * @param text Text to be chunked
 * @param chunkSize Size of each chunk
 * @param overlap Overlap between chunks
 * @returns Array of chunks
 */
export function chunkText(
  text: string,
  chunkSize: number = 500,
  overlap: number = 50
): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    const chunk = text.slice(start, end).trim();
    if (chunk.length > 0) {
      chunks.push(chunk);
    }
    start += chunkSize - overlap;
  }

  return chunks;
}
