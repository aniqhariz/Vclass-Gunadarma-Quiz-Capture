// ==UserScript==
// @name         V-Class Gunadarma Quiz All-in-One Capture
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Ambil semua soal kuis V-Class Gunadarma dalam 1 halaman agar bisa langsung Ctrl+P
// @match        https://v-class.gunadarma.ac.id/mod/quiz/attempt.php*
// @match        https://v-class.gunadarma.ac.id/mod/quiz/review.php*
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const checkNav = () => document.querySelectorAll('.qn_buttons a.qnbutton, #mod_quiz_navblock a.qnbutton');
  if (checkNav().length === 0) return;

  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:99999;background:#1e293b;color:#fff;padding:12px 16px;border-radius:10px;font-family:sans-serif;box-shadow:0 4px 15px rgba(0,0,0,0.3);font-size:14px;';
  box.innerHTML = `<button id="tmCaptureBtn" style="padding:8px 14px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:bold;">📥 Capture Semua Soal</button>`;
  document.body.appendChild(box);

  document.getElementById('tmCaptureBtn').onclick = async () => {
    const navLinks = Array.from(checkNav());
    const urls = [];
    const seen = new Set();

    for (const a of navLinks) {
      const href = a.getAttribute('href');
      let fullUrl = (!href || href === '#') ? window.location.href : new URL(href, window.location.href).href;
      fullUrl = fullUrl.split('#')[0];
      if (!seen.has(fullUrl)) {
        seen.add(fullUrl);
        urls.push(fullUrl);
      }
    }

    box.innerText = `Mengambil soal: 0 / ${urls.length}...`;

    const parser = new DOMParser();
    const allQuestionsHTML = [];

    for (let i = 0; i < urls.length; i++) {
      box.innerText = `Mengambil soal: ${i + 1} / ${urls.length}...`;
      try {
        const res = await fetch(urls[i], { credentials: 'include' });
        const html = await res.text();
        const doc = parser.parseFromString(html, 'text/html');
        doc.querySelectorAll('.que').forEach(q => {
          q.querySelectorAll('.qtype_multichoice_clearchoice').forEach(el => el.remove());
          allQuestionsHTML.push(q.outerHTML);
        });
      } catch (err) {
        console.error(`Gagal ambil halaman ${i + 1}:`, err);
      }
      await new Promise(r => setTimeout(r, 250));
    }

    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
      .map(el => el.outerHTML)
      .join('\n');

    const title = document.title || 'Semua Soal V-Class';
    const finalHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${title} (${allQuestionsHTML.length} Soal)</title>
        <base href="${window.location.href}">
        ${styles}
        <style>
          body { padding: 20px; background: #fff !important; }
          .que { page-break-inside: avoid; break-inside: avoid; margin-bottom: 20px; }
          @media print { .no-print { display: none !important; } }
        </style>
      </head>
      <body>
        <div class="no-print" style="margin-bottom:20px;padding:12px;background:#e0f2fe;border-radius:8px;">
          <button onclick="window.print()" style="padding:10px 20px;font-size:16px;cursor:pointer;background:#0284c7;color:#fff;border:none;border-radius:6px;">
            🖨️ Print / Save as PDF (${allQuestionsHTML.length} Soal)
          </button>
        </div>
        ${allQuestionsHTML.join('\n')}
      </body>
      </html>
    `;

    box.innerHTML = `
      <div style="margin-bottom:10px;font-weight:bold;">✅ Selesai! (${allQuestionsHTML.length} soal)</div>
      <button id="btnPrintAll" style="padding:8px 12px;background:#22c55e;color:#fff;border:none;border-radius:6px;cursor:pointer;margin-right:6px;">🖨️ Buka & Print</button>
      <button id="btnDlAll" style="padding:8px 12px;background:#3b82f6;color:#fff;border:none;border-radius:6px;cursor:pointer;">💾 Download HTML</button>
    `;

    document.getElementById('btnPrintAll').onclick = () => {
      const win = window.open('', '_blank');
      win.document.open();
      win.document.write(finalHTML);
      win.document.close();
    };

    document.getElementById('btnDlAll').onclick = () => {
      const blob = new Blob([finalHTML], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'vclass-semua-soal.html';
      a.click();
    };
  };
})();
