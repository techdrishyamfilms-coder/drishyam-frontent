const apiBaseUrl = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

function setMeta(attribute, value) {
  if (!value) return;
  const [attributeName, attributeValue] = attribute.split("=");
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attributeName, attributeValue || "");
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
  element.dataset.drishyamSiteSetting = "true";
}

function setLink(rel, href) {
  if (!href) return;
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    document.head.appendChild(element);
  }
  element.href = href;
  element.dataset.drishyamSiteSetting = "true";
}

function runMarkup(markup, target) {
  if (!markup?.trim()) return;

  const template = document.createElement("template");
  template.innerHTML = markup;

  [...template.content.childNodes].forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    if (node.tagName.toLowerCase() === "script") {
      const script = document.createElement("script");
      [...node.attributes].forEach(({ name, value }) => script.setAttribute(name, value));
      script.textContent = node.textContent;
      script.dataset.drishyamSiteSetting = "true";
      target.appendChild(script);
      return;
    }

    const element = node.cloneNode(true);
    element.dataset.drishyamSiteSetting = "true";
    target.appendChild(element);
  });
}

export async function applySiteSettings() {
  try {
    const response = await fetch(`${apiBaseUrl}/api/site-settings`, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return {};

    const { settings = {}, home = {}, header = {}, footer = {} } = await response.json();
    const title = settings.og_title?.trim();

    document.querySelectorAll("[data-drishyam-site-setting]").forEach((element) => element.remove());
    if (title) document.title = title;
    setMeta("property=og:title", title);
    setMeta("property=og:description", settings.og_description);
    setMeta("property=og:image", settings.og_image_url);
    setMeta("property=og:url", settings.og_url || window.location.href);
    setMeta("property=og:type", "website");
    setMeta("name=twitter:card", "summary_large_image");
    setMeta("name=twitter:title", title);
    setMeta("name=twitter:description", settings.og_description);
    setMeta("name=twitter:image", settings.og_image_url);
    setLink("icon", settings.favicon_url);

    runMarkup(settings.header_script, document.head);
    runMarkup(settings.footer_script, document.body);
    return { ...settings, home, header, footer };
  } catch {
    // The public site remains usable when the admin API is temporarily unavailable.
    return {};
  }
}
