import { ShareConfig } from '@/utility/share_config';

export function useShareTwitter() {
  const shareOnTwitter = (text: MaybeRef<string>) => {
    const baseUrl = ShareConfig.TWITTER_URL;
    const tweetText = unref(text);

    const params = new URLSearchParams();
    if (tweetText) params.append('text', tweetText);

    params.append('url', ShareConfig.SHARE_URL);
    params.append('hashtags', ShareConfig.HASHTAGS.join(','));

    const intentUrl = `${baseUrl}?${params.toString()}`;
    window.open(intentUrl, '_blank', 'rel=noopener');
  };

  return {
    shareOnTwitter,
  };
}
