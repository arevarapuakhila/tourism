export const buildYouTubeEmbedUrl = (videoId, options = {}) => {
  const params = new URLSearchParams({
    rel: '0',
    playsinline: '1',
    enablejsapi: '1',
    ...options
  });

  if (typeof window !== 'undefined' && window.location?.origin?.startsWith('http')) {
    params.set('origin', window.location.origin);
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
};

export const getYouTubeVideoId = (urlOrId, fallbackId = '') => {
  if (!urlOrId) return fallbackId;
  if (!urlOrId.includes('http')) return urlOrId;

  try {
    const parsed = new URL(urlOrId);
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.replace(/^\//, '') || fallbackId;
    }
    return parsed.searchParams.get('v') || fallbackId;
  } catch {
    return fallbackId;
  }
};
