/** 16px file-type icons for the explorer and tabs. Colours come from `.ico--<kind>` in CSS. */

const PATHS = {
  folder: `<path fill="currentColor" d="M1.5 2.5h5l1 1.5H14.5v9H1.5v-10.5z"/>`,
  md: `<path fill="currentColor" d="M1 3h14v10H1V3zm2 2v6h1.5V7.6L6 9.5l1.5-1.9V11H9V5H7.5L6 7 4.5 5H3zm8.5 0v3H10l2.25 3 2.25-3H13V5h-1.5z"/>`,
  dart: `<path fill="currentColor" d="M2.5 8.5 8 2.5h4.5L14 4v4.5L8.5 14H4L2.5 12.5v-4z"/><path fill="var(--bg)" d="M8 4.2 4.8 7.4v2.3L8 13l3.5-3.5V7.2L8 4.2z"/>`,
  json: `<path fill="currentColor" d="M5 2c-1.5 0-2 1.2-2 2.5S2 7 2 8s1 2.5 1 3.5S3.5 14 5 14v-1.5c-.4 0-.5-.4-.5-1S5 10 5 9s-.5-2-.5-2.5.1-1 .5-1V2zm6 0v1.5c.4 0 .5.4.5 1S11 6 11 7s.5 2 .5 2.5-.1 1-.5 1V14c1.5 0 2-1.2 2-2.5S14 9 14 8s-1-2.5-1-3.5S12.5 2 11 2z"/>`,
  yaml: `<path fill="currentColor" d="M3 2h3l2 5 2-5h3l-3.5 8V14H6.5V10L3 2z"/>`,
  link: `<path fill="currentColor" d="M6.3 9.7a3 3 0 010-4.2l2-2a3 3 0 014.2 4.2l-1 1-.9-.9 1-1a1.7 1.7 0 10-2.4-2.4l-2 2a1.7 1.7 0 002.4 2.4l.2-.2.9.9-.2.2a3 3 0 01-4.2 0zm3.4-3.4a3 3 0 010 4.2l-2 2a3 3 0 01-4.2-4.2l1-1 .9.9-1 1a1.7 1.7 0 102.4 2.4l2-2a1.7 1.7 0 00-2.4-2.4l-.2.2-.9-.9.2-.2a3 3 0 014.2 0z"/>`,
  sh: `<path fill="currentColor" d="M2 3h12v10H2V3zm2 2v6h8V5H4zm1.2 1.2 2.3 1.8-2.3 1.8.7 1 3.3-2.6L5.9 5.2l-.7 1zm4.3 4.1H11v1.3H7.5v-1.3z"/>`,
};

export const icon = (kind) =>
  `<svg class="ico ico--${kind}" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">${PATHS[kind] ?? ""}</svg>`;
