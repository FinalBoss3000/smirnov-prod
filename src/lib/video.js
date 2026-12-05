// Turns any supported video link into { kind, provider, embedUrl | src }.
// kind 'file'  → played with a native <video>, no third-party requests.
// kind 'embed' → an iframe from a third party; loaded only after consent or a tap.

const PROVIDERS = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  wistia: 'Wistia',
  vimeo: 'Vimeo',
  drive: 'Google Drive',
};

export function parseVideo(url = '') {
  const u = url.trim();
  if (!u) return null;

  if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u)) {
    return { kind: 'file', provider: null, src: u };
  }

  let m;
  if ((m = u.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([\w-]+)/i))) {
    const type = m[1].toLowerCase() === 'p' ? 'p' : 'reel';
    return embed('instagram', `https://www.instagram.com/${type}/${m[2]}/embed/`);
  }
  if ((m = u.match(/tiktok\.com\/.*\/video\/(\d+)/i)) || (m = u.match(/tiktok\.com\/(?:embed\/v2|player\/v1)\/(\d+)/i))) {
    return embed('tiktok', `https://www.tiktok.com/player/v1/${m[1]}?music_info=0&description=0&rel=0`);
  }
  if ((m = u.match(/(?:youtube\.com\/(?:shorts\/|embed\/|watch\?(?:.*&)?v=)|youtu\.be\/)([\w-]{11})/i))) {
    return embed('youtube', `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&playsinline=1&rel=0`);
  }
  if ((m = u.match(/wistia\.(?:com|net)\/(?:medias|embed\/iframe)\/(\w+)/i))) {
    return embed('wistia', `https://fast.wistia.net/embed/iframe/${m[1]}?autoPlay=true&playsinline=true`);
  }
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i))) {
    return embed('vimeo', `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1`);
  }
  if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/i))) {
    return embed('drive', `https://drive.google.com/file/d/${m[1]}/preview`);
  }
  return null;
}

function embed(provider, embedUrl) {
  return { kind: 'embed', provider, providerName: PROVIDERS[provider], embedUrl };
}
