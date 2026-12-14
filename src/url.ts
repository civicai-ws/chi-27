/** Prefixes a site path with the configured base, e.g. `/civic-ai-chi-27-workshop/`. */
export const url = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
