export const icon = 'data:image/svg+xml;base64,' + Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">' +
  '<rect width="64" height="64" rx="14" fill="#2b6cf6"/>' +
  // 豆包脑袋：不满的表情
  '<circle cx="18.5" cy="25" r="11" fill="#fff"/>' +
  '<circle cx="14" cy="22.5" r="2" fill="#12161f"/>' +
  '<circle cx="23" cy="22.5" r="2" fill="#12161f"/>' +
  '<path d="M14.5 30.5 Q18.5 27.5 22.5 30.5" stroke="#12161f" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
  // 手：一条路径连起拳头和中指，避免接缝
  '<path d="M40 36 V14 a4 4 0 0 1 8 0 V28 h3 a10 10 0 0 1 10 10 v6 a10 10 0 0 1 -10 10 H41 a10 10 0 0 1 -10 -10 v-2 a6 6 0 0 1 6 -6 z" fill="#fff"/>' +
  // 指缝
  '<path d="M37 41 H53" stroke="#2b6cf6" stroke-width="1.1" opacity=".38" stroke-linecap="round"/>' +
  '<path d="M37 45.5 H53" stroke="#2b6cf6" stroke-width="1.1" opacity=".38" stroke-linecap="round"/>' +
  '</svg>',
).toString('base64')
