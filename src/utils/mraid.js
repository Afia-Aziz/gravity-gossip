export function openStoreUrl(url) {
  try {
    const mraid = typeof window !== 'undefined' ? window.mraid : undefined;
    if (mraid && typeof mraid.open === 'function') {
      mraid.open(url);
      return;
    }
  } catch {
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function whenMraidReady(callback) {
  const mraid = typeof window !== 'undefined' ? window.mraid : undefined;
  if (!mraid) {
    callback();
    return;
  }

  if (mraid.getState && mraid.getState() === 'loading') {
    mraid.addEventListener('ready', callback);
  } else {
    callback();
  }
}
