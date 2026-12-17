// Zaman Yolu – ikonlar (emojilerin yerine; her cihazda aynı görünür, internetsiz çalışır)
// Kullanım: JS içinde ikon('kitap'), HTML içinde <span data-ikon="kitap"></span>
// Bir ikonu değiştirmek için aşağıdaki çizimi düzenlemek yeterlidir. Hepsi 64 × 64 birimlik alana çizilir.
(function () {
  const P = '#ff7a93', PK = '#e65f7b', PA = '#ffd3dc';   // pembe, koyu, açık
  const S = '#ffad8a', SK = '#ec8a63';                   // şeftali
  const L = '#a07cf0', LK = '#7f5bd3', LA = '#dccffb';   // lila
  const K = '#fff3e2', KK = '#efd3ae';                   // krem, kum
  const M = '#34304a';                                   // mürekkep
  const A = '#f2c14e', AK = '#d99a17';                   // altın
  const Y = '#3fbf8f', YK = '#2a9a70';                   // yeşil
  const B = '#6c8cff', BK = '#4a69d9', BA = '#dbe3ff';   // mavi
  const T = '#f6c39c', TK = '#dd9a6c';                   // ten
  const KAHVE = '#b5651d';                               // basılı tahtadaki Eski Çağ kahvesi

  const cizgi = (renk, kalin) => `fill="none" stroke="${renk}" stroke-width="${kalin}" stroke-linecap="round" stroke-linejoin="round"`;

  const CIZIM = {
    // ── basılı sette de bulunan simgeler ──
    'kum-saati': `<path d="M17 12h30v5c0 8-6 11-11 15 5 4 11 7 11 15v5H17v-5c0-8 6-11 11-15-5-4-11-7-11-15z" fill="#fff"/>
      <path d="M21 20h22c-2 5-7 7-11 11-4-4-9-6-11-11z" fill="${A}"/><path d="M32 30v12" ${cizgi(A, 2.5)}/><path d="M20 52c1-7 7-11 12-11s11 4 12 11z" fill="${A}"/>
      <rect x="12" y="6" width="40" height="8" rx="4" fill="${M}"/><rect x="12" y="50" width="40" height="8" rx="4" fill="${M}"/>`,
    kitap: `<path d="M2 13c11-5 22-4 30 2 8-6 19-7 30-2v44c-11-4-22-3-30 3-8-6-19-7-30-3z" fill="${PK}"/>
      <path d="M9 14c8-2 16-1 21 4v33c-6-4-13-5-21-3z" fill="${K}"/><path d="M55 14c-8-2-16-1-21 4v33c6-4 13-5 21-3z" fill="${K}"/>
      <path d="M14.5 24c4-.5 7 0 10 2M14.5 33c4-.5 7 0 10 2M49.5 33c-4-.5-7 0-10 2M49.5 41c-4-.5-7 0-10 2" ${cizgi(SK, 3)}/>
      <path d="M42 8h9v19l-4.5-4-4.5 4z" fill="${L}"/>`,
    takas: `<path d="M12 30a20 20 0 0 1 34-12" ${cizgi(L, 8)}/><path d="M54 8v19H35z" fill="${L}"/>
      <path d="M52 34a20 20 0 0 1-34 12" ${cizgi(LK, 8)}/><path d="M10 56V37h19z" fill="${LK}"/>`,

    // ── oyun modları ──
    bilgisayar: `<path d="M32 14V7" ${cizgi(BK, 4)}/><circle cx="32" cy="6" r="4" fill="${P}"/>
      <rect x="3" y="27" width="8" height="15" rx="4" fill="${BK}"/><rect x="53" y="27" width="8" height="15" rx="4" fill="${BK}"/>
      <rect x="8" y="13" width="48" height="42" rx="13" fill="${B}"/><rect x="14" y="20" width="36" height="28" rx="9" fill="${BA}"/>
      <circle cx="24" cy="31" r="4.5" fill="${M}"/><circle cx="40" cy="31" r="4.5" fill="${M}"/><path d="M25 40c4 3.5 10 3.5 14 0" ${cizgi(M, 3)}/>`,
    'iki-oyuncu': `<circle cx="43" cy="20" r="10" fill="${YK}"/><path d="M27 54c0-13 6-20 16-20s17 7 17 20z" fill="${YK}"/>
      <circle cx="23" cy="23" r="12.5" fill="#e3f7ee"/><circle cx="23" cy="23" r="10.5" fill="${Y}"/>
      <path d="M2 58c0-15 8-23 21-23s21 8 21 23z" fill="#e3f7ee"/><path d="M4 58c0-14 7-21 19-21s19 7 19 21z" fill="${Y}"/>`,
    baglanti: `<g transform="rotate(-45 32 32)"><rect x="4" y="22" width="31" height="20" rx="10" ${cizgi(L, 7)}/>
      <rect x="29" y="22" width="31" height="20" rx="10" ${cizgi(LK, 7)}/><path d="M24 22h1a10 10 0 0 1 10 10" ${cizgi(L, 7)}/></g>`,
    kitaplar: `<rect x="8" y="42" width="48" height="14" rx="4" fill="${L}"/><path d="M18 45.500h38v7H18z" fill="${K}"/>
      <rect x="4" y="27" width="46" height="14" rx="4" fill="${SK}"/><path d="M4 30.500h36v7H4z" fill="${K}"/><rect x="44" y="27" width="8" height="14" rx="4" fill="${SK}"/>
      <rect x="12" y="12" width="44" height="14" rx="4" fill="${Y}"/><path d="M22 15.500h34v7H22z" fill="${K}"/>`,

    // ── taş, kağıt, makas ──
    tas: `<path d="M21 44h24v14a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3z" fill="${P}"/>
      <rect x="10" y="16" width="44" height="33" rx="13" fill="${T}"/>
      <rect x="11" y="9" width="12" height="25" rx="6" fill="${T}"/><rect x="22" y="6" width="12" height="27" rx="6" fill="${T}"/><rect x="33" y="7" width="12" height="26" rx="6" fill="${T}"/><rect x="43" y="11" width="11" height="23" rx="5.5" fill="${T}"/>
      <path d="M22.5 15v14M33.5 13v16M44 15v14" ${cizgi(TK, 2.2)}/><path d="M14 35h21a5 5 0 0 1 0 10h-8" ${cizgi(TK, 2.5)}/>`,
    kagit: `<path d="M22 47h22v11a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z" fill="${S}"/>
      <path d="M7 31l14 14" ${cizgi(T, 9)}/><path d="M22 14v24M31 8v28M40 10v28M49 18v20" ${cizgi(T, 8.5)}/>
      <path d="M17.8 30h35.400v7c0 9-6 15-15 15h-6c-8 0-14.4-5-14.4-13z" fill="${T}"/>
      <path d="M26.5 23v9M35.5 22v10M44.5 24v8" ${cizgi(TK, 2)}/><path d="M28 43c5 2 11 1 15-3" ${cizgi(TK, 2.2)}/>`,
    makas: `<path d="M21 45h24v13a3 3 0 0 1-3 3H24a3 3 0 0 1-3-3z" fill="${L}"/>
      <path d="M27 33L19 9M38 33l8-24" ${cizgi(T, 10)}/><rect x="14" y="27" width="38" height="24" rx="11" fill="${T}"/>
      <path d="M41 30v8M50 34c-2 6-7 6-9 4" ${cizgi(TK, 2.2)}/><path d="M18 36h13a4.5 4.5 0 0 1 0 9h-5" ${cizgi(TK, 2.5)}/>`,

    // ── kapak süsleri ve üst menü ──
    parsomen: `<path d="M13 8h38v44H13z" fill="${K}"/><path d="M13 12h38v5H13z" fill="${KK}"/><rect x="6" y="4" width="52" height="10" rx="5" fill="${KAHVE}"/><rect x="6" y="50" width="52" height="10" rx="5" fill="${KAHVE}"/>
      <path d="M21 24h22M21 32h22M21 40h11" ${cizgi(KAHVE, 3.5)}/><circle cx="42" cy="41" r="5" fill="${PK}"/>`,
    tapinak: `<path d="M32 5l27 15v5H5v-5z" fill="${S}"/><circle cx="32" cy="17" r="3.5" fill="${K}"/>
      <path d="M10 27h8v22h-8zM22 27h8v22h-8zM34 27h8v22h-8zM46 27h8v22h-8z" fill="${KK}"/><rect x="7" y="48" width="50" height="5" rx="1.5" fill="${S}"/><rect x="3" y="53" width="58" height="6" rx="2" fill="${SK}"/>`,
    vazo: `<path d="M22 6h20v6h-4v7c9 3 14 10 14 18 0 10-7 15-11 18v4H23v-4c-4-3-11-8-11-18 0-8 5-15 14-18v-7h-4z" fill="${L}"/>
      <path d="M13 32h38c1 3 1 7 0 10H13c-1-3-1-7 0-10z" fill="${LA}"/><path d="M16 39l5-4 5 4 6-4 6 4 5-4 5 4" ${cizgi(LK, 2.5)}/><rect x="20" y="5" width="24" height="6" rx="3" fill="${LK}"/><rect x="21" y="54" width="22" height="6" rx="3" fill="${LK}"/>`,
    harita: `<path d="M4 13l19-7v45L4 58z" fill="${YK}"/><path d="M23 6l18 7v45l-18-7z" fill="${Y}"/><path d="M41 13l19-7v45l-19 7z" fill="${YK}"/>
      <path d="M11 46c5-9 10-4 14-11s8-5 13-2" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 7"/>
      <path d="M47 41c-7-8-9-11-9-16a9 9 0 0 1 18 0c0 5-2 8-9 16z" fill="${P}" stroke="#fff" stroke-width="2"/><circle cx="47" cy="25" r="3.2" fill="#fff"/>`,
    deve: `<path d="M15 35v21M23 38v18M39 38v18M46 35v21" ${cizgi(SK, 5)}/>
      <path d="M10 40c-1-9 2-13 6-13 2-8 5-13 8-13s5 6 7 10c2-5 4-8 7-8 4 0 5 7 8 12 5 1 5-5 5-10 0-8 3-11 7-11 3 0 5 2 5 5 0 2-2 3-5 3-1 0-2 1-2 3 0 14-3 22-10 24H14c-2 0-4 0-4-2z" fill="${S}"/>
      <path d="M11 33c-4 2-5 5-5 9" ${cizgi(SK, 3)}/><path d="M22 24h17l3 10H19z" fill="${PK}"/><path d="M21 29h19" ${cizgi(A, 2.5)}/><circle cx="57" cy="10.5" r="1.4" fill="${M}"/>`,
    amfora: `<path d="M25 16c-12-3-15 9-6 15M39 16c12-3 15 9 6 15" ${cizgi(SK, 4)}/><path d="M25 8h14v10c8 4 11 10 11 16 0 10-8 16-12 20H26c-4-4-12-10-12-20 0-6 3-12 11-16z" fill="${S}"/>
      <path d="M15 30h34c1 3 1 6 0 9H15c-1-3-1-6 0-9z" fill="${M}"/><path d="M19 34.500h3M27 34.500h3M35 34.500h3M43 34.500h2" ${cizgi(A, 3)}/><rect x="21" y="4" width="22" height="6" rx="3" fill="${SK}"/><rect x="22" y="53" width="20" height="6" rx="3" fill="${SK}"/>`,
    tuy: `<path d="M57 5C34 6 17 20 14 47c20 2 38-12 43-42z" fill="${LA}"/><path d="M57 5C40 14 24 29 14 47c20 2 38-12 43-42z" fill="${L}"/>
      <path d="M50 13C34 24 19 39 8 59" ${cizgi(LK, 3.5)}/><path d="M31 31l-1-10M24 39l-5-7" ${cizgi(LK, 2)}/>`,
    grafik: `<rect x="5" y="5" width="54" height="54" rx="11" fill="#fff"/><rect x="14" y="32" width="9" height="18" rx="3" fill="${L}"/><rect x="27.5" y="22" width="9" height="28" rx="3" fill="${P}"/><rect x="41" y="13" width="9" height="37" rx="3" fill="${S}"/>`,

    // ── küçük işaretler (bulunduğu yazının rengini alır) ──
    onay: `<path d="M13 34l13 13 25-29" ${cizgi('currentColor', 9)}/>`,
    carpi: `<path d="M17 17l30 30M47 17L17 47" ${cizgi('currentColor', 9)}/>`,
    saat: `<circle cx="32" cy="34" r="22" ${cizgi('currentColor', 6)}/><path d="M32 22v13l8 5" ${cizgi('currentColor', 5.5)}/><path d="M26 5h12" ${cizgi('currentColor', 6)}/>`,
    sira: `<path d="M10 32h40M34 15l17 17-17 17" ${cizgi('currentColor', 8)}/>`,
    gecis: `<path d="M12 13v12c0 9 5 14 14 14h23M36 24l15 15-15 15" ${cizgi('currentColor', 8)}/>`,
    bayrak: `<path d="M14 7v52" ${cizgi('currentColor', 6)}/><path d="M19 9h36l-8 13 8 13H19z" fill="currentColor"/>`,
    alev: `<path d="M34 3c3 11 17 17 17 35 0 13-8 22-19 22S13 51 13 39c0-8 4-13 8-18 1 5 3 7 6 8 0-9 1-18 7-26z" fill="${SK}"/><path d="M33 31c2 7 9 9 9 17 0 7-4 12-10 12s-10-5-10-11c0-8 9-10 11-18z" fill="${A}"/>`,
    yildiz: `<path d="M32 5l8.2 17.2 18.8 2.5-13.8 13 3.5 18.700L32 47.200l-16.7 9.2 3.5-18.700L5 24.700l18.8-2.500z" fill="${A}" stroke="${AK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    parilti: `<path d="M32 6c3 17 9 23 26 26-17 3-23 9-26 26-3-17-9-23-26-26 17-3 23-9 26-26z" fill="${P}"/>`
  };

  window.ikon = ad => `<svg class="ikon-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${CIZIM[ad] || ''}</svg>`;
  window.ikon.adlar = Object.keys(CIZIM);

  document.querySelectorAll('[data-ikon]').forEach(e => { e.innerHTML = window.ikon(e.dataset.ikon); });
})();
