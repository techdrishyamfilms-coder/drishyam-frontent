import fs from "node:fs";
import path from "node:path";

const backendSettingsUrl = process.env.SITE_SETTINGS_API_URL
  || `${(process.env.VITE_API_URL || "https://autopost.needyouservice.com").replace(/\/$/, "")}/api/site-settings`;

function escapeAttribute(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function markServerScripts(markup) {
  return String(markup || "").replace(
    /<script\b(?![^>]*data-drishyam-site-setting)([^>]*)>/gi,
    '<script data-drishyam-site-setting="server"$1>',
  );
}

function assetContentType(filePath) {
  const types = {
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".woff2": "font/woff2",
    ".woff": "font/woff",
    ".mp4": "video/mp4",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
  };
  return types[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

function buildHeadMarkup(settings) {
  const tags = [];
  const addMeta = (property, content) => {
    if (content) tags.push(`<meta property="${property}" content="${escapeAttribute(content)}">`);
  };

  addMeta("og:title", settings.og_title);
  addMeta("og:description", settings.og_description);
  addMeta("og:image", settings.og_image_url);
  addMeta("og:url", settings.og_url);
  addMeta("og:type", "website");
  if (settings.og_title) tags.push(`<meta name="twitter:title" content="${escapeAttribute(settings.og_title)}">`);
  if (settings.og_description) tags.push(`<meta name="twitter:description" content="${escapeAttribute(settings.og_description)}">`);
  if (settings.og_image_url) tags.push(`<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${escapeAttribute(settings.og_image_url)}">`);
  if (settings.favicon_url) tags.push(`<link rel="icon" href="${escapeAttribute(settings.favicon_url)}">`);

  return `${tags.join("\n    ")}\n    ${markServerScripts(settings.header_script)}`;
}

export default async function handler(request, response) {
  const requestPath = new URL(request.url || "/", `https://${request.headers?.host || "drishyamfilms.com"}`).pathname;
  if (requestPath.startsWith("/assets/")) {
    const assetPath = path.join(process.cwd(), "dist", requestPath);
    if (assetPath.startsWith(path.join(process.cwd(), "dist", "assets")) && fs.existsSync(assetPath)) {
      response.setHeader("Content-Type", assetContentType(assetPath));
      response.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      return response.status(200).send(fs.readFileSync(assetPath));
    }
    return response.status(404).send("Not found");
  }

  let settings = {};

  try {
    const apiResponse = await fetch(backendSettingsUrl, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (apiResponse.ok) {
      const payload = await apiResponse.json();
      settings = payload.settings || {};
    }
  } catch {
    // Serve the normal SPA even if the admin API is temporarily unavailable.
  }

  const indexPath = path.join(process.cwd(), "dist", "index.html");
  let html = fs.readFileSync(indexPath, "utf8");
  const headMarkup = buildHeadMarkup(settings);
  html = html.replace("</head>", `    ${headMarkup}\n</head>`);
  html = html.replace("</body>", `    ${markServerScripts(settings.footer_script)}\n</body>`);

  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.status(200).send(html);
}
