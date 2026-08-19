// ==UserScript==
// @name         Bot Asisten ePuskesmas Pro (Auto-Update)
// @namespace    https://botepuskesmas.com/
// @version      4.2.0
// @description  Otomasi Antrean, Anamnesa & TTV, Diagnosa BPJS, dan Resep Obat ePuskesmas (Cloud Auto-Update)
// @author       dr. Said (Katalis Medicine)
// @match        https://*.epuskesmas.id/*
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @run-at       document-end
// ==/UserScript==

(function () {
  'use strict';

  // URL RAW REPOSITORY GITHUB RESMI KATALIS MEDICINE:
  const CLOUD_SCRIPT_URL = "https://raw.githubusercontent.com/katalismedicine/autoepus/main/bot-core";

  // Ambil script inti terbaru dari GitHub secara realtime (Cache-Buster Date.now())
  GM_xmlhttpRequest({
    method: "GET",
    url: CLOUD_SCRIPT_URL + "?t=" + Date.now(),
    onload: function (response) {
      if (response.status === 200 && response.responseText) {
        try {
          const scriptEl = document.createElement('script');
          scriptEl.textContent = response.responseText;
          (document.head || document.documentElement).appendChild(scriptEl);
        } catch (e) {
          console.error("⚠️ Gagal mengeksekusi Bot ePuskesmas Core:", e);
        }
      } else {
        console.error("⚠️ Gagal mengunduh script dari Cloud. Status:", response.status);
      }
    },
    onerror: function (err) {
      console.error("⚠️ Koneksi internet ke server Cloud terputus:", err);
    }
  });
})();
