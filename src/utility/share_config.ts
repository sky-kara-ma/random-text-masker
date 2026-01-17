export class ShareConfig {
  static readonly TWITTER_URL = import.meta.env.VITE_TWITTER_INTENT;
  static readonly SHARE_URL = import.meta.env.VITE_SHARE_URL ?? window.location.origin;
  static readonly HASHTAGS = (import.meta.env.VITE_HASHTAGS || '')
    .split(',')
    .filter((tag) => tag !== '');
}
