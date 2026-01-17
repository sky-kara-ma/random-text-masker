import { BudouXTextSplitter, type TextSplitter } from '@/repositories/text_splitter';
import { TextMaskerImpl } from '@/services/text_masker';
import { MaskConfig } from '@/utility/mask_config';
import { ref } from 'vue';

export function useTextMasker(customSplitter?: TextSplitter) {
  const maskedText = ref('');
  const maskProbability = ref(0.2);

  const splitter = customSplitter ?? new BudouXTextSplitter();
  const masker = new TextMaskerImpl(splitter);

  const executeMasking = (text: string) => {
    if (text.length > MaskConfig.MAX_LENGTH) {
      alert(`${MaskConfig.MAX_LENGTH}文字を超えています。`);
      return;
    }
    if (!text.trim()) {
      maskedText.value = '';
      return;
    }

    maskedText.value = masker.mask(text, maskProbability.value);
  };

  return {
    maskedText,
    maskProbability,
    executeMasking,
  };
}
