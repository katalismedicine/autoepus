// ==UserScript==
// @name         Tools Autoepus
// @namespace    https://meditoons.my.id
// @version      1.1.0
// @description  Epus cepat anjay
// @author       Meditoons owner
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

  // Cadangan template anamnesa di penyimpanan Tampermonkey (per alamat ePuskesmas),
  // supaya tidak ikut hilang saat data situs / localStorage dibersihkan.
  const TEMPLATE_KEY = 'ep_custom_templates_v15';
  const BACKUP_KEY = TEMPLATE_KEY + '@' + location.hostname;

  function backupTemplates() {
    const current = localStorage.getItem(TEMPLATE_KEY);
    if (current) GM_setValue(BACKUP_KEY, current);
  }

  try {
    const backup = GM_getValue(BACKUP_KEY, null);
    if (!localStorage.getItem(TEMPLATE_KEY) && backup) {
      localStorage.setItem(TEMPLATE_KEY, backup);
    }
    backupTemplates();
  } catch (e) {
    console.error("⚠️ Gagal memulihkan cadangan template:", e);
  }
  document.addEventListener('ep-templates-saved', backupTemplates);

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
