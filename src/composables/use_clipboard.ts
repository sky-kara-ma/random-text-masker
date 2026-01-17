import { consoleLogger } from '@/utility/logger';
import { ref } from 'vue';

export function useClipboard() {
  const isCopied = ref(false);

  const copyToClipboard = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      isCopied.value = true;
      setTimeout(() => {
        isCopied.value = false;
      }, 2000);
    } catch (e) {
      if (e instanceof Error) consoleLogger.error(e.message);
    }
  };

  return { isCopied, copyToClipboard };
}
