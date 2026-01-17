import { loadDefaultJapaneseParser } from 'budoux';

export interface TextSplitter {
  split(text: string): string[];
}

export class BudouXTextSplitter implements TextSplitter {
  private parser = loadDefaultJapaneseParser();

  split(text: string): string[] {
    return this.parser.parse(text);
  }
}
