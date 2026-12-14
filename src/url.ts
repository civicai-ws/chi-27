/** Prefixes a site path with the configured base, e.g. `/chi-27/`. */
export const url = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
