/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHARE_URL?: string | null;
  readonly VITE_TWITTER_INTENT: string;
  readonly VITE_HASHTAGS: string;
  readonly VITE_MAX_LENGTH: number;
  readonly VITE_REPOSITORY_URL: string;
  readonly VITE_BUDOUX_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
