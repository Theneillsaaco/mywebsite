const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix an internal path ("/portfolio", "/#contact") with the site's base path. */
export const url = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;

/** Strip the base path and trailing slash from a pathname, so it can be compared with internal hrefs. */
export const stripBase = (pathname: string) => {
  const p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p.replace(/\/$/, '') || '/';
};
