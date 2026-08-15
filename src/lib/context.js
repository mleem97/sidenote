export const SCOPE_TYPES = Object.freeze({
  GLOBAL: "global",
  DOMAIN: "domain",
  PAGE: "page",
});

const HTTP_PROTOCOLS = new Set(["http:", "https:"]);

export function normalizePathname(pathname = "/") {
  if (!pathname.startsWith("/")) return `/${pathname}`;
  return pathname || "/";
}

export function contextFromUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const isWebPage = HTTP_PROTOCOLS.has(url.protocol) && Boolean(url.hostname);
    if (!isWebPage) {
      return {
        available: false,
        domain: null,
        page: null,
        display: "Browser page",
      };
    }

    const domain = url.hostname.toLowerCase();
    const page = `${url.origin}${normalizePathname(url.pathname)}`;
    return { available: true, domain, page, display: domain };
  } catch {
    return {
      available: false,
      domain: null,
      page: null,
      display: "No page context",
    };
  }
}

export function scopeFor(type, context) {
  if (type === SCOPE_TYPES.GLOBAL) return { type, key: "*" };
  if (type === SCOPE_TYPES.DOMAIN && context.domain) {
    return { type, key: context.domain };
  }
  if (type === SCOPE_TYPES.PAGE && context.page) {
    return { type, key: context.page };
  }
  return { type: SCOPE_TYPES.GLOBAL, key: "*" };
}

export function isRelevant(item, context) {
  const scope = item?.scope;
  if (!scope) return false;
  if (scope.type === SCOPE_TYPES.GLOBAL) return true;
  if (scope.type === SCOPE_TYPES.DOMAIN) return scope.key === context.domain;
  if (scope.type === SCOPE_TYPES.PAGE) return scope.key === context.page;
  return false;
}

export function filterByView(items, view, context) {
  if (view === "all") return items.filter((item) => isRelevant(item, context));
  return items.filter((item) => {
    if (item.scope?.type !== view) return false;
    if (view === SCOPE_TYPES.GLOBAL) return true;
    if (view === SCOPE_TYPES.DOMAIN) return item.scope.key === context.domain;
    if (view === SCOPE_TYPES.PAGE) return item.scope.key === context.page;
    return false;
  });
}

export function scopeLabel(scope) {
  if (scope?.type === SCOPE_TYPES.DOMAIN) return "Domain";
  if (scope?.type === SCOPE_TYPES.PAGE) return "Page";
  return "Global";
}
