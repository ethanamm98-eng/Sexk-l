import sanitizeHtml from "sanitize-html";

export function contentHtml(content: string) {
  const html = /<\/?(?:p|h[1-6]|ul|ol|li|blockquote|div|img|br|strong|b|em|i|u|s|del|a|pre|code|span|table|hr)\b/i.test(content)
    ? content
    : content.split(/\n+/).filter(Boolean).map((line) => `<p>${line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`).join("");
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "h1", "h2", "h3", "h4", "strong", "b", "em", "i", "s", "del", "u", "mark", "span", "table", "thead", "tbody", "tr", "th", "td", "ul", "ol", "li", "blockquote", "hr", "a", "img", "pre", "code"],
    allowedAttributes: { "*": ["style"], ol: ["start"], a: ["href", "target", "rel"], img: ["src", "alt", "title"] },
    allowedStyles: {
      '*': { 'text-align': [/^(left|right|center|justify)$/], color: [/^#[0-9a-fA-F]{3,8}$/] },
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: { img: ["https", "http"] },
    allowProtocolRelative: false,
    transformTags: { a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }) },
  });
}
