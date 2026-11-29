export function normalizeUrl(link, baseUrl) {
  if (/^https?:\/\//i.test(link)) {
    return link;
  }

  if (baseUrl) {
    return new URL(link, baseUrl).href;
  }

  return link;
}
