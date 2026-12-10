const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Escape text, then turn [label](url) into links. */
export function rich(text: string): string {
  return esc(text).replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label, url) => {
      const ext = /^https?:/.test(url);
      return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    },
  );
}

/** Strip link markup for plain-text outputs. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");

/** Absolute site URL for a path under the base. */
export const abs = (path: string) => new URL(path, "https://www.shreeya.info.np/").href;

/** Base-aware path for use in href/src. */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path}`;
