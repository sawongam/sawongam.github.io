/** Small DOM and browser helpers shared by the workspace modules. */

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

/** Opens a link in a new tab; mailto/tel links open in place so the OS handles them. */
export const openExternal = (url) => {
  if (/^(?:mailto|tel):/.test(url)) window.location.href = url;
  else window.open(url, "_blank", "noopener,noreferrer");
};

export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
