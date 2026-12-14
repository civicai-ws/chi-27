/** Prefixes a site path with the configured base, e.g. `/`. */
export const url = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
