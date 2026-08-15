export function detectBrowser({ userAgent = "", brands = [] } = {}) {
  const normalizedBrands = brands.map((entry) =>
    typeof entry === "string" ? entry : String(entry?.brand || ""),
  );
  const identity = `${userAgent} ${normalizedBrands.join(" ")}`;

  if (/\bOPR\//i.test(userAgent) || /\bOpera\b/i.test(identity)) {
    return { family: "opera", supported: false };
  }
  if (/\bThunderbird\//i.test(userAgent)) {
    return { family: "thunderbird", supported: true };
  }
  if (/\bFirefox\//i.test(userAgent)) {
    return { family: "firefox", supported: true };
  }
  if (/\bEdg(?:A|iOS)?\//i.test(userAgent) || /\bMicrosoft Edge\b/i.test(identity)) {
    return { family: "edge", supported: true };
  }
  if (/\b(?:Chrome|Chromium|CriOS)\//i.test(userAgent) || normalizedBrands.length) {
    return { family: "chromium", supported: true };
  }
  return { family: "unknown", supported: true };
}

export function currentBrowser() {
  return detectBrowser({
    userAgent: globalThis.navigator?.userAgent || "",
    brands: globalThis.navigator?.userAgentData?.brands || [],
  });
}

export function extensionApi() {
  return globalThis.browser ?? globalThis.chrome;
}
