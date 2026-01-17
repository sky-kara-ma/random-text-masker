import type { TextSplitter } from '@/repositories/text_splitter';

export interface TextMasker {
  mask(text: string, probability: number): string;
}

export class TextMaskerImpl implements TextMasker {
  constructor(private splitter: TextSplitter) {}

  mask(text: string, probability: number, entropy: number = 1): string {
    const chunks = this.splitter.split(text);
    if (chunks.length === 0) return '';

    const totalToMask = Math.floor(chunks.length * probability);

    const indices = Array.from({ length: chunks.length }, (_, i) => i);
    const shuffledIndices = this.partialShuffle(indices, entropy);
    const maskIndices = new Set(shuffledIndices.slice(0, totalToMask));

    return chunks
      .map((chunk, index) => {
        if (!maskIndices.has(index)) {
          return chunk;
        }

        return chunk
          .split('')
          .map((char) => (/\s/.test(char) ? char : '█'))
          .join('');
      })
      .join('');
  }

  private partialShuffle(array: number[], entropy: number): number[] {
    const result = [...array];
    const n = result.length;
    const swapCount = Math.floor(n * entropy);

    for (let i = 0; i < swapCount; i++) {
      const j = Math.floor(Math.random() * n);
      const k = Math.floor(Math.random() * n);
      const temp = result[j]!;
      result[j] = result[k]!;
      result[k] = temp;
    }
    return result;
  }
}
