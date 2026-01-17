export class MaskConfig {
  static readonly MAX_LENGTH = Number(import.meta.env.VITE_MAX_LENGTH) || 1000;
  static readonly REPOSITORY_URL = import.meta.env.VITE_REPOSITORY_URL;
  static readonly BUDOUX_URL = import.meta.env.VITE_BUDOUX_URL;
}
