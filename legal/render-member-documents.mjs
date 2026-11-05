import { readFileSync } from 'node:fs';
import { legalSettings, memberDocuments } from './member-documents.mjs';

const assetPrefix = '/member/legal-assets/';
const shield = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/></svg>';
const envelope = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>';

export const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const emailHTML = escapeHTML(legalSettings.email);
const emailText = (value) => escapeHTML(value).replaceAll(emailHTML, `<!--email_off-->${emailHTML}<!--/email_off-->`);
const emailElement = (html) => `<!--email_off-->${html}<!--/email_off-->`;
const pathFor = (document) => `/member/${document.slug}/`;
const emailLink = `mailto:${legalSettings.email}`;
const deletionSubject = 'Permintaan penghapusan akun Kalianak Member';
const deletionBody = 'Halo tim Kalianak,\n\nSaya ingin meminta penghapusan akun Kalianak Member saya.\n\nNama tampilan (jika ada):\nEmail yang berkaitan dengan akun (jika ada):\nInformasi transaksi secukupnya untuk menemukan kartu (opsional):\n\nMohon jelaskan langkah verifikasi, data yang akan dihapus atau tetap disimpan, dan waktu penanganan.\n\nSaya tidak menyertakan kata sandi, OTP, kode QR aktif, atau token sesi.\n\nTerima kasih.';
const deletionEmailLink = `${emailLink}?subject=${encodeURIComponent(deletionSubject)}&body=${encodeURIComponent(deletionBody)}`;

function renderSection(section) {
  const paragraphs = (section.paragraphs || []).map((text) => `<p>${emailText(text)}</p>`).join('');
  const bullets = section.bullets ? `<ul>${section.bullets.map((text) => `<li>${emailText(text)}</li>`).join('')}</ul>` : '';
  const steps = section.steps ? `<ol>${section.steps.map((text) => `<li>${emailText(text)}</li>`).join('')}</ol>` : '';
  const table = section.table ? `<div class="table-wrap"><table><caption class="sr-only">Kategori data dan penggunaannya</caption><thead><tr>${section.table.headers.map((text) => `<th scope="col">${emailText(text)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map((row) => `<tr><th scope="row">${emailText(row[0])}</th><td>${emailText(row[1])}</td></tr>`).join('')}</tbody></table></div>` : '';
  const link = section.link ? `<a class="section-link" href="${escapeHTML(section.link.href)}">${emailText(section.link.label)} <span aria-hidden="true">→</span></a>` : '';
  const action = section.emailAction ? `<div class="email-card"><p>Permintaan terkait akun Kalianak Member</p><p class="email-address">${emailText(legalSettings.email)}</p>${emailElement(`<a class="email-button" href="${escapeHTML(deletionEmailLink)}">${envelope} Buka email permintaan</a>`)}<p class="email-fallback">Tidak memakai aplikasi email? Salin alamat di atas dan kirim melalui layanan email Anda.</p></div>` : '';
  return `<section id="${escapeHTML(section.id)}" aria-labelledby="heading-${escapeHTML(section.id)}"><h2 id="heading-${escapeHTML(section.id)}">${escapeHTML(section.title)}</h2>${table}${paragraphs}${bullets}${steps}${action}${link}</section>`;
}

export function renderMemberDocument(document) {
  const isDraft = legalSettings.reviewStatus === 'draft';
  const controller = legalSettings.controllerName || legalSettings.brand;
  const contactAddress = legalSettings.postalAddress || legalSettings.location;
  const nav = memberDocuments.map((item) => `<a href="${pathFor(item)}"${item.slug === document.slug ? ' aria-current="page"' : ''}>${escapeHTML(item.navLabel)}</a>`).join('');
  const toc = document.sections.map((section) => `<a href="#${escapeHTML(section.id)}">${escapeHTML(section.title)}</a>`).join('');
  const summary = document.summary.map(([heading, body], index) => `<div class="summary-card"><span class="summary-number" aria-hidden="true">0${index + 1}</span><h2>${escapeHTML(heading)}</h2><p>${emailText(body)}</p></div>`).join('');
  const note = isDraft ? '<aside class="draft-note" aria-label="Status dokumen"><strong>Draf untuk ditinjau — belum menjadi kebijakan yang berlaku.</strong>Masa penyimpanan data dan penanganan penghapusan masih perlu ditetapkan sebelum publikasi resmi.</aside>' : '';
  const heroAction = document.slug === 'delete-account' ? emailElement(`<a class="email-button hero-action" href="${escapeHTML(deletionEmailLink)}">${envelope} Minta penghapusan melalui email</a>`) : '';
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHTML(document.title)} — Kalianak Member</title><meta name="description" content="${escapeHTML(document.description)}">${isDraft ? '<meta name="robots" content="noindex, follow">' : ''}<meta name="theme-color" content="#911A1A"><link rel="canonical" href="${legalSettings.origin}${pathFor(document)}"><link rel="stylesheet" href="${assetPrefix}member-legal.css"></head>
<body><a class="skip-link" href="#isi-dokumen">Lewati ke isi dokumen</a>
<header class="site-header"><div class="container header-inner"><a class="brand" href="/"><strong>${escapeHTML(legalSettings.brand)}</strong><span>Rasa Tradisi, Selalu di Hati.</span></a><a class="back-link" href="/"><span aria-hidden="true">←</span> Situs restoran</a></div></header>
<div class="hero"><div class="container hero-inner"><div class="eyebrow">${shield} Kalianak Member</div><h1>${escapeHTML(document.title)}</h1><p class="intro">${escapeHTML(document.intro)}</p>${heroAction}<div class="meta"><time datetime="${legalSettings.updatedISO}">Diperbarui ${escapeHTML(legalSettings.updated)}</time>${isDraft ? '<span class="pill">Draf untuk ditinjau</span>' : ''}<span>Bahasa Indonesia</span></div></div></div>
<div class="container"><div class="overview" aria-label="Ringkasan dokumen">${summary}</div><div class="reading-layout">
<aside class="sidebar"><p class="sidebar-title">Dokumen member</p><nav class="document-nav" aria-label="Dokumen member">${nav}</nav><details class="toc"><summary>Isi halaman</summary>${toc}</details><div class="sidebar-contact"><strong>Butuh bantuan?</strong><p>Hubungi tim Kalianak.</p>${emailElement(`<a href="${emailLink}">${emailHTML}</a>`)}</div></aside>
<main id="isi-dokumen" class="article" tabindex="-1">${note}${document.sections.map(renderSection).join('')}</main></div></div>
<footer class="site-footer"><div class="container"><div class="footer-inner"><div><div class="footer-brand">${escapeHTML(legalSettings.brand)}</div><p>Kalianak Member · Sejak 1998</p></div><nav class="footer-links" aria-label="Tautan dokumen">${nav}</nav></div><div class="footer-contact">${escapeHTML(controller)} · ${escapeHTML(contactAddress)} · ${emailElement(`<a href="${emailLink}">${emailHTML}</a>`)}</div></div></footer>
</body></html>`;
}

// The same assets are served by Vite dev middleware and emitted in production.
export function createMemberLegalAssets() {
  const assets = new Map();
  for (const document of memberDocuments) {
    assets.set(`member/${document.slug}/index.html`, { source: renderMemberDocument(document), type: 'text/html; charset=utf-8' });
  }
  assets.set('member/legal-assets/member-legal.css', { source: readFileSync(new URL('./member-legal.css', import.meta.url), 'utf8'), type: 'text/css; charset=utf-8' });
  for (const name of ['PlayfairDisplay', 'PlusJakartaSans']) {
    assets.set(`member/legal-assets/${name}.ttf`, { source: readFileSync(new URL(`./fonts/${name}.ttf`, import.meta.url)), type: 'font/ttf' });
    assets.set(`member/legal-assets/${name}-OFL.txt`, { source: readFileSync(new URL(`./fonts/${name}-OFL.txt`, import.meta.url), 'utf8'), type: 'text/plain; charset=utf-8' });
  }
  return assets;
}

export function memberLegalPagesPlugin() {
  return {
    name: 'kalianak-member-legal-pages',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = new URL(request.url || '/', 'http://localhost');
        if (!url.pathname.startsWith('/member/')) { next(); return; }
        const document = memberDocuments.find((item) => url.pathname.replace(/\/$/, '') === pathFor(item).slice(0, -1));
        if (document && !url.pathname.endsWith('/')) {
          response.statusCode = 302;
          response.setHeader('Location', `${pathFor(document)}${url.search}`);
          response.end();
          return;
        }
        const key = document ? `member/${document.slug}/index.html` : url.pathname.slice(1);
        const asset = createMemberLegalAssets().get(key);
        if (!asset) { next(); return; }
        response.setHeader('Content-Type', asset.type);
        response.setHeader('Cache-Control', 'no-cache');
        response.end(request.method === 'HEAD' ? undefined : asset.source);
      });
    },
    generateBundle() {
      for (const [fileName, asset] of createMemberLegalAssets()) {
        this.emitFile({ type: 'asset', fileName, source: asset.source });
      }
    },
  };
}
