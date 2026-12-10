'use client';

import { useEffect, useRef, useState } from 'react';

// A "Featured on" badge image that falls back to plain text when the badge
// host refuses to serve the image on other sites. The <img> stays in the
// server HTML, so directory badge checks still find it.
export default function BadgeImage({ fallback, ...img }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    // The image may already have failed before React attached onError.
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <span className="footer-featured-text">{fallback}</span>;
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img ref={ref} {...img} onError={() => setFailed(true)} />;
}
