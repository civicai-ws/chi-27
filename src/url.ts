/** Prefixes a site path with the configured base, e.g. `/civicai/`. */
export const url = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
