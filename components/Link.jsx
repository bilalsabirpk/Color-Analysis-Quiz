import NextLink from 'next/link';

// Site-wide link. Prefetching every link on screen made each page view send
// ~80-100 background requests, which used up the hosting read quota. Pages
// now load only when a link is clicked. The <a href> markup is unchanged.
export default function Link({ prefetch = false, ...props }) {
  return <NextLink prefetch={prefetch} {...props} />;
}
