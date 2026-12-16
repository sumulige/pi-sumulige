import type { APIRoute } from 'astro';
import { SITE } from '../../site.config';

export const GET: APIRoute = () => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F4EF"/>
  <rect x="92" y="88" width="1028" height="466" fill="#000000"/>
  <rect x="84" y="80" width="1028" height="466" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
  <text x="140" y="196" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="#000000">${SITE.title}</text>
  <line x1="140" y1="234" x2="1056" y2="234" stroke="#E5E4DC" stroke-width="2"/>
  <text x="140" y="308" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="26" fill="#111111">研究、工程与耐力科学的公开手稿</text>
  <text x="140" y="362" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" fill="#686868">Robot Learning · AI Engineering · Endurance Physiology</text>
  <rect x="140" y="444" width="166" height="36" rx="3" fill="#FBD45B"/>
  <text x="158" y="469" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" font-weight="700" fill="#111111">pi.sumulige.com</text>
</svg>`;
  return new Response(svg, {
    headers: { 'content-type': 'image/svg+xml; charset=utf-8' },
  });
};
