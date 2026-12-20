/* ═══════════════════════════════════════
   旅遊誌 — Application Logic
   app.js
═══════════════════════════════════════ */

/* 版本號：顯示在「設定」頁最下方，每次推送更新時一起遞增，用來確認手機拿到的是不是最新版 */
const APP_VERSION = '2026.12.20.67';

/* ─── SVG Icon Strings ─── */
const EDIT_SVG  = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>`;
const DEL_SVG   = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`;
const MINUS_SVG = `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93ZM280-440h400v-80H280v80Z"/></svg>`;

const EXPENSE_CATS = [
  { label: "餐飲", color: "#C99A6A", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#C99A6A"><path d="M240-80v-366q-54-14-87-57t-33-97v-280h80v240h40v-240h80v240h40v-240h80v280q0 54-33 97t-87 57v366h-80Zm400 0v-381q-54-18-87-75.5T520-667q0-89 47-151t113-62q66 0 113 62.5T840-666q0 73-33 130t-87 75v381h-80Z"/></svg>` },
  { label: "交通", color: "#A1A75E", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#A1A75E"><path d="M160-340v-380q0-53 27.5-84.5t72.5-48q45-16.5 102.5-22T480-880q66 0 124.5 5.5t102 22q43.5 16.5 68.5 48t25 84.5v380q0 59-40.5 99.5T660-200l60 60v20h-80l-80-80H400l-80 80h-80v-20l60-60q-59 0-99.5-40.5T160-340Zm320-460q-106 0-155 12.5T258-760h448q-15-17-64.5-28.5T480-800ZM240-560h200v-120H240v120Zm420 80H240h480-60Zm-140-80h200v-120H520v120ZM383-337q17-17 17-43t-17-43q-17-17-43-17t-43 17q-17 17-17 43t17 43q17 17 43 17t43-17Zm280 0q17-17 17-43t-17-43q-17-17-43-17t-43 17q-17 17-17 43t17 43q17 17 43 17t43-17Zm-363 57h360q26 0 43-17t17-43v-140H240v140q0 26 17 43t43 17Zm180-480h226-448 222Z"/></svg>` },
  { label: "購物", color: "#6B9BCE", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#6B9BCE"><path d="m240-522-40 22q-14 8-30 4t-24-18L66-654q-8-14-4-30t18-24l230-132h70q9 0 14.5 5.5T400-820v20q0 33 23.5 56.5T480-720q33 0 56.5-23.5T560-800v-20q0-9 5.5-14.5T580-840h70l230 132q14 8 18 24t-4 30l-80 140q-8 14-23.5 17.5T760-501l-40-20v361q0 17-11.5 28.5T680-120H280q-17 0-28.5-11.5T240-160v-362Zm80-134v456h320v-456l124 68 42-70-172-100q-15 51-56.5 84.5T480-640q-56 0-97.5-33.5T326-758L154-658l42 70 124-68Zm160 177Z"/></svg>` },
  { label: "住宿", color: "#72A275", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#72A275"><path d="M40-200v-600h80v400h320v-320h320q66 0 113 47t47 113v360h-80v-120H120v120H40Zm155-275q-35-35-35-85t35-85q35-35 85-35t85 35q35 35 35 85t-35 85q-35 35-85 35t-85-35Zm325 75h320v-160q0-33-23.5-56.5T760-640H520v240ZM308.5-531.5Q320-543 320-560t-11.5-28.5Q297-600 280-600t-28.5 11.5Q240-577 240-560t11.5 28.5Q263-520 280-520t28.5-11.5ZM280-560Zm240-80v240-240Z"/></svg>` },
  { label: "票券", color: "#B77976", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#B77976"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm0-160q17 0 28.5-11.5T520-480q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480q0 17 11.5 28.5T480-440Zm0-160q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm320 440H160q-33 0-56.5-23.5T80-240v-160q33 0 56.5-23.5T160-480q0-33-23.5-56.5T80-560v-160q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v160q-33 0-56.5 23.5T800-480q0 33 23.5 56.5T880-400v160q0 33-23.5 56.5T800-160Zm0-80v-102q-37-22-58.5-58.5T720-480q0-43 21.5-79.5T800-618v-102H160v102q37 22 58.5 58.5T240-480q0 43-21.5 79.5T160-342v102h640ZM480-480Z"/></svg>` },
  { label: "其他", color: "#74ADB1", svg: `<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#74ADB1"><path d="M880-720v480q0 33-23.5 56.5T800-160H160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720Zm-720 80h640v-80H160v80Zm0 160v240h640v-240H160Zm0 240v-480 480Z"/></svg>` },
];


/* ═══════════════════════════════════════
   DATA LAYER
═══════════════════════════════════════ */
async function compressImage(file, maxSize = 1200, quality = 0.82, targetBytes = 0) {
  return new Promise(resolve => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = async () => {
      try {
      URL.revokeObjectURL(url);
      let w = img.naturalWidth, h = img.naturalHeight;
      const fits = w <= maxSize && h <= maxSize;
      // 尺寸沒超過、檔案也夠小就直接用原檔，避免無謂的 JPEG 重新編碼把文字壓糊
      if (fits && (!targetBytes || file.size <= targetBytes)) { resolve(file); return; }
      if (!fits) {
        if (w > h) { h = Math.round(h * maxSize / w); w = maxSize; }
        else       { w = Math.round(w * maxSize / h); h = maxSize; }
      }
      const encode = (cw, ch, q) => new Promise(res => {
        const canvas = document.createElement('canvas');
        canvas.width = cw; canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cw, ch);   // 透明背景的 PNG 轉 JPEG 時不要變黑
        ctx.drawImage(img, 0, 0, cw, ch);
        // 有些手機遇到超大圖會畫出一片空白；偵測到就放棄壓縮、保留原檔，避免把照片壓成空白
        try {
          const t = document.createElement('canvas'); t.width = t.height = 12;
          const tc = t.getContext('2d'); tc.drawImage(canvas, 0, 0, 12, 12);
          const px = tc.getImageData(0, 0, 12, 12).data;
          let lo = 255, hi = 0;
          for (let i = 0; i < px.length; i += 4) { const l = (px[i] + px[i + 1] + px[i + 2]) / 3; if (l < lo) lo = l; if (l > hi) hi = l; }
          if (hi - lo < 4) { res(null); return; }
        } catch (e) {}
        canvas.toBlob(res, 'image/jpeg', q);
      });
      let q = quality, best = await encode(w, h, q);
      if (best && targetBytes) {
        // 還是太大：先降畫質（最低 0.6），再不行就縮小尺寸（最小邊長 1200）
        while (best && best.size > targetBytes && q > 0.6) { q = Math.max(0.6, q - 0.1); best = await encode(w, h, q); }
        for (let i = 0; best && best.size > targetBytes && Math.max(w, h) > 1200 && i < 4; i++) {
          w = Math.round(w * 0.85); h = Math.round(h * 0.85); best = await encode(w, h, q);
        }
      }
      if (!best || (fits && best.size >= file.size)) { resolve(file); return; }
      resolve(best);
      } catch (e) { console.log('壓縮失敗，改用原檔', e); resolve(file); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

/* ═══════════════════════════════════════
   照片本機儲存（IndexedDB）— 照片只存在這支手機，不上傳任何地方
   資料裡只存參照字串 "idb:<id>"；舊的 ImgBB 網址照常顯示。
═══════════════════════════════════════ */
let _photoDBPromise = null;
function photoDB() {
  if (_photoDBPromise) return _photoDBPromise;
  _photoDBPromise = new Promise((resolve, reject) => {
    if (!window.indexedDB) { _photoDBPromise = null; reject(new Error('此瀏覽器不支援本機儲存')); return; }
    // iOS 偶爾會讓 open() 一直沒回應；逾時就報錯，不要讓畫面無聲無息卡住
    const timer = setTimeout(() => { _photoDBPromise = null; reject(new Error('手機照片儲存庫沒有回應，請把 App 完全關掉再開')); }, 10000);
    const req = indexedDB.open('travel_trace_photos', 1);
    req.onupgradeneeded = () => { req.result.createObjectStore('photos', { keyPath: 'id' }); };
    req.onsuccess = () => {
      clearTimeout(timer);
      req.result.onversionchange = () => { req.result.close(); _photoDBPromise = null; };
      resolve(req.result);
    };
    req.onblocked = () => console.log('照片儲存庫被其他分頁佔用');
    req.onerror = () => { clearTimeout(timer); _photoDBPromise = null; reject(req.error); };
  });
  return _photoDBPromise;
}
// 交易被中止（最常見是手機/瀏覽器儲存空間不足）時，只會觸發 abort、不會觸發 error，要另外接，否則 Promise 永遠不結束
function _txError(tx) {
  const e = tx.error;
  if (e && e.name === 'QuotaExceededError') return new Error('儲存空間不足（手機或瀏覽器的儲存空間已滿）');
  return e || new Error('照片寫入被中止');
}
function photoPut(id, blob) {
  return photoDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction('photos', 'readwrite');
    tx.objectStore('photos').put({ id, blob, createdAt: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(_txError(tx));
    tx.onabort = () => reject(_txError(tx));
  }));
}
function photoGet(id) {
  return photoDB().then(db => new Promise((resolve, reject) => {
    const req = db.transaction('photos', 'readonly').objectStore('photos').get(id);
    req.onsuccess = () => resolve(req.result?.blob || null);
    req.onerror = () => reject(req.error);
  }));
}

// 每張照片壓到大約這個大小以內（地圖文字小又密，給寬鬆一點）
// 三種規格：「照片」頁的相片 1200px；封面、Banner、飯店、購物等其他地方 800px；地圖要看得清文字所以最大
const PHOTO_MAX_DIM = 1200;
const PHOTO_QUALITY = 0.7;
const PHOTO_TARGET_BYTES = 400 * 1024;
const MAP_TARGET_BYTES = 1500 * 1024;
const SPEC_TAB   = { maxSize: PHOTO_MAX_DIM, quality: PHOTO_QUALITY, targetBytes: PHOTO_TARGET_BYTES };
const SPEC_OTHER = { maxSize: 800, quality: PHOTO_QUALITY, targetBytes: 200 * 1024 };
const SPEC_MAP   = { maxSize: 4000, quality: 0.95, targetBytes: MAP_TARGET_BYTES };

/* 壓縮後存進手機，回傳要寫進資料的參照字串 "idb:<id>" */
async function savePhoto(file, opts) {
  // 壓縮卡住（超大圖在手機上偶爾會）就超過 30 秒改存原檔，不讓畫面無聲無息沒反應
  const blob = await Promise.race([
    compressImage(file, opts?.maxSize ?? SPEC_OTHER.maxSize, opts?.quality ?? SPEC_OTHER.quality, opts?.targetBytes ?? SPEC_OTHER.targetBytes),
    new Promise(res => setTimeout(() => res(file), 30000)),
  ]);
  const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  await photoPut(id, blob);
  _blobCache.set(id, URL.createObjectURL(blob));
  try { navigator.storage?.persist?.(); } catch (e) {}   // 請瀏覽器盡量不要自動清掉這些照片
  return 'idb:' + id;
}

/* 把文字（整份行程資料或 meta）裡出現的 idb:<id> 預先從手機載入，之後畫面才能同步取用 */
async function preloadPhotos(text) {
  const ids = [...new Set((String(text || '').match(/idb:[A-Za-z0-9_-]+/g) || []).map(s => s.slice(4)))]
    .filter(id => !_blobCache.has(id));
  await Promise.all(ids.map(async id => {
    try {
      const blob = await photoGet(id);
      if (blob) _blobCache.set(id, URL.createObjectURL(blob));
    } catch (e) {}
  }));
}

/* 目前所有行程＋meta 裡被參照到的照片 id */
function _allPhotoRefs() {
  let text = localStorage.getItem(META_KEY) || '';
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(TRIP_PREFIX)) text += localStorage.getItem(k) || '';
  }
  return new Set((text.match(/idb:[A-Za-z0-9_-]+/g) || []).map(s => s.slice(4)));
}

/* 檢查資料裡參照到的照片是否都在手機上、讀得出來。decode=true 時會真的解碼（較慢，匯入後用） */
async function checkPhotoHealth(decode) {
  const refs = [..._allPhotoRefs()];
  const bad = [];
  for (const id of refs) {
    const blob = await photoGet(id).catch(() => null);
    if (!blob || !blob.size) { bad.push(id); continue; }
    if (decode) {
      const ok = await new Promise(res => {
        const u = URL.createObjectURL(blob), im = new Image();
        im.onload = () => { URL.revokeObjectURL(u); res(im.naturalWidth > 0); };
        im.onerror = () => { URL.revokeObjectURL(u); res(false); };
        im.src = u;
      });
      if (!ok) bad.push(id);
    }
  }
  return { total: refs.length, bad };
}
async function reportBadPhotos(r) {
  if (!r.bad.length) return;
  console.log('找不到或無法顯示的照片', r.bad);
  let usage = '';
  try {
    const e = await navigator.storage?.estimate?.();
    if (e && e.quota) usage = `\n儲存空間：已用 ${_fmtMB(e.usage || 0)} / 上限 ${_fmtMB(e.quota)}。`;
  } catch (e) {}
  showConfirm('有照片無法顯示', `資料裡有 ${r.total} 張照片，其中 ${r.bad.length} 張在手機上找不到或已損毀（編號已記在主控台）。如果你還有更早的備份檔，可以用它重新匯入。` + usage, () => {}, null, '知道了');
}

/* 清掉已經沒有任何行程參照、且存放超過 1 天的照片（刪除行程／換封面後留下的）。
   1 天寬限期是為了不要誤刪「剛選好、還沒按儲存」的照片。 */
async function gcLocalPhotos() {
  if (!(meta.trips || []).length) return;   // 沒有行程資料時不動任何東西
  const refs = _allPhotoRefs();
  const cutoff = Date.now() - 1 * 86400000;
  const db = await photoDB();
  const stale = await new Promise((resolve, reject) => {
    const out = [];
    const req = db.transaction('photos', 'readonly').objectStore('photos').openCursor();
    req.onsuccess = () => {
      const c = req.result;
      if (!c) { resolve(out); return; }
      if (!refs.has(c.value.id) && (c.value.createdAt || 0) < cutoff) out.push(c.value.id);
      c.continue();
    };
    req.onerror = () => reject(req.error);
  });
  for (const id of stale) {
    await new Promise(res => {
      const tx = db.transaction('photos', 'readwrite');
      tx.objectStore('photos').delete(id);
      tx.oncomplete = tx.onerror = () => res();
    });
    const u = _blobCache.get(id); if (u) { URL.revokeObjectURL(u); _blobCache.delete(id); }
  }
  if (stale.length) console.log('已清除未使用的本機照片：', stale.length);
}

function showUploadStatus(msg) {
  let el = document.getElementById('_upload-status');
  if (!el) {
    el = document.createElement('div');
    el.id = '_upload-status';
    el.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.78);color:#fff;padding:8px 20px;border-radius:20px;font-size:13px;z-index:9999;pointer-events:none;transition:opacity 0.3s';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = msg ? '1' : '0';
}

/* 長時間作業（壓縮、匯出、匯入、轉存）的進度列，附「停止」按鈕 */
let _progressStop = false;
const STOP_MSG = '已停止';
function progressShow(msg) {
  let el = document.getElementById('_progress-bar');
  if (!el) {
    el = document.createElement('div');
    el.id = '_progress-bar';
    el.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.82);color:#fff;padding:6px 8px 6px 18px;border-radius:22px;font-size:13px;z-index:10000;display:none;align-items:center;gap:12px;white-space:nowrap';
    el.innerHTML = '<span></span><button style="border:0;background:#fff;color:#1A1A1A;font-size:13px;font-weight:600;padding:7px 14px;border-radius:16px;min-height:32px">停止</button>';
    el.querySelector('button').onclick = () => {
      _progressStop = true;
      el.querySelector('span').textContent = '停止中…';
      el.querySelector('button').style.display = 'none';
    };
    document.body.appendChild(el);
  }
  if (_progressStop) return;               // 已按停止：不要再蓋掉「停止中…」
  el.querySelector('span').textContent = msg;
  el.querySelector('button').style.display = '';
  el.style.display = 'flex';
}
function progressBegin(msg) { _progressStop = false; progressShow(msg); }
function progressEnd() {
  const el = document.getElementById('_progress-bar');
  if (el) el.style.display = 'none';
  _progressStop = false;
}
function progressCheck() { if (_progressStop) throw new Error(STOP_MSG); }

/* ═══════════════════════════════════════
   MULTI-TRIP DATA LAYER
═══════════════════════════════════════ */
const META_KEY    = 'travel_trace_meta';
const OLD_KEY     = 'travel_journal_v4';
const TRIP_PREFIX = 'travel_trace_trip_';

/* meta: { trips: [ { id, name, startDate, endDate, currency, coverImg } ] } */
let meta = { trips: [] };

/* currently active trip data (same shape as before) */
let data = null;
let currentTripId = null;
let currentDay = 0;
let editingEventId = null;
let _slideshowTimer = null;
const _blobCache = new Map();

/* 行程／照片／記帳項目的編號：整數、同一毫秒內連續產生也不會重複
   （舊寫法 Date.now()+Math.random() 同一毫秒產生多筆時有機率撞號，撞號後點 A 會打開 B） */
/* 行程的轉乘資料：ev.transit = [{ station, line, color }]（一段一個），ev.alight = 最後下車站（可省略）。
   舊資料是 ev.station / ev.line / ev.lineColor 單一一組，這裡讀的時候自動當成第一段（舊匯入寫成「上車 → 下車」的拆成上車站＋下車站）。 */
function _evTransit(ev) {
  if (Array.isArray(ev.transit)) return { legs: ev.transit, alight: ev.alight || '' };
  if (!ev.station && !ev.line) return { legs: [], alight: '' };
  const parts = String(ev.station || '').split(/\s*→\s*/);
  return { legs: [{ station: parts[0] || '', line: ev.line || '', color: ev.lineColor || '' }], alight: parts.slice(1).join(' → ') };
}

/* 時間軸上線路標籤的字：顏色已經在底色裡了，名稱裡的「淺綠線／藍線」這類顏色字就省略；編號線路只留編號
   例：重慶軌道交通 1 號線 → 1號線；BTS 淺綠線（Sukhumvit Line）→ BTS Sukhumvit；MRT 藍線 → MRT；JR山手線維持原樣。縮完變空白就用原名稱 */
function _shortLine(line) {
  const full = String(line || '').trim();
  // 編號線路（重慶軌道交通 1 號線、Chongqing Rail Transit Line 2…）：前面重複的城市／營運單位都省略，只留「1號線」「Line 2」
  const cn = full.match(/(\d+)\s*號\s*線(.*)$/);
  if (cn) return `${cn[1]}號線${cn[2].trim()}`;
  const en = full.match(/\bLine\s*(\d+)\b(.*)$/i);
  if (en) return `Line ${en[1]}${en[2]}`.trim();
  let s = full
    .replace(/[（(]\s*([^）)]*?)\s*\bLine\b\s*[）)]/ig, ' $1')
    .replace(/(?:淺綠|深綠|淺藍|深藍|紅|橘|橙|黃|綠|藍|紫|棕|粉|灰|黑|金|銀)線/g, ' ')
    .replace(/\bLine\b/ig, ' ')
    .replace(/\s+/g, ' ').trim();
  return s || full;
}

let _itemSeq = 0;
function newItemId() { return Date.now() * 1000 + (_itemSeq++ % 1000); }

/* 同一份清單裡編號重複（或不是數字）的項目，重新給編號。回傳有沒有改動 */
function _dedupeIds(list) {
  if (!Array.isArray(list)) return false;
  const seen = new Set();
  let changed = false;
  list.forEach(it => {
    if (!it || typeof it !== 'object') return;
    if (typeof it.id !== 'number' || !isFinite(it.id) || seen.has(it.id)) { it.id = newItemId(); changed = true; }
    seen.add(it.id);
  });
  return changed;
}

function genId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

/* ─── Load meta list ─── */
function loadMeta() {
  try {
    const s = localStorage.getItem(META_KEY);
    if (s) meta = JSON.parse(s);
    if (!meta.trips) meta.trips = [];
  } catch(e) { meta = { trips: [] }; }

  // migrate old single trip
  migrateOldTrip();
}

function saveMeta() {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch(e) {
    showToast('⚠️ 儲存失敗！請立即匯出 JSON 備份');
    console.error('saveMeta() failed:', e);
  }
}

function migrateOldTrip() {
  const old = localStorage.getItem(OLD_KEY);
  if (!old) return;
  // already migrated?
  const alreadyMigrated = meta.trips.some(t => t.id === 'migrated_v4');
  if (alreadyMigrated) return;
  try {
    const oldData = JSON.parse(old);
    const id = 'migrated_v4';
    const tripName = oldData.settings?.tripName || 'USJ大阪の旅';
    const tripDates = oldData.settings?.tripDates || '';
    const { startDate, endDate } = parseTripDates(tripDates);
    const coverImg = oldData.days?.[0]?.banner?.photos?.[0] || '';
    // push to meta
    meta.trips.unshift({
      id, name: tripName,
      startDate, endDate,
      currency: oldData.settings?.currency || 'TWD',
      coverImg
    });
    saveMeta();
    // save trip data under new key
    localStorage.setItem(TRIP_PREFIX + id, old);
  } catch(e) {}
}

/* 購物清單功能已移除：舊資料轉成一則「購物清單」筆記，不遺失 */
function _migrateShoppingToNote() {
  const items = data.shopping;
  if (!Array.isArray(items)) return;
  delete data.shopping;
  if (!items.length) return;
  const lines = ['購物清單'];
  const imgs = [];
  items.forEach(it => {
    const qty = (it.qty || 1) > 1 ? ' ×' + it.qty : '';
    lines.push((it.done ? '✓ ' : '') + (it.name || '（未命名）') + qty);
    ['addr', 'hours', 'link'].forEach(k => { if (it[k]) lines.push(it[k]); });
    if (it.photo) imgs.push(it.photo);
  });
  let content = lines.join('\n') + imgs.map(u => '\n[[IMG:' + u + ']]').join('');
  if (typeof data.notes === 'string') {
    const old = data.notes.trim();
    data.notes = old ? [{ id: Date.now() - 1, content: old }] : [];
  }
  if (!Array.isArray(data.notes)) data.notes = [];
  let id = Date.now();
  while (data.notes.some(n => n.id === id)) id++;
  data.notes.push({ id, content });
  try { localStorage.setItem(TRIP_PREFIX + currentTripId, JSON.stringify(data)); } catch(e) {}
}

/* ─── Load a specific trip ─── */
function loadTrip(id) {
  currentTripId = id;
  currentDay    = 0;
  { const _t = (meta.trips || []).find(x => x.id === id); if (_t) applyYearTheme(tripYear(_t), true); }   // 行程內頁套用該行程年份的色彩
  try {
    const s = localStorage.getItem(TRIP_PREFIX + id);
    if (s) {
      data = JSON.parse(s);
    } else {
      data = freshTripData();
    }
    // Ensure all fields exist
    while (data.expenses.length < data.days.length) data.expenses.push([]);
    if (!data.flights)   data.flights   = [];
    if (!data.hotels)    data.hotels    = [];
    if (!data.tickets)   data.tickets   = [];
    if (!data.checklist) data.checklist = [];
    _migrateShoppingToNote();
    if (!data.notes)     data.notes     = '';
    if (!data.maps)      data.maps      = [];
    if (!data.settings)  data.settings  = { tripName: '', budget: 0, currency: 'TWD', theme: 'light' };
    data.days.forEach(d => {
      if (!d.banner) d.banner = { date: '', subtitle: '', photos: [] };
      if (!d.banner.photos) d.banner.photos = [];
    });
    // 修復舊資料裡編號撞號的項目（會造成點 A 開到 B）
    let healed = false;
    data.days.forEach(d => { if (_dedupeIds(d.events)) healed = true; });
    data.expenses.forEach(list => { if (_dedupeIds(list)) healed = true; });
    if (_dedupeIds(data.photos)) healed = true;
    if (healed) { try { localStorage.setItem(TRIP_PREFIX + id, JSON.stringify(data)); } catch (e) {} }
  } catch(e) {
    data = freshTripData();
  }
}

function freshTripData() {
  return {
    days: [{ banner: { date: '', subtitle: '', photos: [] }, events: [] }],
    expenses: [[]],
    flights: [], hotels: [], tickets: [], checklist: [],
    notes: '',
    maps: [],
    settings: { tripName: '', budget: 0, currency: 'TWD', theme: 'light' }
  };
}

function save() {
  if (!currentTripId) return;
  try {
    localStorage.setItem(TRIP_PREFIX + currentTripId, JSON.stringify(data));
  } catch(e) {
    showToast('⚠️ 儲存失敗！請立即匯出 JSON 備份');
    console.error('save() failed:', e);
    return;
  }
  const trip = meta.trips.find(t => t.id === currentTripId);
  if (trip) {
    if (data.settings?.tripName) trip.name = data.settings.tripName;
    if (data.settings?.tripDates) {
      const { startDate, endDate } = _parseTripSheetDates(data.settings.tripDates);
      if (startDate) trip.startDate = _cleanDate(startDate);
      if (endDate)   trip.endDate   = _cleanDate(endDate);
    }
    if (data.settings?.currency) trip.currency = data.settings.currency;
    // coverImg is managed separately via openTripCoverPicker — do NOT auto-sync from banner
  }
  saveMeta();
}

// legacy shim for old load() call at bottom of file
function load() { /* no-op: replaced by loadMeta()+loadTrip() */ }

/* ─── Parse "MM/DD-MM/DD" or "YYYY/MM/DD-YYYY/MM/DD" from settings ─── */
function parseTripDates(str) {
  if (!str) return { startDate: '', endDate: '' };
  const parts = str.split('-');
  return { startDate: parts[0]?.trim() || '', endDate: parts[1]?.trim() || '' };
}

/* ─── Date for Home list display: "MM/DD–MM/DD" ─── */
function tripDateDisplay(trip) {
  let s = trip.startDate || '';
  let e = trip.endDate || '';

  const mmdd = d => {
    if (!d) return '';
    d = d.replace(/[（(][^）)]*[）)]/g, '').trim();
    const m4 = d.match(/\d{4}\/(\d{2})\/(\d{2})/);
    if (m4) return m4[1] + '/' + m4[2];
    const m2 = d.match(/(\d{2})\/(\d{2})/);
    if (m2) return m2[1] + '/' + m2[2];
    return '';
  };

  // If missing endDate, try to get from trip data
  if (s && !e) {
    try {
      const raw = localStorage.getItem(TRIP_PREFIX + trip.id);
      if (raw) {
        const td = JSON.parse(raw);
        const tripDates = td.settings?.tripDates || '';
        if (tripDates) {
          const parts = tripDates.split('–');
          if (parts[1]) e = parts[1].trim();
        }
        if (!e) {
          const dLast = td.days?.[td.days.length - 1]?.banner?.date || '';
          if (dLast) e = dLast;
        }
      }
    } catch(err) {}
  }

  if (s || e) {
    const ms = mmdd(s), me = mmdd(e);
    if (ms && me && ms !== me) return ms + '–' + me;
    return ms || me;
  }

  // Full fallback
  try {
    const raw = localStorage.getItem(TRIP_PREFIX + trip.id);
    if (raw) {
      const td = JSON.parse(raw);
      const tripDates = td.settings?.tripDates || '';
      if (tripDates) {
        const parts = tripDates.split('–');
        return parts.map(p => mmdd(p.trim())).filter(Boolean).join('–');
      }
      const d0 = td.days?.[0]?.banner?.date || '';
      const dLast = td.days?.[td.days.length - 1]?.banner?.date || '';
      const fmt = d => { const m = d.match(/\d{4}\/(\d{2})\/(\d{2})/); return m ? m[1] + '/' + m[2] : ''; };
      if (d0) return fmt(d0) + (dLast && dLast !== d0 ? '–' + fmt(dLast) : '');
    }
  } catch(err) {}
  return '';
}


/* ─── Extract year from trip for year-tab grouping ─── */

/* ─── Extract year from date string ─── */
function tripYear(trip) {
  const d = trip.startDate || trip.endDate || '';
  // Match 4-digit year
  const m = d.match(/(\d{4})/);
  if (m) return parseInt(m[1]);
  // Fallback: check if trip has stored tripDates with banner dates (migrated data)
  // Try to read from trip data
  try {
    const raw = localStorage.getItem(TRIP_PREFIX + trip.id);
    if (raw) {
      const td = JSON.parse(raw);
      // check banner date of day 0 for year
      const bannerDate = td.days?.[0]?.banner?.date || '';
      const bm = bannerDate.match(/(\d{4})/);
      if (bm) return parseInt(bm[1]);
    }
  } catch(e) {}
  return new Date().getFullYear();
}

/* ─── Utility ─── */
function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ═══════════════════════════════════════
   TAB NAVIGATION
═══════════════════════════════════════ */
function switchTab(tab) {
  document.querySelectorAll('.page').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-item').forEach(b => b.classList.remove('active'));
  document.getElementById('screen-' + tab).classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
  // Hide tab bar on Home, show on all other screens
  const tabBar = document.querySelector('.tab-bar');
  const tabBarH = tabBar ? tabBar.offsetHeight : 83;
  if (tabBar) tabBar.style.display = tab === 'home' ? 'none' : '';
  const pageContainer = document.querySelector('.page-container');
  if (pageContainer) pageContainer.style.height = tab === 'home' ? 'calc(100% + ' + (tabBarH - 45) + 'px)' : '';
  if (tab !== 'home')     stopHomeCoverSlideshow();
  if (tab === 'home')     renderHome();
  if (tab === 'expense')  renderExpense();
  if (tab === 'info')     renderInfo();
  if (tab === 'photo')    { _photoDayIdx = 0; renderPhotoPage(); }
  if (tab === 'settings') renderSettings();
}

/* ═══════════════════════════════════════
   HOME TRIP FILTER
═══════════════════════════════════════ */
// hiddenTripIds stored in meta
function getHiddenTrips() {
  if (!meta.hiddenTrips) meta.hiddenTrips = [];
  return meta.hiddenTrips;
}

function openTripFilterSheet() {
  const hidden = getHiddenTrips();
  const allTrips = [...(meta.trips || [])].filter(t => tripYear(t) === _homeYear).sort((a, b) => {
    const parseD = trip => {
      let d = (trip.startDate || '').replace(/[（(][^）)]*[）)]/g, '').trim();
      // Try YYYY/MM/DD
      let m = d.match(/(\d{4})\/(\d{2})\/(\d{2})/);
      if (m) return new Date(+m[1], +m[2]-1, +m[3]);
      // Try MM/DD — use tripYear to get year
      m = d.match(/(\d{2})\/(\d{2})/);
      if (m) return new Date(tripYear(trip), +m[1]-1, +m[2]);
      return new Date(9999,0,1);
    };
    return (parseD(a) - parseD(b)) * _homeSortDir();
  });
  const list = document.getElementById('trip-filter-list');
  list.innerHTML = allTrips.map(trip => {
    const visible = !hidden.includes(trip.id);
    const dateStr = tripDateDisplay(trip) || '';
    return `<div class="fsheet-row" style="cursor:pointer;align-items:center" onclick="toggleTripFilter('${trip.id}')">
      <div style="flex:1;min-width:0">
        <div style="font-size:15px;color:var(--brand);font-family:var(--mono);font-weight:700">${esc(dateStr)}</div>
        <div style="font-size:19px;font-weight:700;font-family:var(--mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(trip.name||'未命名')}</div>
      </div>
      <span id="tf-cb-${trip.id}" class="info-mod-cb${visible ? ' checked' : ''}">
        <svg viewBox="0 0 10 10" width="10" height="10" style="visibility:${visible?'visible':'hidden'};display:block">
          <polyline points="1.5,5 4,8 8.5,2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>`;
  }).join('');
  document.getElementById('modal-trip-filter').classList.add('open');
}

function toggleTripFilter(id) {
  const hidden = getHiddenTrips();
  const idx = hidden.indexOf(id);
  const willShow = idx > -1; // currently hidden → will show
  if (idx > -1) hidden.splice(idx, 1);
  else hidden.push(id);
  meta.hiddenTrips = hidden;
  // Update checkbox in place
  const el = document.getElementById('tf-cb-' + id);
  if (el) {
    const showing = !hidden.includes(id);
    el.classList.toggle('checked', showing);
    const svg = el.querySelector('svg');
    if (svg) svg.style.visibility = showing ? 'visible' : 'hidden';
  }
}

function setAllTripFilter(showAll) {
  meta.hiddenTrips = showAll ? [] : (meta.trips||[]).map(t=>t.id);
  saveMeta();
  openTripFilterSheet();
}

function saveTripFilter() {
  saveMeta();
  closeModal('modal-trip-filter');
  renderHome();
}


function syncMetaFromTrips() {
  let changed = false;
  (meta.trips || []).forEach(trip => {
    try {
      const raw = localStorage.getItem(TRIP_PREFIX + trip.id);
      if (!raw) return;
      const td = JSON.parse(raw);
      const s = td.settings || {};

      // Sync name
      if (s.tripName && s.tripName !== trip.name) {
        trip.name = s.tripName;
        changed = true;
      }

      // Sync dates from settings.tripDates (YYYY/MM/DD–MM/DD)
      if (s.tripDates) {
        const { startDate, endDate } = _parseTripSheetDates(s.tripDates);
        if (startDate && startDate !== trip.startDate) { trip.startDate = startDate; changed = true; }
        if (endDate   && endDate   !== trip.endDate)   { trip.endDate   = endDate;   changed = true; }
      }

      // Sync currency
      if (s.currency && s.currency !== trip.currency) {
        trip.currency = s.currency;
        changed = true;
      }

      // coverImg managed separately — do NOT sync from banner photos
    } catch(e) {}
  });

  if (changed) saveMeta();
  return changed;
}

/* ─── Pull-to-refresh ─── */

let _homeYear = null; // currently selected year tab
let _tripSheetCurrency = 'TWD';

function renderHome() {
  const trips = meta.trips || [];

  // Collect years that have trips
  const years = [...new Set(trips.map(tripYear))].sort((a, b) => a - b);
  const now = new Date().getFullYear();
  // Default to nearest future year, or last year if none future
  if (_homeYear === null || !years.includes(_homeYear)) {
    _homeYear = years.find(y => y >= now) || years[years.length - 1] || now;
  }

  applyYearTheme(_homeYear);   // 首頁依目前年份套用色彩

  // Render year tabs
  const yearTabsEl = document.getElementById('home-year-tabs');
  if (yearTabsEl) {
    yearTabsEl.innerHTML = years.map(y =>
      `<button class="home-year-tab${y === _homeYear ? ' active' : ''}" onclick="selectHomeYear(${y})">${y}</button>`
    ).join('');
  }

  // Render trip list for selected year
  updateHomeSortBtn();
  renderHomeTripList();
}

/* 首頁行程排序：'desc' ＝ 新到舊（最新的在最上面，預設）、'asc' ＝ 舊到新。存在這支手機，下次打開沿用 */
const HOME_SORT_KEY = 'travel_home_sort';
function _homeSortDir() {
  try { return localStorage.getItem(HOME_SORT_KEY) === 'asc' ? 1 : -1; } catch (e) { return -1; }
}
function updateHomeSortBtn() {
  const btn = document.getElementById('home-sort-btn');
  if (!btn) return;
  // 上下雙箭頭圖示（Material「mobiledata_arrows」）
  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 0 24 24" width="28px" style="fill:var(--brand)"><path d="M8,9.98h2v7.17l1.55-1.55L13,17L9,21L5,17l1.45-1.4L8,17.15V9.98Zm8,4H14V6.8L12.4,8.4L11,7l4-4l4,4L17.6,8.4L16,6.8v7.17Z"/></svg>';
  btn.title = _homeSortDir() < 0 ? '新到舊' : '舊到新';
}
function toggleHomeSort() {
  const next = _homeSortDir() > 0 ? 'desc' : 'asc';
  try { localStorage.setItem(HOME_SORT_KEY, next); } catch (e) {}
  updateHomeSortBtn();
  renderHomeTripList();
}

function selectHomeYear(y) {
  _homeYear = y;
  renderHome();
}

function renderHomeTripList() {
  const el = document.getElementById('home-trip-list');
  if (!el) return;
  const parseStartDate = trip => {
    let d = (trip.startDate || '').replace(/[（(][^）)]*[）)]/g, '').trim();
    // Try YYYY/MM/DD
    const m = d.match(/(\d{4})\/(\d{2})\/(\d{2})/);
    if (m) return new Date(+m[1], +m[2]-1, +m[3]);
    // Try MM/DD (assume current year from tripYear)
    const m2 = d.match(/(\d{2})\/(\d{2})/);
    if (m2) return new Date(tripYear(trip), +m2[1]-1, +m2[2]);
    return new Date(9999, 0, 1); // no date → push to end
  };

  const hidden = getHiddenTrips();
  const trips = (meta.trips || [])
    .filter(t => tripYear(t) === _homeYear && !hidden.includes(t.id))
    .sort((a, b) => (parseStartDate(a) - parseStartDate(b)) * _homeSortDir());

  if (!trips.length) {
    el.innerHTML = `<div class="home-empty">點右上角 ⋯ 新增行程</div>`;
    stopHomeCoverSlideshow();
    return;
  }

  const layout = getYearLayout(_homeYear);
  el.classList.toggle('poster', layout === 'poster');
  el.classList.toggle('grid', layout === 'grid');
  if (layout === 'poster') {
    el.classList.remove('compact');
    renderHomePoster(el, trips);
    return;
  }
  if (layout === 'grid') {
    el.classList.remove('compact');
    renderHomeGrid(el, trips);
    return;
  }
  el.classList.toggle('compact', trips.length >= 6);
  el.innerHTML = '<div class="home-trip-list-topline"></div>' + trips.map(trip => {
    const dateStr = tripDateDisplay(trip) || '';
    const coverUrls = tripCovers(trip).map(resolvePhoto).filter(Boolean);
    const coverSlides = coverUrls.map((u, i) => `<div class="cover-slide${i === 0 ? ' visible' : ''}" style="background-image:url('${esc(u)}')"></div>`).join('');
    const coverBg = 'background:#E8E8E8';   // 底色；有照片時由上面的 .cover-slide 蓋住
    return `
      <div class="home-trip-row" data-id="${trip.id}">
        <div class="home-trip-row-inner" onclick="openTrip('${trip.id}')">
          <div class="home-trip-cover" style="${coverBg}" onclick="event.stopPropagation();openTripCoverPicker('${trip.id}')">${coverSlides}</div>
          <div class="home-trip-body" style="margin-left:5px">
            <div class="home-trip-date">${esc(dateStr)}</div>
            <div class="home-trip-name">${esc(trip.name || '未命名行程')}</div>
          </div>
          ${_tripDeleteMode ? `<button class="home-trip-del-x" onclick="event.stopPropagation();confirmDeleteTrip('${trip.id}')">×</button>` : ''}
        </div>
        <div class="home-trip-row-bottom-line"></div>
      </div>`;
  }).join('');

  startHomeCoverSlideshow();

  // Year swipe
  initHomeYearSwipe();

  updateHomeScrollLock();
}

/* 內容放得下就鎖住捲動，放不下才開啟（清單與風格版型共用） */
function updateHomeScrollLock() {
  setTimeout(() => {
    const scroll = document.querySelector('.home-trip-list-scroll');
    if (!scroll) return;
    const updateScroll = () => {
      scroll.style.overflowY = scroll.scrollHeight > scroll.clientHeight + 1 ? 'auto' : 'hidden';
    };
    updateScroll();
    window.removeEventListener('resize', scroll._resizeHandler || (() => {}));
    scroll._resizeHandler = updateScroll;
    window.addEventListener('resize', scroll._resizeHandler);
  }, 50);
}

/* ═══════════════════════════════════════
   首頁版型（每個年份各自選擇）
   新增版型：在 HOME_LAYOUTS 加一筆，並在 renderHomeTripList 依 id 分派到對應的 render 函式
═══════════════════════════════════════ */
const HOME_LAYOUTS = [
  { id: 'poster', name: '風格' },
  { id: 'list',   name: '清單' },
  { id: 'grid',   name: '格線' },
];
const HOME_POSTER_MAX = 8;   // 「風格」版型最多 8 個行程，超過自動用清單
function visibleTripCount(year) {
  const hidden = getHiddenTrips();
  return (meta.trips || []).filter(t => tripYear(t) === year && !hidden.includes(t.id)).length;
}
function getYearLayout(year) {
  const id = (meta.homeLayouts || {})[year];
  const chosen = HOME_LAYOUTS.some(l => l.id === id) ? id : HOME_LAYOUTS[0].id;   // 沒選過就用第一個（風格）
  if ((chosen === 'poster' || chosen === 'grid') && visibleTripCount(year) > HOME_POSTER_MAX) return 'list';
  return chosen;
}
/* ═══════════════════════════════════════
   首頁色彩（每個年份各自選擇）
   選色後該年份的首頁與裡面所有行程的主色（icon、時間軸、按鈕…）都會跟著變；沒選過就是預設藍
   新增顏色：在 THEME_COLORS 加一筆即可
═══════════════════════════════════════ */
const THEME_COLORS = [   // 排列順序＝色彩選擇畫面的順序（一列 4 個）；id 存在資料裡，不要改
  // hex＝首頁用的鮮豔明亮色（色塊顯示的也是這個）；deep＝進到行程裡用的色，跟白底對比 ≥ 4.5:1（WCAG AA），
  // 文字與白字放在色塊上都看得清楚。新增顏色請先確認 deep 的對比
  { id: 'blue',    name: '藍色',   hex: '#4A6FDC', deep: '#4A6FDC' },
  { id: 'bsod',    name: '鮮藍',   hex: '#0F5BFF', deep: '#0F5BFF' },
  { id: 'aqua',    name: '水藍色', hex: '#29B6E8', deep: '#29B6E8' },   // 依使用者要求：行程裡跟首頁同色（對比不到 AA）
  { id: 'indigo',  name: '靛藍',   hex: '#6366F1', deep: '#6063F1' },
  { id: 'teal',    name: '青綠',   hex: '#19C6B4', deep: '#19C6B4' },   // 依使用者要求：行程裡跟首頁同色（對比不到 AA）
  { id: 'green',   name: '綠色',   hex: '#2FC46E', deep: '#24D870' },   // 行程裡比首頁再鮮豔亮一點點（對比不到 AA，依使用者要求）
  { id: 'neon',    name: '螢光綠', hex: '#30E04A', deep: '#008A00' },   // 進行程後是鮮綠（正綠）
  { id: 'mustard', name: '芥末黃', hex: '#A0B20C', deep: '#A0B20C' },   // 依使用者要求：行程裡跟首頁同色（對比不到 AA）
  { id: 'gold',    name: '金色',   hex: '#E0AE0C', deep: '#B8860B' },   // 行程裡用最早期版本 icon／小字的深金色（對比約 3.3，未達 AA，依使用者要求）
  { id: 'orange',  name: '橘色',   hex: '#FF6A00', deep: '#C65200' },   // 跟鮮紅、鮮藍同一個飽和度的鮮橘
  { id: 'red',     name: '紅色',   hex: '#F4533C', deep: '#ED0018' },   // 進行程後 icon／時間軸改用鮮紅
  { id: 'vivid',   name: '鮮紅',   hex: '#F00018', deep: '#ED0018' },
  { id: 'pink',    name: '粉紅',   hex: '#F06EA9', deep: '#E21773' },
  { id: 'purple',  name: '紫色',   hex: '#8A5CE0', deep: '#8859E0' },
  { id: 'orchid',  name: '蘭紫',   hex: '#C44FE0', deep: '#BA32DB' },
  { id: 'black',   name: '黑色',   hex: '#1A1A1A', deep: '#1A1A1A' },
];
function getYearColor(year) {
  const id = (meta.homeColors || {})[year];
  return THEME_COLORS.find(c => c.id === id) || THEME_COLORS[0];
}
function applyYearTheme(year, inTrip) {
  const c = getYearColor(year);
  const hex = inTrip ? c.deep : c.hex;   // 首頁用鮮豔色，進到行程用較深、對比夠的色
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const dk = v => Math.round(v * 0.82);
  const st = document.documentElement.style;
  st.setProperty('--brand', hex);
  st.setProperty('--brand-deep', c.deep);   // 行程內頁用的色（首頁「更多」選單的 icon 要跟內頁一樣）
  st.setProperty('--brand-rgb', `${r}, ${g}, ${b}`);
  st.setProperty('--brand-dark', `rgb(${dk(r)}, ${dk(g)}, ${dk(b)})`);
}
function openHomeColorSheet() {
  const cur = getYearColor(_homeYear).id;
  document.getElementById('home-color-title').textContent = `${_homeYear} 年的色彩（首頁與這一年的所有行程）`;
  document.getElementById('home-color-list').innerHTML = '<div class="theme-grid">' + THEME_COLORS.map(c => `
    <button class="theme-cell${c.id === cur ? ' sel' : ''}" onclick="setYearColor('${c.id}')" aria-label="${esc(c.name)}">
      <span class="theme-block" style="background:${c.hex}">${c.id === cur ? '<svg xmlns="http://www.w3.org/2000/svg" height="26px" viewBox="0 -960 960 960" width="26px"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>' : ''}</span>
    </button>`).join('') + '</div>';
  document.getElementById('modal-home-color').classList.add('open');
}
function setYearColor(id) {
  if (!meta.homeColors) meta.homeColors = {};
  meta.homeColors[_homeYear] = id;
  saveMeta();
  applyYearTheme(_homeYear);
  closeActionSheet('modal-home-color');
  renderHomeTripList();
}

function openHomeLayoutSheet() {
  const cur = getYearLayout(_homeYear);
  const over = visibleTripCount(_homeYear) > HOME_POSTER_MAX;
  document.getElementById('home-layout-title').textContent = `${_homeYear} 年的首頁版型` + (over ? `（超過 ${HOME_POSTER_MAX} 個行程，自動使用清單）` : '');
  document.getElementById('home-layout-list').innerHTML = HOME_LAYOUTS.map(l => `
    <button class="action-sheet-btn" onclick="setYearLayout('${l.id}')" style="justify-content:space-between">
      <span>${esc(l.name)}</span>
      ${l.id === cur ? '<svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" style="fill:var(--brand)"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>' : ''}
    </button>`).join('');
  document.getElementById('modal-home-layout').classList.add('open');
}
function setYearLayout(id) {
  if (!meta.homeLayouts) meta.homeLayouts = {};
  meta.homeLayouts[_homeYear] = id;
  saveMeta();
  closeActionSheet('modal-home-layout');
  _tripDeleteMode = false;
  renderHomeTripList();
}

/* 行程的起訖日期（Date）；結束日期缺年份時沿用開始年份，跨年則 +1 */
function tripStartEnd(trip) {
  const y = tripYear(trip);
  const parse = (str, baseY) => {
    str = (str || '').replace(/[（(][^）)]*[）)]/g, '').trim();
    let m = str.match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = str.match(/(\d{1,2})\/(\d{1,2})/);
    if (m) return new Date(baseY, +m[1] - 1, +m[2]);
    return null;
  };
  let s = parse(trip.startDate, y);
  let e = parse(trip.endDate, y);
  if (!e) {
    try {
      const td = JSON.parse(localStorage.getItem(TRIP_PREFIX + trip.id) || 'null');
      const last = td?.days?.[td.days.length - 1]?.banner?.date;
      if (last) e = parse(last, y);
    } catch (err) {}
  }
  if (s && e && e < s) e = new Date(e.getFullYear() + 1, e.getMonth(), e.getDate());
  return { s, e: e || s };
}
function tripDayCount(trip) {
  const { s, e } = tripStartEnd(trip);
  if (s && e) return Math.round((e - s) / 86400000) + 1;
  try { return JSON.parse(localStorage.getItem(TRIP_PREFIX + trip.id) || 'null')?.days?.length || 0; } catch (err) { return 0; }
}

/* 「風格」版型：四種排法依序循環 */
function renderHomePoster(el, trips) {
  const MON = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const p2 = n => String(n).padStart(2, '0');
  const n = trips.length;
  // 4 個行程：四種排法（a b c d）；5～8 個：五種排法（p1～p5）依序循環；1～3 個：左右兩種交替（qa／qb）
  const cnt = n === 4 ? 'n4' : n === 1 ? 'n1' : n === 2 ? 'n2' : n === 3 ? 'n3' : 'n5';
  el.classList.remove('n1', 'n2', 'n3', 'n4', 'n5');
  el.classList.add(cnt);
  el.innerHTML = trips.map((trip, i) => {
    const kind = n === 4 ? 'abcd'[i % 4] : n >= 5 ? 'p' + (i % 5 + 1) : n === 3 ? 'r' + (i + 1) : (i % 2 === 0 ? 'qa' : 'qb');
    const { s, e } = tripStartEnd(trip);
    let mon = '', range = '', vert = '';
    if (s) {
      const sameMonth = !e || (e.getMonth() === s.getMonth() && e.getFullYear() === s.getFullYear());
      const endTxt = !e ? '' : (sameMonth ? p2(e.getDate()) : `${MON[e.getMonth()]} ${p2(e.getDate())}`);
      mon = MON[s.getMonth()];
      range = p2(s.getDate()) + (endTxt && !(sameMonth && e.getDate() === s.getDate()) ? ` — ${endTxt}` : '');
      vert = `${mon} ${range}`;
    }
    const days = tripDayCount(trip);
    const subText = [trip.sub, days > 0 ? `${days} ${days === 1 ? 'day' : 'days'}` : ''].filter(Boolean).join(' · ');
    const coverUrls = tripCovers(trip).map(resolvePhoto).filter(Boolean);
    const slides = coverUrls.map((u, k) => `<div class="cover-slide${k === 0 ? ' visible' : ''}" style="background-image:url('${esc(u)}')"></div>`).join('');
    const dateBlock = (kind === 'a' || kind === 'c' || kind === 'qa' || kind === 'p1' || kind === 'p4' || kind === 'r1' || kind === 'r3')
      ? `<div class="hp-vdate">${esc(vert)}</div>`
      : `<div class="hp-date"><div class="hp-mon">${esc(mon)}</div><div class="hp-range">${esc(range)}</div></div>`;
    return `
      <div class="hp-item hp-${kind}" data-id="${trip.id}" onclick="hpTap('${trip.id}')">
        <div class="hp-photo" style="background:#E8E8E8">${slides}</div>
        ${dateBlock}
        <div class="hp-title">${esc(trip.name || '未命名行程')}</div>
        <div class="hp-sub">${kind === 'p3' ? [trip.sub, days > 0 ? `${days} ${days === 1 ? 'day' : 'days'}` : ''].filter(Boolean).map(esc).join('<br>') : esc(subText)}</div>
        ${_tripDeleteMode ? `<button class="hp-del" onclick="event.stopPropagation();confirmDeleteTrip('${trip.id}')">×</button>` : ''}
      </div>`;
  }).join('');
  startHomeCoverSlideshow();
  initHomeYearSwipe();
  initHomePosterLongPress(el);
  updateHomeScrollLock();
}

/* 「格線」版型：標題＋第 1 個行程在最上面，第 2 個起照格線往下排
   第 3 個行程出現時，第 2 個行程的第 2 張照片會多一條細長圖片接在它下面 */
function renderHomeGrid(el, trips) {
  const MON = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const p2 = n => String(n).padStart(2, '0');
  const n = trips.length;
  el.classList.remove('n1', 'n2', 'n3', 'n4', 'n5');
  const view = trip => {
    const { s, e } = tripStartEnd(trip);
    let date = '';
    if (s) {
      const sameMonth = !e || (e.getMonth() === s.getMonth() && e.getFullYear() === s.getFullYear());
      const endTxt = !e || (sameMonth && e.getDate() === s.getDate()) ? '' : (sameMonth ? p2(e.getDate()) : `${MON[e.getMonth()]} ${p2(e.getDate())}`);
      date = `${MON[s.getMonth()]} ${p2(s.getDate())}` + (endTxt ? `-${endTxt}` : '');
    }
    const days = tripDayCount(trip);
    const dayTxt = days > 0 ? `${days} ${days === 1 ? 'day' : 'days'}` : '';
    return { id: trip.id, days, name: trip.name || '未命名行程', date, sub: trip.sub || '', dayTxt, covers: tripCovers(trip).map(resolvePhoto).filter(Boolean) };
  };
  const V = trips.map(view);
  const photo = (v, cls = '') => `
    <div class="gr-photo gr-hit ${cls}" data-id="${v.id}" onclick="hpTap('${v.id}')">
      ${v.covers.map((u, k) => `<div class="cover-slide${k === 0 ? ' visible' : ''}" style="background-image:url('${esc(u)}')"></div>`).join('')}
      ${_tripDeleteMode ? `<button class="hp-del" onclick="event.stopPropagation();confirmDeleteTrip('${v.id}')">×</button>` : ''}
    </div>`;
  const text = (v, cls = '') => `
    <div class="gr-txt gr-hit ${cls}" data-id="${v.id}" onclick="hpTap('${v.id}')">
      <div class="gr-name">${esc(v.name)}</div>
      <div class="gr-date">${esc(v.date).replace(/-(?=[A-Z]{3} )/, '-<br>')}</div>
      ${v.sub ? `<div class="gr-sub">${esc(v.sub)}</div>` : ''}
      ${v.dayTxt ? `<div class="gr-sub">${esc(v.dayTxt)}</div>` : ''}
    </div>`;

  const totalDays = V.reduce((sum, v) => sum + (v.days || 0), 0);   // 這一年所有行程的天數加總
  // 第 1 列：標題 ＋ 第 1 個行程的照片
  let html = `
    <div class="gr-head">
      ${photo(V[0], 'gr-head-photo')}
      <div class="gr-title"><span>${_homeYear}</span><span>${n}</span><span>${n === 1 ? 'TRIP' : 'TRIPS'}</span>${totalDays > 0 ? `<div class="gr-title-sub">${totalDays} ${totalDays === 1 ? 'day' : 'days'} in total</div>` : ''}</div>
    </div>`;

  // 第 2 列：第 1 個行程的文字（靠右）＋ 第 2 個行程
  if (n === 1) {
    html += `<div class="gr-row gr-r2 k1" style="grid-template-columns:minmax(0,1fr)"><div class="gr-cell">${text(V[0], 'right t1')}</div></div>`;
  } else if (n === 2) {
    html += `<div class="gr-row gr-r2 k2" style="grid-template-columns:minmax(0,56.6fr) minmax(0,43.4fr)">
      <div class="gr-cell">${photo(V[1])}${text(V[1])}</div>
      <div class="gr-cell">${text(V[0], 'right t1')}</div>
    </div>`;
  } else {
    html += `<div class="gr-row gr-r2 k3" style="grid-template-columns:minmax(0,32fr) minmax(0,33fr) minmax(0,35fr)">
      <div class="gr-cell">${photo(V[1])}</div>
      <div class="gr-cell">${text(V[1])}</div>
      <div class="gr-cell">${text(V[0], 'right t1')}</div>
    </div>`;
  }

  // 第 3 個行程起：兩張一列（T）與一張一列（S）交替；最後只剩一個時用 S
  const rest = V.slice(2);
  let i = 0, rowNo = 0;
  while (i < rest.length) {
    const strip = rowNo === 0 && n >= 3;   // 第 3 個行程出現時，才有第 2 個行程的細長圖片
    const cover2 = V[1].covers[1] || V[1].covers[0] || '';
    const stripHtml = strip ? `<div class="gr-strip gr-hit" data-id="${V[1].id}" onclick="hpTap('${V[1].id}')" style="${cover2 ? `background-image:url('${esc(cover2)}')` : ''}"></div>` : '';
    const two = rowNo % 2 === 0 && rest.length - i >= 2;
    if (rowNo === 2) {
      // 第 6 個行程：文字在左、照片在右（照片右邊留一點空白）
      html += `<div class="gr-row gr-sm" style="grid-template-columns:minmax(0,40.9fr) minmax(0,59.1fr)">
        <div class="gr-cell">${text(rest[i])}</div>
        <div class="gr-cell">${photo(rest[i])}</div>
      </div>`;
      i += 1;
    } else if (rowNo >= 3 && rest.length - i === 1) {
      // 第 7 個行程（共 7 個）：照片在左、往上超出線；文字在右上
      html += `<div class="gr-row gr-u" style="grid-template-columns:minmax(0,41.1fr) minmax(0,58.9fr)">
        <div class="gr-cell">${photo(rest[i])}</div>
        <div class="gr-cell">${text(rest[i])}</div>
      </div>`;
      i += 1;
    } else if (rowNo >= 3) {
      // 第 7、8 個行程（共 8 個）：左邊照片＋文字；右邊先一條細長圖片（照片最上段）再大照片＋文字
      const cv = rest[i + 1].covers[1] || rest[i + 1].covers[0] || '';
      html += `<div class="gr-row gr-v" style="grid-template-columns:minmax(0,41fr) minmax(0,59fr)">
        <div class="gr-cell">${photo(rest[i])}${text(rest[i])}</div>
        <div class="gr-cell">
          <div class="gr-vstrip gr-hit" data-id="${rest[i + 1].id}" onclick="hpTap('${rest[i + 1].id}')" style="${cv ? `background-image:url('${esc(cv)}')` : ''}"></div>
          ${photo(rest[i + 1])}${text(rest[i + 1])}
        </div>
      </div>`;
      i += 2;
    } else if (two) {
      html += `<div class="gr-row gr-t${strip ? ' has-strip' : ''}" style="grid-template-columns:minmax(0,56.5fr) minmax(0,43.5fr)">
        <div class="gr-cell">${stripHtml}${photo(rest[i])}${text(rest[i])}</div>
        <div class="gr-cell">${photo(rest[i + 1])}${text(rest[i + 1])}</div>
      </div>`;
      i += 2;
    } else {
      const wide = n === 3;   // 只有 3 個行程時，第 3 個的照片拉寬
      html += `<div class="gr-row gr-s${wide ? ' wide' : ''}${strip ? ' has-strip' : ''}" style="grid-template-columns:${wide ? 'minmax(0,67.1fr) minmax(0,32.9fr)' : 'minmax(0,56.2fr) minmax(0,43.8fr)'}">
        <div class="gr-cell">${stripHtml}${photo(rest[i])}</div>
        <div class="gr-cell">${text(rest[i])}</div>
      </div>`;
      i += 1;
    }
    rowNo++;
  }

  el.innerHTML = `<div class="gr-frame${n === 1 ? ' gr-one' : ''}">${html}</div>`;
  startHomeCoverSlideshow();
  initHomeYearSwipe();
  initHomePosterLongPress(el);
  updateHomeScrollLock();
}

/* 「風格」版型：點一下進入行程，長按照片換封面 */
const _hpLP = { timer: null, fired: false, x: 0, y: 0 };
function hpTap(id) {
  if (_hpLP.fired) { _hpLP.fired = false; return; }
  openTrip(id);
}
function initHomePosterLongPress(el) {
  if (el._hpLP) return;
  el._hpLP = true;
  const cancel = () => { clearTimeout(_hpLP.timer); _hpLP.timer = null; };
  el.addEventListener('pointerdown', e => {
    _hpLP.fired = false;
    cancel();
    if (_tripDeleteMode) return;
    const item = e.target.closest('.hp-item, .gr-hit');
    if (!item || e.target.closest('.hp-del')) return;
    _hpLP.x = e.clientX; _hpLP.y = e.clientY;
    _hpLP.timer = setTimeout(() => {
      _hpLP.timer = null;
      _hpLP.fired = true;
      openTripCoverPicker(item.dataset.id);
    }, 550);
  });
  el.addEventListener('pointermove', e => {
    if (_hpLP.timer && Math.hypot(e.clientX - _hpLP.x, e.clientY - _hpLP.y) > 10) cancel();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => el.addEventListener(t, cancel));
  el.addEventListener('contextmenu', e => { if (e.target.closest('.hp-item')) e.preventDefault(); });
}

function openHomeMoreSheet() {
  document.getElementById('modal-home-more').classList.add('open');
}

let _tripDeleteMode = false;

function toggleTripDeleteMode() {
  _tripDeleteMode = !_tripDeleteMode;
  renderHomeTripList();
  // Exit delete mode when tapping outside or after a delete
}

function confirmDeleteTrip(id) {
  const trip = meta.trips.find(t => t.id === id);
  showConfirm('刪除行程', `確定刪除「${trip?.name || '此行程'}」？此操作無法復原。`, () => {
    deleteTrip(id);
    if (!meta.trips.some(t => tripYear(t) === _homeYear)) {
      _tripDeleteMode = false;
    }
  });
}

let _homeYearSwipeInited = false;
function initHomeYearSwipe() {
  if (_homeYearSwipeInited) return;
  _homeYearSwipeInited = true;
  const screen = document.getElementById('screen-home');
  if (!screen) return;
  let startX = 0, startY = 0;
  screen.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  screen.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
    const years = [...new Set((meta.trips || []).map(tripYear))].sort((a,b) => a-b);
    if (years.length <= 1) return;
    const idx = years.indexOf(_homeYear);
    if (dx < 0 && idx < years.length - 1) {
      _homeYear = years[idx + 1];
      renderHome();
    } else if (dx > 0 && idx > 0) {
      _homeYear = years[idx - 1];
      renderHome();
    }
  }, { passive: true });
}

function deleteTrip(id) {
  meta.trips = meta.trips.filter(t => t.id !== id);
  saveMeta();
  try { localStorage.removeItem(TRIP_PREFIX + id); } catch(e) {}
  if (currentTripId === id) { data = null; currentTripId = null; }
  _tripDeleteMode = false;
  renderHome();
}

async function openTrip(id) {
  loadTrip(id);
  try { await preloadPhotos(JSON.stringify(data)); } catch (e) {}
  // sync currency from meta to data.settings
  const trip = meta.trips.find(t => t.id === id);
  if (trip && data.settings) {
    data.settings.currency = trip.currency || 'TWD';
    data.settings.tripName = trip.name || '';
  }
  // Auto-jump to today
  const today = new Date(); today.setHours(0,0,0,0);
  let matched = false;
  for (let i = 0; i < data.days.length; i++) {
    const d = parseBannerDate(data.days[i].banner.date);
    if (d) { d.setHours(0,0,0,0); if (d.getTime() === today.getTime()) { currentDay = i; matched = true; break; } }
  }
  if (!matched) currentDay = 0;

  renderItinerary();
  renderExpense();
  renderSettings();
  switchTab('itinerary');
  // Clear cached weather and re-fetch for this trip's location
  _liveTemp = '';
  _liveWeatherKey = 'sunny_day';
  _forecastCache = {};
  initWeather();
}

/* ─── Trip Cover Picker ─── 每個行程最多 3 張封面，首頁輪流顯示；trip.coverImg 固定存第 1 張（相容舊資料） */
const TRIP_COVER_MAX = 3;
function tripCovers(trip) {
  const a = Array.isArray(trip.coverImgs) && trip.coverImgs.length ? trip.coverImgs : (trip.coverImg ? [trip.coverImg] : []);
  return a.slice(0, TRIP_COVER_MAX);
}
function _setTripCovers(trip, arr) {
  trip.coverImgs = arr;
  trip.coverImg = arr[0] || '';
  saveMeta();
}
let _coverSheetTripId = null;
function openTripCoverPicker(id) {
  _coverSheetTripId = id;
  renderTripCoverSheet();
  document.getElementById('modal-trip-cover').classList.add('open');
}
function renderTripCoverSheet() {
  const trip = meta.trips.find(t => t.id === _coverSheetTripId);
  const el = document.getElementById('trip-cover-slots');
  if (!trip || !el) return;
  const covers = tripCovers(trip);
  let html = '';
  for (let i = 0; i < TRIP_COVER_MAX; i++) {
    if (i < covers.length) {
      const u = resolvePhoto(covers[i]);
      html += `<div class="cover-slot" style="${u ? `background-image:url('${esc(u)}')` : 'background:#E8E8E8'}"><button class="cover-slot-del" onclick="removeTripCover(${i})" aria-label="移除">×</button></div>`;
    } else {
      html += `<button class="cover-slot cover-slot-add" onclick="addTripCovers()" aria-label="新增封面照片">+</button>`;
    }
  }
  el.innerHTML = html;
  const sub = document.getElementById('trip-cover-sub');
  if (sub) sub.textContent = covers.length >= TRIP_COVER_MAX ? '已滿 3 張；要換照片請先移除一張' : `點 + 可一次選多張（還能加 ${TRIP_COVER_MAX - covers.length} 張），首頁會輪流顯示`;
}
function removeTripCover(i) {
  const trip = meta.trips.find(t => t.id === _coverSheetTripId);
  if (!trip) return;
  const covers = tripCovers(trip);
  covers.splice(i, 1);
  _setTripCovers(trip, covers);
  renderTripCoverSheet();
  renderHome();
}
function addTripCovers() {
  const trip = meta.trips.find(t => t.id === _coverSheetTripId);
  if (!trip) return;
  const room = TRIP_COVER_MAX - tripCovers(trip).length;
  if (room <= 0) return;
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true;
  inp.onchange = async () => {
    const picked = [...inp.files];
    const files = picked.slice(0, room);
    if (!files.length) return;
    if (picked.length > room) showToast(`封面最多 ${TRIP_COVER_MAX} 張，只加入前 ${room} 張`);
    try {
      for (let i = 0; i < files.length; i++) {
        showUploadStatus(`儲存中... ${i + 1}/${files.length}`);
        const url = await savePhoto(files[i]);
        const t = meta.trips.find(x => x.id === _coverSheetTripId);
        if (!t) break;
        _setTripCovers(t, [...tripCovers(t), url].slice(0, TRIP_COVER_MAX));
        renderTripCoverSheet();
        renderHome();
      }
    } catch(err) { console.log('封面儲存失敗', err); alert('儲存失敗：' + err.message); }
    finally { showUploadStatus(''); }
  };
  _openPicker(inp);
}

/* 首頁封面輪播：有 2 張以上的行程，各自用不同的間隔淡入淡出換下一張（3～7 秒隨機、起始時間也隨機），不會全部同時換 */
let _homeCoverTimers = [];
function stopHomeCoverSlideshow() { _homeCoverTimers.forEach(clearTimeout); _homeCoverTimers = []; }
function startHomeCoverSlideshow() {
  stopHomeCoverSlideshow();
  document.querySelectorAll('.home-trip-cover, .hp-photo, .gr-photo').forEach(c => {
    const slides = [...c.querySelectorAll('.cover-slide')];
    if (slides.length < 2) return;
    let idx = Math.floor(Math.random() * slides.length);
    slides.forEach((sl, i) => sl.classList.toggle('visible', i === idx));
    const wait = () => 3000 + Math.random() * 4000;
    const step = () => {
      if (!c.isConnected) return;
      slides[idx].classList.remove('visible');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('visible');
      _homeCoverTimers.push(setTimeout(step, wait()));
    };
    _homeCoverTimers.push(setTimeout(step, 1000 + Math.random() * 6000));
  });
}

/* ─── Trip Sheet ─── */
let _tfCurrencyCode = 'TWD';

function openTripSheet() {
  _tfCurrencyCode = 'TWD';
  document.getElementById('tf-name').value = '';
  const _tfSub = document.getElementById('tf-sub'); if (_tfSub) _tfSub.value = '';
  document.getElementById('tf-dates').value = '';
  document.getElementById('tf-currency-display').textContent = 'NT$ 新台幣';
  document.getElementById('modal-trip-sheet').classList.add('open');
  setTimeout(() => document.getElementById('tf-name').focus(), 340);
}

function openTripCurrencySheet() {
  openCurrencySheet('trip');
}

function setTripCurrencySheet(code, symbol, label) {
  _tfCurrencyCode = code;
  document.getElementById('tf-currency-display').textContent = symbol + ' ' + label;
  closeModal('modal-trip-currency');
}

function setTripCurrency(code, symbol, label) {
  _tfCurrencyCode = code;
  document.getElementById('tf-currency-display').textContent = symbol + ' ' + label;
  document.getElementById('tf-currency-dropdown')?.classList.remove('open');
}

function fmtTripSheetDates(el) {
  const digits = el.value.replace(/\D/g, '').slice(0, 12);
  const len = digits.length;
  if (len === 0) { el.value = ''; return; }

  const y = digits.slice(0, 4);
  const mo = digits.slice(4, 6);
  const d1 = digits.slice(6, 8);
  const mo2 = digits.slice(8, 10);
  const d2 = digits.slice(10, 12);

  // Auto-zero month (position 5): if first digit of month > 1, prepend 0
  if (len === 5 && parseInt(digits[4]) > 1) {
    el.value = y + '/0' + digits[4] + '/';
    return;
  }
  // Auto-zero day1 (position 7): if first digit of day > 3, prepend 0
  if (len === 7 && parseInt(digits[6]) > 3) {
    el.value = y + '/' + mo + '/0' + digits[6] + '–';
    return;
  }
  // Auto-zero month2 (position 9): if first digit > 1, prepend 0
  if (len === 9 && parseInt(digits[8]) > 1) {
    el.value = y + '/' + mo + '/' + d1 + '–0' + digits[8] + '/';
    return;
  }
  // Auto-zero day2 (position 11): if first digit > 3, prepend 0
  if (len === 11 && parseInt(digits[10]) > 3) {
    el.value = y + '/' + mo + '/' + d1 + '–' + mo2 + '/0' + digits[10];
    return;
  }

  let result = '';
  if (len <= 4)       result = y;
  else if (len <= 6)  result = y + '/' + mo;
  else if (len <= 8)  result = y + '/' + mo + '/' + d1;
  else if (len <= 10) result = y + '/' + mo + '/' + d1 + '–' + mo2;
  else                result = y + '/' + mo + '/' + d1 + '–' + mo2 + '/' + d2;
  el.value = result;
}

function _cleanDate(d) {
  if (!d) return '';
  d = d.replace(/[（(][^）)]*[）)]/g, '').trim();
  const m = d.match(/(\d{4}\/\d{2}\/\d{2})/);
  return m ? m[1] : d;
}

function _parseTripSheetDates(raw) {
  // Parse "YYYY/MM/DD–MM/DD" → { startDate, endDate, days }
  const parts = raw.split('–');
  const startStr = parts[0]?.trim() || '';
  const endStr   = parts[1]?.trim() || '';
  if (!startStr) return { startDate: '', endDate: '', days: 1 };

  // Parse start: YYYY/MM/DD
  const sm = startStr.match(/(\d{4})\/(\d{2})\/(\d{2})/);
  if (!sm) return { startDate: startStr, endDate: endStr, days: 1 };
  const startDate = new Date(parseInt(sm[1]), parseInt(sm[2])-1, parseInt(sm[3]));

  if (!endStr) return { startDate: startStr, endDate: '', days: 1 };

  // Parse end: MM/DD (same year)
  const em = endStr.match(/(\d{2})\/(\d{2})/);
  if (!em) return { startDate: startStr, endDate: endStr, days: 1 };
  const endDate = new Date(parseInt(sm[1]), parseInt(em[1])-1, parseInt(em[2]));

  // If end month < start month, assume next year
  if (endDate < startDate) endDate.setFullYear(endDate.getFullYear() + 1);

  const diffMs = endDate - startDate;
  const days = Math.max(1, Math.round(diffMs / 86400000) + 1);

  const fmt = d => `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`;
  return { startDate: fmt(startDate), endDate: fmt(endDate), days };
}

function saveTripSheet() {
  const name = document.getElementById('tf-name').value.trim();
  const datesRaw = document.getElementById('tf-dates').value.trim();
  if (!name) { document.getElementById('tf-name').focus(); return; }

  const { startDate, endDate, days } = _parseTripSheetDates(datesRaw);

  const id = genId();
  const newTrip = { id, name, startDate, endDate, currency: _tfCurrencyCode, coverImg: '' };
  const subVal = (document.getElementById('tf-sub')?.value || '').trim();
  if (subVal) newTrip.sub = subVal;
  meta.trips.push(newTrip);
  saveMeta();

  // Create trip data with correct number of days
  const tripData = freshTripData();
  tripData.settings.tripName  = name;
  tripData.settings.currency  = _tfCurrencyCode;
  tripData.settings.tripDates = datesRaw;

  // Generate day entries based on date range
  tripData.days = [];
  tripData.expenses = [];
  const start = startDate ? new Date(startDate.replace(/\//g, '-')) : null;
  for (let i = 0; i < days; i++) {
    let dateStr = '';
    if (start) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const wd = ['日','一','二','三','四','五','六'][d.getDay()];
      dateStr = `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}（${wd}）`;
    }
    tripData.days.push({ banner: { date: dateStr, subtitle: '', photos: [] }, events: [] });
    tripData.expenses.push([]);
  }

  localStorage.setItem(TRIP_PREFIX + id, JSON.stringify(tripData));
  closeModal('modal-trip-sheet');
  openTrip(id);
  showToast(`行程已建立，共 ${days} 天`);
}

/* ═══════════════════════════════════════
   INFO MODULES CUSTOMIZATION
═══════════════════════════════════════ */
const INFO_MODULE_DEFS = [
  { id: 'flight',    label: '機票' },
  { id: 'hotel',     label: '住宿' },
  { id: 'checklist', label: '點檢表' },
  { id: 'notes',     label: '筆記' },
  { id: 'expense',   label: '記帳' },
  { id: 'map',       label: '地圖' },
  { id: 'guide',     label: '導覽' },
];

const DEFAULT_MODULES = ['flight','hotel','checklist','notes','expense'];

function getInfoModules() {
  if (!data) return DEFAULT_MODULES;
  if (!data.settings.infoModules) data.settings.infoModules = [...DEFAULT_MODULES];
  if (!data.settings.infoModulesKnown) data.settings.infoModulesKnown = [...data.settings.infoModules];
  // 只補齊從未見過的新模組（使用者主動勾掉的不動）
  const nonMap = INFO_MODULE_DEFS.map(m => m.id).filter(id => id !== 'map' && id !== 'guide');
  nonMap.forEach(id => {
    if (!data.settings.infoModulesKnown.includes(id)) {
      data.settings.infoModulesKnown.push(id);
      data.settings.infoModules.push(id); // 第一次見到才加入
    }
  });
  // 導覽（曼谷）：行程名稱有「曼谷」的行程第一次看到時自動打開，其他行程要自己到自訂裡勾選
  if (!data.settings.infoModulesKnown.includes('guide')) {
    data.settings.infoModulesKnown.push('guide');
    if (/曼谷|bangkok/i.test(data.settings.tripName || '') && !data.settings.infoModules.includes('guide')) data.settings.infoModules.push('guide');
  }
  return data.settings.infoModules;
}

/* 資訊頁每一列右側的附註：機票／住宿／記帳顯示金額，筆記顯示則數 */
function renderInfoHints() {
  if (!data) return;
  const set = (id, txt) => { const el = document.getElementById('info-hint-' + id); if (el) el.textContent = txt || ''; };
  const fmt = (sym, n) => `${sym} ${Math.round(n).toLocaleString()}`;
  const flightSum = (data.flights || []).reduce((s, f) => s + (parseInt(f.price) || 0), 0);
  set('flight', flightSum > 0 ? fmt('NT$', flightSum) : '');
  const bySym = {};
  (data.hotels || []).forEach(h => { const p = parseInt(h.price) || 0; if (p > 0) { const k = _hotelSymbol(h); bySym[k] = (bySym[k] || 0) + p; } });
  set('hotel', Object.keys(bySym).map(k => fmt(k, bySym[k])).join(' + '));
  const expSum = (data.expenses || []).reduce((s, day) => s + (day || []).reduce((ds, i) => ds + (parseFloat(i.amount) || 0), 0), 0);
  set('expense', expSum !== 0 ? `${expSum < 0 ? '-' : ''}${fmt(getCurrencySymbol(), Math.abs(expSum))}` : '');
  const notes = Array.isArray(data.notes) ? data.notes.length : 0;
  set('notes', notes > 0 ? `${notes} 則` : '');
}

function renderInfoGrid() {
  if (!data) return;
  renderInfoHints();
  const modules = getInfoModules();
  INFO_MODULE_DEFS.forEach(m => {
    const btn = document.getElementById('info-btn-' + m.id);
    if (btn) btn.style.display = modules.includes(m.id) ? '' : 'none';
  });
}

function openInfoCustomSheet() {
  const modules = getInfoModules();
  const list = document.getElementById('info-custom-list');

  if (!list.dataset.built) {
    list.dataset.built = '1';
    list.innerHTML = INFO_MODULE_DEFS.map(m => {
      const checked = modules.includes(m.id);
      return `<div class="fsheet-row" onclick="toggleInfoModule('${m.id}')" style="cursor:pointer">` +
        `<span class="fsheet-label" style="font-size:18px;white-space:nowrap;font-weight:700;color:#1A1A1A">${m.label}</span>` +
        `<span id="info-mod-check-${m.id}" class="info-mod-cb${checked ? ' checked' : ''}">` +
          `<svg viewBox="0 0 10 10" width="10" height="10" style="visibility:${checked ? 'visible' : 'hidden'};display:block">` +
            `<polyline points="1.5,5 4,8 8.5,2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
          `</svg>` +
        `</span>` +
        `</div>`;
    }).join('');
  }

  // Always sync visual state (handles switching trips)
  INFO_MODULE_DEFS.forEach(m => {
    const el = document.getElementById('info-mod-check-' + m.id);
    if (!el) return;
    const checked = modules.includes(m.id);
    el.classList.toggle('checked', checked);
    const svg = el.querySelector('svg');
    if (svg) svg.style.visibility = checked ? 'visible' : 'hidden';
  });

  const modal = document.getElementById('modal-info-custom');
  if (!modal.classList.contains('open')) modal.classList.add('open');
}


function toggleInfoModule(id) {
  const modules = getInfoModules();
  const idx = modules.indexOf(id);
  if (idx > -1) {
    if (modules.length <= 1) { showToast('至少保留一個項目'); return; }
    modules.splice(idx, 1);
  } else {
    modules.push(id);
  }
  data.settings.infoModules = modules;
  const checked = modules.includes(id);
  const el = document.getElementById('info-mod-check-' + id);
  if (el) {
    el.dataset.checked = checked;
    el.classList.toggle('checked', checked);
    const svg = el.querySelector('svg');
    if (svg) svg.style.visibility = checked ? 'visible' : 'hidden';
  }
}


function saveInfoModules() {
  save();
  renderInfoGrid();
  closeModal('modal-info-custom');
  showToast('已更新');
}


/* ═══════════════════════════════════════
   REORDER DAYS SHEET
═══════════════════════════════════════ */
let _reorderOrder = [];

function openReorderSheet() {
  _reorderOrder = data.days.map((_, i) => i);
  _reorderSelected = null;
  renderReorderList();
  const label = document.getElementById('reorder-selected-label');
  if (label) { label.textContent = '點選行程後移動'; label.style.color = '#AAAAAA'; label.style.fontWeight = '400'; }
  document.getElementById('modal-reorder-sheet').classList.add('open');
}

function renderReorderList() {
  const list = document.getElementById('reorder-list');
  list.innerHTML = _reorderOrder.map((origIdx, pos) => {
    const day = data.days[origIdx];
    const rawDate = day.banner?.date || '';
    const dateDisplay = rawDate.replace(/\d{4}\//, '') || '日期未設定';
    const subtitle = day.banner?.subtitle || '';
    const eventCount = (day.events || []).length;
    const isSelected = _reorderSelected === pos;
    return `<div class="reorder-row${isSelected ? ' reorder-selected' : ''}" id="rrow-${pos}" onclick="selectReorderRow(${pos})">
      <div class="reorder-row-info">
        <div class="reorder-row-day">DAY ${pos + 1}</div>
        <div class="reorder-row-date">${dateDisplay}</div>
        ${subtitle ? `<div style="font-size:12px;color:#888;font-family:var(--mono);margin-top:2px">${subtitle}</div>` : ''}
        ${eventCount ? `<div style="font-size:11px;color:#BBBBBB;font-family:var(--mono)">${eventCount} 個行程</div>` : ''}
      </div>
    </div>`;
  }).join('');
}

function selectReorderRow(pos) {
  _reorderSelected = (_reorderSelected === pos) ? null : pos;
  renderReorderList();
  const label = document.getElementById('reorder-selected-label');
  if (label) {
    if (_reorderSelected !== null) {
      const day = data.days[_reorderOrder[_reorderSelected]];
      const rawDate = day.banner?.date || '';
      const dateDisplay = rawDate.replace(/\d{4}\//, '') || '日期未設定';
      label.textContent = `DAY ${_reorderSelected + 1}`;
      label.style.color = '#1A1A1A';
      label.style.fontWeight = '700';
    } else {
      label.textContent = '點選行程後移動';
      label.style.color = '#AAAAAA';
      label.style.fontWeight = '400';
    }
  }
}

function reorderMoveSelected(dir) {
  if (_reorderSelected === null) return;
  const newPos = _reorderSelected + dir;
  if (newPos < 0 || newPos >= _reorderOrder.length) return;
  const tmp = _reorderOrder[_reorderSelected];
  _reorderOrder[_reorderSelected] = _reorderOrder[newPos];
  _reorderOrder[newPos] = tmp;
  _reorderSelected = newPos;
  renderReorderList();
  // Update label without toggling selection off
  const label = document.getElementById('reorder-selected-label');
  if (label) {
    const day = data.days[_reorderOrder[_reorderSelected]];
    const rawDate = day.banner?.date || '';
    const dateDisplay = rawDate.replace(/\d{4}\//, '') || '日期未設定';
    label.textContent = `DAY ${_reorderSelected + 1}`;
    label.style.color = '#1A1A1A';
    label.style.fontWeight = '700';
  }
  setTimeout(() => {
    const el = document.getElementById('rrow-' + newPos);
    if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 50);
}


function initReorderDrag() {} // no-op
function initReorderHandles() {} // no-op

function applyReorder() {
  const origContent = data.days.map((d, i) => ({
    events:   [...(d.events || [])],
    photos:   [...(d.banner?.photos || [])],
    subtitle: d.banner?.subtitle || '',
    expenses: [...(data.expenses[i] || [])],
  }));

  _reorderOrder.forEach((origIdx, newPos) => {
    const src = origContent[origIdx];
    data.days[newPos].events          = src.events;
    data.days[newPos].banner.photos   = src.photos;
    data.days[newPos].banner.subtitle = src.subtitle;
    data.expenses[newPos]             = src.expenses;
  });

  save();
  closeModal('modal-reorder-sheet');
  renderItinerary();
  renderExpenseDayTabs();
  showToast('行程順序已更新');
}

function switchDay(idx) {
  currentDay = idx;
  renderItinerary();
  setTimeout(() => {
    const tl = document.getElementById('timeline-section');
    if (tl) tl.scrollTop = 0;
  }, 350);
}

function renderItinerary() {
  if (!data) return;
  renderDayTabs();
  renderBanner();
  renderTimeline();
}

/* ─── Custom Confirm Dialog ─── */
function showConfirm(title, msg, onOk, onCancel, okLabel) {
  let el = document.getElementById('app-confirm');
  if (!el) {
    el = document.createElement('div');
    el.id = 'app-confirm';
    el.innerHTML = `
      <div class="confirm-box">
        <div class="confirm-title" id="confirm-title"></div>
        <div class="confirm-msg" id="confirm-msg"></div>
        <div class="confirm-btns">
          <button class="confirm-btn confirm-cancel" id="confirm-cancel">取消</button>
          <button class="confirm-btn confirm-ok" id="confirm-ok">刪除</button>
        </div>
      </div>`;
    document.body.appendChild(el);
  }
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent   = msg;
  el.classList.add('show');
  const ok     = document.getElementById('confirm-ok');
  const cancel = document.getElementById('confirm-cancel');
  ok.textContent = okLabel || '刪除';
  const close  = () => el.classList.remove('show');
  ok.onclick     = () => { close(); onOk(); };
  cancel.onclick = () => { close(); onCancel && onCancel(); };
  el.onclick     = (e) => { if (e.target === el) { close(); onCancel && onCancel(); } };
}


/* 整天從行程中移除（天數會減少，後面每天日期往前遞補）— 由 Day 分頁的長按觸發 */
function deleteDay(i) {
  if (data.days.length <= 1) {
    showToast('至少保留一天');
    return;
  }
  showConfirm(`移除 Day ${i + 1}？`, '這一天會從行程中整個移除，之後的天數會往前遞補一天。', () => {
    data.days.splice(i, 1);
    data.expenses.splice(i, 1);
    // 刪除後，後面每一天各自往前補一天，維持日期連續不留空隙
    for (let j = i; j < data.days.length; j++) {
      const d = parseBannerDate(data.days[j].banner.date);
      if (d) { d.setDate(d.getDate() - 1); data.days[j].banner.date = dateToStr(d); }
    }
    currentDay = Math.min(currentDay, data.days.length - 1);
    if (expenseDay >= data.days.length) expenseDay = data.days.length - 1;
    syncTripDatesFromDays();
    save();
    renderItinerary();
    renderExpenseDayTabs();
  });
}

/* ═══════════════════════════════════════
   把舊的 ImgBB 照片轉存到手機
   舊資料裡的照片是 https://i.ibb.co/... 連結；這裡把它們下載下來存進手機，
   再把資料裡的連結換成 idb:<id>。下載失敗的保留原連結，不會弄丟。
═══════════════════════════════════════ */
const IMGBB_URL_RE = /https?:\/\/i\.ibb\.co(?:\.com)?\/[^\s"'\\\]\)]+/g;

// iOS Safari 對沒有放進頁面的 <input type=file> 可能在選完檔案前就回收掉，onchange 不會觸發；先藏進頁面再開啟
function _openPicker(inp) {
  inp.style.display = 'none';
  document.body.appendChild(inp);
  setTimeout(() => inp.remove(), 10 * 60 * 1000);
  inp.click();
}

function _storedTexts() {
  const out = [{ key: META_KEY, text: localStorage.getItem(META_KEY) || '' }];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(TRIP_PREFIX)) out.push({ key: k, text: localStorage.getItem(k) || '' });
  }
  return out;
}
function listImgbbUrls() {
  const set = new Set();
  _storedTexts().forEach(({ text }) => (text.match(IMGBB_URL_RE) || []).forEach(u => set.add(u)));
  return [...set];
}
function updateLegacyPhotoRow() {
  const row = document.getElementById('legacy-photo-row');
  if (!row) return;
  const n = listImgbbUrls().length;
  row.style.display = n ? '' : 'none';
  const hint = document.getElementById('legacy-photo-hint');
  if (hint) hint.textContent = n ? `${n} 張` : '';
}

/* 每張照片該用哪種規格：地圖 > 「照片」頁 > 其他。回傳 ref("idb:..."或網址) → 規格 的函式 */
function _specResolver() {
  const map = new Set(), tab = new Set();
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k || !k.startsWith(TRIP_PREFIX)) continue;
    try {
      const t = JSON.parse(localStorage.getItem(k));
      (t.maps || []).forEach(m => m && m.url && map.add(m.url));
      (t.photos || []).forEach(m => m && m.url && tab.add(m.url));
    } catch (e) {}
  }
  return ref => map.has(ref) ? SPEC_MAP : tab.has(ref) ? SPEC_TAB : SPEC_OTHER;
}

function _fmtMB(bytes) { return (bytes / 1048576).toFixed(bytes >= 10485760 ? 0 : 1) + ' MB'; }

/* 讀 JPEG 檔頭取得長邊像素（不解碼整張圖，很快）；不是 JPEG 或讀不到就回傳 0 */
async function _jpegMaxDim(blob) {
  try {
    const b = new Uint8Array(await blob.slice(0, 262144).arrayBuffer());
    if (b[0] !== 0xFF || b[1] !== 0xD8) return 0;
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xFF) { i++; continue; }
      const m = b[i + 1];
      if (m === 0xFF) { i++; continue; }
      if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
        return Math.max((b[i + 5] << 8) | b[i + 6], (b[i + 7] << 8) | b[i + 8]);
      }
      i += 2 + ((b[i + 2] << 8) | b[i + 3]);
    }
  } catch (e) {}
  return 0;
}

/* 手機上所有照片的 { id, size, type }，只讀大小不載入內容 */
async function _photoStats() {
  const db = await photoDB();
  return new Promise((resolve, reject) => {
    const out = [];
    const req = db.transaction('photos', 'readonly').objectStore('photos').openCursor();
    req.onsuccess = () => {
      const c = req.result;
      if (!c) { resolve(out); return; }
      out.push({ id: c.value.id, size: c.value.blob?.size || 0, type: c.value.blob?.type || '' });
      c.continue();
    };
    req.onerror = () => reject(req.error);
  });
}

let _compressingPhotos = false;
const COMPRESS_TRIED_KEY = 'travel_photo_compress_tried_v2';   // 規格改過，舊的「已試過」紀錄作廢

/* 手機裡還超過大小上限、值得壓縮的照片。壓過一次但縮不下去的會記下來，之後不再重複提示 */
async function _photosNeedingCompress() {
  const specOf = _specResolver();
  let tried = new Set();
  try { tried = new Set(JSON.parse(localStorage.getItem(COMPRESS_TRIED_KEY) || '[]')); } catch (e) {}
  const stats = await _photoStats();
  // 大小沒超過但尺寸超過規格的（例如舊的 1500px 照片）也要抓出來；只對還沒試過的照片讀檔頭
  for (const s of stats) {
    if (/gif|svg/.test(s.type) || tried.has(s.id) || s.size <= 0) continue;
    if (s.size <= specOf('idb:' + s.id).targetBytes) s.dim = await _jpegMaxDim(await photoGet(s.id).catch(() => null) || new Blob());
  }
  const todo = stats.filter(s => {
    if (/gif|svg/.test(s.type) || tried.has(s.id)) return false;
    return s.size > specOf('idb:' + s.id).targetBytes || (s.dim || 0) > specOf('idb:' + s.id).maxSize * 1.1;
  });
  return { todo, specOf, bytes: todo.reduce((a, b) => a + b.size, 0) };
}

async function _compressPhotos({ todo, specOf }) {
  _compressingPhotos = true;
  let wake = null;
  try { wake = await navigator.wakeLock?.request('screen'); } catch (e) {}
  let n = 0, saved = 0, shrunk = 0, stopped = false;
  const processed = [];
  progressBegin('壓縮照片 0/' + todo.length + '…');
  try {
    for (const s of todo) {
      if (_progressStop) { stopped = true; break; }
      progressShow(`壓縮照片 ${++n}/${todo.length}…`);
      try {
        const blob = await photoGet(s.id);
        if (!blob) continue;
        const sp = specOf('idb:' + s.id);
        const out = await compressImage(blob, sp.maxSize, sp.quality, sp.targetBytes);
        if (out !== blob && out.size < blob.size * 0.9) {
          await photoPut(s.id, out);
          saved += blob.size - out.size; shrunk++;
          const old = _blobCache.get(s.id);
          _blobCache.set(s.id, URL.createObjectURL(out));
          if (old) URL.revokeObjectURL(old);
        }
      } catch (e) { console.log('壓縮失敗', s.id, e); }
      processed.push(s);
    }
    try {
      const tried = new Set(JSON.parse(localStorage.getItem(COMPRESS_TRIED_KEY) || '[]'));
      processed.forEach(s => tried.add(s.id));
      localStorage.setItem(COMPRESS_TRIED_KEY, JSON.stringify([...tried]));
    } catch (e) {}
    if (shrunk && currentTripId) { try { renderItinerary(); renderExpense(); renderSettings(); } catch (e) {} }
  } finally {
    progressEnd();
    try { wake?.release(); } catch (e) {}
    _compressingPhotos = false;
  }
  return { shrunk, saved, stopped };
}

let _migratingPhotos = false;

// 把 { 舊網址: 'idb:id' } 寫回資料；較長的網址先換，避免網址互為前綴時被截斷
function _applyPhotoMapping(mapping) {
  const pairs = Object.entries(mapping).sort((x, y) => y[0].length - x[0].length);
  if (!pairs.length) return;
  _storedTexts().forEach(({ key, text }) => {
    let t = text;
    for (const [u, ref] of pairs) if (t.includes(u)) t = t.split(u).join(ref);
    if (t !== text) localStorage.setItem(key, t);
  });
}

// 下載一張舊照片：逾時 40 秒，暫時性錯誤最多試 3 次；連結已失效（404/403/410、不是圖片）不重試
async function _fetchLegacyPhoto(url) {
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise(r => setTimeout(r, attempt * 2000));
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 40000);
    try {
      const r = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
      if (r.status === 404 || r.status === 403 || r.status === 410) { const e = new Error('HTTP ' + r.status); e.dead = true; throw e; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const blob = await r.blob();
      if (!/^image\//.test(blob.type)) { const e = new Error('不是圖片'); e.dead = true; throw e; }
      return blob;
    } catch (e) {
      lastErr = e;
      if (e.dead) break;
    } finally { clearTimeout(timer); }
  }
  throw lastErr;
}

function migrateLegacyPhotos() {
  if (_migratingPhotos) return;
  const urls = listImgbbUrls();
  if (!urls.length) { showToast('沒有需要轉存的舊照片'); updateLegacyPhotoRow(); return; }
  showConfirm('轉存舊照片到手機？',
    `找到 ${urls.length} 張還放在 ImgBB 的舊照片，會全部下載存到這支手機。需要網路，數量多時要等一下，請保持螢幕亮著、不要切到別的 App。失敗的會自動重試，連結已失效的會保留原連結。`,
    async () => {
      _migratingPhotos = true;
      let wake = null;
      try { wake = await navigator.wakeLock?.request('screen'); } catch (e) {}
      const total = urls.length;
      const specOf = _specResolver();
      let ok = 0, dead = 0;
      let pending = urls;
      let lastErr = '';
      let stopped = false;
      progressBegin(`轉存舊照片 0/${total}…`);
      try {
        // 暫時失敗的（網路中斷、逾時…）自動再跑一輪，最多 4 輪；某一輪完全沒進展就停
        for (let pass = 1; pass <= 4 && pending.length; pass++) {
          const failed = [];
          let batch = {}, batchN = 0, passOk = 0;
          const flush = () => { _applyPhotoMapping(batch); batch = {}; batchN = 0; };
          const queue = [...pending];
          const worker = async () => {
            while (queue.length && !_progressStop) {
              const url = queue.shift();
              try {
                let blob = await _fetchLegacyPhoto(url);
                const sp = specOf(url);
                blob = await compressImage(blob, sp.maxSize, sp.quality, sp.targetBytes);
                const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
                await photoPut(id, blob);
                batch[url] = 'idb:' + id;
                ok++; passOk++;
                if (++batchN >= 20) flush();   // 每 20 張就寫回資料，中途被中斷也不會白做
              } catch (e) {
                lastErr = e.message || String(e);
                if (e.dead) dead++; else failed.push(url);
              }
              progressShow(`轉存舊照片 ${Math.min(ok + dead, total)}/${total}` + (pass > 1 ? `（第 ${pass} 輪重試）` : '') + '…');
            }
          };
          await Promise.all([worker(), worker(), worker()]);
          flush();
          if (_progressStop) { stopped = true; break; }
          if (!passOk && failed.length) { pending = failed; break; }
          pending = failed;
        }
        if (ok) {
          loadMeta();
          // 資料換成 idb: 之後，先把圖載進快取再重畫
          for (const { text } of _storedTexts()) await preloadPhotos(text);
          if (currentTripId && meta.trips.some(t => t.id === currentTripId)) {
            const day = currentDay;
            loadTrip(currentTripId);
            currentDay = Math.min(day, data.days.length - 1);
            renderItinerary(); renderExpense(); renderSettings();
          }
        }
        updateLegacyPhotoRow();
        const left = pending.length;
        if (stopped) {
          showToast(`已停止，已轉存 ${ok} 張；剩下的再按一次可以繼續`);
        } else if (!dead && !left) {
          showToast(`已轉存 ${ok} 張到手機，建議現在匯出一次備份`);
        } else {
          showConfirm('轉存完成',
            `成功 ${ok} 張。` +
            (dead ? `\n連結已失效 ${dead} 張（ImgBB 上已經沒有了，保留原連結）。` : '') +
            (left ? `\n還有 ${left} 張沒轉成功（${lastErr}）：可能是網路不穩，也可能是 ImgBB 上已經刪掉了。網路穩的時候再按一次「轉存舊照片到手機」可以重試。` : '') +
            '\n建議現在匯出一次備份。',
            () => {}, null, '知道了');
        }
      } catch (e) {
        console.log('轉存失敗', e);
        showToast('轉存失敗：' + e.message);
        updateLegacyPhotoRow();
      } finally {
        progressEnd();
        showUploadStatus('');
        try { wake?.release(); } catch (e) {}
        _migratingPhotos = false;
      }
    }, null, '開始轉存');
}

/* 全站主色（藍）：行程時間軸、筆記標題等原本的橙→金漸層，現在統一用這個色 */
const ACCENT = 'var(--brand)';   // 跟著「色彩」依年份變
function gradGoldOrange() { return ACCENT; }

/* ─── Toast helper ─── */
let _toastTimer = null;
function showToast(msg) {
  let el = document.getElementById('app-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'app-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

function renderDayTabs() {
  const w = document.getElementById('day-tabs');
  w.innerHTML = '';
  data.days.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'day-tab' + (i === currentDay ? ' active' : '');
    b.textContent = i + 1;
    b.onclick = () => {
      switchDay(i);
    };

    // Long-press to delete
    let pressTimer = null;
    b.addEventListener('pointerdown', () => {
      pressTimer = setTimeout(() => {
        pressTimer = null;
        deleteDay(i);
      }, 600);
    });
    b.addEventListener('pointerup',    () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } });
    b.addEventListener('pointerleave', () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } });

    w.appendChild(b);
  });
}

/* Day 預設背景圖（對應 image/ 資料夾） */
const DAY_DEFAULT_PHOTOS = [
  'image/day1.jpg',
  'image/day2.jpg',
  'image/day3.jpg',
  'image/day4.jpg',
  'image/day5.jpg',
];

function renderBanner() {
  const area  = document.getElementById('banner-area');
  const b     = data.days[currentDay].banner;
  const userPhotos = b.photos || [];

  // 若使用者沒有上傳照片，使用預設圖
  const defaultPhoto = DAY_DEFAULT_PHOTOS[currentDay] || DAY_DEFAULT_PHOTOS[DAY_DEFAULT_PHOTOS.length - 1];
  const photos = userPhotos.length > 0 ? userPhotos : [defaultPhoto];

  let bg = '';
  if (photos.length > 0) {
    const resolved = photos.map(resolvePhoto).filter(Boolean);
    if (resolved.length > 0) {
      bg = `<div class="banner-slides-wrap" id="banner-slides">
        ${resolved.map((u, i) => `<div class="banner-slide${i === 0 ? ' visible' : ''}" style="background-image:url('${esc(u)}')"></div>`).join('')}
      </div>`;
    } else {
      bg = `<div class="banner-placeholder-bg"></div>`;
    }
  } else {
    bg = `<div class="banner-placeholder-bg"></div>`;
  }

  const dots = '';

  area.innerHTML = `
    <!-- Topbar above banner -->
    <div class="banner-topbar-outer">
      <span class="banner-brand">Travel Trace</span>
      <div class="banner-topbar-line"></div>
      <span class="banner-lon">${esc(data.settings?.tripName || '')}</span>
    </div>
    <div class="banner-more-wrap">
      <button class="banner-more-btn" onclick="openBannerActionSheet(event)" title="更多選項">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1A1A1A"><path d="M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z"/></svg>
      </button>
    </div>
    <div class="day-banner" onclick="openBannerModal(event)">
      ${bg}
      <div class="banner-gradient"></div>
      <!-- Right side: weather -->
      <div class="banner-lat-block">
        <span class="banner-lat-text" id="banner-weather-temp"></span>
        <div class="banner-weather-icon" id="banner-weather-icon"></div>
      </div>
      <!-- Bottom left: date + subtitle -->
      <div class="banner-text-area">

        <div class="banner-date-display" onclick="event.stopPropagation();document.getElementById('banner-date-live').focus()" id="banner-date-display">${formatBannerDate(b.date)}</div>
        <input class="banner-date-input banner-date-hidden" id="banner-date-live"
          data-day="${currentDay}"
          value="${esc(b.date)}"
          placeholder="YYYY/MM/DD（一）"
          onclick="event.stopPropagation()"
          oninput="fmtDate(this);updateBannerDateDisplay(this.value)"
          onblur="saveBannerText()">
        <input class="banner-subtitle-input" id="banner-sub-live"
          data-day="${currentDay}"
          value="${esc(b.subtitle)}"
          placeholder="行程說明…"
          onclick="event.stopPropagation()"
          onblur="saveBannerText()">
      </div>
      ${dots}
    </div>`;

  if (_slideshowTimer) { clearInterval(_slideshowTimer); _slideshowTimer = null; }
  if (photos.length > 1) {
    const slideEls = area.querySelectorAll('.banner-slide');
    slideEls.forEach(s => s.classList.remove('visible'));
    let idx = Math.floor(Math.random() * slideEls.length);
    slideEls[idx].classList.add('visible');
    _slideshowTimer = setInterval(() => {
      slideEls[idx].classList.remove('visible');
      idx = (idx + 1) % slideEls.length;
      slideEls[idx].classList.add('visible');
    }, 3000);
  }
  // 重繪後補回天氣溫度
  setTimeout(() => { if (typeof applyWeatherToDOM === 'function') applyWeatherToDOM(); }, 0);
}

function saveBannerText() {
  const d   = document.getElementById('banner-date-live');
  const s   = document.getElementById('banner-sub-live');
  if (!d || !s) return;
  const dayIdx = parseInt(d.dataset.day ?? currentDay);
  if (isNaN(dayIdx) || !data.days[dayIdx]) return;
  data.days[dayIdx].banner.date     = d.value;
  data.days[dayIdx].banner.subtitle = s.value;
  // 填入日期後推算所有空白天
  inferAllDates();
  save();
  // 重新 render tabs（日期可能更新了）
  renderDayTabs();
  renderExpenseDayTabs();
}

function renderTimeline() {
  const list = document.getElementById('timeline-list');
  const evs  = [...(data.days[currentDay].events || [])].sort((a, b) => a.time.localeCompare(b.time));
  if (!evs.length) {
    list.innerHTML = `<div class="timeline-empty">點 ＋ 新增行程</div>`;
    return;
  }
  // 時間軸：圓點、時間、連接線統一用主色
  const tAt = i => evs.length > 1 ? i / (evs.length - 1) : 0;
  list.innerHTML = evs.map((ev, i) => {
    const c = gradGoldOrange(tAt(i)), cNext = gradGoldOrange(tAt(i + 1));
    const noteHtml = ev.note ? `<div class="timeline-note" onclick="editEvent(${ev.id})" style="cursor:pointer">${noteToHtml(ev.note)}</div>` : '';
    const addrHtml = _addrItems(ev.addr).map(a => `<div class="timeline-addr" onclick="openAddr('${esc(a).replace(/'/g, "\\'")}')">${esc(a)}</div>`).join('');
    const tr = _evTransit(ev);
    const chain = [];
    tr.legs.forEach(g => {
      if (!g.station && !g.line) return;
      chain.push(`${g.station ? `<span class="timeline-station-name">${esc(g.station)}</span>` : ''}${g.line ? `<span class="transit-pill${g.color === 'none' ? ' none' : ''}" style="${g.color === 'none' ? '' : `background:${g.color||'#999'}`}" onclick="openTransit('${esc(g.station||'')}','${esc(g.line||'')}')">${esc(_shortLine(g.line))}</span>` : ''}`);
    });
    if (tr.alight) chain.push(`<span class="timeline-station-name">${esc(tr.alight)}</span>`);
    const stationHtml = chain.length ? `
      <div class="timeline-station-row">${chain.map(c => `<span class="timeline-leg">${c}</span>`).join('<span class="timeline-arrow">→</span>')}</div>` : '';
    return `
    <div class="timeline-item" style="animation-delay:${i * 0.05}s">
      <div class="timeline-left">
        <div class="timeline-dot" style="border-color:${c}"></div>
        <div class="timeline-line" style="background:linear-gradient(to bottom,${c},${cNext})"></div>
      </div>
      <div class="timeline-right">
        <div class="timeline-time-row">
          <span class="timeline-time" onclick="editEvent(${ev.id})" style="cursor:pointer;color:${c}">${ev.time}</span>
          <button class="t-del-btn" onclick="deleteEvent(${ev.id})">×</button>
        </div>
        <div class="timeline-title" onclick="editEvent(${ev.id})">${esc(ev.title)}</div>
        ${noteHtml}
        ${addrHtml}
        ${stationHtml}
      </div>
    </div>`;
  }).join('');
}

function formatBannerDate(str) {
  if (!str) return '<span class="banner-date-placeholder">YYYY/<br>MM/DD（一）</span>';
  // str = "YYYY/MM/DD（wd）"
  const m = str.match(/^(\d{4})\/(.*)/);
  if (m) return `${m[1]}/<br>${m[2]}`;
  return str;
}

function updateBannerDateDisplay(val) {
  const el = document.getElementById('banner-date-display');
  if (el) el.innerHTML = formatBannerDate(val);
}

/* ─── Date Auto-format: digits → YYYY/MM/DD（weekday） ─── */
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

function fmtDate(el) {
  let digits = el.value.replace(/\D/g, '').slice(0, 8);
  let out = '';
  if (digits.length <= 4) {
    out = digits;
  } else if (digits.length <= 6) {
    out = digits.slice(0, 4) + '/' + digits.slice(4);
  } else {
    out = digits.slice(0, 4) + '/' + digits.slice(4, 6) + '/' + digits.slice(6);
  }
  if (digits.length === 8) {
    const y  = parseInt(digits.slice(0, 4));
    const m  = parseInt(digits.slice(4, 6)) - 1;
    const d  = parseInt(digits.slice(6, 8));
    const dt = new Date(y, m, d);
    if (!isNaN(dt.getTime())) {
      out += '（' + WEEKDAYS[dt.getDay()] + '）';
    }
  }
  el.value = out;
}

/* parse "YYYY/MM/DD…" → Date or null */
function parseBannerDate(str) {
  const m = String(str || '').match(/(\d{4})\/(\d{2})\/(\d{2})/);
  if (!m) return null;
  return new Date(parseInt(m[1]), parseInt(m[2]) - 1, parseInt(m[3]));
}

/* ─── Date helpers ─── */
function dateToStr(dt) {
  const y  = dt.getFullYear();
  const mo = String(dt.getMonth() + 1).padStart(2, '0');
  const d  = String(dt.getDate()).padStart(2, '0');
  const wd = WEEKDAYS[dt.getDay()];
  return `${y}/${mo}/${d}（${wd}）`;
}

/* 從任一已知天推算所有空白天的日期 */
function inferAllDates() {
  // 找第一個有日期的 anchor
  let anchorIdx = -1;
  let anchorDate = null;
  for (let i = 0; i < data.days.length; i++) {
    const d = parseBannerDate(data.days[i].banner.date);
    if (d) { anchorIdx = i; anchorDate = d; break; }
  }
  if (anchorIdx === -1) return; // 沒有任何日期，無法推算

  // 往前推
  for (let i = anchorIdx - 1; i >= 0; i--) {
    if (!parseBannerDate(data.days[i].banner.date)) {
      const dt = new Date(anchorDate);
      dt.setDate(dt.getDate() - (anchorIdx - i));
      data.days[i].banner.date = dateToStr(dt);
    }
  }
  // 往後推
  for (let i = anchorIdx + 1; i < data.days.length; i++) {
    if (!parseBannerDate(data.days[i].banner.date)) {
      const dt = new Date(anchorDate);
      dt.setDate(dt.getDate() + (i - anchorIdx));
      data.days[i].banner.date = dateToStr(dt);
    }
  }
}

/* resolve stored value → displayable URL */
function resolvePhoto(val) {
  if (!val) return '';
  if (typeof val === 'string' && val.startsWith('idb:')) return _blobCache.get(val.slice(4)) || '';
  return val; // 舊的 ImgBB 網址 / 內建預設圖
}

function syncTripDatesFromDays() {
  if (!data || !data.days.length) return;
  // Find first and last banner dates
  let firstDate = null, lastDate = null;
  for (let i = 0; i < data.days.length; i++) {
    const d = parseBannerDate(data.days[i].banner.date);
    if (d) { if (!firstDate) firstDate = d; lastDate = d; }
  }
  if (!firstDate) return;

  const fmt = d => `${d.getFullYear()}/${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`;
  const startStr = fmt(firstDate);
  const endStr = lastDate && lastDate !== firstDate
    ? String(lastDate.getMonth()+1).padStart(2,'0') + '/' + String(lastDate.getDate()).padStart(2,'0')
    : String(firstDate.getMonth()+1).padStart(2,'0') + '/' + String(firstDate.getDate()).padStart(2,'0');

  data.settings.tripDates = `${startStr}–${endStr}`;

  // Also update meta
  const trip = meta.trips.find(t => t.id === currentTripId);
  if (trip) {
    trip.startDate = startStr;
    trip.endDate = fmt(lastDate || firstDate);
  }
  saveMeta();
}

function addDay() {
  // 依目前所在的天數位置決定新的一天要加在哪裡：
  // 在最後一天 → 加在最後面；在第一天 → 加在最前面；其他 → 加在該天之後（後面的天數依序順延一天）
  const n = data.days.length;
  const isLast  = currentDay === n - 1;
  const isFirst = currentDay === 0;
  const blankDay = () => ({ banner: { date: '', subtitle: '', photos: [] }, events: [] });

  if (isLast) {
    let nextDate = '';
    for (let i = n - 1; i >= 0; i--) {
      const d = parseBannerDate(data.days[i].banner.date);
      if (d) { d.setDate(d.getDate() + (n - i)); nextDate = dateToStr(d); break; }
    }
    const day = blankDay();
    day.banner.date = nextDate;
    data.days.push(day);
    data.expenses.push([]);
    currentDay = data.days.length - 1;
  } else if (isFirst) {
    let prevDate = '';
    for (let i = 0; i < n; i++) {
      const d = parseBannerDate(data.days[i].banner.date);
      if (d) { d.setDate(d.getDate() - (i + 1)); prevDate = dateToStr(d); break; }
    }
    const day = blankDay();
    day.banner.date = prevDate;
    data.days.unshift(day);
    data.expenses.unshift([]);
    currentDay = 0;
  } else {
    // 插入到目前這天之後；插入點以後的每一天各自往後推一天，
    // 但仍是同一個天物件（events 不變），只有日期欄位跟著遞增，行程內容不會跑到別的日期上
    const insertIdx = currentDay + 1;
    let newDate = '';
    const anchor = parseBannerDate(data.days[currentDay].banner.date);
    if (anchor) { anchor.setDate(anchor.getDate() + 1); newDate = dateToStr(anchor); }
    for (let i = n - 1; i >= insertIdx; i--) {
      const dd = parseBannerDate(data.days[i].banner.date);
      if (dd) { dd.setDate(dd.getDate() + 1); data.days[i].banner.date = dateToStr(dd); }
    }
    const day = blankDay();
    day.banner.date = newDate;
    data.days.splice(insertIdx, 0, day);
    data.expenses.splice(insertIdx, 0, []);
    currentDay = insertIdx;
  }

  syncTripDatesFromDays();
  save();
  renderItinerary();
  const etabs = document.getElementById('expense-day-tabs');
  if (etabs) renderExpenseDayTabs();
}

/* ─── Event Modal ─── */
function fmtEventTime(el) {
  const raw = el.value;
  const digits = raw.replace(/\D/g, '').slice(0, 4);

  // If user is deleting (raw ends with nothing after removing colon), don't auto-insert
  const isDeleting = raw.length < (el._lastLen || 0);
  el._lastLen = raw.length;

  let out = digits;

  if (digits.length === 1) {
    if (!isDeleting && parseInt(digits) > 2) {
      out = '0' + digits + ':';
      el.value = out;
      el._lastLen = out.length;
      return;
    }
  } else if (digits.length === 2) {
    if (!isDeleting) {
      out = digits + ':';
      el.value = out;
      el._lastLen = out.length;
      return;
    }
  } else if (digits.length >= 3) {
    out = digits.slice(0,2) + ':' + digits.slice(2,4);
  }

  el.value = out;
  el._lastLen = out.length;
}

function openEventModal(id) {
  editingEventId = id !== undefined ? id : null;
  document.getElementById('modal-event-title').textContent = id !== undefined ? '編輯行程' : '新增行程';
  if (id !== undefined) {
    const ev = data.days[currentDay].events.find(e => e.id === id);
    document.getElementById('ev-time').value  = ev.time;
    document.getElementById('ev-title').value = ev.title;
    document.getElementById('ev-note').value  = ev.note || '';
  } else {
    document.getElementById('ev-time').value  = '';
    document.getElementById('ev-title').value = '';
    document.getElementById('ev-note').value  = '';
  }
  document.getElementById('modal-event').classList.add('open');
  setTimeout(() => {
    document.getElementById('ev-time').focus();
    initAutoResize();
  }, 340);
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function initAutoResize() {
  document.querySelectorAll('.ev-auto').forEach(el => {
    el.addEventListener('input', () => autoResize(el));
    autoResize(el);
  });
}

/* 編輯行程：轉乘清單的暫存狀態（一段 = 車站＋線路＋顏色） */
let _evLegsState = [];
let _evLegIdx = 0;

function _renderEvLegs() {
  const box = document.getElementById('ev-legs');
  if (!box) return;
  const multi = _evLegsState.length > 1;
  box.innerHTML = _evLegsState.map((g, i) => `
    <div class="ev-leg">
      ${multi ? `<div class="ev-leg-head"><span>第 ${i + 1} 段</span><button type="button" class="ev-leg-del" onclick="evLegDel(${i})" aria-label="刪除這一段">×</button></div>` : ''}
      <div class="ev-leg-label">車站</div>
      <input class="ev-big-input" value="${esc(g.station)}" oninput="_evLegsState[${i}].station=this.value">
      <div class="ev-leg-label" style="margin-top:12px">線路名稱</div>
      <div style="display:flex;gap:12px;align-items:center">
        <input class="ev-big-input" value="${esc(g.line)}" style="flex:1" oninput="_evLegsState[${i}].line=this.value" onchange="evLegLineDone(${i})">
        <div class="ev-leg-sw${g.color === 'none' ? ' none' : ''}" style="${g.color === 'none' ? '' : `background:${g.color || '#CCC'}`}" onclick="evLegPickColor(${i})"></div>
      </div>
    </div>`).join('');
}
function evLegAdd() { _evLegsState.push({ station: '', line: '', color: '' }); _renderEvLegs(); }
function evLegDel(i) { _evLegsState.splice(i, 1); if (!_evLegsState.length) _evLegsState.push({ station: '', line: '', color: '' }); _renderEvLegs(); }
/* 線路名稱填完、而且還沒選過顏色時，依名稱自動配色（認不出來就維持原樣） */
function evLegLineDone(i) {
  const g = _evLegsState[i];
  if (g.color && g.color !== '#CCC') return;
  const t = getTransitColor(g.line);
  if (t !== '#999999') { g.color = t; _renderEvLegs(); }
}
function evLegPickColor(i) { _evLegIdx = i; openColorSheet(); }

function openColorSheet() {
  const cur = (_evLegsState[_evLegIdx]?.color || '').toLowerCase();
  document.querySelectorAll('#modal-color-sheet [onclick^="pickColor("]').forEach(el => {
    const hex = (el.getAttribute('onclick').match(/pickColor\('([^']+)'\)/) || [])[1] || '';
    el.classList.toggle('selected', !!cur && hex.toLowerCase() === cur);
  });
  document.getElementById('modal-color-sheet').classList.add('open');
}

function pickColor(hex) {
  if (_evLegsState[_evLegIdx]) _evLegsState[_evLegIdx].color = hex;
  _renderEvLegs();
  closeModal('modal-color-sheet');
}


function noteToHtml(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  // Split by * bullets and render each on its own line
  const lines = esc(text).split(/\s*\*\s+/);
  const result = lines.map((line, i) => {
    const linked = line.replace(urlRegex, url => `<a href="${url}" target="_blank" style="color:#2980B9;text-decoration:underline">${url}</a>`);
    return i === 0 ? linked : '• ' + linked;
  }).filter(l => l.trim()).join('<br>');
  return result;
}

function openEventModal(id) {
  editingEventId = id !== undefined ? id : null;
  document.getElementById('modal-event-title').textContent = id !== undefined ? '編輯行程' : '新增行程';
  _evLegsState = [];
  _evLegIdx = 0;

  if (id !== undefined) {
    const ev = data.days[currentDay].events.find(e => e.id === id);
    document.getElementById('ev-time').value    = ev.time;
    document.getElementById('ev-title').value   = ev.title;
    document.getElementById('ev-note').value    = ev.note    || '';
    document.getElementById('ev-addr').value    = ev.addr    || '';
    const tr = _evTransit(ev);
    _evLegsState = tr.legs.map(g => ({ station: g.station || '', line: g.line || '', color: g.color || '' }));
    document.getElementById('ev-alight').value = tr.alight || '';
  } else {
    ['ev-time','ev-title','ev-note','ev-addr','ev-alight'].forEach(id => {
      document.getElementById(id).value = '';
    });
  }
  if (!_evLegsState.length) _evLegsState.push({ station: '', line: '', color: '' });
  _renderEvLegs();
  document.getElementById('modal-event').classList.add('open');
  setTimeout(() => {
    document.getElementById('ev-time').focus();
    initAutoResize();
  }, 340);
}

function editEvent(id) { openEventModal(id); }

function deleteEvent(id) {
  data.days[currentDay].events = data.days[currentDay].events.filter(e => e.id !== id);
  save();
  renderTimeline();
}

function saveEvent() {
  const time    = document.getElementById('ev-time').value;
  const title   = document.getElementById('ev-title').value.trim();
  if (!time || !title) return;
  const note    = document.getElementById('ev-note').value.trim();
  const addr    = document.getElementById('ev-addr').value.trim();
  const transit = _evLegsState
    .map(g => ({ station: (g.station || '').trim(), line: (g.line || '').trim(), color: g.color || '' }))
    .filter(g => g.station || g.line)
    .map(g => ({ ...g, color: g.color || '#CCC' }));
  const alight = document.getElementById('ev-alight').value.trim();

  if (editingEventId !== null) {
    const ev = data.days[currentDay].events.find(e => e.id === editingEventId);
    if (ev) { ev.time = time; ev.title = title; ev.note = note; ev.addr = addr; ev.transit = transit; ev.alight = alight; delete ev.station; delete ev.line; delete ev.lineColor; }
  } else {
    data.days[currentDay].events.push({ id: newItemId(), time, title, note, addr, transit, alight });
  }
  save();
  closeModal('modal-event');
  renderTimeline();
}

/* 用名稱搜尋，但把地圖視野定在我們查到的座標上（有座標時比單純用名稱搜尋準，街區類縮小一點） */
function openSpotMap(name, lat, lon, approx) {
  const url = `https://www.google.com/maps/search/${encodeURIComponent(name)}/@${lat},${lon},${approx ? 15 : 17}z`;
  window.open(url, '_blank');
}

/* 地址欄可以放多個：網址獨立一筆（一行一個，同一行有多個網址也會拆開），連續的純文字行合併成一筆地址 */
function _addrItems(addr) {
  const items = [];
  let buf = [];
  const flush = () => { if (buf.length) { items.push(buf.join(' ')); buf = []; } };
  String(addr || '').split(/\n/).map(l => l.trim()).filter(Boolean).forEach(line => {
    const urls = line.match(/https?:\/\/\S+/gi) || [];
    if (!urls.length) { buf.push(line); return; }
    flush();
    if (urls.length > 1) urls.forEach(u => items.push(u)); else items.push(line);
  });
  flush();
  return items;
}

function openAddr(addr) {
  // 地址欄貼的是網址（例如 Google 地圖分享連結）就直接開，不要當成地址去搜尋
  const text = String(addr || '').trim();
  const link = text.match(/https?:\/\/\S+/i);
  const url = link ? link[0] : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(text);
  window.open(url, '_blank');
}

function openTransit(station, line) {
  // Check if map module is enabled
  const modules = data.settings?.infoModules || [];
  if (modules.includes('map')) {
    switchTab('info');
    openInfoSub('map');
  }
  // else: no action
}


function openBannerActionSheet(e) {
  e.stopPropagation();
  document.getElementById('action-sheet-banner').classList.add('open');
}

function bannerActionAddEvent() {
  closeActionSheet('action-sheet-banner');
  setTimeout(() => openEventModal(), 350);
}

function bannerActionAddDay() {
  closeActionSheet('action-sheet-banner');
  setTimeout(() => addDay(), 350);
}

function bannerActionDelete() {
  closeActionSheet('action-sheet-banner');
  clearDayContent(currentDay);
}

/* 清空這一天的行程與帳單內容，但保留這一天本身（日期、封面照片、天數都不變）*/
function clearDayContent(i) {
  if (!data.days[i]) return;
  showConfirm(`清空 Day ${i + 1} 的行程？`, '此天的行程與帳單將一併移除，但這一天會保留。', () => {
    data.days[i].events = [];
    data.expenses[i] = [];
    save();
    renderItinerary();
    renderExpenseDayTabs();
    showToast('已清空這天的行程');
  });
}

function bannerActionEdit() {
  closeActionSheet('action-sheet-banner');
  setTimeout(() => openBannerModal({}), 350);
}

function closeActionSheet(id) {
  document.getElementById(id).classList.remove('open');
}

/* ─── Banner Photo Modal ─── */
function openBannerModal(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  renderPhotoGrid();
  document.getElementById('modal-banner').classList.add('open');
}

function renderPhotoGrid() {
  const grid   = document.getElementById('photo-grid');
  const photos = data.days[currentDay].banner.photos || [];
  grid.innerHTML = '';

  // 固定 6 格
  for (let i = 0; i < 6; i++) {
    const cell = document.createElement('div');
    cell.className = 'photo-cell';
    const inner = document.createElement('div');
    inner.className = 'photo-cell-inner';
    if (photos[i]) {
      const url = resolvePhoto(photos[i]);
      inner.classList.add('photo-cell-filled');
      inner.style.backgroundImage = url ? `url('${url}')` : '';
      inner.innerHTML = `<button class="photo-cell-del" onclick="event.stopPropagation();removeBannerPhoto(${i})">×</button>`;
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*'; inp.style.display = 'none';
      const si = i;
      inp.addEventListener('change', () => replaceBannerPhoto(inp, si));
      inner.addEventListener('click', () => inp.click());
      inner.appendChild(inp);
    } else {
      inner.classList.add('photo-cell-add');
      inner.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>`;
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.style.display = 'none';
      inp.addEventListener('change', () => handleGridUpload(inp));
      inner.addEventListener('click', () => inp.click());
      inner.appendChild(inp);
    }
    cell.appendChild(inner);
    grid.appendChild(cell);
  }
}

function removeBannerPhoto(idx) {
  data.days[currentDay].banner.photos[idx] = null;
  save();
  renderPhotoGrid();
}

function replaceBannerPhoto(input, slotIdx) {
  const file = input.files[0];
  if (!file) return;
  showUploadStatus('儲存中...');
  savePhoto(file)
    .then(url => { data.days[currentDay].banner.photos[slotIdx] = url; save(); renderPhotoGrid(); })
    .catch(err => alert('儲存失敗：' + err.message))
    .finally(() => showUploadStatus(''));
}

function handleGridUpload(input) {
  const files = [...input.files];
  const photos = data.days[currentDay].banner.photos || [];
  const filled = photos.filter(p => p).length;
  const remaining = 6 - filled;
  if (remaining <= 0) { showUploadStatus('已達 6 張上限'); setTimeout(() => showUploadStatus(''), 2000); return; }
  const toUpload = files.slice(0, remaining);
  (async () => {
    for (const file of toUpload) {
      showUploadStatus('儲存中...');
      try {
        const url = await savePhoto(file);
        const ps = data.days[currentDay].banner.photos;
        const emptyIdx = ps.findIndex(p => !p);
        if (emptyIdx !== -1) ps[emptyIdx] = url;
        else ps.push(url);
        save(); renderPhotoGrid();
      } catch(err) { alert('儲存失敗：' + err.message); }
      finally { showUploadStatus(''); }
    }
  })();
}

function saveBanner() {
  save();
  closeModal('modal-banner');
  renderBanner();
}

/* ─── Custom Category Dropdown ─── */
let _selectedCat = null;

function initCatDropdown() {
  const dd = document.getElementById('exp-cat-dropdown');
  if (!dd) return;
  dd.innerHTML = EXPENSE_CATS.map(c => `
    <div class="exp-cat-option" onclick="selectCat('${c.label}')">
      <span class="exp-cat-opt-icon">${c.svg}</span>
      <span class="exp-cat-opt-label">${c.label}</span>
    </div>`).join('');
}

function toggleCatDropdown() {
  const dd = document.getElementById('exp-cat-dropdown');
  if (!dd) return;
  dd.classList.toggle('open');
}

function selectCat(label) {
  _selectedCat = label;
  const labelEl = document.getElementById('exp-cat-label');
  if (labelEl) labelEl.textContent = label;
  document.getElementById('exp-cat-dropdown')?.classList.remove('open');
}

function openExpenseSheet() {
  window._expEditId = null;
  initCatDropdown();
  _selectedCat = '餐飲';
  const labelEl = document.getElementById('exp-cat-label');
  if (labelEl) labelEl.textContent = _selectedCat;
  const amt  = document.getElementById('exp-amount');
  const nm   = document.getElementById('exp-name');
  const time = document.getElementById('exp-time');
  if (amt)  amt.value  = '';
  if (nm)   nm.value   = '';
  if (time) time.value = '';
  const negBtn = document.getElementById('exp-neg-btn');
  if (negBtn) { negBtn.style.color = '#AAAAAA'; negBtn.style.borderColor = '#E0E0E0'; }
  _renderExpSubitemsForEdit([]);
  document.getElementById('modal-expense-sheet').classList.add('open');
  setTimeout(() => document.getElementById('exp-amount')?.focus(), 340);
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('#exp-cat-wrap')) {
    document.getElementById('exp-cat-dropdown')?.classList.remove('open');
  }
});

const CATS = ['餐飲', '交通', '購物', '住宿', '票券', '其他'];
let expenseDay = 0;

function renderExpense() {
  if (!data) return;
  expenseDay = Math.min(expenseDay, data.days.length - 1);

  // Auto-jump to today's day if within trip range
  const today = new Date();
  today.setHours(0,0,0,0);
  let matched = false;
  for (let i = 0; i < data.days.length; i++) {
    const raw = data.days[i].banner?.date || '';
    const m = raw.match(/(\d{4})\/(\d{2})\/(\d{2})/);
    if (m) {
      const d = new Date(+m[1], +m[2]-1, +m[3]);
      if (d.getTime() === today.getTime()) {
        expenseDay = i;
        matched = true;
        break;
      }
    }
  }
  if (!matched) expenseDay = Math.min(expenseDay, data.days.length - 1);

  renderExpenseDayTabs();
  renderExpenseList();
  initExpenseSwipe();
}

let _expSwipeInited = false;
function initExpenseSwipe() {
  if (_expSwipeInited) return;
  _expSwipeInited = true;
  const screen = document.getElementById('screen-expense');
  if (!screen) return;
  let startX = 0, startY = 0;
  screen.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  screen.addEventListener('touchend', e => {
    if (!data) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
    const total = data.days.length;
    if (dx < 0) {
      expenseDay = (expenseDay + 1) % total;
    } else {
      expenseDay = (expenseDay - 1 + total) % total;
    }
    renderExpenseDayTabs();
    renderExpenseList();
    const list = document.getElementById('expense-list');
    if (list) list.scrollTop = 0;
  }, { passive: true });
}

function renderExpenseDayTabs() {
  const t = document.getElementById('expense-day-tabs');
  if (!t) return;
  t.innerHTML = data.days.map((_, i) =>
    `<button class="day-tab${i === expenseDay ? ' active' : ''}" onclick="switchExpDay(${i})">${i + 1}</button>`
  ).join('');

  // Update date display above tabs
  const dateEl = document.getElementById('expense-day-date');
  if (dateEl && data.days[expenseDay]) {
    const raw = data.days[expenseDay].banner?.date || '';
    const dateDisplay = raw.replace(/\d{4}\//, '').trim();
    dateEl.textContent = dateDisplay || '';
  }
}

function switchExpDay(i) {
  const total = data.days.length;
  expenseDay = ((i % total) + total) % total;
  renderExpenseDayTabs();
  renderExpenseList();
  const list = document.getElementById('expense-list');
  if (list) list.scrollTop = 0;
}

function renderExpenseList() {
  const list  = document.getElementById('expense-list');
  const items = data.expenses[expenseDay] || [];
  const sym   = getCurrencySymbol();
  const total = items.reduce((s, i) => s + parseFloat(i.amount || 0), 0);
  const totalAbs = Math.abs(total);
  document.getElementById('expense-total').textContent = `${total < 0 ? '-' : ''}${sym} ${totalAbs.toLocaleString()}`;
  const totalEl = document.getElementById('expense-total');
  if (totalEl) totalEl.style.color = total < 0 ? '#E53E3E' : 'var(--brand)';
  document.getElementById('expense-count').textContent = `${items.length} 筆記錄`;

  const allTotal = data.expenses.reduce((s, day) =>
    s + day.reduce((ds, i) => ds + parseFloat(i.amount || 0), 0), 0);
  const tripEl = document.getElementById('expense-trip-total');
  if (tripEl) tripEl.textContent = `${sym} ${allTotal.toLocaleString()}`;

  if (!items.length) {
    list.innerHTML = `<div style="text-align:center;padding:40px 0;color:var(--text-tertiary);font-size:13px;font-family:var(--mono)">尚無記錄</div>`;
    return;
  }
  // Sort by time: timed items first (ascending), untimed last
  const sorted = [...items].sort((a, b) => {
    if (!a.time && !b.time) return 0;
    if (!a.time) return 1;
    if (!b.time) return -1;
    return a.time.localeCompare(b.time);
  });

  list.innerHTML = sorted.map((item) => {
    const catObj = (typeof EXPENSE_CATS !== 'undefined') ? EXPENSE_CATS.find(c => c.label === item.cat) : null;
    const iconSvg = catObj ? catObj.svg.replace(/height="[0-9]+px"/, 'height="22px"').replace(/width="[0-9]+px"/, 'width="22px"') : '';
    const label   = item.name || item.cat || '其他';

    const validSubs = (item.subitems || []).filter(s => s.name || s.amount > 0);
    const subitemsHtml = validSubs.length > 0
      ? `<div class="exp-row-subitems">${validSubs.map(s =>
          `<div class="exp-row-subitem">
            <span>${esc(s.name)}</span>
            <span>${s.amount > 0 ? sym + '&nbsp;' + parseFloat(s.amount).toLocaleString() : ''}</span>
          </div>`).join('')}</div>`
      : '';
    return `
      <div class="exp-row" onclick="openExpenseSheetForEdit(${item.id})">
        <div class="exp-row-icon">
          ${iconSvg}
          ${item.time ? `<span class="exp-row-icon-time">${item.time}</span>` : ''}
        </div>
        <div class="exp-row-body">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
            <div class="exp-row-label">${esc(label)}</div>
            <div class="exp-row-amt" style="${parseFloat(item.amount) < 0 ? 'color:#E53E3E' : ''}">${parseFloat(item.amount) < 0 ? '-' : ''}${sym}&nbsp;${Math.abs(parseFloat(item.amount)).toLocaleString()}</div>
          </div>
          ${subitemsHtml}
        </div>
        <button class="exp-row-del" onclick="event.stopPropagation();deleteExpense(${item.id})">×</button>
      </div>`;
  }).join('');
}

function addExpense() {
  const name   = document.getElementById('exp-name').value.trim();
  const amount = document.getElementById('exp-amount').value;
  const time   = document.getElementById('exp-time')?.value?.trim() || '';
  const cat    = _selectedCat || '其他';
  if (!amount) return;
  const subitems = _getExpSubitems().filter(s => s.name || s.amount > 0);
  if (window._expEditId) {
    const idx = data.expenses[expenseDay].findIndex(i => i.id === window._expEditId);
    if (idx !== -1) data.expenses[expenseDay][idx] = { id: window._expEditId, name, amount: parseFloat(amount), cat, time, subitems };
    window._expEditId = null;
  } else {
    data.expenses[expenseDay].push({ id: Date.now(), name, amount: parseFloat(amount), cat, time, subitems });
  }
  save();
  closeModal('modal-expense-sheet');
  renderExpenseList();
}

function deleteExpense(id) {
  data.expenses[expenseDay] = data.expenses[expenseDay].filter(i => i.id !== id);
  save();
  renderExpenseList();
}

/* ═══════════════════════════════════════
   INFO — HUB + SUB SCREENS
═══════════════════════════════════════ */
function renderInfo() {
  renderInfoGrid();
}

function openInfoSub(name) {
  if (name === 'expense') {
    document.getElementById('screen-info').classList.remove('active');
    document.getElementById('screen-expense').classList.add('active');
    renderExpense();
    return;
  }
  document.getElementById('screen-info').classList.remove('active');
  const sub = document.getElementById('screen-info-' + name);
  sub.classList.add('active');
  if (name === 'flight')    renderFlightCards();
  if (name === 'hotel')     renderHotelCards();
  if (name === 'checklist') renderCheckItems();
  if (name === 'notes')     renderNotes();
  if (name === 'map')       renderMapSub();
  if (name === 'guide')     renderGuide();
}

function closeInfoSub(name) {
  if (name === 'expense') {
    document.getElementById('screen-expense').classList.remove('active');
    document.getElementById('screen-info').classList.add('active');
    renderInfoHints();
    return;
  }
  document.getElementById('screen-info-' + name).classList.remove('active');
  document.getElementById('screen-info').classList.add('active');
  renderInfoHints();
}

/* ═══════════════════════════════════════
   PHOTO MODULE
═══════════════════════════════════════ */
let _photoDayIdx = 0;

let _photoSwipeInited = false;
function initPhotoSwipe() {
  if (_photoSwipeInited) return;
  _photoSwipeInited = true;
  const screen = document.getElementById('screen-photo');
  if (!screen) return;
  let startX = 0, startY = 0;
  screen.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  screen.addEventListener('touchend', e => {
    if (!data) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
    const total = (data.days || []).length;
    if (!total) return;
    if (dx < 0) {
      _photoDayIdx = (_photoDayIdx + 1) % total;
    } else {
      _photoDayIdx = (_photoDayIdx - 1 + total) % total;
    }
    renderPhotoPage(true);
  }, { passive: true });
}

function renderPhotoPage(resetScroll) {
  if (!data.photos) data.photos = [];
  const days = data.days || [];
  if (!days.length) return;
  _photoDayIdx = Math.min(_photoDayIdx, days.length - 1);
  initPhotoSwipe();

  // Render day tabs
  const tabsEl = document.getElementById('photo-day-tabs');
  if (tabsEl) {
    tabsEl.innerHTML = days.map((_, i) =>
      `<button class="day-tab${i === _photoDayIdx ? ' active' : ''}" onclick="selectPhotoDay(${i})">${i + 1}</button>`
    ).join('');
  }
  // Date label
  const dateEl = document.getElementById('photo-day-date');
  if (dateEl && days[_photoDayIdx]) {
    const raw = days[_photoDayIdx].banner?.date || '';
    dateEl.textContent = raw.replace(/\d{4}\//, '').trim();
  }
  // Subtitle label
  const subEl = document.getElementById('photo-day-subtitle');
  if (subEl && days[_photoDayIdx]) {
    const sub = (days[_photoDayIdx].banner?.subtitle || '').trim();
    subEl.textContent = sub;
    subEl.style.display = sub ? '' : 'none';
  }

  // Filter photos for selected day (1-based)
  const dayKey = _photoDayIdx + 1;
  const photos = data.photos.filter(p => p.day === dayKey);

  const grid = document.getElementById('photo-page-grid');
  if (!grid) return;
  if (resetScroll) grid.scrollTop = 0;   // 換天時回到最上面，不要停在上一天捲到的位置
  if (!photos.length) { grid.innerHTML = ''; return; }
  // 還沒載入快取的照片（空網址）會變成整片空白：先從手機載入再重畫一次
  if (photos.some(p => !resolvePhoto(p.url))) {
    const dayAtStart = _photoDayIdx;
    preloadPhotos(JSON.stringify(photos)).then(() => {
      if (_photoDayIdx === dayAtStart && photos.every(p => resolvePhoto(p.url))) renderPhotoPage();
    });
  }
  grid.innerHTML = `<div style="display:flex;flex-direction:column;gap:2px;width:100%;padding-bottom:12px">${
    photos.map((p, i) => `
    <div style="position:relative;width:100%;overflow:hidden;background:#F0F0F0">
      <img src="${resolvePhoto(p.url)}" style="width:100%;height:auto;min-height:240px;display:block;cursor:pointer" onclick="openPhotoLightbox(${i})" onload="this.style.minHeight='0'" onerror="if(!this.dataset.retry){this.dataset.retry=1;var s=this.src;this.src='';this.src=s}">
      <button onclick="deletePhoto(${p.id})" style="position:absolute;top:8px;right:8px;width:20px;height:20px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;border:none;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2;line-height:1">×</button>
    </div>`).join('')
  }</div>`;
}

function selectPhotoDay(idx) {
  _photoDayIdx = idx;
  renderPhotoPage(true);
}

async function addPhotoFromPicker(input) {
  const files = [...input.files];
  if (!data.photos) data.photos = [];
  const dayKey = _photoDayIdx + 1;
  for (const file of files) {
    showUploadStatus('儲存中...');
    try {
      const url = await savePhoto(file, SPEC_TAB);
      data.photos.push({ id: newItemId(), url, day: dayKey });
      save();
      renderPhotoPage();
    } catch(err) {
      alert('儲存失敗：' + err.message);
    } finally {
      showUploadStatus('');
    }
  }
  input.value = '';
}

function deletePhoto(id) {
  data.photos = (data.photos || []).filter(p => p.id !== id);
  save(); renderPhotoPage();
}

function openPhotoLightbox(idx) {
  const dayKey = _photoDayIdx + 1;
  const urls = (data.photos || []).filter(p => p.day === dayKey).map(p => resolvePhoto(p.url));
  if (!urls.length) return;
  openImageLightbox(urls[idx] || urls[0], urls, idx);
}

/* ═══════════════════════════════════════
   MAP MODULE — clean rewrite
═══════════════════════════════════════ */

let _mapIdx = 0;
let _mapScale = 1, _mapTx = 0, _mapTy = 0;
let _mapDragging = false, _mapLastX = 0, _mapLastY = 0;
let _mapPinchDist = null, _mapPinchMidX = 0, _mapPinchMidY = 0;
let _mapEngineReady = false;
const MAP_MAX_SCALE = 8;

// ── Data helpers ──────────────────────────
function _mapList() {
  if (!data.maps) data.maps = [];
  return data.maps;
}

// ── Render ────────────────────────────────
function renderMapSub() {
  const maps = _mapList();
  const empty  = document.getElementById('map-empty-state');
  const viewer = document.getElementById('map-viewer');
  const selWrap = document.getElementById('map-selector-wrap');

  if (!maps.length) {
    empty.style.display  = 'flex';
    viewer.style.display = 'none';
    if (selWrap) selWrap.style.display = 'none';
    return;
  }

  empty.style.display  = 'none';
  viewer.style.display = 'block';
  _mapIdx = Math.min(_mapIdx, maps.length - 1);

  // 永遠顯示選單（有地圖時）
  if (selWrap) {
    selWrap.style.cssText = selWrap.style.cssText.replace('display:none','');
    selWrap.style.display = 'flex';
  }
  _mapUpdateSel();

  // Size viewer then show image
  _mapSizeViewer(function() {
    _mapShow(maps[_mapIdx].url);
  });
}

function _mapSizeViewer(cb) {
  const header = document.getElementById('map-sub-header');
  const viewer = document.getElementById('map-viewer');
  if (!header || !viewer) return;
  // rAF ensures header has rendered height
  requestAnimationFrame(function() {
    const h = header.getBoundingClientRect().height;
    viewer.style.top    = (h + 15) + 'px';
    viewer.style.bottom = '0px';
    viewer.style.left   = '0px';
    viewer.style.right  = '0px';
    if (cb) cb();
  });
}

function _mapShow(url) {
  url = resolvePhoto(url);
  const img    = document.getElementById('map-img');
  const viewer = document.getElementById('map-viewer');
  if (!img || !url) return;

  _mapScale = 1; _mapTx = 0; _mapTy = 0;
  _mapEngineReady = false;

  function render() {
    const vw = viewer.clientWidth  || window.innerWidth;
    const vh = viewer.clientHeight || (window.innerHeight - 140);
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!iw || !ih || !vh) return;
    // 照舊版：fit height，寬度置中
    _mapScale = vh / (vw * (ih / iw));
    const renderedW = vw * _mapScale;
    _mapTx = (vw - renderedW) / 2;
    _mapTy = 0;
    img.style.position        = 'absolute';
    img.style.top             = '0';
    img.style.left            = '0';
    img.style.width           = '100%';
    img.style.height          = 'auto';
    img.style.transformOrigin = '0 0';
    _mapApply(false);
    _mapInitEngine();
  }

  img.src = url;
  // decode() works for both cached and fresh images, always resolves
  img.decode().then(function() {
    requestAnimationFrame(render);
  }).catch(function() {
    // fallback
    if (img.naturalWidth) requestAnimationFrame(render);
    else showToast('地圖載入失敗');
  });
}

// ── Selector dropdown ─────────────────────
function _mapUpdateSel() {
  const maps = _mapList();
  const nameEl = document.getElementById('map-current-name');
  if (nameEl) nameEl.textContent = maps[_mapIdx]?.name || '地圖';
  const dd = document.getElementById('map-dropdown');
  if (!dd) return;
  dd.innerHTML = maps.map((m, i) => {
    const active = i === _mapIdx;
    return '<div onclick="mapSelPick(' + i + ')" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;font-family:var(--mono);font-size:14px;color:' + (active ? 'var(--brand)' : '#1A1A1A') + ';font-weight:' + (active ? 700 : 400) + ';cursor:pointer;border-bottom:0.5px solid #F0F0F0">' +
      '<span>' + esc(m.name) + '</span>' +
      '<button onclick="event.stopPropagation();mapSelDel(' + i + ')" style="background:none;border:none;color:#CCC;font-size:18px;cursor:pointer;line-height:1;padding:0 0 0 12px">×</button>' +
      '</div>';
  }).join('');
}

function mapToggleDropdown() {
  const dd = document.getElementById('map-dropdown');
  if (!dd) return;
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}

function mapSelPick(idx) {
  document.getElementById('map-dropdown').style.display = 'none';
  _mapIdx = idx;
  _mapUpdateSel();
  const maps = _mapList();
  if (maps[idx]) _mapSizeViewer(function() { _mapShow(maps[idx].url); });
}

function mapSelDel(idx) {
  document.getElementById('map-dropdown').style.display = 'none';
  if (!confirm('確定刪除此地圖？')) return;
  _mapList().splice(idx, 1);
  _mapIdx = Math.max(0, Math.min(_mapIdx, _mapList().length - 1));
  save();
  renderMapSub();
}

// ── Add map ───────────────────────────────
/* 其他行程裡已經有的地圖（同一張圖片只存一份，匯入只是多一個參照） */
function _mapOtherTripMaps() {
  const out = [];
  (meta.trips || []).forEach(t => {
    if (t.id === currentTripId) return;
    try {
      const d = JSON.parse(localStorage.getItem(TRIP_PREFIX + t.id) || 'null');
      (d?.maps || []).forEach(m => { if (m && m.url) out.push({ trip: t.name || '未命名行程', name: m.name || '地圖', url: m.url }); });
    } catch (e) {}
  });
  return out;
}

function mapAddNew() {
  if (_mapOtherTripMaps().length) { document.getElementById('action-sheet-map').classList.add('open'); return; }
  mapUploadNew();
}

let _mapImportList = [];
async function mapOpenImport() {
  closeActionSheet('action-sheet-map');
  _mapImportList = _mapOtherTripMaps();
  try { await preloadPhotos(JSON.stringify(_mapImportList.map(m => m.url))); } catch (e) {}
  const have = new Set(_mapList().map(m => m.url));
  let html = '', last = null;
  _mapImportList.forEach((m, i) => {
    if (m.trip !== last) { last = m.trip; html += `<div class="nl-sec" style="padding:14px 4px 6px">${esc(m.trip)}</div>`; }
    const dup = have.has(m.url);
    const src = resolvePhoto(m.url);
    html += `<div onclick="mapImportPick(${i})" style="display:flex;align-items:center;gap:12px;padding:10px 4px;border-bottom:0.5px solid #EEE;cursor:pointer;${dup ? 'opacity:.45' : ''}">
      <div style="width:64px;height:48px;flex-shrink:0;background:#EEE;overflow:hidden">${src ? `<img src="${esc(src)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">` : ''}</div>
      <div style="flex:1;min-width:0;font-family:var(--mono);font-size:15px;font-weight:600;color:#1A1A1A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.name)}</div>
      ${dup ? '<div style="font-family:var(--mono);font-size:12px;color:#999">已加入</div>' : ''}
    </div>`;
  });
  document.getElementById('map-import-list').innerHTML = html;
  document.getElementById('modal-map-import').classList.add('open');
}

async function mapImportPick(i) {
  const m = _mapImportList[i];
  if (!m) return;
  if (_mapList().some(x => x.url === m.url)) { showToast('這張地圖已經在這趟行程裡了'); return; }
  _mapList().push({ id: Date.now(), name: m.name, url: m.url });
  _mapIdx = _mapList().length - 1;
  save();
  closeModal('modal-map-import');
  renderMapSub();
}

function mapUploadNew() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = async function() {
    const file = input.files[0];
    if (!file) return;
    // Ask for name
    const name = prompt('地圖名稱', file.name.replace(/\.[^.]+$/, '') || '地圖') || '地圖';
    showUploadStatus('儲存中…');
    try {
      // 地圖圖片文字較小較密，用比一般照片更高的解析度與畫質上傳，避免文字糊掉
      const url = await savePhoto(file, SPEC_MAP);
      _mapList().push({ id: Date.now(), name, url });
      _mapIdx = _mapList().length - 1;
      save();
      showUploadStatus('');
      renderMapSub();
    } catch(e) {
      showUploadStatus('');
      console.log('地圖儲存失敗', e);
      alert('儲存失敗：' + e.message);
    }
  };
  _openPicker(input);
}

function onMapActionBtn() { mapAddNew(); }

// ── Pan / Zoom ────────────────────────────
function _mapClamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

function _mapVWH() {
  const viewer = document.getElementById('map-viewer');
  const vw = viewer?.clientWidth  || window.innerWidth;
  const vh = viewer?.clientHeight || (window.innerHeight - 140);
  return { vw, vh };
}

function _mapConstrain() {
  const img = document.getElementById('map-img');
  if (!img || !img.naturalWidth) return;
  const { vw, vh } = _mapVWH();
  const renderedW = vw * _mapScale;
  const renderedH = vw * (img.naturalHeight / img.naturalWidth) * _mapScale;
  _mapTx = renderedW <= vw ? (vw - renderedW) / 2 : _mapClamp(_mapTx, vw - renderedW, 0);
  _mapTy = renderedH <= vh ? (vh - renderedH) / 2 : _mapClamp(_mapTy, vh - renderedH, 0);
}

function _mapApply(smooth) {
  const img = document.getElementById('map-img');
  if (!img) return;
  img.style.transition      = smooth ? 'transform 0.18s ease' : 'none';
  img.style.transform       = 'translate(' + _mapTx + 'px,' + _mapTy + 'px) scale(' + _mapScale + ')';
  img.style.transformOrigin = '0 0';
}

function mapResetView() {
  const img = document.getElementById('map-img');
  if (!img || !img.naturalWidth) return;
  const { vw, vh } = _mapVWH();
  _mapScale = vh / (vw * (img.naturalHeight / img.naturalWidth));
  const renderedW = vw * _mapScale;
  _mapTx = (vw - renderedW) / 2;
  _mapTy = 0;
  _mapApply(true);
}

function _mapZoomAt(px, py, factor) {
  const img = document.getElementById('map-img');
  const viewer = document.getElementById('map-viewer');
  if (!img || !viewer || !img.naturalWidth) return;
  const vw = viewer.clientWidth || window.innerWidth;
  const vh = viewer.clientHeight || (window.innerHeight - 140);
  const minS = vh / (vw * (img.naturalHeight / img.naturalWidth)); // fit-height scale
  const newS = _mapClamp(_mapScale * factor, minS, MAP_MAX_SCALE);
  _mapTx = px - (px - _mapTx) * (newS / _mapScale);
  _mapTy = py - (py - _mapTy) * (newS / _mapScale);
  _mapScale = newS;
  _mapConstrain();
  _mapApply(false);
}

function _mapDist(a, b) { return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY); }
function _mapMid(a, b, r) { return { x: (a.clientX + b.clientX)/2 - r.left, y: (a.clientY + b.clientY)/2 - r.top }; }

function _mapInitEngine() {
  const viewer = document.getElementById('map-viewer');
  if (!viewer || _mapEngineReady) return;
  _mapEngineReady = true;

  viewer.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) {
      _mapDragging = true;
      _mapLastX = e.touches[0].clientX;
      _mapLastY = e.touches[0].clientY;
      _mapPinchDist = null;
    } else if (e.touches.length === 2) {
      _mapDragging = false;
      _mapPinchDist = _mapDist(e.touches[0], e.touches[1]);
      const mid = _mapMid(e.touches[0], e.touches[1], viewer.getBoundingClientRect());
      _mapPinchMidX = mid.x; _mapPinchMidY = mid.y;
    }
  }, { passive: true });

  viewer.addEventListener('touchmove', function(e) {
    e.preventDefault();
    if (e.touches.length === 1 && _mapDragging && !_mapPinchDist) {
      _mapTx += e.touches[0].clientX - _mapLastX;
      _mapTy += e.touches[0].clientY - _mapLastY;
      _mapLastX = e.touches[0].clientX;
      _mapLastY = e.touches[0].clientY;
      _mapConstrain(); _mapApply(false);
    } else if (e.touches.length === 2 && _mapPinchDist) {
      const d = _mapDist(e.touches[0], e.touches[1]);
      const mid = _mapMid(e.touches[0], e.touches[1], viewer.getBoundingClientRect());
      _mapTx += mid.x - _mapPinchMidX;
      _mapTy += mid.y - _mapPinchMidY;
      _mapPinchMidX = mid.x; _mapPinchMidY = mid.y;
      _mapZoomAt(mid.x, mid.y, d / _mapPinchDist);
      _mapPinchDist = d;
    }
  }, { passive: false });

  viewer.addEventListener('touchend', function(e) {
    if (e.touches.length < 2) _mapPinchDist = null;
    if (e.touches.length === 0) _mapDragging = false;
  }, { passive: true });
}

/* ─── Checklist ─── */
/* 預設點檢表：字串＝一般項目；{ t, q: true }＝要填件數的項目（顯示成「上衣 x8」） */
const CHECKLIST_DEFAULTS = [
  { g: '證件/文具', items: ['護照','眼鏡','筆記本','筆'] },
  { g: '電子/充電', items: ['手錶充電 x1','充電器 Type-C x2','Sony 充電器 x1','行動電源＋充電線 x1'] },
  { g: '攝影',      items: ['相機電池','拭鏡布'] },
  { g: '盥洗/保養', items: ['盥洗用具','落健','刮鬍刀','護唇膏'] },
  { g: '藥品/衛生', items: ['藥品','溫度計','OK繃','濕紙巾','面紙','口罩'] },
  { g: '衣物',      items: [{ t: '外套', q: true }, { t: '上衣', q: true }, { t: '長褲', q: true }, { t: '短褲', q: true }, { t: '襪子', q: true }, { t: '內衣褲', q: true }, '帽子','睡衣褲','布鞋','涼鞋','圍巾'] },
  { g: '日用',      items: ['雨傘','黃色雨衣','寶特瓶','帆布包','分裝袋','筷子叉子'] },
];

/* 預設清單版本：舊行程存的是舊版清單，第一次打開時整份換成新版（只做一次，之後自己加的項目不會再被清掉）。
   清單裡已經有件數欄位的，代表已經是新版（例如已經填了件數），只補上版本記號、不重置。 */
const CHECKLIST_VER = 2;
function _seedChecklist() {
  return CHECKLIST_DEFAULTS.flatMap(g =>
    g.items.map(it => typeof it === 'string'
      ? { text: it, done: false, group: g.g }
      : { text: it.t, done: false, group: g.g, hasQty: !!it.q, qty: '' })
  );
}
function initChecklist() {
  const list = data.checklist || [];
  if (!list.length || (data.checklistVer !== CHECKLIST_VER && !list.some(i => i.hasQty))) {
    data.checklist = _seedChecklist();
    data.checklistVer = CHECKLIST_VER;
    save();
  } else if (data.checklistVer !== CHECKLIST_VER) {
    data.checklistVer = CHECKLIST_VER;
    save();
  }
}

function stripEmoji(str) {
  return (str || '').replace(/[\u{1F000}-\u{1FFFF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF]|[📄🔌📷🧴💊👗]\s*/gu, '').trim();
}

function resetChecklist() {
  if (!data.checklist) return;
  data.checklist.forEach(item => item.done = false);
  save();
  renderCheckItems();
}

function renderCheckItems() {
  initChecklist();
  const items = data.checklist;
  const groups = {};
  const groupOrder = [];
  items.forEach((item, i) => {
    const g = item.group || '其他';
    if (!groups[g]) { groups[g] = []; groupOrder.push(g); }
    groups[g].push({ ...item, idx: i });
  });

  document.getElementById('checklist-items').innerHTML = groupOrder.map(g => {
    const list = groups[g];
    return `
      <div class="cl-group">
        <div class="cl-group-header">
          <span class="cl-group-title">${esc(stripEmoji(g))}</span>
          <button class="cl-group-add" onclick="openChecklistModal('${esc(g)}')">＋</button>
        </div>
        ${list.map(item => `
          <div class="cl-row ${item.done ? 'cl-done' : ''}" onclick="toggleCheck(${item.idx})">
            <div class="cl-circle ${item.done ? 'cl-checked' : ''}">
              ${item.done ? `<svg xmlns="http://www.w3.org/2000/svg" height="14px" viewBox="0 -960 960 960" width="14px" fill="#fff"><path d="m424-312 282-282-56-56-226 226-114-114-56 56 170 170Z"/></svg>` : ''}
            </div>
            <span class="cl-text">${esc(item.text)}${item.hasQty ? `<button class="cl-qty${item.qty ? ' set' : ''}" onclick="event.stopPropagation();openChecklistQty(${item.idx})">${item.qty ? 'x' + esc(item.qty) : '件'}</button>` : ''}</span>
            <button class="cl-del" onclick="event.stopPropagation();deleteCheckItem(${item.idx})">×</button>
          </div>`).join('')}
      </div>`;
  }).join('');
}

function openChecklistModal(group) {
  initChecklist();
  document.getElementById('modal-checklist-add').classList.add('open');
  document.getElementById('modal-checklist-add').dataset.group = group || '其他';
  // populate group dropdown
  const groups = [...new Set(data.checklist.map(i => i.group || '其他'))];
  const sel = document.getElementById('checklist-add-group');
  if (sel) {
    sel.innerHTML = groups.map(g => `<option value="${esc(g)}" ${g===group?'selected':''}>${esc(g)}</option>`).join('');
  }
  setTimeout(() => {
    const inp = document.getElementById('checklist-add-input');
    if (inp) { inp.value = ''; inp.focus(); }
  }, 340);
  const qc = document.getElementById('checklist-add-qty'); if (qc) qc.checked = false;
}

function saveChecklistModal() {
  const text  = document.getElementById('checklist-add-input').value.trim();
  const group = document.getElementById('modal-checklist-add').dataset.group || '其他';
  if (!text) return;
  if (!data.checklist) data.checklist = [];
  const item = { text, done: false, group };
  if (document.getElementById('checklist-add-qty')?.checked) { item.hasQty = true; item.qty = ''; }
  data.checklist.push(item);
  save();
  closeModal('modal-checklist-add');
  renderCheckItems();
}


function addCheckItem() {
  // fallback — 加到其他
  addCheckItemToGroup('其他', 'cg-other');
}

/* 點檢表：填件數 */
let _clQtyIdx = null;
function openChecklistQty(i) {
  const it = data.checklist[i]; if (!it) return;
  _clQtyIdx = i;
  document.getElementById('checklist-qty-name').textContent = it.text;
  const inp = document.getElementById('checklist-qty-input');
  inp.value = it.qty || '';
  document.getElementById('modal-checklist-qty').classList.add('open');
  setTimeout(() => { inp.focus(); inp.select(); }, 340);
}
function saveChecklistQty() {
  const it = data.checklist[_clQtyIdx];
  if (it) {
    const n = parseInt(document.getElementById('checklist-qty-input').value, 10);
    it.qty = n > 0 ? String(n) : '';
    save(); renderCheckItems();
  }
  closeModal('modal-checklist-qty');
}

function toggleCheck(i) {
  data.checklist[i].done = !data.checklist[i].done;
  save(); renderCheckItems();
}

function deleteCheckItem(i) {
  data.checklist.splice(i, 1);
  save(); renderCheckItems();
}

function openExpenseSheetForEdit(id) {
  const item = (data.expenses[expenseDay] || []).find(i => i.id === id);
  if (!item) return;
  window._expEditId = id;
  initCatDropdown();
  _selectedCat = item.cat || '其他';
  const labelEl = document.getElementById('exp-cat-label');
  if (labelEl) labelEl.textContent = _selectedCat;
  const nameEl = document.getElementById('exp-name');
  const amtEl  = document.getElementById('exp-amount');
  if (nameEl) nameEl.value = item.name || '';
  if (amtEl)  amtEl.value  = item.amount || '';
  const negBtn2 = document.getElementById('exp-neg-btn');
  if (negBtn2) {
    const isNeg = parseFloat(item.amount || 0) < 0;
    negBtn2.style.color = isNeg ? '#E53E3E' : '#AAAAAA';
    negBtn2.style.borderColor = isNeg ? '#E53E3E' : '#E0E0E0';
  }
  const timeEl = document.getElementById('exp-time');
  if (timeEl) timeEl.value = item.time || '';
  // Render subitems into the shared list
  _renderExpSubitemsForEdit(item.subitems || []);
  document.getElementById('modal-expense-sheet').classList.add('open');
  setTimeout(() => document.getElementById('exp-amount')?.focus(), 340);
}

/* ─── Notes ─── */
/* ═══════════════════════════════════════
   NOTES — card-based
═══════════════════════════════════════ */
/* ─── 圖片放大檢視（iOS 相簿風格：滿版、可雙指縮放/雙擊縮放、單擊關閉） ─── */
function openImageLightbox(url, urls, idx) {
  urls = (urls && urls.length) ? urls : [url];
  idx = (typeof idx === 'number' && idx >= 0) ? idx : Math.max(0, urls.indexOf(url));

  let lb = document.getElementById('img-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'img-lightbox';
    lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0);z-index:9999;overflow:hidden;touch-action:none;opacity:0;transition:opacity .25s ease,background-color .25s ease;';

    const img = document.createElement('img');
    img.id = 'img-lightbox-img';
    img.style.cssText = 'position:absolute;top:0;left:0;border-radius:0;transform-origin:0 0;will-change:transform;max-width:none;';
    lb.appendChild(img);

    const counter = document.createElement('div');
    counter.id = 'img-lightbox-counter';
    counter.style.cssText = 'position:absolute;top:max(20px, env(safe-area-inset-top));left:0;right:0;text-align:center;color:rgba(255,255,255,0.7);font-family:var(--mono);font-size:13px;pointer-events:none;z-index:2;';
    lb.appendChild(counter);

    const mkNavBtn = (id, dir, glyph) => {
      const btn = document.createElement('button');
      btn.id = id;
      btn.textContent = glyph;
      btn.style.cssText = `position:absolute;top:50%;${dir === 'prev' ? 'left:12px' : 'right:12px'};transform:translateY(-50%);z-index:2;background:rgba(255,255,255,0.15);color:#fff;border:none;font-size:22px;line-height:1;width:40px;height:40px;border-radius:50%;cursor:pointer;display:none;align-items:center;justify-content:center;`;
      btn.onclick = (e) => { e.stopPropagation(); _lbStep(dir === 'prev' ? -1 : 1); };
      return btn;
    };
    lb.appendChild(mkNavBtn('img-lightbox-prev', 'prev', '‹'));
    lb.appendChild(mkNavBtn('img-lightbox-next', 'next', '›'));

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = 'position:absolute;top:max(16px, env(safe-area-inset-top));right:16px;z-index:2;background:rgba(255,255,255,0.15);color:#fff;border:none;font-size:26px;line-height:1;width:40px;height:40px;border-radius:50%;cursor:pointer;';
    closeBtn.onclick = (e) => { e.stopPropagation(); closeImageLightbox(); };
    lb.appendChild(closeBtn);

    document.body.appendChild(lb);
    _initLightboxGestures(lb, img);
  }
  lb._urls = urls;
  lb._idx = idx;
  lb.style.display = 'block';
  _lbRenderIdx(lb);
  requestAnimationFrame(() => {
    lb.style.background = 'rgba(0,0,0,0.92)';
    lb.style.opacity = '1';
  });
}

function _lbRenderIdx(lb) {
  const img     = document.getElementById('img-lightbox-img');
  const counter = document.getElementById('img-lightbox-counter');
  const prevBtn = document.getElementById('img-lightbox-prev');
  const nextBtn = document.getElementById('img-lightbox-next');
  img.src = lb._urls[lb._idx];
  img.onload = () => _lbFitImage(lb, img);
  const multi = lb._urls.length > 1;
  if (counter) counter.textContent = multi ? `${lb._idx + 1} / ${lb._urls.length}` : '';
  if (prevBtn) prevBtn.style.display = multi ? 'flex' : 'none';
  if (nextBtn) nextBtn.style.display = multi ? 'flex' : 'none';
}

function _lbFitImage(lb, img) {
  const rect = lb.getBoundingClientRect();
  const iw = img.naturalWidth, ih = img.naturalHeight;
  if (!iw || !ih) return;
  const scale = Math.min(rect.width / iw, rect.height / ih);
  const tx = (rect.width - iw * scale) / 2;
  const ty = (rect.height - ih * scale) / 2;
  img._lbScale = scale;
  img._lbMinScale = scale;
  img._lbTx = tx; img._lbTy = ty;
  img.style.transition = 'none';
  img.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
}

function _lbStep(delta) {
  const lb = document.getElementById('img-lightbox');
  if (!lb || !lb._urls) return;
  lb._idx = (lb._idx + delta + lb._urls.length) % lb._urls.length;
  _lbRenderIdx(lb);
}

function closeImageLightbox() {
  const lb = document.getElementById('img-lightbox');
  if (!lb) return;
  lb.style.background = 'rgba(0,0,0,0)';
  lb.style.opacity = '0';
  setTimeout(() => { lb.style.display = 'none'; }, 220);
}

function _initLightboxGestures(lb, img) {
  let pinchDist = null, pinchMidX = 0, pinchMidY = 0;
  let dragging = false, lastX = 0, lastY = 0;
  let startX = 0, startY = 0, moved = false;
  let lastTapTime = 0;
  let ignoreNextClick = false;

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const dist  = (a, b) => Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
  const mid   = (a, b, rect) => ({ x: (a.clientX + b.clientX) / 2 - rect.left, y: (a.clientY + b.clientY) / 2 - rect.top });

  function apply(smooth) {
    const rect = lb.getBoundingClientRect();
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = img._lbScale || 1;
    const rw = iw * s, rh = ih * s;
    img._lbTx = rw <= rect.width  ? (rect.width  - rw) / 2 : clamp(img._lbTx, rect.width  - rw, 0);
    img._lbTy = rh <= rect.height ? (rect.height - rh) / 2 : clamp(img._lbTy, rect.height - rh, 0);
    img.style.transition = smooth ? 'transform 0.18s ease' : 'none';
    img.style.transform = `translate(${img._lbTx}px,${img._lbTy}px) scale(${s})`;
  }

  function zoomAt(px, py, factor) {
    const min = img._lbMinScale || 0.1;
    const newScale = clamp((img._lbScale || 1) * factor, min, min * 6);
    img._lbTx = px - (px - (img._lbTx || 0)) * (newScale / (img._lbScale || 1));
    img._lbTy = py - (py - (img._lbTy || 0)) * (newScale / (img._lbScale || 1));
    img._lbScale = newScale;
    apply(false);
  }

  function toggleDoubleTapZoom(px, py) {
    const min = img._lbMinScale || 1;
    if ((img._lbScale || 1) > min * 1.1) {
      img._lbScale = min;
      apply(true);
    } else {
      zoomAt(px, py, 2.5);
      apply(true);
    }
  }

  lb.addEventListener('touchstart', e => {
    img.style.transition = 'none';
    if (e.touches.length === 1) {
      dragging = true; pinchDist = null; moved = false;
      startX = lastX = e.touches[0].clientX;
      startY = lastY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      dragging = false;
      pinchDist = dist(e.touches[0], e.touches[1]);
      const rect = lb.getBoundingClientRect();
      const m = mid(e.touches[0], e.touches[1], rect);
      pinchMidX = m.x; pinchMidY = m.y;
    }
  }, { passive: true });

  lb.addEventListener('touchmove', e => {
    if (e.touches.length === 1 && dragging && pinchDist === null) {
      const dx = e.touches[0].clientX - lastX, dy = e.touches[0].clientY - lastY;
      if (Math.abs(e.touches[0].clientX - startX) > 6 || Math.abs(e.touches[0].clientY - startY) > 6) moved = true;
      img._lbTx = (img._lbTx || 0) + dx;
      img._lbTy = (img._lbTy || 0) + dy;
      lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
      const min = img._lbMinScale || 1;
      if ((img._lbScale || 1) <= min * 1.02) {
        // 未放大時先直接跟手移動，放開時再判斷是否為換圖手勢
        img.style.transform = `translate(${img._lbTx}px,${img._lbTy}px) scale(${img._lbScale || 1})`;
      } else {
        apply(false);
      }
    } else if (e.touches.length === 2 && pinchDist !== null) {
      const newDist = dist(e.touches[0], e.touches[1]);
      const rect = lb.getBoundingClientRect();
      const m = mid(e.touches[0], e.touches[1], rect);
      img._lbTx = (img._lbTx || 0) + m.x - pinchMidX;
      img._lbTy = (img._lbTy || 0) + m.y - pinchMidY;
      pinchMidX = m.x; pinchMidY = m.y;
      zoomAt(m.x, m.y, newDist / pinchDist);
      pinchDist = newDist;
      moved = true;
    }
  }, { passive: true });

  lb.addEventListener('touchend', e => {
    if (e.touches.length < 2) pinchDist = null;
    if (e.touches.length > 0) return;
    dragging = false;
    ignoreNextClick = true;
    setTimeout(() => { ignoreNextClick = false; }, 400);

    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    const min = img._lbMinScale || 1;
    const atMin = (img._lbScale || 1) <= min * 1.05;

    if (atMin && lb._urls?.length > 1 && Math.abs(dx) > 60 && Math.abs(dy) < Math.abs(dx) * 0.6) {
      _lbStep(dx < 0 ? 1 : -1);
      lastTapTime = 0;
      return;
    }

    if (!moved) {
      const rect = lb.getBoundingClientRect();
      const tapX = e.changedTouches[0].clientX - rect.left;
      const tapY = e.changedTouches[0].clientY - rect.top;
      const now = Date.now();
      if (now - lastTapTime < 300) {
        toggleDoubleTapZoom(tapX, tapY);
        lastTapTime = 0;
      } else {
        lastTapTime = now;
        setTimeout(() => {
          if (Date.now() - lastTapTime < 280) return; // 期間內被判定為雙擊，取消單擊關閉
          if ((img._lbScale || 1) <= min * 1.05) closeImageLightbox();
        }, 300);
      }
    } else {
      apply(true);
    }
  }, { passive: true });

  // 桌面滑鼠：拖曳判斷 + 單擊關閉 + 滾輪縮放（方便預覽測試）
  lb.addEventListener('mousedown', e => { startX = e.clientX; startY = e.clientY; moved = false; });
  lb.addEventListener('mousemove', e => {
    if (e.buttons !== 1) return;
    if (Math.abs(e.clientX - startX) > 6 || Math.abs(e.clientY - startY) > 6) moved = true;
  });
  lb.addEventListener('click', e => {
    if (ignoreNextClick) { ignoreNextClick = false; return; }
    if (e.target.closest('button')) return;
    if (!moved) closeImageLightbox();
    moved = false;
  });
  lb.addEventListener('wheel', e => {
    e.preventDefault();
    const rect = lb.getBoundingClientRect();
    zoomAt(e.clientX - rect.left, e.clientY - rect.top, e.deltaY < 0 ? 1.12 : 1 / 1.12);
  }, { passive: false });
}


/* ═══════════════════════════════════════
   導覽（曼谷）：路線 → 車站 → 景點；可搜尋、依分類篩選
   資料在 guide-bangkok.js（GUIDE_BANGKOK）
═══════════════════════════════════════ */
const GUIDE = { line: null, cat: '', q: '', near: null, locating: false, locErr: '' };

function _gdTextColor(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 165 ? '#1A1A1A' : '#fff';
}
/* 路線色當文字用：太亮的顏色（黃、淺綠…）在白底上看不清楚，自動加深一點，色相不變 */
function _gdInk(hex) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const k = lum > 150 ? 0.62 : lum > 125 ? 0.85 : 1;
  return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
}
function _gdCatLabel(id) { return (GUIDE_BANGKOK.cats.find(c => c.id === id) || {}).label || id; }
function _gdCode(color, code) {
  return code ? `<span class="gd-code" style="background:${color};color:${_gdTextColor(color)}">${esc(code)}</span>` : `<span class="gd-dot" style="background:${color}"></span>`;
}

/* 兩點直線距離（公尺） */
function _gdDist(lat1, lon1, lat2, lon2) {
  const R = 6371000, r = Math.PI / 180, dp = (lat2 - lat1) * r, dl = (lon2 - lon1) * r;
  const h = Math.sin(dp / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function _gdFmtDist(m) {
  if (m < 950) return `約 ${Math.max(10, Math.round(m / 10) * 10)} 公尺`;
  return `約 ${(m / 1000).toFixed(m < 10000 ? 1 : 0)} 公里`;
}

function _gdSpotHtml(L, S, sp, dist, alts) {
  const multi = alts && alts.length > 1;   // 附近清單：同一景點有多個車站可到時合併成一張卡
  const tags = sp.c.map(c => `<span class="gd-tag">${esc(_gdCatLabel(c))}</span>`).join('') + (sp.x ? `<span class="gd-tag go">${esc(sp.x)}</span>` : '');
  const q = encodeURIComponent((sp.e ? sp.e + ' Bangkok' : sp.n + ' 曼谷').replace(/'/g, ''));
  return `<div class="gd-spot" style="border-left-color:${L.color}">
    <div class="gd-spot-top"><div class="gd-spot-title">${dist != null ? `<div class="gd-dist">${_gdFmtDist(dist)}${sp.a ? '<span class="gd-dist-a">（街區，位置為約略中心）</span>' : ''}</div>` : ''}<div class="gd-spot-name">${esc(sp.n)}${sp.o && !multi ? `<span class="gd-exit-txt"><span class="gd-exit-sep">｜</span><span style="color:${_gdInk(L.color)}">出口 ${esc(sp.o)}</span></span>` : ''}</div>${sp.e ? `<div class="gd-spot-en">${esc(sp.e)}</div>` : ''}</div>
      <button class="gd-map" onclick="${sp.ll ? `openSpotMap(decodeURIComponent('${q}'), ${sp.ll[0]}, ${sp.ll[1]}, ${sp.a ? 1 : 0})` : `openAddr(decodeURIComponent('${q}'))`}" aria-label="在地圖上開啟"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px"><path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg></button>
    </div>
    ${multi ? alts.filter(a => a.sp.o && a.sp.on).map(a => `<div class="gd-exit-note">${esc(a.S.name)}：${esc(a.sp.on)}</div>`).join('') : (sp.o && sp.on ? `<div class="gd-exit-note">${esc(sp.on)}</div>` : '')}
    <div class="gd-spot-desc">${esc(sp.d)}</div>
    <div class="gd-tags">${dist != null ? (multi ? alts : [{ L, S, sp }]).filter(a => a.S.name || a.S.code).map(a => `<span class="gd-tag stn" style="background:${a.L.color};color:${_gdTextColor(a.L.color)}">${a.S.code ? esc(a.S.code) + ' ' : ''}${esc(a.S.name)}${multi && a.sp.o ? `｜出口 ${esc(a.sp.o)}` : ''}</span>`).join('') : ''}${tags}</div>
  </div>`;
}

function _gdMatch(L, S, sp, q) {
  if (GUIDE.cat && !sp.c.includes(GUIDE.cat)) return false;
  if (!q) return true;
  return (sp.n + (sp.e || '') + sp.d + S.name + S.en + S.code + L.name + L.theme).toLowerCase().includes(q);
}

function renderGuide() {
  const G = GUIDE_BANGKOK;
  _gdSyncClear();
  const q = GUIDE.q.trim().toLowerCase();
  const filtering = !!(q || GUIDE.cat);
  // 分類篩選列
  document.getElementById('gd-chips').innerHTML =
    `<button class="gd-chip gd-near${GUIDE.near || GUIDE.locating ? ' on' : ''}" onclick="guideNear()">附近</button>` +
    `<button class="gd-chip${GUIDE.cat || GUIDE.near || GUIDE.locating || GUIDE.locErr ? '' : ' on'}" onclick="guideCat('')">全部</button>` +
    G.cats.map(c => `<button class="gd-chip${GUIDE.cat === c.id ? ' on' : ''}" onclick="guideCat('${c.id}')">${esc(c.label)}</button>`).join('');
  const line = GUIDE.line ? G.lines.find(l => l.id === GUIDE.line) : null;
  document.getElementById('gd-title').textContent = line ? line.name : '曼谷導覽';
  const body = document.getElementById('gd-body');

  // N. 附近（依目前位置由近到遠）
  if (GUIDE.near || GUIDE.locating || GUIDE.locErr) {
    document.getElementById('gd-title').textContent = '附近景點';
    const N = GUIDE.near;
    const bar = (txt, btn) => `<div class="gd-nearbar"><span>${txt}</span>${btn ? `<button onclick="guideNear(true)">${btn}</button>` : ''}</div>`;
    if (GUIDE.locating) { body.innerHTML = bar('定位中…'); return; }
    if (!N) { body.innerHTML = bar(esc(GUIDE.locErr), '再試一次'); return; }
    const all = [];
    G.lines.forEach(L => L.stations.forEach(S => S.spots.forEach(sp => {
      if (!sp.ll || !_gdMatch(L, S, sp, q)) return;
      all.push({ L, S, sp, d: _gdDist(N.lat, N.lon, sp.ll[0], sp.ll[1]) });
    })));
    all.sort((a, b) => a.d - b.d);
    // 同一景點（名稱＋座標相同）被多個車站列出時合併
    const groups = [], byKey = {};
    all.forEach(x => {
      const k = x.sp.n + '|' + x.sp.ll.join(',');
      if (byKey[k]) byKey[k].alts.push(x); else groups.push(byKey[k] = Object.assign({ alts: [x] }, x));
    });
    const list = groups.slice(0, 40);
    let html = bar('', '重新定位');
    html += list.map(x => _gdSpotHtml(x.L, x.S, x.sp, x.d, x.alts)).join('');
    body.innerHTML = list.length ? html : bar('找不到符合的景點');
    body.scrollTop = 0;
    return;
  }

  // A. 路線清單
  if (!filtering && !line) {
    body.innerHTML = G.lines.map(L => {
      const spots = L.stations.reduce((n, S) => n + S.spots.length, 0);
      const codes = L.stations.some(S => S.code)
        ? `<div class="gd-line-codes">${L.stations.filter(S => S.code).map(S => _gdCode(L.color, S.code)).join('')}</div>` : '';
      const sub = [L.theme, L.stations.length > 1 || L.stations[0].code ? `${L.stations.length} 站` : '', `${spots} 個景點`].filter(Boolean).join(' · ');
      return `<div class="gd-line" onclick="guideOpenLine('${L.id}')">
        <div class="gd-line-bar" style="background:${L.color}"></div>
        <div class="gd-line-main"><div class="gd-line-name">${esc(L.name)}</div><div class="gd-line-sub">${esc(sub)}</div>${codes}</div>
        <div class="gd-line-chev">›</div></div>`;
    }).join('');
    body.scrollTop = 0;
    return;
  }

  // B. 車站＋景點（選了路線，或有搜尋／分類篩選）
  const lines = line ? [line] : G.lines;
  let html = '', count = 0;
  lines.forEach(L => {
    let part = '';
    L.stations.forEach(S => {
      const spots = S.spots.filter(sp => _gdMatch(L, S, sp, q));
      if (!spots.length) return;
      count += spots.length;
      part += `<div class="gd-station"><span class="gd-spill" style="background:${L.color};color:${_gdTextColor(L.color)}">${S.code ? `<span class="gd-spill-code">${esc(S.code)}</span><span class="gd-spill-sep"></span>` : ''}<span class="gd-spill-name">${esc(S.name)}</span></span>${S.en ? `<span class="gd-sen">${esc(S.en)}</span>` : ''}</div>`
            + spots.map(sp => _gdSpotHtml(L, S, sp)).join('');
    });
    if (!part) return;
    const head = `<div class="gd-linehead" style="background:${L.color};color:${_gdTextColor(L.color)}"><div class="gd-linehead-name">${esc(L.name)}</div>${L.theme ? `<div class="gd-linehead-sub">${esc(L.theme)}</div>` : ''}</div>`;
    const notes = (!filtering && line) ? L.notes.map(n => `<div class="gd-note">${esc(n)}</div>`).join('') : '';
    html += head + notes + part;
  });
  body.innerHTML = count ? html : '<div class="gd-empty">找不到符合的景點</div>';
  body.scrollTop = 0;
}

function guideOpenLine(id) { GUIDE.line = id; renderGuide(); }
function guideNear(refresh) {
  if (!refresh && (GUIDE.near || GUIDE.locating || GUIDE.locErr)) {   // 再按一次＝關閉
    GUIDE.near = null; GUIDE.locating = false; GUIDE.locErr = '';
    renderGuide(); return;
  }
  if (!navigator.geolocation) { GUIDE.locErr = '這個瀏覽器不支援定位'; renderGuide(); return; }
  GUIDE.line = null; GUIDE.cat = ''; GUIDE.locating = true; GUIDE.locErr = '';
  renderGuide();
  navigator.geolocation.getCurrentPosition(pos => {
    GUIDE.locating = false;
    GUIDE.near = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: pos.coords.accuracy };
    renderGuide();
  }, err => {
    GUIDE.locating = false; GUIDE.near = null;
    GUIDE.locErr = err.code === 1 ? '沒有定位權限。請到瀏覽器／系統設定允許這個網站使用位置，再按一次。'
                 : err.code === 3 ? '定位逾時，請到空曠處再試一次。' : '暫時無法取得位置，請稍後再試。';
    renderGuide();
  }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
}
function guideCat(id) {
  // 「附近」和分類是同一排單選標籤：選別的就把附近關掉
  GUIDE.near = null; GUIDE.locating = false; GUIDE.locErr = '';
  GUIDE.cat = (GUIDE.cat === id) ? '' : id;
  renderGuide();
}
function guideSearch(v) { GUIDE.q = v || ''; renderGuide(); }
function guideClearSearch() {
  const inp = document.getElementById('gd-search');
  inp.value = '';
  guideSearch('');
  inp.focus();
}
function _gdSyncClear() {
  const inp = document.getElementById('gd-search'), x = document.getElementById('gd-search-x');
  if (inp && x) x.style.display = inp.value ? '' : 'none';
}
function guideBack() {
  // 一層一層退：先關附近 → 清掉搜尋／分類 → 再回路線清單 → 最後離開導覽
  if (GUIDE.near || GUIDE.locating || GUIDE.locErr) { GUIDE.near = null; GUIDE.locating = false; GUIDE.locErr = ''; renderGuide(); return; }
  if (GUIDE.q || GUIDE.cat) {
    GUIDE.q = ''; GUIDE.cat = '';
    document.getElementById('gd-search').value = '';
    renderGuide(); return;
  }
  if (GUIDE.line) { GUIDE.line = null; renderGuide(); return; }
  closeInfoSub('guide');
}

/* ═══════════════════════════════════════
   筆記：清單式（日期＋標題＋預覽＋縮圖）→ 點進去滿版編輯
   資料格式不變：notes[] = { id, content, pinned? }；content 第一行是標題，圖片用 [[IMG:ref]] 標記放在最後
═══════════════════════════════════════ */
function _noteTs(n) { return n.createdAt || (n.id > 1e12 ? n.id : 0); }

/* 把一篇筆記拆成 { title, body, imgs }（imgs 是原始參照 "idb:…" 或網址） */
function _noteParts(n) {
  let content = n?.content || '';
  if (n?.images?.length && !content.includes('[[IMG:')) {
    content += n.images.map(u => '\n[[IMG:' + u + ']]').join('');
  }
  const imgs = [...content.matchAll(/\[\[IMG:([^\]]+)\]\]/g)].map(m => m[1]);
  const text = content.replace(/\[\[IMG:[^\]]+\]\]/g, '').replace(/\n{3,}/g, '\n\n');
  const lines = text.split('\n');
  const title = (lines[0] || '').trim();
  const body = lines.slice(1).join('\n').replace(/^\s*\n/, '').trimEnd();
  return { title, body, imgs };
}

function _noteThumbHtml(refs) {
  const urls = refs.map(resolvePhoto).filter(Boolean);
  if (!urls.length) return '';
  const show = urls.slice(0, 4);
  const extra = urls.length - 4;
  const cells = show.map((u, i) =>
    `<div class="nl-cell"><img src="${esc(u)}" alt="">${i === 3 && extra > 0 ? `<div class="nl-more">+${extra}</div>` : ''}</div>`).join('');
  return `<div class="nl-thumb n${show.length}">${cells}</div>`;
}

/* 圖集（原本獨立的照片清單，data.tickets）與筆記合併：
   把圖集裡所有照片一次性搬進一篇「圖集」筆記，之後圖集資料清空，此函式即不再重複執行 */
function migrateGalleryIntoNotes() {
  const photos = (data.tickets || []).filter(t => t.photo).map(t => t.photo);
  if (!photos.length) return;
  if (!Array.isArray(data.notes)) data.notes = [];
  const content = '圖集\n' + photos.map(u => '[[IMG:' + u + ']]').join('\n');
  data.notes.push({ id: Date.now(), content });
  data.tickets = [];
  save();
}

function renderNotes() {
  if (!data.notes) data.notes = [];
  if (typeof data.notes === 'string') {
    const old = data.notes.trim();
    data.notes = old ? [{ id: Date.now(), content: old }] : [];
  }
  migrateGalleryIntoNotes();
  const list = document.getElementById('notes-card-list');
  if (!list) return;
  if (!data.notes.length) {
    list.innerHTML = '<div style="color:#CCCCCC;font-family:var(--mono);font-size:14px;text-align:center;padding:40px 0">尚無筆記，點右上角 ＋ 新增</div>';
    return;
  }
  const sorted = [...data.notes].sort((a, b) =>
    (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || _noteTs(b) - _noteTs(a));
  let html = '', lastPinned = null;
  // 標題顏色：由上到下從橙色漸變到金色（和行程時間軸同一組顏色）
  sorted.forEach((n, i) => {
    const pinned = !!n.pinned;
    if (pinned !== lastPinned) {
      lastPinned = pinned;
      if (pinned) html += '<div class="nl-sec">置頂</div>';
      else if (html) html += '<div class="nl-sec">其他</div>';
    }
    const p = _noteParts(n);
    const thumb = _noteThumbHtml(p.imgs);
    html += `<div class="nl-card${thumb ? ' has-img' : ''}" onclick="openNoteSheet(${n.id})">
      <div class="nl-mid">
        <div class="nl-title" style="color:${gradGoldOrange(sorted.length > 1 ? i / (sorted.length - 1) : 0, true)}">${esc(p.title || '（無標題）')}</div>
        <div class="nl-body">${esc(p.body.replace(/\s+/g, ' '))}</div>
      </div>
      ${thumb}
    </div>`;
  });
  list.innerHTML = html;
}

/* 文字裡的網址變成可以點的連結（只認英數字與網址符號，遇到中文標點就斷開） */
function _linkify(text) {
  const re = /https?:\/\/[A-Za-z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]+/g;
  let out = '', last = 0, m;
  while ((m = re.exec(text))) {
    const url = m[0].replace(/[.,;:!?)\]]+$/, '');
    out += esc(text.slice(last, m.index)) + `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(url)}</a>`;
    last = m.index + url.length;
    re.lastIndex = last;
  }
  return out + esc(text.slice(last));
}

/* ─── 編輯畫面 ─── */
let _nd = { id: null, blocks: [], pinned: false, timer: null, open: false, ts: 0, edit: null, cur: null };

function _ndAutosize() {
  document.querySelectorAll('#nd-title, #nd-blocks textarea').forEach(el => {
    if (el.offsetParent !== null) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; }
  });
}

/* 內容 = 標題 + 若干「文字區塊／照片區塊」交錯，照片可以插在文字中間 */
function _ndParse(content) {
  const blocks = [];
  let title = '';
  content.split(/(\[\[IMG:[^\]]+\]\])/).forEach((piece, k) => {
    const m = piece.match(/^\[\[IMG:([^\]]+)\]\]$/);
    if (m) { blocks.push({ t: 'img', ref: m[1] }); return; }
    let v = piece.replace(/^\n+|\n+$/g, '');
    if (k === 0) {                       // 開頭文字的第一行是標題
      const nl = piece.indexOf('\n');
      title = (nl < 0 ? piece : piece.slice(0, nl)).trim();
      v = nl < 0 ? '' : piece.slice(nl + 1).replace(/^\n+|\n+$/g, '');
    }
    blocks.push({ t: 'text', v });
  });
  return { title, blocks: _ndNormalize(blocks) };
}

/* 讓區塊永遠是「文字、照片、文字、照片…、文字」：開頭和每張照片後面都有一格可以打字 */
function _ndNormalize(blocks) {
  const out = [];
  blocks.forEach(b => {
    const prev = out[out.length - 1];
    if (b.t === 'text' && prev && prev.t === 'text') prev.v = prev.v && b.v ? prev.v + '\n' + b.v : prev.v + b.v;
    else out.push({ ...b });
  });
  if (!out.length || out[0].t !== 'text') out.unshift({ t: 'text', v: '' });
  if (out[out.length - 1].t !== 'text') out.push({ t: 'text', v: '' });
  for (let i = 0; i < out.length - 1; i++) {
    if (out[i].t === 'img' && out[i + 1].t === 'img') out.splice(i + 1, 0, { t: 'text', v: '' });
  }
  return out;
}

function _ndRenderHead() {
  // 書籤圖示：空心＝沒釘選，實心＝已釘選
  const outline = 'M5,21V5Q5,4.17 5.59,3.59T7,3H17q0.82,0 1.41,0.59T19,5V21l-7-3L5,21Zm2-3.05l5-2.15l5,2.15V5H7V17.95ZM7,5H17H12H7Z';
  const solid = 'M5,21V5Q5,4.17 5.59,3.59T7,3H17q0.82,0 1.41,0.59T19,5V21l-7-3L5,21Z';
  document.getElementById('nd-pin').innerHTML =
    `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px"><path d="${_nd.pinned ? solid : outline}"/></svg>`;
}

function _ndRenderBlocks() {
  const wrap = document.getElementById('nd-blocks');
  wrap.innerHTML = _nd.blocks.map((b, i) => {
    if (b.t === 'img') {
      const u = resolvePhoto(b.ref);
      return `<div class="nd-img">${u ? `<img src="${esc(u)}" alt="" onclick="ndOpenImg(${i})">` : ''}<button class="nd-img-del" onclick="ndRemoveImg(${i})" aria-label="移除">×</button></div>`;
    }
    return `<div class="nd-blk" data-i="${i}">` +
      `<div class="nd-text nd-view" onclick="ndViewClick(event,${i})" style="display:none"></div>` +
      `<textarea class="nd-text" rows="1" placeholder="寫點什麼…" oninput="ndBlockInput(${i},this)" onfocus="ndBlockFocus(${i},this)" onblur="ndBlockBlur(${i},this)" onclick="ndBlockCur(${i},this)" onkeyup="ndBlockCur(${i},this)"></textarea></div>`;
  }).join('');
  wrap.querySelectorAll('.nd-blk').forEach(el => { el.querySelector('textarea').value = _nd.blocks[+el.dataset.i].v; });
  _ndSyncViews();
}

function _ndContent() {
  const title = document.getElementById('nd-title').value.replace(/\n/g, ' ').trim();
  const parts = _nd.blocks.map(b => b.t === 'img' ? '[[IMG:' + b.ref + ']]' : b.v.replace(/^\n+|\n+$/g, '')).filter(Boolean);
  const hasText = _nd.blocks.some(b => b.t === 'text' && b.v.trim());
  const hasImg = _nd.blocks.some(b => b.t === 'img');
  const content = [title, ...parts].filter(Boolean).join('\n');   // 沒填標題時，內文第一行就是標題
  return { content, empty: !title && !hasText && !hasImg };
}

function _ndSave() {
  clearTimeout(_nd.timer); _nd.timer = null;
  const { content, empty } = _ndContent();
  if (empty) return;
  if (!Array.isArray(data.notes)) data.notes = [];
  if (_nd.id === null) {
    let id = _nd.ts || Date.now();
    while (data.notes.some(n => n.id === id)) id++;
    const n = { id, content };
    if (_nd.pinned) n.pinned = true;
    data.notes.push(n);
    _nd.id = id;
  } else {
    const n = data.notes.find(n => n.id === _nd.id);
    if (!n) return;
    n.content = content;
    if (_nd.pinned) n.pinned = true; else delete n.pinned;
  }
  save();
}

/* 區塊有網址、而且現在沒在打字時：顯示成可點連結的閱讀版；點到文字（不是連結）就切回輸入框 */
function _ndSyncViews() {
  document.querySelectorAll('#nd-blocks .nd-blk').forEach(el => {
    const i = +el.dataset.i, v = _nd.blocks[i]?.v ?? '';
    const view = el.querySelector('.nd-view'), ta = el.querySelector('textarea');
    const showView = _nd.edit !== i && /https?:\/\//.test(v);
    if (showView) view.innerHTML = _linkify(v);
    view.style.display = showView ? '' : 'none';
    ta.style.display = showView ? 'none' : '';
  });
  _ndAutosize();
}
function _ndBlockEl(i) { return document.querySelector(`#nd-blocks .nd-blk[data-i="${i}"] textarea`); }
/* 點閱讀版（有網址的區塊）切回輸入框時，游標要落在「手指點的那個字」，並且畫面不要跳走。
   以前游標一律放在整段最後面，長筆記點中間某行就會被帶到最底下，而且看不到游標。 */
function _ndOffsetAt(view, x, y) {
  let node = null, off = 0;
  if (document.caretPositionFromPoint) {
    const p = document.caretPositionFromPoint(x, y);
    if (p) { node = p.offsetNode; off = p.offset; }
  } else if (document.caretRangeFromPoint) {
    const r = document.caretRangeFromPoint(x, y);
    if (r) { node = r.startContainer; off = r.startOffset; }
  }
  if (!node || !view.contains(node)) return null;
  const rg = document.createRange();
  rg.selectNodeContents(view);
  rg.setEnd(node, off);
  return rg.toString().length;   // 閱讀版的文字內容和原文一樣（連結文字就是網址），所以長度可直接當游標位置
}
function ndViewClick(e, i) {
  if (e.target.closest('a')) return;   // 點連結：照原本開啟網址
  const view = e.target.closest('.nd-view');
  const body = document.getElementById('nd-body');
  const hasPt = typeof e.clientX === 'number' && typeof e.clientY === 'number' && view;
  const off = hasPt ? _ndOffsetAt(view, e.clientX, e.clientY) : null;
  const st = body ? body.scrollTop : 0;
  _nd.edit = i;
  _ndSyncViews();
  const ta = _ndBlockEl(i);
  ta.focus({ preventScroll: true });
  const pos = off === null ? ta.value.length : Math.min(off, ta.value.length);
  ta.setSelectionRange(pos, pos);
  if (body) body.scrollTop = st;
  ndBlockFocus(i, ta);   // 之後游標那行若被鍵盤擋住，會自動捲到看得到
}
function ndBlockInput(i, el) {
  _nd.blocks[i].v = el.value;
  ndBlockCur(i, el);
  ndInput();
}
function ndBlockCur(i, el) {
  _nd.cur = { i, pos: el.selectionStart };   // 記住游標，加照片時插在這裡
  if (document.activeElement === el) _ndRevealCaret(el);
}
function ndBlockFocus(i, el) {
  _nd.edit = i; ndBlockCur(i, el);
  // 鍵盤是慢慢升起來的，可視區域會逐步縮小，所以分幾次確認游標沒被擋住
  [60, 320, 650].forEach(t => setTimeout(() => { if (document.activeElement === el) _ndRevealCaret(el); }, t));
}
/* 讓游標所在那一行保持在「鍵盤上方、看得到」的位置（輸入框是整段撐高的，iOS 不一定會自己捲過去） */
function _ndCaretY(ta) {
  const cs = getComputedStyle(ta);
  const m = document.createElement('div');
  m.style.cssText = 'position:absolute;visibility:hidden;left:-9999px;top:0;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;box-sizing:border-box;';
  ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','paddingTop','paddingBottom','paddingLeft','paddingRight'].forEach(k => { m.style[k] = cs[k]; });
  m.style.width = ta.clientWidth + 'px';
  m.textContent = ta.value.slice(0, ta.selectionStart);
  const mark = document.createElement('span'); mark.textContent = '\u200b'; m.appendChild(mark);
  document.body.appendChild(m);
  const y = mark.offsetTop, lh = parseFloat(cs.lineHeight) || 26;
  document.body.removeChild(m);
  return { y, lh };
}
function _ndRevealCaret(ta) {
  const body = document.getElementById('nd-body');
  if (!body || !ta || !_nd.open) return;
  const { y, lh } = _ndCaretY(ta);
  const top = ta.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop + y;   // 游標那行在內容中的位置
  const h = body.clientHeight, pad = 28;
  if (top + lh + pad > body.scrollTop + h) body.scrollTop = top + lh + pad - h;
  else if (top - pad < body.scrollTop) body.scrollTop = Math.max(0, top - pad);
}
function ndBlockBlur(i, el) {
  ndBlockCur(i, el);
  _nd.edit = null;
  setTimeout(() => { if (_nd.open && _nd.edit === null) _ndSyncViews(); }, 150);
}
/* 點到空白處（照片下方、內容外）＝在最後面開始打字 */
function ndBodyClick(e) {
  if (e.target.id !== 'nd-body') return;
  let i = _nd.blocks.length - 1;
  if (_nd.blocks[i].t !== 'text') return;
  const view = document.querySelector(`#nd-blocks .nd-blk[data-i="${i}"] .nd-view`);
  if (view && view.style.display !== 'none') { ndViewClick({ target: view }, i); return; }
  const ta = _ndBlockEl(i);
  ta.focus();
  ta.setSelectionRange(ta.value.length, ta.value.length);
}

/* 往下滑／拖動內容時自動收鍵盤（沒有「完成」鈕，內容本來就會自動存） */
(function() {
  let y0 = 0;
  const body = document.getElementById('nd-body');
  if (!body) return;
  body.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  body.addEventListener('touchmove', e => {
    if (Math.abs(e.touches[0].clientY - y0) < 12) return;
    const a = document.activeElement;
    if (a && a.tagName === 'TEXTAREA' && body.contains(a)) a.blur();
  }, { passive: true });
})();

function ndInput() {
  _ndAutosize();
  clearTimeout(_nd.timer);
  _nd.timer = setTimeout(_ndSave, 700);   // 邊打邊自動存，不用按儲存
}

function openNoteSheet(id) {
  const note = id === null ? null : data.notes.find(n => n.id === id);
  let raw = note?.content || '';
  if (note?.images?.length && !raw.includes('[[IMG:')) raw += note.images.map(u => '\n[[IMG:' + u + ']]').join('');
  const p = _ndParse(raw);
  _nd = { id: note ? note.id : null, blocks: p.blocks, pinned: !!note?.pinned, timer: null, open: true, ts: note ? _noteTs(note) : Date.now(), edit: null, cur: null };
  document.getElementById('nd-title').value = p.title;
  _ndRenderHead(); _ndRenderBlocks();
  const el = document.getElementById('note-detail');
  el.classList.add('open');
  document.getElementById('nd-body').scrollTop = 0;
  _ndAutosize();
  ndSyncViewport();
  if (!note) setTimeout(() => document.getElementById('nd-title').focus(), 250);   // 新增時直接可以打字；開舊筆記不彈鍵盤，先讓你讀
}

function _ndHide() {
  clearTimeout(_nd.timer); _nd.timer = null; _nd.open = false;
  const el = document.getElementById('note-detail');
  el.classList.remove('open', 'kb');
  el.style.height = ''; el.style.top = '';
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function closeNoteDetail() {
  const { empty } = _ndContent();
  if (empty) {
    if (_nd.id !== null) { data.notes = data.notes.filter(n => n.id !== _nd.id); save(); }   // 全部清空＝這篇不留
  } else {
    _ndSave();
  }
  _ndHide();
  renderNotes();
}

function ndTogglePin() {
  _nd.pinned = !_nd.pinned;
  if (_nd.id !== null) {
    const n = data.notes.find(n => n.id === _nd.id);
    if (n) { if (_nd.pinned) n.pinned = true; else delete n.pinned; save(); }
  }
  _ndRenderHead();
}

function ndDelete() {
  showConfirm('刪除筆記？', '此筆記將永久移除。', () => {
    if (_nd.id !== null) { data.notes = data.notes.filter(n => n.id !== _nd.id); save(); }
    _ndHide();
    renderNotes();
  });
}

function ndOpenImg(i) {
  const refs = _nd.blocks.filter(b => b.t === 'img').map(b => b.ref);
  const urls = refs.map(resolvePhoto).filter(Boolean);
  if (!urls.length) return;
  const k = _nd.blocks.slice(0, i).filter(b => b.t === 'img').length;
  openImageLightbox(urls[k] || urls[0], urls, Math.min(k, urls.length - 1));
}

function ndRemoveImg(i) {
  showConfirm('移除照片？', '照片會從這篇筆記拿掉。', () => {
    _nd.blocks.splice(i, 1);
    _nd.blocks = _ndNormalize(_nd.blocks);   // 前後兩段文字會接起來
    _nd.cur = null;
    _ndRenderBlocks();
    ndInput();
  }, null, '移除');
}

/* 照片插在游標所在的位置（把那段文字從游標處切成上下兩段）；沒有游標就加在最後面 */
function _ndInsertImg(ref) {
  let i = _nd.cur ? _nd.cur.i : _nd.blocks.length - 1;
  if (!_nd.blocks[i] || _nd.blocks[i].t !== 'text') i = _nd.blocks.length - 1;
  const b = _nd.blocks[i];
  const pos = _nd.cur && _nd.cur.i === i ? Math.min(_nd.cur.pos, b.v.length) : b.v.length;
  const before = b.v.slice(0, pos).replace(/\n+$/, ''), after = b.v.slice(pos).replace(/^\n+/, '');
  _nd.blocks.splice(i, 1, { t: 'text', v: before }, { t: 'img', ref }, { t: 'text', v: after });
  _nd.cur = { i: i + 2, pos: 0 };   // 下一張接在這張後面
  _ndRenderBlocks();
}

/* 加照片：相簿可一次多選；拍照用相機 */
function ndAddPhoto(camera) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  if (camera) inp.setAttribute('capture', 'environment'); else inp.multiple = true;
  inp.onchange = async () => {
    const files = [...inp.files];
    if (!files.length) return;
    try {
      for (let i = 0; i < files.length; i++) {
        showUploadStatus(`儲存中... ${i + 1}/${files.length}`);
        _ndInsertImg(await savePhoto(files[i]));
      }
      _ndSave();
        } catch (e) {
      console.log('筆記照片儲存失敗', e);
      showToast('儲存失敗：' + e.message);
    } finally { showUploadStatus(''); }
  };
  _openPicker(inp);
}

/* iPhone 鍵盤彈出時，把整個編輯畫面縮到鍵盤上方，工具列才不會被蓋住 */
function ndSyncViewport() {
  const el = document.getElementById('note-detail');
  const vv = window.visualViewport;
  if (!el || !_nd.open || !vv) return;
  el.style.height = vv.height + 'px';
  el.style.top = vv.offsetTop + 'px';
  el.classList.toggle('kb', vv.height < window.innerHeight - 120);
  const a = document.activeElement;
  if (a && a.tagName === 'TEXTAREA' && a.classList.contains('nd-text')) _ndRevealCaret(a);
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', ndSyncViewport);
  window.visualViewport.addEventListener('scroll', ndSyncViewport);
}



/* ─── Flights ─── */
function flightDefaults() {
  return {
    id: Date.now(),
    pnr: '', airline: '', url: '', price: '',
    outbound: { flightNo:'', date:'', fromTime:'', toTime:'', fromCode:'', fromName:'', fromTerminal:'', toCode:'', toName:'', toTerminal:'', baggage:'', seat:'' },
    inbound: null
  };
}

function migrateFlights() {
  if (!data.flights) { data.flights = []; return; }
  data.flights = data.flights.map(f => {
    if (f.outbound !== undefined) return f;
    const parseTimes = (str) => {
      const m = (str||'').match(/(\d{1,2}:\d{2})\s*[---]+\s*(\d{1,2}:\d{2})/);
      return m ? [m[1], m[2]] : [str||'', ''];
    };
    const [ft, tt] = parseTimes(f.times);
    return {
      id: f.id || Date.now(),
      pnr: '', airline: f.airline||'', url: '',
      outbound: {
        flightNo: f.flightNo||'', date: f.fromDate||'',
        fromTime: ft, toTime: tt,
        fromCode: f.fromCode||'', fromName: f.fromName||'', fromTerminal: f.fromTerminal||'',
        toCode: f.toCode||'', toName: f.toName||'', toTerminal: f.toTerminal||'',
        baggage: f.baggage||'', seat: f.seat||''
      },
      inbound: null
    };
  });
}

let _flightEditId = null;
function _ffSet(id, val) { const el = document.getElementById(id); if (el) el.value = val||''; }
function _ffGet(id) { return document.getElementById(id)?.value.trim()||''; }

function openFlightSheet(editId) {
  migrateFlights();
  _flightEditId = editId || null;
  ['pnr','airline','url','price',
   'ob-flightNo','ob-date','ob-times','ob-fromCode','ob-fromName','ob-fromTerminal','ob-toCode','ob-toName','ob-toTerminal','ob-baggage','ob-seat',
   'ib-flightNo','ib-date','ib-times','ib-fromCode','ib-fromName','ib-fromTerminal','ib-toCode','ib-toName','ib-toTerminal','ib-baggage','ib-seat'
  ].forEach(k => _ffSet('ff-'+k, ''));
  const ibWrap   = document.getElementById('ff-inbound-wrap');
  const ibToggle = document.getElementById('ff-inbound-toggle');
  if (editId) {
    const f = data.flights.find(f => f.id === editId);
    if (f) {
      _ffSet('ff-pnr', f.pnr); _ffSet('ff-airline', f.airline); _ffSet('ff-url', f.url); _ffSet('ff-price', f.price ? parseInt(f.price).toLocaleString() : '');
      const fillSeg = (prefix, seg) => {
        if (!seg) return;
        _ffSet('ff-'+prefix+'-flightNo',     seg.flightNo);
        _ffSet('ff-'+prefix+'-date',         _fmtMD(seg.date));
        _ffSet('ff-'+prefix+'-times',        seg.fromTime && seg.toTime ? seg.fromTime+'-'+seg.toTime : '');
        _ffSet('ff-'+prefix+'-fromCode',     seg.fromCode);
        _ffSet('ff-'+prefix+'-fromName',     seg.fromName);
        _ffSet('ff-'+prefix+'-fromTerminal', seg.fromTerminal);
        _ffSet('ff-'+prefix+'-toCode',       seg.toCode);
        _ffSet('ff-'+prefix+'-toName',       seg.toName);
        _ffSet('ff-'+prefix+'-toTerminal',   seg.toTerminal);
        _ffSet('ff-'+prefix+'-baggage',      seg.baggage);
        _ffSet('ff-'+prefix+'-seat',         seg.seat);
      };
      fillSeg('ob', f.outbound);
      if (f.inbound) {
        fillSeg('ib', f.inbound);
        if (ibWrap)   ibWrap.style.display   = 'block';
        if (ibToggle) ibToggle.style.display = 'none';
      } else {
        if (ibWrap)   ibWrap.style.display   = 'none';
        if (ibToggle) ibToggle.style.display = 'flex';
      }
    }
  } else {
    if (ibWrap)   ibWrap.style.display   = 'none';
    if (ibToggle) ibToggle.style.display = 'flex';
  }
  const title = document.getElementById('flight-sheet-title');
  if (title) title.textContent = editId ? '編輯機票' : '新增機票';
  document.getElementById('modal-flight-sheet').classList.add('open');
  setTimeout(() => document.getElementById('ff-pnr')?.focus(), 340);
}

function ffShowInbound() {
  const ibWrap   = document.getElementById('ff-inbound-wrap');
  const ibToggle = document.getElementById('ff-inbound-toggle');
  if (ibWrap)   ibWrap.style.display   = 'block';
  if (ibToggle) ibToggle.style.display = 'none';
  _ffSet('ff-ib-fromCode',     _ffGet('ff-ob-toCode'));
  _ffSet('ff-ib-fromName',     _ffGet('ff-ob-toName'));
  _ffSet('ff-ib-fromTerminal', _ffGet('ff-ob-toTerminal'));
  _ffSet('ff-ib-toCode',       _ffGet('ff-ob-fromCode'));
  _ffSet('ff-ib-toName',       _ffGet('ff-ob-fromName'));
  _ffSet('ff-ib-toTerminal',   _ffGet('ff-ob-fromTerminal'));
  _ffSet('ff-ib-baggage',      _ffGet('ff-ob-baggage'));
}

function fmtFlightTimes(el) {
  const digits = el.value.replace(/\D/g, '').slice(0, 8);
  const len = digits.length;

  if (len === 0) { el.value = ''; return; }

  // Build departure time
  let h1 = digits.slice(0, 2);
  let m1 = digits.slice(2, 4);
  let h2 = digits.slice(4, 6);
  let m2 = digits.slice(6, 8);

  // Auto-zero: if first digit > 2, prepend 0
  if (len === 1 && parseInt(digits[0]) > 2) {
    el.value = '0' + digits[0] + ':';
    return;
  }

  if (len <= 2) {
    el.value = digits;
    if (len === 2) { el.value = h1 + ':'; }
    return;
  }

  if (len <= 4) {
    let out = h1 + ':' + m1;
    if (len === 4) out += '－'; // auto-dash after first time complete
    el.value = out;
    return;
  }

  // Building second time
  let out = h1 + ':' + m1 + '－';

  // Auto-zero second segment
  if (len === 5 && parseInt(digits[4]) > 2) {
    out += '0' + digits[4] + ':';
    el.value = out;
    return;
  }

  if (len === 5) { out += h2; el.value = out; return; }
  if (len === 6) { out += h2 + ':'; el.value = out; return; }
  out += h2 + ':' + m2;
  el.value = out;
}


function saveFlightSheet() {
  const parseSeg = (prefix) => {
    const times = _ffGet('ff-'+prefix+'-times');
    const m = times.match(/(\d{1,2}:\d{2})\s*[-－—–]+\s*(\d{1,2}:\d{2})/);
    return {
      flightNo:     _ffGet('ff-'+prefix+'-flightNo').toUpperCase(),
      date:         _fmtMD(_ffGet('ff-'+prefix+'-date')),
      fromTime:     m ? m[1] : times,
      toTime:       m ? m[2] : '',
      fromCode:     _ffGet('ff-'+prefix+'-fromCode').toUpperCase(),
      fromName:     _ffGet('ff-'+prefix+'-fromName'),
      fromTerminal: _ffGet('ff-'+prefix+'-fromTerminal'),
      toCode:       _ffGet('ff-'+prefix+'-toCode').toUpperCase(),
      toName:       _ffGet('ff-'+prefix+'-toName'),
      toTerminal:   _ffGet('ff-'+prefix+'-toTerminal'),
      baggage:      _ffGet('ff-'+prefix+'-baggage'),
      seat:         _ffGet('ff-'+prefix+'-seat').toUpperCase(),
    };
  };
  const ibWrap   = document.getElementById('ff-inbound-wrap');
  const hasInbound = ibWrap && ibWrap.style.display !== 'none';
  const vals = {
    pnr:      _ffGet('ff-pnr').toUpperCase(),
    airline:  _ffGet('ff-airline'),
    url:      _ffGet('ff-url'),
    price:    _ffGet('ff-price').replace(/[^0-9]/g,''),
    outbound: parseSeg('ob'),
    inbound:  hasInbound ? parseSeg('ib') : null,
  };
  if (_flightEditId) {
    const f = data.flights.find(f => f.id === _flightEditId);
    if (f) Object.assign(f, vals);
  } else {
    data.flights.push({ id: Date.now(), ...vals });
  }
  save();
  closeModal('modal-flight-sheet');
  renderFlightCards();
}

function deleteFlightCard(id) {
  if (!confirm('確定刪除此機票？')) return;
  data.flights = data.flights.filter(f => f.id !== id);
  save(); renderFlightCards();
}

function calcFlightDuration(fromTime, toTime) {
  const toMin = t => {
    const m = String(t || '').match(/^(\d{1,2}):(\d{2})$/);
    return m ? parseInt(m[1]) * 60 + parseInt(m[2]) : null;
  };
  const a = toMin(fromTime), b = toMin(toTime);
  if (a === null || b === null) return '';
  let diff = b - a;
  if (diff <= 0) diff += 24 * 60; // 抵達時間較早，視為隔天抵達
  const h = Math.floor(diff / 60), m = diff % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function renderFlightCards() {
  migrateFlights();
  const el = document.getElementById('flight-cards');
  if (!data.flights.length) {
    el.innerHTML = `<div class="list-empty"></div>`;
    return;
  }
  const PLANE = `<svg class="tk-plane" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-80v-100l120-84v-144L80-280v-120l320-224v-176q0-33 23.5-56.5T480-880q33 0 56.5 23.5T560-800v176l320 224v120L560-408v144l120 84v100l-200-60-200 60Z"/></svg>`;
  const renderSeg = (seg, label) => {
    if (!seg) return '';
    const place = (name, terminal) => {
      const nm = esc(name || '');
      return nm + (terminal ? `<span class="tk-term"> 航廈 ${esc(terminal)}</span>` : '');
    };
    const dur = calcFlightDuration(seg.fromTime, seg.toTime);
    return `
      <div class="tk-seg">
        <div class="tk-tag">${label}</div>
        <div class="tk-date-row">
          <span class="tk-date">${esc(_fmtMD(seg.date))}</span>
          <span class="tk-flightno">${esc(seg.flightNo || '')}</span>
        </div>
        <div class="tk-code-row">
          <span class="tk-code">${esc(seg.fromCode || '')}</span>
          <div class="tk-line"><i></i>${PLANE}<i></i></div>
          <span class="tk-code">${esc(seg.toCode || '')}</span>
        </div>
        <div class="tk-time-row">
          <span class="tk-time">${esc(seg.fromTime || '')}</span>
          <span class="tk-time">${esc(seg.toTime || '')}</span>
        </div>
        <div class="tk-place-row">
          <span class="tk-place">${place(seg.fromName, seg.fromTerminal)}</span>
          <span class="tk-dur">${dur}</span>
          <span class="tk-place tk-place-r">${place(seg.toName, seg.toTerminal)}</span>
        </div>
        ${(seg.baggage || seg.seat) ? `
        <div class="tk-meta">
          <span>${seg.baggage ? `行李 ${esc(seg.baggage)} kg` : ''}</span>
          <span>${seg.seat ? `座位 ${esc(seg.seat)}` : ''}</span>
        </div>` : ''}
      </div>`;
  };

  el.innerHTML = data.flights.map(f => {
    const host = (() => { try { return new URL(f.url || '').hostname.replace(/^www\./, ''); } catch (e) { return f.url || ''; } })();
    return `
    <div class="tk" onclick="openFlightSheet(${f.id})">
      <div class="tk-head">
        <div class="tk-airline-wrap">
          <div class="tk-head-label">AIRLINE</div>
          <div class="tk-airline">${esc(f.airline || '—')}</div>
        </div>
        <div class="tk-pnr-wrap">
          <div class="tk-head-label">訂位代號</div>
          <div class="tk-pnr">${esc(f.pnr || '—')}</div>
        </div>
        <button class="fc2-del tk-del" onclick="event.stopPropagation();deleteFlightCard(${f.id})">×</button>
      </div>
      ${renderSeg(f.outbound, '去程 OUTBOUND')}
      ${f.inbound ? `<div class="tk-tear"><span></span></div>${renderSeg(f.inbound, '回程 RETURN')}` : ''}
      ${(f.price || f.url) ? `
      <div class="tk-foot">
        ${f.price ? `<div class="tk-fare"><span class="tk-fare-label">票價 FARE</span><span class="tk-fare-val">NT$ ${parseInt(f.price).toLocaleString()}</span></div>` : ''}
        ${f.url ? `<div class="tk-url" onclick="event.stopPropagation();window.open('${esc(f.url)}','_blank')">${esc(host)}</div>` : ''}
      </div>` : ''}
    </div>`;
  }).join('');
}

/* ─── Hotels ─── */
/* ─── Hotel Data Model ─── */
function hotelDefaults() {
  return {
    id: Date.now(),
    name: '', addr: '', checkin: '', checkout: '',
    nights: 0, ref: '', breakfast: false, price: ''
  };
}

/* ─── Hotel Bottom Sheet ─── */
let _hotelEditId = null;
let _sheetBreakfast = false;

/* 住宿日期只寫「月/日」，所以星期幾和晚數要靠「行程是哪一年」來算（不是今年） */
function _tripStartDate() {
  try {
    const t = (data?.settings?.tripDates || '') + ' ' + (data?.days?.[0]?.banner?.date || '');
    const m = t.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    const y = t.match(/(\d{4})/);
    if (y) return new Date(+y[1], 0, 1);
  } catch (e) {}
  return new Date(new Date().getFullYear(), 0, 1);
}
function _hotelDate(mo, dy) {
  const st = _tripStartDate();
  let d = new Date(st.getFullYear(), mo - 1, dy);
  if (d < st) d = new Date(st.getFullYear() + 1, mo - 1, dy);   // 跨年行程：比出發日還早的月日算隔年
  return d;
}
const _WD = ['日','一','二','三','四','五','六'];
/* 把「02/27（五）-03/03（二）」裡每個日期的星期重新依行程年份算一次（舊資料也會跟著修正） */
function _fixHotelDates(str) {
  return String(str || '').replace(/(\d{1,2})\/(\d{1,2})(?:（[日一二三四五六]）)?/g, (all, mo, dy) => {
    const d = _hotelDate(+mo, +dy);
    return String(mo).padStart(2, '0') + '/' + String(dy).padStart(2, '0') + '（' + _WD[d.getDay()] + '）';
  });
}

function calcNights(checkin, checkout) {
  const parse = s => {
    const m = String(s||'').match(/(\d{1,2})\/(\d{1,2})/);
    if (!m) return null;
    return _hotelDate(parseInt(m[1]), parseInt(m[2]));
  };
  const a = parse(checkin), b = parse(checkout);
  if (!a || !b) return 0;
  const diff = Math.round((b - a) / 86400000);
  return diff > 0 ? diff : 0;
}

/* 機票日期：只打 4 個數字（0109）時自動變成 01/09；本來就有斜線或有年份的不動 */
function _fmtMD(v) {
  const t = String(v || '').trim();
  return /^\d{4}$/.test(t) ? t.slice(0, 2) + '/' + t.slice(2) : t;
}
function fmtFlightDate(el) {
  const d = el.value.replace(/\D/g, '').slice(0, 4);
  el.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
}

function fmtFlightPrice(el) {
  const raw = el.value.replace(/[^0-9]/g, '');
  if (raw) el.value = parseInt(raw).toLocaleString();
  else el.value = '';
}

function fmtHotelPrice(el) {
  const raw = el.value.replace(/[^0-9]/g, '');
  if (raw) el.value = parseInt(raw).toLocaleString();
  else el.value = '';
}

function fmtHotelDates(el) {
  const raw    = el.value;
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const fmt = (d4) => {
    if (d4.length < 4) return d4.slice(0,2) + (d4.length > 2 ? '/' + d4.slice(2) : '');
    const mo = d4.slice(0,2), dy = d4.slice(2,4);
    const dt = _hotelDate(parseInt(mo), parseInt(dy));
    const wd = _WD[dt.getDay()];
    return mo + '/' + dy + '（' + wd + '）';
  };
  if (digits.length <= 4) {
    el.value = fmt(digits);
  } else {
    el.value = fmt(digits.slice(0,4)) + '-' + fmt(digits.slice(4,8));
  }
}

/* 住宿總價的幣別：'local'＝跟著行程貨幣（預設）、'TWD'＝新台幣；行程貨幣本身就是新台幣時不顯示切換 */
let _sheetCur = 'local';
function _syncHotelCurSeg() {
  const code = data.settings?.currency || 'TWD';
  const seg = document.getElementById('hf-cur-seg');
  if (!seg) return;
  seg.style.display = code === 'TWD' ? 'none' : 'inline-flex';
  const cur = CURRENCIES.find(x => x.code === code);
  document.getElementById('hf-cur-local').textContent = cur ? `${cur.symbol} ${cur.label}` : code;
  document.getElementById('hf-cur-local').classList.toggle('on', _sheetCur !== 'TWD');
  document.getElementById('hf-cur-twd').classList.toggle('on', _sheetCur === 'TWD');
}
function hotelSetCur(v) { _sheetCur = v === 'TWD' ? 'TWD' : 'local'; _syncHotelCurSeg(); }
function _hotelSymbol(h) { return h && h.cur === 'TWD' ? 'NT$' : getCurrencySymbol(); }

function openHotelSheet(editId) {
  _hotelEditId = editId || null;
  _sheetBreakfast = false;
  _sheetCur = 'local';
  ['hf-name','hf-dates','hf-ref','hf-addr','hf-price'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  if (editId) {
    const h = data.hotels.find(h => h.id === editId);
    if (h) {
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
      set('hf-name',  h.name);
      set('hf-dates', _fixHotelDates(h.dates));
      set('hf-ref',   h.ref);
      set('hf-addr',  h.addr);
      if (document.getElementById('hf-price'))
        document.getElementById('hf-price').value = h.price ? parseInt(h.price).toLocaleString() : '';
      _sheetBreakfast = h.breakfast || false;
      _sheetCur = h.cur === 'TWD' ? 'TWD' : 'local';
    }
  }
  _syncHotelCurSeg();
  const tog = document.getElementById('hf-breakfast-toggle');
  const lbl = document.getElementById('hf-breakfast-label');
  if (tog) tog.classList.toggle('on', _sheetBreakfast);
  if (lbl) lbl.textContent = _sheetBreakfast ? '含早餐' : '不含';
  const title = document.getElementById('hotel-sheet-title');
  if (title) title.textContent = editId ? '編輯住宿' : '新增住宿';
  const saveBtn = document.getElementById('hotel-sheet-save-btn');
  if (saveBtn) saveBtn.textContent = editId ? '更新' : '儲存';
  document.getElementById('modal-hotel-sheet').classList.add('open');
  setTimeout(() => {
    document.getElementById('hf-dates')?.focus();
    document.querySelectorAll('#modal-hotel-sheet .ev-auto').forEach(el => autoResize(el));
    document.querySelectorAll('#modal-hotel-sheet .ev-auto').forEach(el => {
      if (!el.dataset.autoInited) {
        el.dataset.autoInited = '1';
        el.addEventListener('input', () => autoResize(el));
      }
    });
  }, 340);
}

function saveHotelSheet() {
  const get = id => document.getElementById(id)?.value.trim() || '';
  const dates = get('hf-dates');
  const price = get('hf-price').replace(/[^0-9]/g,'');
  const parts = dates.split('-');
  const nights = calcNights(parts[0]?.trim(), parts[1]?.trim());
  const cur = (_sheetCur === 'TWD' && (data.settings?.currency || 'TWD') !== 'TWD') ? 'TWD' : '';
  const vals = { name: get('hf-name'), dates, ref: get('hf-ref'), addr: get('hf-addr'), price, nights, breakfast: _sheetBreakfast, cur };
  if (_hotelEditId) {
    const h = data.hotels.find(h => h.id === _hotelEditId);
    if (h) Object.assign(h, vals);
  } else {
    data.hotels.push({ id: Date.now(), ...vals });
  }
  save(); closeModal('modal-hotel-sheet'); renderHotelCards();
}

function deleteHotelCard(id) {
  if (!confirm('確定刪除此飯店？')) return;
  data.hotels = data.hotels.filter(h => h.id !== id);
  save(); renderHotelCards();
}

function renderHotelCards() {
  const el  = document.getElementById('hotel-cards');
  if (!data.hotels.length) {
    el.innerHTML = `<div class="list-empty"></div>`;
    return;
  }
  const sorted = [...data.hotels].sort((a, b) => {
    const first = h => { const m = String(h.checkin || h.dates || '').match(/(\d{1,2})\/(\d{1,2})/); return m ? _hotelDate(+m[1], +m[2]).getTime() : null; };
    const pa = first(a), pb = first(b);
    if (pa === null) return 1; if (pb === null) return -1;
    return pa - pb;   // 跨年行程（12 月 → 隔年 1 月）也會照時間順序排
  });
  el.innerHTML = sorted.map(h => {
    const nights = h.nights || 0;
    const priceDisplay = h.price ? `${_hotelSymbol(h)} ${parseInt(h.price).toLocaleString()}` : '';
    const coverBg = resolvePhoto(h.img)
      ? `background-image:url('${esc(resolvePhoto(h.img))}');background-size:cover;background-position:center`
      : 'background:#F0F0F0';
    return `
    <div class="hotel-card2" onclick="openHotelSheet(${h.id})">
      <button class="hotel2-del" onclick="event.stopPropagation();deleteHotelCard(${h.id})">×</button>
      <div class="hotel2-body">
        <div class="hotel2-cover" style="${coverBg}" onclick="event.stopPropagation();hotelPickCover(${h.id})">
          ${!h.img ? `<svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#CCCCCC"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm40-80h480L570-480 450-320l-90-120-120 160Zm-40 80v-560 560Z"/></svg>` : ''}
        </div>
        <div class="hotel2-info">
          <div class="hotel2-info-top">
            ${nights > 0 ? `<span class="hotel2-nights">${nights} 晚</span>` : ''}
            <span class="hotel2-dates">${esc(h.dates ? _fixHotelDates(h.dates) : '日期未設定')}</span>
          </div>
          <div class="hotel2-name">${esc(h.name || '未命名')}</div>
          ${h.ref ? `<div class="hotel2-ref"><div class="hotel2-ref-label">訂單編號</div><div class="hotel2-ref-val">${esc(h.ref)}</div></div>` : ''}
          ${h.addr ? `<div class="hotel2-addr" onclick="event.stopPropagation();openAddr('${esc(h.addr).replace(/'/g, "\\'")}')">${esc(h.addr)}</div>` : ''}
          ${priceDisplay ? `<div class="hotel2-price-row"><span class="hotel2-price-label">總價</span><span class="hotel2-price-val">${priceDisplay}</span></div>` : ''}
        </div>
      </div>
    </div>`;
  }).join('');
}

function hotelPickCover(id) {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = async () => {
    const file = inp.files[0]; if (!file) return;
    showUploadStatus('儲存中...');
    try {
      const url = await savePhoto(file);
      const h = data.hotels.find(h => h.id === id);
      if (h) { h.img = url; save(); renderHotelCards(); }
    } catch(e) { console.log('飯店封面儲存失敗', e); alert('儲存失敗：' + e.message); }
    finally { showUploadStatus(''); }
  };
  _openPicker(inp);
}


/* ═══════════════════════════════════════
   MODAL HELPERS
═══════════════════════════════════════ */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  // Reset info-custom-list built flag so it rebuilds fresh next open (different trip may have different modules)
  if (id === 'modal-info-custom') {
    const list = document.getElementById('info-custom-list');
    if (list) delete list.dataset.built;
  }
}

document.querySelectorAll('.modal-overlay').forEach(o => {
  o.addEventListener('click', e => {
    if (e.target === o) o.classList.remove('open');
  });
});

/* ═══════════════════════════════════════
   SETTINGS
═══════════════════════════════════════ */
const CURRENCIES = [
  { code: 'TWD', symbol: 'NT$',  label: '新台幣'       },
  { code: 'JPY', symbol: '¥',    label: '日圓'         },
  { code: 'KRW', symbol: '₩',    label: '韓元'         },
  { code: 'HKD', symbol: 'HK$',  label: '港幣'         },
  { code: 'CNY', symbol: 'CN¥',  label: '人民幣'       },
  { code: 'MOP', symbol: 'MOP$', label: '澳門幣'       },
  { code: 'THB', symbol: '฿',    label: '泰銖'         },
  { code: 'SGD', symbol: 'S$',   label: '新加坡幣'     },
  { code: 'MYR', symbol: 'RM',   label: '馬來西亞令吉' },
  { code: 'VND', symbol: '₫',    label: '越南盾'       },
  { code: 'IDR', symbol: 'Rp',   label: '印尼盾'       },
  { code: 'PHP', symbol: '₱',    label: '菲律賓披索'   },
  { code: 'INR', symbol: '₹',    label: '印度盧比'     },
  { code: 'NPR', symbol: 'Rs',   label: '尼泊爾盧比'   },
  { code: 'LKR', symbol: 'Rs',   label: '斯里蘭卡盧比' },
  { code: 'USD', symbol: '$',    label: '美金'         },
  { code: 'EUR', symbol: '€',    label: '歐元'         },
  { code: 'GBP', symbol: '£',    label: '英鎊'         },
  { code: 'CHF', symbol: 'Fr',   label: '瑞士法郎'     },
  { code: 'SEK', symbol: 'kr',   label: '瑞典克朗'     },
  { code: 'NOK', symbol: 'kr',   label: '挪威克朗'     },
  { code: 'DKK', symbol: 'kr',   label: '丹麥克朗'     },
  { code: 'CZK', symbol: 'Kč',   label: '捷克克朗'     },
  { code: 'HUF', symbol: 'Ft',   label: '匈牙利福林'   },
  { code: 'PLN', symbol: 'zł',   label: '波蘭茲羅提'   },
  { code: 'TRY', symbol: '₺',    label: '土耳其里拉'   },
  { code: 'AED', symbol: 'AED',  label: '阿聯酋迪拉姆' },
  { code: 'CAD', symbol: 'CA$',  label: '加拿大幣'     },
  { code: 'AUD', symbol: 'A$',   label: '澳幣'         },
  { code: 'NZD', symbol: 'NZ$',  label: '紐西蘭幣'     },
  { code: 'MXN', symbol: 'MX$',  label: '墨西哥披索'   },
  { code: 'BRL', symbol: 'R$',   label: '巴西里拉'     },
  { code: 'ZAR', symbol: 'R',    label: '南非蘭特'     },
  { code: 'EGP', symbol: 'E£',   label: '埃及鎊'       },
];

function renderSettings() {
  if (!data) return;
  updateBackupHint();
  updateLegacyPhotoRow();
  const verEl = document.getElementById('app-version');
  if (verEl) verEl.textContent = 'v' + APP_VERSION;
  const s = data.settings;
  const nameEl = document.getElementById('set-trip-name');
  if (nameEl) nameEl.value = s.tripName || '';
  const subEl = document.getElementById('set-trip-sub');
  if (subEl) subEl.value = (meta.trips || []).find(t => t.id === currentTripId)?.sub || '';
  const datesEl = document.getElementById('set-trip-dates');
  if (datesEl) datesEl.value = s.tripDates || '';
  // Geo text
  const lonEl = document.getElementById('set-lon-text');
  if (lonEl) lonEl.value = s.lonText || "135°25'59″E";
  const latEl = document.getElementById('set-lat-text');
  if (latEl) latEl.value = s.latText || "34°\n39'\n53″\nN";
  // Currency display
  const c = CURRENCIES.find(c => c.code === (s.currency || 'TWD'));
  const disp = document.getElementById('set-currency-display');
  if (disp) disp.textContent = c ? c.symbol + ' ' + c.label : 'NT$ 新台幣';
  const sel = document.getElementById('set-currency');
  if (sel) sel.value = s.currency || 'TWD';
  // Tags
  // API Key
  const apiKeyEl = document.getElementById('set-api-key');
  if (apiKeyEl) apiKeyEl.value = getApiKey();
  // Weather location display
  const wLocEl = document.getElementById('set-weather-location-display');
  if (wLocEl) {
    if (s.weatherMode === 'manual' && s.weatherCity) {
      wLocEl.textContent = s.weatherCity;
    } else {
      wLocEl.textContent = '現在地';
    }
  }
  applyTheme(s.theme);
}

function saveGeoText() {
  const lonEl = document.getElementById('set-lon-text');
  const latEl = document.getElementById('set-lat-text');
  if (lonEl) data.settings.lonText = lonEl.value;
  if (latEl) data.settings.latText = latEl.value;
  save();
  renderBanner();
}

function toggleCurrencyDropdown() { openCurrencySheet('settings'); }

/* ─── Weather Location Sheet ─── */
let _pendingWeatherCity = null; // { name, lat, lon }

/* ═══════════════════════════════════════
   一鍵匯入
═══════════════════════════════════════ */

/* 曼谷各線的顏色和色票、導覽頁是同一組；先比對的排前面（深紅／淺紅要在 red 之前，粉紅要在 pink 之前） */
const TRANSIT_COLORS = {
  '深綠': '#00794A', '淺綠': '#7AC143', 'sukhumvit': '#7AC143', 'silom': '#00794A',
  '藍線': '#1F4E9E', '紫線': '#7B3FA0', '黃線': '#F2C200', '粉紅': '#EC6FA0', '粉線': '#EC6FA0',
  '金線': '#B8995A', 'gold line': '#B8995A', '機場快線': '#D6282B', 'airport rail link': '#D6282B',
  '深紅': '#8E1B2B', 'dark red': '#8E1B2B', '淺紅': '#E8604C', 'light red': '#E8604C',
  '昭披耶': '#F28C00', 'chao phraya': '#F28C00',
  // 網約車／叫車：固定深炭灰，避開所有捷運線的顏色（Grab 品牌綠會和 BTS 綠線搞混）
  'grab': '#2D3436', 'uber': '#2D3436', '滴滴': '#2D3436', 'didi': '#2D3436', 'bolt': '#2D3436', '網約車': '#2D3436', '叫車': '#2D3436', '計程車': '#2D3436', 'taxi': '#2D3436',
  '板南': '#0070BD', '淡水信義': '#E3002C', '中和新蘆': '#F8A501', '松山新店': '#008659', '環狀': '#FAEC00',
  '山手': '#80C241', 'JR': '#F15A22', '丸之內': '#E60012', '日比谷': '#B5B5AC', '銀座': '#F2952E',
  '御堂筋': '#E5171F', '四つ橋': '#0066B3', '中央': '#1CB47A', '千日前': '#E5634C',
  'red': '#E60012', 'green': '#00794A', 'blue': '#1F4E9E', 'yellow': '#F2C200',
  'orange': '#F2952E', 'purple': '#7B3FA0', 'brown': '#964B00',
  'pink': '#EC6FA0', 'grey': '#888888', 'gray': '#888888',
};

/* 藍、綠、黃、紫、粉這幾個用曼谷捷運的顏色（和色票、導覽頁同一組） */
const COLOR_WORDS = [
  ['深綠', '#00794A'], ['淺綠', '#7AC143'], ['淡綠', '#7AC143'],
  ['深藍', '#1F4E9E'], ['淺藍', '#4DA3E0'], ['淡藍', '#4DA3E0'],
  ['藍', '#1F4E9E'], ['紅', '#E60012'], ['綠', '#00794A'], ['黃', '#F2C200'],
  ['橘', '#F2952E'], ['橙', '#F2952E'], ['紫', '#7B3FA0'], ['棕', '#964B00'],
  ['咖啡', '#964B00'], ['粉', '#EC6FA0'], ['灰', '#888888'], ['黑', '#222222'],
];

/* 「藍色」「深綠」「#1A3F8F」「blue」→ 色碼；認不出來回傳空字串（之後會改用線路名稱推測） */
function colorFromName(name) {
  const s = String(name || '').trim();
  if (!s) return '';
  const hex = s.match(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/i);
  if (hex) return hex[0];
  for (const [w, c] of COLOR_WORDS) if (s.includes(w)) return c;
  const t = getTransitColor(s);
  return t === '#999999' ? '' : t;
}

function getTransitColor(lineStr) {
  if (!lineStr) return '#999999';
  // 轉乘站常會列出多條路線，例如「淺綠線（Sukhumvit Line）／深綠線（Silom Line）」，
  // 顏色只取第一條列出的路線，避免整串文字比對到後面路線的關鍵字而配錯色
  const first = lineStr.split(/[／/]/)[0] || lineStr;
  const s = first.toLowerCase();
  for (const [key, val] of Object.entries(TRANSIT_COLORS)) {
    if (s.includes(key.toLowerCase())) return val;
  }
  return '#999999';
}

function saveApiKey() {
  const key = document.getElementById('set-api-key')?.value?.trim() || '';
  try { localStorage.setItem('claude_api_key', key); } catch(e) {}
  if (key) showToast('API Key 已儲存');
}

function getApiKey() {
  try { return localStorage.getItem('claude_api_key') || ''; } catch(e) { return ''; }
}

/* 給 GPT 等 AI 的行程輸出格式範本（與 _parseItineraryText 支援的標籤一一對應） */
const AI_ITINERARY_TEMPLATE = `請依下列固定格式輸出旅遊行程，不要加任何說明文字，不要用表格，不要用 emoji 當標籤。

【格式規則】
1. 每一天先寫一行標題：M/D（週X）｜當天主題
   例：11/6（週五）｜達叻仔與唐人街
2. 每個行程一行，以「* 」開頭：* HH:MM 行程名稱
   - 時間用 24 小時制、兩位數、半形冒號，例如 08:45、19:30
   - 有結束時間就寫區間：* 12:30–13:40 行程名稱
3. 行程底下的細節是子項目，縮排 3 個空格再加「* 」，一行只寫一個標籤，只能使用下面這些標籤，冒號用「：」：
   - 地址：（想用 Google 地圖搜尋的店名或地址）
   - 說明：（其他所有文字都寫在這裡，可以寫多行「說明：」）
   搭乘電車／捷運／地鐵時，才加上這幾行（一段路線寫一組前三行）：
   - 線路名稱：（例：BTS 深綠線（Silom Line））
   - 線路顏色：（知道這條線的官方顏色，就直接寫色碼，例如 #1A3F8F；不確定才寫顏色字，只能寫：紅、橘、黃、綠、深綠、淺綠、藍、深藍、淺藍、紫、棕、粉、灰、黑，後面加「色」，例如 藍色。不要自己猜色碼）
   - 上車車站：（這一段上車的車站名）
   - 下車車站：（最後下車的車站名，整個行程只寫一次，沒有就省略這行）
4. 步行、巴士等其他交通（不是軌道、也不是叫車）：不要用上面的線路名稱、線路顏色、上車車站、下車車站標籤，交通方式、預估時間、搭乘方向等全部寫進「說明：」。
5. 叫車／網約車（Grab、Uber、滴滴、Bolt、計程車）也用同一組標籤：「線路名稱」寫平台名稱（例：Grab、Uber、滴滴），「線路顏色」固定寫 #2D3436，「上車車站」寫上車地點（沒有就省略），「下車車站」寫下車地點（沒有就省略）。預估車程、車資寫進「說明：」。叫車可以和捷運排在同一個行程裡依序轉乘。
6. 需要轉乘時，每一段路線各寫一組「線路名稱、線路顏色、上車車站」，依搭乘順序由上往下排，「上車車站」寫轉乘後要上車的車站；最後下車的車站只在最後寫一次「下車車站」。不需要轉乘就只寫一組。
7. 中國、日本等用編號或官方名稱的線路，「線路名稱」要寫完整，包含城市或營運單位與編號，例如：重慶軌道交通 1 號線、成都地鐵 7 號線、東京 銀座線。
8. 凌晨跨日的行程（例如半夜 00:30）請放在「隔天」的日期標題下，時間直接寫 00:30，不要寫「翌日」「隔天」。
9. 不要使用「交通方式：」「出發地點：」「目的地：」「地點：」這類其他標籤。

【輸出範例】
11/5（週四）｜抵達曼谷與 Siam 商圈

* 12:30–13:40 抵達曼谷、入境、領行李
   * 說明：機場到市區可搭 Grab，約 40 分鐘。
* 15:00 曼谷文化藝術中心（BACC）
   * 地址：939 Rama I Rd, Wang Mai, Pathum Wan, Bangkok
   * 線路名稱：BTS 深綠線（Silom Line）
   * 線路顏色：深綠色
   * 上車車站：National Stadium
   * 說明：飯店步行約 3 分鐘到車站。
* 16:40 暹羅探索館（Siam Discovery）
   * 線路名稱：BTS 淺綠線（Sukhumvit Line）
   * 線路顏色：淺綠色
   * 上車車站：Siam
   * 說明：從 BACC 步行約 5 分鐘到 Siam 站。

11/6（週五）｜達叻仔與唐人街

* 19:30 搭 MRT 返回飯店附近
   * 線路名稱：MRT 藍線
   * 線路顏色：藍色
   * 上車車站：Wat Mangkon
   * 下車車站：Sam Yan
   * 說明：往 Hua Lamphong 方向，下車後步行返回飯店。
* 20:30 搭捷運轉乘回飯店附近
   * 線路名稱：MRT 藍線
   * 線路顏色：藍色
   * 上車車站：Wat Mangkon
   * 線路名稱：BTS 深綠線（Silom Line）
   * 線路顏色：深綠色
   * 上車車站：Sala Daeng
   * 下車車站：Chong Nonsi
   * 說明：Si Lom 站與 Sala Daeng 站以天橋相連，可轉乘。
* 22:15 Grab 前往帕空花市
   * 地址：Pak Khlong Talat, Bangkok
   * 線路名稱：Grab
   * 線路顏色：#2D3436
   * 上車車站：巴吞旺公主飯店
   * 說明：車程約 20 分鐘，車資約 150 泰銖。

現在請依照以上格式，幫我排出【　　　　　】的行程。`;

function _copyTemplate(text, okMsg) {
  const done = () => showToast(okMsg);
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (ok) done(); else showToast('複製失敗，請稍後再試');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else {
    fallback();
  }
}

function copyItineraryTemplate() {
  _copyTemplate(AI_ITINERARY_TEMPLATE, '格式範本已複製，貼給 AI 即可');
}

/* 給 GPT 等 AI 的支出整理格式範本（與 _parseExpenseText 支援的格式對應） */
const AI_EXPENSE_TEMPLATE = `請將以下支出記錄重新整理成指定格式，每一筆規則如下：

【格式】
HH:MM 類別—店名：品項1（¥金額）、品項2（¥金額）、品項3（¥金額）

【規則】
1. 時間用半形冒號，例如 17:12，時間後面直接接一個空格，不要加「|」或其他符號。
2. 類別（餐飲／購物／交通／住宿／門票／其他）和店名之間，用一個全形破折號「—」連接，不要用「|」。
3. 店名後面用全形冒號「：」，接著列出該筆的所有品項。
4. 每個品項的格式是：品項名稱（¥金額），金額一定要用括號直接包住，緊接在名稱後面，中間不能有冒號或其他文字。
5. 多個品項之間用頓號「、」分隔；如果只有一個品項也直接照這個格式寫，不用加頓號。
6. 如果同一品項是多件且單價相同，格式寫成：品項名稱 x數量（各¥單價），例如：可樂 x2（各¥100）。不要直接寫總價，也不管這筆是不是唯一的品項都要照這個寫法。
7. 不要輸出「單筆總計」「當日總計」「旅行總計」這幾行，也不要輸出來源地址、店家詳細資訊、表情符號（如💰）。
8. 每一天的資料前面，另起一行寫日期，格式為「YYYY年M月D日」，例如：2026年7月18日。日期行和支出資料行中間空一行分隔即可，不要加星期或其他文字。
9. 保留原始的品項名稱與金額，不要自行加總或簡化，也不要幫我換算幣別。

【範例輸出】
2026年7月18日

17:12 餐飲—TS 南千歲店：北海道美味豚丼（¥1,572）、北海道花咲蟹便當（¥1,604）、寶礦力水得（¥210）、綠茶（¥210）
18:00 餐飲—函館麵廚房 四代目：特製炙燒醬油拉麵 x2（各¥1,350）、糖心蛋（¥180）
11:54 購物—四季彩之丘：グルメミニマグネット x2（各¥660）
20:33 餐飲—味覺園 南2条店：新5800円食べ飲み放題 x2（各¥5,800）

請按照以上規則和範例，把我提供的資料重新輸出，不要有其他多餘文字或說明。

【我的支出記錄】
`;

function copyExpenseTemplate() {
  _copyTemplate(AI_EXPENSE_TEMPLATE, '格式範本已複製，貼給 AI 即可');
}

function openSmartImport() {
  const ta = document.getElementById('smart-import-text');
  const countEl = document.getElementById('smart-import-count');
  if (ta) {
    ta.value = '';
    ta.oninput = () => {
      if (countEl) countEl.textContent = `${ta.value.length} 字`;
    };
  }
  if (countEl) { countEl.textContent = '0 字'; countEl.style.color = '#AAAAAA'; }
  document.getElementById('smart-import-loading').style.display = 'none';
  document.getElementById('smart-import-report').style.display = 'none';
  document.getElementById('smart-import-actions').style.display = 'flex';
  document.getElementById('smart-import-done-actions').style.display = 'none';
  document.getElementById('modal-smart-import').classList.add('open');
}

/* ═══ AI 行程匯入防呆：行程名稱的城市 vs 貼入內容的城市 ═══
   名稱（出現就算一個）＋代表景點（出現就算一個）。只做提醒，不強制擋，所以詞表寧可保守。 */
const IMPORT_CITIES = [
  { n: '曼谷', k: ['曼谷', 'Bangkok', '大皇宮', '臥佛寺', '鄭王廟', '考山路', 'Khao San', '恰圖恰', 'Chatuchak', '帕空花市', '亞洲碼頭', 'Asiatique', '湄南河', '素坤逸', 'Sukhumvit', '四面佛', '倫批尼', 'Lumphini', '暹羅百麗宮', 'Siam Paragon', 'ICONSIAM', '水門市場', 'Pratunam'] },
  { n: '清邁', k: ['清邁', 'Chiang Mai', '素帖山', '雙龍寺', '尼曼', 'Nimman', '帕辛寺', '塔佩門'] },
  { n: '普吉島', k: ['普吉', 'Phuket', '芭東', 'Patong', '皮皮島', '卡倫海灘'] },
  { n: '成都', k: ['成都', 'Chengdu', '寬窄巷子', '錦里', '熊貓基地', '大熊貓', '春熙路', '武侯祠', '杜甫草堂', '都江堰', '青城山', '成都太古里', '樂山大佛', '天府廣場'] },
  { n: '重慶', k: ['重慶', 'Chongqing', '洪崖洞', '解放碑', '磁器口', '李子壩', '長江索道'] },
  { n: '北京', k: ['北京', 'Beijing', '故宮', '天安門', '八達嶺', '頤和園', '天壇', '南鑼鼓巷', '王府井', '鳥巢'] },
  { n: '上海', k: ['上海', 'Shanghai', '外灘', '豫園', '東方明珠', '南京路', '田子坊', '陸家嘴', '上海新天地'] },
  { n: '東京', k: ['東京', 'Tokyo', '淺草', '澀谷', '新宿', '原宿', '銀座', '築地', '秋葉原', '晴空塔', '東京鐵塔', '池袋', '六本木', '台場'] },
  { n: '大阪', k: ['大阪', 'Osaka', '道頓堀', '心齋橋', '難波', '梅田', '環球影城', '大阪城', '天王寺'] },
  { n: '京都', k: ['京都', 'Kyoto', '清水寺', '伏見稻荷', '嵐山', '金閣寺', '祇園', '錦市場', '二年坂'] },
  { n: '沖繩', k: ['沖繩', 'Okinawa', '那霸', '美麗海水族館', '國際通'] },
  { n: '福岡', k: ['福岡', 'Fukuoka', '博多', '太宰府', '中洲屋台'] },
  { n: '札幌', k: ['札幌', 'Sapporo', '小樽', '狸小路', '北海道'] },
  { n: '名古屋', k: ['名古屋', 'Nagoya'] },
  { n: '首爾', k: ['首爾', 'Seoul', '明洞', '弘大', '景福宮', '梨泰院', '東大門', '北村韓屋', '樂天世界', '漢江'] },
  { n: '釜山', k: ['釜山', 'Busan', '海雲台', '甘川洞', '札嘎其', '廣安里'] },
  { n: '新加坡', k: ['新加坡', 'Singapore', '濱海灣', '魚尾獅', '聖淘沙', '烏節路', '牛車水'] },
  { n: '香港', k: ['香港', 'Hong Kong', '尖沙咀', '旺角', '中環', '太平山', '銅鑼灣', '維多利亞港'] },
  { n: '澳門', k: ['澳門', 'Macau', '大三巴', '威尼斯人', '議事亭'] },
  { n: '台北', k: ['台北', '臺北', 'Taipei', '西門町', '士林夜市', '九份', '淡水老街'] },
  { n: '河內', k: ['河內', 'Hanoi', '還劍湖', '三十六古街'] },
  { n: '胡志明市', k: ['胡志明', 'Ho Chi Minh', 'Saigon', '濱城市場', '范五老'] },
  { n: '峴港', k: ['峴港', 'Da Nang', '會安', 'Hoi An', '巴拿山'] },
  { n: '吉隆坡', k: ['吉隆坡', 'Kuala Lumpur', '雙子星塔', '黑風洞', '茨廠街', '武吉免登'] },
  { n: '峇里島', k: ['峇里', '巴厘島', 'Bali', '烏布', 'Ubud', '金巴蘭', '海神廟'] },
  { n: '巴黎', k: ['巴黎', 'Paris', '艾菲爾', '羅浮宮', '凱旋門', '香榭麗舍', '蒙馬特'] },
  { n: '倫敦', k: ['倫敦', 'London', '大笨鐘', '大英博物館', '倫敦眼', '白金漢宮', '塔橋'] },
];

/* 回傳 null（沒問題／看不出來）或 { trip: '曼谷', found: '成都', hits: ['成都','寬窄巷子'] } */
function _importCityMismatch(text) {
  const tripName = [data?.settings?.tripName, (meta.trips || []).find(t => t.id === currentTripId)?.name].filter(Boolean).join(' ');
  const has = (hay, kw) => hay.toLowerCase().includes(kw.toLowerCase());
  const tripCities = IMPORT_CITIES.filter(c => c.k.slice(0, 2).some(kw => has(tripName, kw)) || has(tripName, c.n));
  if (!tripCities.length) return null;                      // 行程名稱沒有可辨識的城市，不檢查
  // 有些路名剛好是別的城市名（台北的成都路、重慶南路…），先拿掉避免誤判；「東京都」裡的「京都」也要避開
  const t = text.replace(/東京都/g, '東京').replace(/(成都|重慶|北京|上海|南京|天津|廣州)[東西南北中]?(路|街)/g, ' ');
  const hitsOf = c => c.k.filter(kw => has(t, kw));
  if (tripCities.some(c => hitsOf(c).length)) return null;  // 內容有提到這趟的城市，放行
  let worst = null;
  IMPORT_CITIES.forEach(c => {
    if (tripCities.includes(c)) return;
    const hits = hitsOf(c);
    if (hits.length >= 2 && (!worst || hits.length > worst.hits.length)) worst = { trip: tripCities.map(x => x.n).join('、'), found: c.n, hits };
  });
  return worst;
}

function runSmartImport() {
  const ta = document.getElementById('smart-import-text');
  const text = ta?.value?.trim() || '';
  if (!text) { showToast('請先貼入行程文字'); return; }

  // Show loading briefly then parse
  document.getElementById('smart-import-actions').style.display = 'none';
  document.getElementById('smart-import-loading').style.display = 'flex';

  setTimeout(() => {
    try {
      const result = _parseItineraryText(text);
      const mm = result?.events?.length ? _importCityMismatch(text) : null;
      if (mm) {
        // 先回到輸入畫面，取消時文字還在；確定才真的匯入
        document.getElementById('smart-import-loading').style.display = 'none';
        document.getElementById('smart-import-actions').style.display = 'flex';
        showConfirm('這份行程好像不是這趟旅行的',
          `這趟行程的名稱是「${mm.trip}」，但貼入的內容看起來是「${mm.found}」（偵測到：${mm.hits.slice(0, 4).join('、')}）。確定要匯入嗎？匯入會取代那幾天原有的行程。`,
          () => {
            document.getElementById('smart-import-actions').style.display = 'none';
            document.getElementById('smart-import-loading').style.display = 'flex';
            setTimeout(() => _applySmartImport(result), 50);
          }, null, '仍要匯入');
        return;
      }
      _applySmartImport(result);
    } catch(e) {
      document.getElementById('smart-import-loading').style.display = 'none';
      document.getElementById('smart-import-actions').style.display = 'flex';
      showToast('解析失敗，請確認文字格式');
    }
  }, 300);
}


function _parseItineraryText(text) {
  const events = [];
  const issues = [];
  let currentDay = 0;
  let currentEvent = null;
  let noteLines = [];
  let daysCount = 0;

  // Trip start date
  const tripDates = (typeof data !== 'undefined') ? (data?.settings?.tripDates || '') : '';
  const dateMatch = tripDates.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
  let tripStart = null;
  if (dateMatch) {
    tripStart = new Date(parseInt(dateMatch[1]), parseInt(dateMatch[2])-1, parseInt(dateMatch[3]));
  } else if (typeof data !== 'undefined' && data?.days?.length > 0) {
    const firstDate = data.days[0]?.banner?.date || '';
    const dm = firstDate.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
    if (dm) tripStart = new Date(parseInt(dm[1]), parseInt(dm[2])-1, parseInt(dm[3]));
  }

  function dateToDayNum(month, day) {
    if (!tripStart) return 0;
    let d = new Date(tripStart.getFullYear(), month-1, day);
    if (d < tripStart) d = new Date(tripStart.getFullYear() + 1, month-1, day);   // 跨年行程：比出發日早的月日算隔年
    const diff = Math.round((d - tripStart) / 86400000);
    return diff >= 0 ? diff + 1 : 0;
  }

  function padTime(t) {
    const p = t.replace(/[^\d:]/g, '').split(':');
    return p[0].padStart(2,'0') + ':' + (p[1]||'00');
  }

  function pushCurrentEvent() {
    if (!currentEvent) return;
    const extra = noteLines.join(' ').trim();
    if (extra) currentEvent.note = (currentEvent.note ? currentEvent.note + ' ' : '') + extra;
    events.push(currentEvent);
    currentEvent = null;
    noteLines = [];
  }

  // Normalize: full-width → half-width, collapse spaces, strip emoji
  function normalize(s) {
    return s
      .replace(/[\uFF10-\uFF19]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
      .replace(/\uFF1A/g, ':')
      .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27FF}\u{1F900}-\u{1F9FF}\u{FE00}-\u{FEFF}]/gu, '')
      .replace(/[ \t\u3000]+/g, ' ')
      .trim();
  }

  const rawLines = text.split('\n');

  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i];
    const line = normalize(raw);
    const isIndented = /^\s{2,}|^\t/.test(raw);
    if (!line) continue;

    // Day N / 第N天
    const dayNumMatch = line.match(/[Dd]ay\s*(\d+)|第\s*(\d+)\s*天/);
    if (dayNumMatch) {
      pushCurrentEvent();
      currentDay = parseInt(dayNumMatch[1] || dayNumMatch[2]);
      if (currentDay > daysCount) daysCount = currentDay;
      continue;
    }

    // Date header: 7/18 or 07/18 with weekday or long title.
    // 必須出現在「行首」且不是縮排的子項目，月 1–12、日 1–31；
    // 否則地址裡的門牌（例如 34/1 Soi Sribumphen）會被誤判成日期，把後面的行程丟到幾百天之後。
    const dateHdrM = !isIndented ? line.match(/^[#>*\-\u2022\s]*(\d{1,2})\/(\d{1,2})(?![\d:])/) : null;
    const validMD = dateHdrM && +dateHdrM[1] >= 1 && +dateHdrM[1] <= 12 && +dateHdrM[2] >= 1 && +dateHdrM[2] <= 31;
    if (validMD) {
      const hasWD = /[\u9031\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u65e5]|Mon|Tue|Wed|Thu|Fri|Sat|Sun/i.test(line);
      const notTime = !/^\d{1,2}:\d{2}/.test(line.trim());
      if (hasWD || (notTime && line.length > 8)) {
        if (tripStart) {
          const dn = dateToDayNum(parseInt(dateHdrM[1]), parseInt(dateHdrM[2]));
          if (dn > 0 && dn <= 366) {
            pushCurrentEvent(); currentDay = dn;
            if (currentDay > daysCount) daysCount = currentDay;
            continue;
          }
        }
        if (hasWD) {
          pushCurrentEvent(); currentDay++;
          if (currentDay > daysCount) daysCount = currentDay;
          continue;
        }
      }
    }

    // Strip bullet/dash prefix
    const db = line.replace(/^[-*\u2022\u00b7\u25cf\u25e6\u2013\u2014]+\s*/, '').replace(/^\d+[.)\u3001]\s*/, '').trim();

    // Time range: 14:30 - 16:30 Title
    const trm = db.match(/^(\d{1,2}:\d{2})\s*[-\u2013\u2014~\uff5e\u5230\u81f3]\s*(\d{1,2}:\d{2})\s*[|\uff5c:\u3000\s]\s*(.+)$/) ||
                db.match(/^(\d{1,2}:\d{2})\s*[-\u2013\u2014~\uff5e\u5230\u81f3]\s*(\d{1,2}:\d{2})\s+(.+)$/);
    if (trm) {
      pushCurrentEvent();
      const time = padTime(trm[1]), endTime = padTime(trm[2]);
      const title = trm[3].trim().replace(/[\u3002.\u3001,]$/, '');
      currentEvent = { day: currentDay||1, time, title, note: time+'\u2013'+endTime+' '+title, addr:'', transit:[] };
      noteLines = []; continue;
    }

    // Single time: 15:00 Title
    const tsm = db.match(/^(\d{1,2}:\d{2})\s*[|\uff5c:\uff1a]\s*(.+)$/) ||
                db.match(/^(\d{1,2}:\d{2})\s+(.+)$/);
    if (tsm) {
      pushCurrentEvent();
      const time = padTime(tsm[1]);
      const title = tsm[2].trim().replace(/[\u3002.\u3001,]$/, '');
      currentEvent = { day: currentDay||1, time, title, note:'', addr:'', transit:[] };
      noteLines = []; continue;
    }

    // 最近站／交通轉乘子項目，兩種寫法都支援：
    // 1) 有明確標籤："最近站：新宿站｜JR山手線"
    // 2) AI 常見的 emoji 子項目（emoji 已在 normalize() 中被移除）："BTS 國家體育館站（National Stadium）｜深綠線（Silom Line）"
    if (currentEvent) {
      if (/^\u6700\u8fd1\u7ad9[\uff1a:]/.test(line)) {
        const v = db.replace(/^\u6700\u8fd1\u7ad9[\uff1a:]/, '').trim().split(/[|\uff5c]/);
        (currentEvent.transit = currentEvent.transit || []).push({ station: (v[0] || '').trim(), line: (v[1] || '').trim(), color: '' });
        continue;
      }
      // GPT 常見的「標籤：內容」子項目（normalize() 已把全形冒號轉成半形）
      const lbl = db.match(/^(線路名稱|路線名稱|線路|路線|線路顏色|路線顏色|線路色|顏色|色碼|上車車站|上車站|搭乘車站|出發車站|車站|站名|下車車站|下車站|抵達車站|地址)\s*:\s*(.+)$/);
      if (lbl) {
        const key = lbl[1], val = lbl[2].trim().replace(/[\u3002.]$/, '');
        if (key === '地址') {
          currentEvent.addr = val;
          continue;
        }
        // 轉乘：同一個欄位再出現一次，就當作下一段
        const legFor = field => {
          const t = currentEvent.transit = currentEvent.transit || [];
          let g = t[t.length - 1];
          if (!g || g[field]) { g = { station: '', line: '', color: '' }; t.push(g); }
          return g;
        };
        if (/色/.test(key)) {
          legFor('color').color = colorFromName(val);
        } else if (/名稱|^(線路|路線)$/.test(key)) {
          legFor('line').line = val;
        } else if (/^(上車|搭乘|出發)|^(車站|站名)$/.test(key)) {
          legFor('station').station = val;
        } else {
          currentEvent.alight = val;
        }
        continue;
      }
      const transitPipe = db.match(/^(.+?)[|\uff5c](.+)$/);
      if (transitPipe && /(\u7dda|Line|BTS|MRT|JR|\u6377\u904b|\u5730\u9435)/i.test(transitPipe[2])) {
        (currentEvent.transit = currentEvent.transit || []).push({ station: transitPipe[1].trim(), line: transitPipe[2].trim(), color: '' });
        continue;
      }
    }

    // Indented sub-bullet or 攻略/備註 line → note
    if ((isIndented || /^[\u653b\u7565\u5099\u8a3b\u8aaa\u8aac\u660e\u6ce8\u610f][\uff1a:]/.test(db)) && currentEvent) {
      const noteLine = db.replace(/^[\u653b\u7565\u5099\u8a3b\u8aaa\u8aac\u660e\u6ce8\u610f]+[\uff1a:]\s*/, '').trim().replace(/[\u3002.]$/, '');
      if (noteLine) noteLines.push(noteLine);
      continue;
    }

    // Label fields
    if (/^\u5730\u5740[\uff1a:]/.test(line)) { if (currentEvent) currentEvent.addr = db.replace(/^\u5730\u5740[\uff1a:]/,'').trim(); continue; }
    if (/^[\u8aaa\u8aac]\u660e[\uff1a:]/.test(line)) { if (currentEvent) currentEvent.note = (currentEvent.note?currentEvent.note+' ':'')+db.replace(/^[\u8aaa\u8aac]\u660e[\uff1a:]/,'').trim(); continue; }

    // Skip pure section headers
    if (/^(\u884c\u7a0b|\u6ce8\u610f\u4e8b\u9805|\u898f\u5283|\u5efa\u8b70|\u884c\u7a0b\u9806\u5e8f)$/.test(line)) continue;

    if (currentEvent) noteLines.push(line);
  }

  pushCurrentEvent();
  const noDayDetected = daysCount === 0;
  if (daysCount === 0 && events.length > 0) daysCount = 1;
  return { days_count: daysCount, events, issues, _noDayDetected: noDayDetected };
}

/* 匯入解析出來的轉乘段：沒給顏色的依線路名稱配色 */
function _importLegs(ev) {
  return (ev.transit || [])
    .filter(g => g && (g.station || g.line))
    .map(g => ({ station: g.station || '', line: g.line || '', color: g.color || getTransitColor(g.line || '') }));
}

function _applySmartImport(result) {
  const reports = [];

  if (!result || !Array.isArray(result.events) || result.events.length === 0) {
    document.getElementById('smart-import-loading').style.display = 'none';
    document.getElementById('smart-import-actions').style.display = 'flex';
    showToast('無法識別行程格式，請確認文字包含日期、時間或天數資訊');
    return;
  }

  // No day detected — show day picker in report area
  if (result._noDayDetected && result.events.length > 0) {
    document.getElementById('smart-import-loading').style.display = 'none';
    const listEl = document.getElementById('smart-import-report-list');
    const dayBtns = data.days.map((d, i) => {
      const dateStr = d.banner?.date || '';
      // Extract MM/DD（週X） from dateStr like 2026/05/07（四）
      const dateShort = dateStr.replace(/^\d{4}\//, '').replace(/（[^）]+）/, m => m) || '';
      return `<button onclick="_importToDay(${i})"
        style="padding:10px 14px;background:#1A1A1A;color:#fff;border:none;font-family:var(--mono);cursor:pointer;border-radius:0;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;align-items:center;gap:3px">
        <span style="font-size:14px;font-weight:700">Day ${i+1}</span>
        ${dateShort ? `<span style="font-size:11px;opacity:0.7">${dateShort}</span>` : ''}
      </button>`;
    }).join('');
    listEl.innerHTML = `
      <div style="font-family:var(--mono);font-size:14px;color:#1A1A1A;padding:8px 12px;background:#FFF8E1;border-left:3px solid #F5C518">
        ⚠️ 未偵測到日期或天數，請選擇要匯入至哪一天
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">${dayBtns}</div>`;
    document.getElementById('smart-import-report').style.display = 'block';
    document.getElementById('smart-import-confirm-actions') && (document.getElementById('smart-import-confirm-actions').style.display = 'none');
    document.getElementById('smart-import-done-actions').style.display = 'none';
    document.getElementById('smart-import-actions').style.display = 'none';
    // store result for later use
    window._pendingSmartResult = result;
    return;
  }

  // Extend days if needed
  const daysNeeded = result.days_count || 1;
  if (daysNeeded > data.days.length) {
    const extra = daysNeeded - data.days.length;
    for (let i = 0; i < extra; i++) {
      data.days.push({ banner: { date: '', subtitle: '', photos: [] }, events: [] });
      data.expenses.push([]);
    }
  }

  // 取代模式：貼入文字中出現的每一天，先清空該天原有行程，只保留最新貼入的（沒出現的天數不動）
  new Set(result.events.map(ev => (ev.day || 1) - 1)).forEach(dayIdx => {
    if (dayIdx < 0 || dayIdx >= data.days.length) return;
    data.days[dayIdx].events = [];
  });

  // Write events
  let written = 0, skipped = 0;
  result.events.forEach(ev => {
    const dayIdx = (ev.day || 1) - 1;
    if (dayIdx < 0 || dayIdx >= data.days.length) return;
    const dayEvents = data.days[dayIdx].events;
    // Duplicate check
    if (dayEvents.some(e => e.time === ev.time && e.title === ev.title)) {
      skipped++; return;
    }
    dayEvents.push({
      id: newItemId(),
      time:      ev.time     || '',
      title:     ev.title    || '',
      note:      ev.note     || '',
      addr:      ev.addr     || '',
      transit:   _importLegs(ev),
      alight:    ev.alight   || ''
    });
    written++;
  });

  // 一切正常就不顯示報告，只有需要你注意的事才列出來
  if (result._noDayDetected) reports.push('⚠️ 未偵測到日期或天數，所有行程已放入 Day 1，請自行移至正確天數');
  if (skipped > 0) reports.push(`${skipped} 筆重複行程已略過`);
  if (result.issues?.length) result.issues.forEach(i => reports.push(i));

  save();
  renderItinerary();
  if (!reports.length) { closeSmartImportDone(); return; }

  // Show report
  document.getElementById('smart-import-loading').style.display = 'none';
  const listEl = document.getElementById('smart-import-report-list');
  listEl.innerHTML = reports.map(r =>
    `<div style="font-family:var(--mono);font-size:14px;color:#1A1A1A;padding:8px 12px;background:#F8F8F8;border-left:3px solid #1A1A1A">${r}</div>`
  ).join('');
  document.getElementById('smart-import-report').style.display = 'block';
  document.getElementById('smart-import-done-actions').style.display = 'block';
}

function closeSmartImportDone() {
  closeModal('modal-smart-import');
  switchTab('itinerary');
}

function _importToDay(dayIdx) {
  const result = window._pendingSmartResult;
  if (!result) return;
  const reports = [];
  data.days[dayIdx].events = [];   // 取代模式：先清空該天原有行程
  let written = 0, skipped = 0;
  result.events.forEach(ev => {
    const dayEvents = data.days[dayIdx].events;
    if (dayEvents.some(e => e.time === ev.time && e.title === ev.title)) {
      skipped++; return;
    }
    dayEvents.push({
      id: newItemId(),
      time:      ev.time     || '',
      title:     ev.title    || '',
      note:      ev.note     || '',
      addr:      ev.addr     || '',
      transit:   _importLegs(ev),
      alight:    ev.alight   || ''
    });
    written++;
  });
  if (skipped > 0) reports.push(`${skipped} 筆重複行程已略過`);
  window._pendingSmartResult = null;
  save();
  renderItinerary();
  if (!reports.length) { closeSmartImportDone(); return; }
  const listEl = document.getElementById('smart-import-report-list');
  listEl.innerHTML = reports.map(r =>
    `<div style="font-family:var(--mono);font-size:14px;color:#1A1A1A;padding:8px 12px;background:#F8F8F8;border-left:3px solid #1A1A1A">${r}</div>`
  ).join('');
  document.getElementById('smart-import-done-actions').style.display = 'block';
}

/* ═══════════════════════════════════════
   AI 記帳
═══════════════════════════════════════ */

const EXPENSE_CAT_MAP = {
  '餐飲': ['餐飲','拉麵','壽司','咖啡','食','飲','餐','cafe','coffee','ramen','lunch','dinner','breakfast','食堂','烏龍'],
  '購物': ['購物','店','shop','store','買','商場','market','百貨','免稅'],
  '交通': ['車票','交通','電車','地鐵','計程車','巴士','捷運','JR','MRT','BTS','taxi','bus','train','南海','近鐵'],
  '住宿': ['飯店','旅館','住宿','hotel','hostel','inn'],
  '票券': ['票券','門票','入場','ticket','pass','樂園'],
  '其他': [],
};

/* 標題欄明確寫出的類別（例如「購物」「門票」）直接採用，不再用店名關鍵字猜 */
function _expenseCatFromLabel(label) {
  const t = String(label || '').trim();
  if (t === '門票') return '票券';
  return ['餐飲', '交通', '購物', '住宿', '票券', '其他'].includes(t) ? t : '';
}

function _guessExpenseCat(text) {
  const t = text.toLowerCase();
  for (const [cat, keywords] of Object.entries(EXPENSE_CAT_MAP)) {
    if (cat === '其他') continue;
    if (keywords.some(k => t.includes(k.toLowerCase()))) return cat;
  }
  return '其他';
}

function openSmartExpense() {
  const ta = document.getElementById('smart-expense-text');
  const countEl = document.getElementById('smart-expense-count');
  if (ta) {
    ta.value = '';
    ta.oninput = () => {
      if (countEl) countEl.textContent = `${ta.value.length} 字`;
    };
  }
  if (countEl) { countEl.textContent = '0 字'; countEl.style.color = '#AAAAAA'; }
  document.getElementById('smart-expense-loading').style.display = 'none';
  document.getElementById('smart-expense-report').style.display = 'none';
  document.getElementById('smart-expense-actions').style.display = 'flex';
  document.getElementById('smart-expense-done-actions').style.display = 'none';
  document.getElementById('modal-smart-expense').classList.add('open');
}

function runSmartExpense() {
  const ta = document.getElementById('smart-expense-text');
  const text = ta?.value?.trim() || '';
  if (!text) { showToast('請先貼入支出記錄'); return; }

  document.getElementById('smart-expense-actions').style.display = 'none';
  document.getElementById('smart-expense-loading').style.display = 'flex';

  setTimeout(() => {
    try {
      const result = _parseExpenseText(text);
      _applySmartExpense(result);
    } catch(e) {
      document.getElementById('smart-expense-loading').style.display = 'none';
      document.getElementById('smart-expense-actions').style.display = 'flex';
      showToast('解析失敗，請確認格式');
    }
  }, 300);
}

function _parseAmount(str) {
  const neg = str.includes('-');
  const m = str.match(/[\(（]?-?[¥￥$]?\s*([\d,，]+)[\)）]?/);
  const v = m ? parseInt(m[1].replace(/[,，]/g, '')) : 0;
  return neg ? -v : v;
}

function _parseSubitemsFromLine(line) {
  line = line.replace(/[。.]+$/, '').trim();
  const subitems = [];
  const rawParts = line.split(/[、，]/);
  const parts = [];
  for (let i = 0; i < rawParts.length; i++) {
    let p = rawParts[i];
    while (i + 1 < rawParts.length) {
      const next = rawParts[i + 1].trim();
      if (next.match(/^[（(][各每]?¥\s*[\d,，]+[）)]/)) {
        p = p + next; i++;
        continue;
      }
      break;
    }
    parts.push(p);
  }
  parts.forEach(part => {
    part = part.trim().replace(/^[：:,\s]+/, '').trim().replace(/[。.]+$/, '').trim();
    if (!part) return;
    // Match （各 ¥xxx）or（¥xxx）or (¥xxx)
    const amtMatch = part.match(/[（(][各每]?¥\s*([\d,，]+)[）)]\s*$/) ||
                     part.match(/\([各每]?¥\s*([\d,，]+)\)\s*$/);
    if (amtMatch) {
      const unitAmt = parseInt(amtMatch[1].replace(/[,，]/g, ''));
      const name = part.slice(0, part.lastIndexOf(amtMatch[0])).trim();
      // Check if 各/每 → multiply by quantity (x 2, x2, ×2)
      const isEach = /[各每]/.test(amtMatch[0]);
      let qty = 1;
      if (isEach) {
        const qtyMatch = name.match(/[xX×]\s*(\d+)\s*$/);
        if (qtyMatch) qty = parseInt(qtyMatch[1]);
      }
      const amount = unitAmt * qty;
      if (name && amount > 0) subitems.push({ name, amount });
    } else if (part.length > 1) {
      subitems.push({ name: part, amount: 0, _raw: true });
    }
  });
  return subitems;
}

function _parseExpenseText(text) {
  // Pre-process: split bullet points into separate lines
  text = text.replace(/\s*[•·]\s*/g, '\n');
  const lines = text.split('\n');
  const entries = [];
  const issues = [];
  let currentDay = 0;
  let currentEntry = null;

  const tripDates = (typeof data !== 'undefined') ? (data?.settings?.tripDates || '') : '';
  const dateMatch = tripDates.match(/(\d{4})\/(\d{2})\/(\d{2})/);
  const tripStart = dateMatch
    ? new Date(parseInt(dateMatch[1]), parseInt(dateMatch[2])-1, parseInt(dateMatch[3]))
    : null;

  function dateToDayNum(year, month, day) {
    if (!tripStart) return 0;
    let y = year || tripStart.getFullYear();
    let d = new Date(y, month-1, day);
    if (!year && d < tripStart) d = new Date(y + 1, month-1, day);   // 沒寫年份的跨年行程
    const diff = Math.round((d - tripStart) / 86400000);
    return diff >= 0 ? diff + 1 : 0;
  }

  function pushEntry() {
    if (!currentEntry) return;
    // Flush any remaining continuation buffer
    if (currentEntry._contBuf) {
      const subs = _parseSubitemsFromLine(currentEntry._contBuf);
      subs.forEach(s => { if (!currentEntry.subitems.some(e => e.name === s.name)) currentEntry.subitems.push(s); });
      currentEntry._contBuf = '';
    }
    // Recalculate total from subitems if no direct amount
    if (currentEntry.subitems.length > 0 && !currentEntry._hasDirectAmount) {
      currentEntry.amount = currentEntry.subitems.reduce((s, i) => s + i.amount, 0);
    }
    // Push even if amount is 0 (user can fill in)
    entries.push(currentEntry);
    currentEntry = null;
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Date header: 2026年5月7日 or 5/7（週四）
    const dateFullMatch = line.match(/(\d{4})[年\/](\d{1,2})[月\/](\d{1,2})[日]?/);
    if (dateFullMatch) {
      pushEntry();
      const dayNum = dateToDayNum(parseInt(dateFullMatch[1]), parseInt(dateFullMatch[2]), parseInt(dateFullMatch[3]));
      currentDay = dayNum || 1;
      continue;
    }

    const dateShortMatch = line.match(/^(\d{1,2})\/(\d{1,2})/);
    if (dateShortMatch && /[週一二三四五六日]/.test(line)) {
      pushEntry();
      const dayNum = tripStart ? dateToDayNum(0, parseInt(dateShortMatch[1]), parseInt(dateShortMatch[2])) : 0;
      currentDay = dayNum || (currentDay + 1) || 1;
      continue;
    }

    // Main expense line: HH:MM 類別 — 店名： or HH：MM 購物 — 店名：
    // Support both : and ： for time
    const mainMatch = line.match(/^[•·\-\*\s]*?(\d{1,2}[：:]\d{2})\s+(.+)/);
    if (mainMatch) {
      pushEntry();
      const timeRaw = mainMatch[1].replace('：', ':');
      const rest = mainMatch[2];

      // Split on — or - to get category and store
      const dashSplit = rest.split(/\s*[—\-–]\s*/);
      const catPart  = dashSplit[0]?.trim() || '';
      const remainder = dashSplit.slice(1).join(' — ').trim();

      // Store name: before ：, items after
      const colonIdx = remainder.search(/[：:]/);
      const storeName = colonIdx >= 0 ? remainder.slice(0, colonIdx).trim() : remainder.trim();
      const itemsPart = colonIdx >= 0 ? remainder.slice(colonIdx+1).trim() : '';

      const cat = _expenseCatFromLabel(catPart) || _guessExpenseCat(catPart + ' ' + storeName);

      // Try to parse subitems from items part (same line)
      let subitems = [];
      let directAmount = 0;
      let hasDirectAmount = false;

      if (itemsPart) {
        // 不論是否有頓號分隔，都用同一套解析邏輯，
        // 這樣單一品項的「品項 x2（各¥660）」格式也能正確算出金額
        const parsed = _parseSubitemsFromLine(itemsPart);
        const hasAnyAmount = parsed.some(s => !s._raw && s.amount > 0);
        if (hasAnyAmount) {
          subitems = parsed;
          directAmount = parsed.reduce((s,i) => s + (i.amount || 0), 0);
          hasDirectAmount = true;
        } else if (parsed.length > 0) {
          subitems = [{ name: parsed.map(p => p.name).join('、'), amount: 0, _pending: true }];
        }
      }

      // Check for total: （共 ¥11,693）in rest or itemsPart
      const totalMatchRest = (itemsPart || rest).match(/[（(]共\s*[¥￥]?\s*([\d,，]+)[）)]/);
      if (totalMatchRest) {
        directAmount = parseInt(totalMatchRest[1].replace(/[,，]/g, ''));
        hasDirectAmount = true;
        // Add descriptive text before 共 as subitem
        const beforeTotal = (itemsPart || '').slice(0, (itemsPart || '').indexOf(totalMatchRest[0])).trim()
          .replace(/^[：:,\s]+/, '').trim();
        if (beforeTotal && beforeTotal.length > 1 && subitems.length === 0) {
          subitems = [{ name: beforeTotal, amount: directAmount }];
        }
      }

      currentEntry = {
        day: currentDay || 1,
        time: timeRaw,
        name: storeName || catPart,
        cat,
        amount: directAmount,
        _hasDirectAmount: hasDirectAmount,
        subitems,
      };
      continue;
    }

    // Continuation lines under current entry
    if (currentEntry) {
      // Check for total marker: （共 ¥11,693）
      const totalMatch = line.match(/[（(]共\s*[¥￥]?\s*([\d,，]+)[）)]/);
      if (totalMatch) {
        const totalAmt = parseInt(totalMatch[1].replace(/[,，]/g, ''));
        currentEntry.amount = totalAmt;
        currentEntry._hasDirectAmount = true;
        // If there's descriptive text before the total, add it as a subitem
        const beforeTotal = line.slice(0, line.indexOf(totalMatch[0])).trim()
          .replace(/^[：:,\s]+/, '').trim();
        if (beforeTotal && beforeTotal.length > 1) {
          currentEntry.subitems.push({ name: beforeTotal, amount: totalAmt });
        }
        continue;
      }

      // Check pending subitem needing amount from next line
      const lastSub = currentEntry.subitems.length > 0 ? currentEntry.subitems[currentEntry.subitems.length - 1] : null;
      if (lastSub && lastSub._pending) {
        const amtMatch = line.match(/\(¥\s*([\d,，]+)\)\s*$/) || line.match(/（¥\s*([\d,，]+)）\s*$/);
        if (amtMatch) {
          lastSub.amount = parseInt(amtMatch[1].replace(/[,，]/g, ''));
          lastSub._pending = false;
          if (!currentEntry._hasDirectAmount) currentEntry.amount = (currentEntry.subitems.reduce((s,i)=>s+i.amount,0));
          continue;
        }
      }

      // Accumulate continuation — append to buffer and parse combined
      if (!currentEntry._contBuf) currentEntry._contBuf = '';
      currentEntry._contBuf += (currentEntry._contBuf ? '' : '') + line;

      // Try to parse accumulated buffer
      const combined = currentEntry._contBuf;
      const subs = _parseSubitemsFromLine(combined);
      if (subs.length > 0) {
        // Only flush if we have complete items (last item has amount)
        const lastS = subs[subs.length - 1];
        if (!lastS._raw || combined.trim().endsWith('。') || combined.trim().endsWith('.')) {
          subs.forEach(s => { if (!currentEntry.subitems.some(e => e.name === s.name)) currentEntry.subitems.push(s); });
          if (!currentEntry._hasDirectAmount) currentEntry.amount = currentEntry.subitems.reduce((s,i)=>s+i.amount,0);
          currentEntry._contBuf = '';
        }
      }
      continue;
    }
  }

  pushEntry();

  const noDayDetected = !tripStart && entries.every(e => e.day === 1);
  return { entries, issues, _noDayDetected: noDayDetected && entries.length > 0 };
}

function _applySmartExpense(result) {
  const { entries, issues, _noDayDetected } = result;

  if (!entries || entries.length === 0) {
    document.getElementById('smart-expense-loading').style.display = 'none';
    document.getElementById('smart-expense-actions').style.display = 'flex';
    showToast('無法識別支出格式，請確認文字包含時間和金額');
    return;
  }

  if (_noDayDetected) {
    document.getElementById('smart-expense-loading').style.display = 'none';
    const listEl = document.getElementById('smart-expense-report-list');
    const dayBtns = data.days.map((d, i) => {
      const dateStr = d.banner?.date || '';
      const dateShort = dateStr.replace(/^\d{4}\//, '').replace(/（[^）]+）/, m => m) || '';
      return `<button onclick="_importExpenseToDay(${i})"
        style="padding:10px 14px;background:#1A1A1A;color:#fff;border:none;font-family:var(--mono);cursor:pointer;border-radius:0;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;align-items:center;gap:3px">
        <span style="font-size:14px;font-weight:700">Day ${i+1}</span>
        ${dateShort ? `<span style="font-size:11px;opacity:0.7">${dateShort}</span>` : ''}
      </button>`;
    }).join('');
    listEl.innerHTML = `
      <div style="font-family:var(--mono);font-size:14px;color:#1A1A1A;padding:8px 12px;background:#FFF8E1;border-left:3px solid #F5C518">
        ⚠️ 未偵測到日期，請選擇要匯入至哪一天
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">${dayBtns}</div>`;
    document.getElementById('smart-expense-report').style.display = 'block';
    document.getElementById('smart-expense-done-actions').style.display = 'none';
    document.getElementById('smart-expense-actions').style.display = 'none';
    window._pendingSmartExpense = result;
    return;
  }

  _writeExpenseEntries(entries, issues);
}

function _writeExpenseEntries(entries, issues) {
  const reports = [];
  const dayCount = {};
  let written = 0, skipped = 0;

  entries.forEach(ev => {
    const dayIdx = (ev.day || 1) - 1;
    if (dayIdx < 0 || dayIdx >= data.expenses.length) return;
    // Duplicate check: same time + same name
    const isDup = data.expenses[dayIdx].some(e =>
      e.time === (ev.time || '') && e.name === ev.name
    );
    if (isDup) { skipped++; return; }
    data.expenses[dayIdx].push({
      id: newItemId(),
      name:     ev.name,
      amount:   ev.amount,
      cat:      ev.cat,
      time:     ev.time || '',
      subitems: ev.subitems || [],
    });
    dayCount[ev.day] = (dayCount[ev.day] || 0) + 1;
    written++;
  });

  Object.keys(dayCount).sort((a,b)=>a-b).forEach(d => {
    reports.push(`✓ Day ${d} 匯入 ${dayCount[d]} 筆支出`);
  });
  reports.unshift(`✓ 共匯入 ${written} 筆支出`);
  if (skipped > 0) reports.push(`✓ ${skipped} 筆重複支出已略過`);
  if (issues?.length) issues.forEach(i => reports.push(i));

  save();
  renderExpenseList();

  document.getElementById('smart-expense-loading').style.display = 'none';
  const listEl = document.getElementById('smart-expense-report-list');
  listEl.innerHTML = reports.map(r =>
    `<div style="font-family:var(--mono);font-size:14px;color:#1A1A1A;padding:8px 12px;background:#F8F8F8;border-left:3px solid #1A1A1A">${r}</div>`
  ).join('');
  document.getElementById('smart-expense-report').style.display = 'block';
  document.getElementById('smart-expense-done-actions').style.display = 'block';
  window._pendingSmartExpense = null;
}

function _importExpenseToDay(dayIdx) {
  const result = window._pendingSmartExpense;
  if (!result) return;
  const entries = result.entries.map(e => ({ ...e, day: dayIdx + 1 }));
  _writeExpenseEntries(entries, result.issues);
}

function closeSmartExpenseDone() {
  closeModal('modal-smart-expense');
}



function addExpSubitemRow() {
  const list = document.getElementById('exp-subitems-list');
  if (!list) return;
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:flex-start;gap:8px;margin-bottom:12px';
  row.innerHTML = `
    <div style="flex:1;display:flex;flex-direction:column;gap:4px;border-bottom:1px solid #E0E0E0;padding-bottom:6px">
      <textarea placeholder="品項名稱" rows="2"
        style="width:100%;font-family:var(--mono);font-size:14px;border:none;outline:none;background:transparent;resize:none;line-height:1.5"
        oninput="_recalcExpTotal()"></textarea>
      <input placeholder="金額" type="text" inputmode="decimal"
        style="width:80px;font-family:var(--mono);font-size:14px;border:none;border-top:1px solid #F0F0F0;padding:4px 0;outline:none;background:transparent"
        oninput="_recalcExpTotal()">
    </div>
    <button onclick="this.parentElement.remove();_recalcExpTotal()"
      style="background:none;border:none;color:#CCCCCC;font-size:18px;cursor:pointer;padding:0;line-height:1;flex-shrink:0;margin-top:4px">×</button>`;
  list.appendChild(row);
  row.querySelector('textarea').focus();
}

function _recalcExpTotal() {
  const list = document.getElementById('exp-subitems-list');
  const amtEl = document.getElementById('exp-amount');
  if (!list || !amtEl) return;
  let total = 0;
  [...list.children].forEach(row => {
    const inputs = row.querySelectorAll('input');
    const amt = parseFloat(inputs[0]?.value || 0);
    if (amt > 0) total += amt;
  });
  if (total > 0) amtEl.value = total;
}

function _getExpSubitems() {
  const list = document.getElementById('exp-subitems-list');
  if (!list) return [];
  return [...list.children].map(row => {
    const ta = row.querySelector('textarea');
    const inputs = row.querySelectorAll('input');
    return {
      name: (ta?.value || inputs[0]?.value || '').trim(),
      amount: parseFloat(inputs[0]?.value || 0)
    };
  }).filter(s => s.name || s.amount > 0);
}

function _renderExpSubitemsForEdit(subitems) {
  const list = document.getElementById('exp-subitems-list');
  if (!list) return;
  list.innerHTML = '';
  (subitems || []).forEach(s => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:8px';
    row.innerHTML = `
      <div style="flex:1;display:flex;flex-direction:column;gap:4px;border-bottom:1px solid #E0E0E0;padding-bottom:6px">
        <textarea placeholder="品項名稱" rows="2"
          style="width:100%;font-family:var(--mono);font-size:14px;border:none;outline:none;background:transparent;resize:none;line-height:1.5"
          oninput="_recalcExpTotal()">${esc(s.name)}</textarea>
        <input value="${s.amount > 0 ? s.amount : ''}" placeholder="金額" type="text" inputmode="decimal"
          style="width:80px;font-family:var(--mono);font-size:14px;border:none;border-top:1px solid #F0F0F0;padding:4px 0;outline:none;text-align:left;background:transparent"
          oninput="_recalcExpTotal()">
      </div>
      <button onclick="this.parentElement.remove();_recalcExpTotal()"
        style="background:none;border:none;color:#CCCCCC;font-size:18px;cursor:pointer;padding:0;line-height:1;flex-shrink:0;align-self:flex-start;margin-top:4px">×</button>`;
    list.appendChild(row);
  });
}

function toggleExpNegative() {
  const el = document.getElementById('exp-amount');
  const btn = document.getElementById('exp-neg-btn');
  if (!el) return;
  const val = el.value.trim();
  if (val.startsWith('-')) {
    el.value = val.slice(1);
    if (btn) { btn.style.color = '#AAAAAA'; btn.style.borderColor = '#E0E0E0'; }
  } else if (val) {
    el.value = '-' + val;
    if (btn) { btn.style.color = '#E53E3E'; btn.style.borderColor = '#E53E3E'; }
  }
}

function _updateSubitem(expId, subIdx, field, value) {
  const item = (data.expenses[expenseDay] || []).find(i => i.id === expId);
  if (!item || !item.subitems) return;
  if (field === 'amount') {
    item.subitems[subIdx].amount = parseFloat(value) || 0;
    // Recalculate total
    const amtEl = document.getElementById('exp-amount');
    if (amtEl && !item._hasDirectAmount) {
      const total = item.subitems.reduce((s,i) => s + i.amount, 0);
      amtEl.value = total;
      item.amount = total;
    }
  } else {
    item.subitems[subIdx][field] = value;
  }
  item.subitems[subIdx]._raw = false;
  save();
}

function openWeatherLocationSheet() {
  const s = data.settings;
  const isGPS = s.weatherMode !== 'manual';
  document.getElementById('weather-gps-check').style.display = isGPS ? '' : 'none';
  document.getElementById('weather-city-input').value = s.weatherCity || '';
  document.getElementById('weather-city-status').textContent = '';
  document.getElementById('weather-city-results').innerHTML = '';
  document.getElementById('weather-city-confirm').style.display = 'none';
  _pendingWeatherCity = null;
  window._weatherResults = [];
  document.getElementById('modal-weather-location').classList.add('open');
}

function setWeatherGPS() {
  data.settings.weatherMode = 'gps';
  data.settings.weatherCity = '';
  data.settings.weatherLat = null;
  data.settings.weatherLon = null;
  save();
  closeModal('modal-weather-location');
  renderSettings();
  initWeather();
}

async function searchWeatherCity() {
  const q = document.getElementById('weather-city-input').value.trim();
  if (!q) return;
  const statusEl  = document.getElementById('weather-city-status');
  const resultsEl = document.getElementById('weather-city-results');
  const confirmEl = document.getElementById('weather-city-confirm');
  statusEl.textContent = '搜尋中…';
  resultsEl.innerHTML = '';
  confirmEl.style.display = 'none';
  _pendingWeatherCity = null;
  try {
    // 主要用 OpenStreetMap 地名搜尋：支援繁體中文、「國家 城市」這種寫法（例如「埃及 開羅」）
    // 失敗時才退回 Open-Meteo（只比對單一地名，不吃繁體）
    let list = [];
    try {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&limit=8&accept-language=zh-TW&addressdetails=1`;
      const res = await fetch(url);
      const arr = await res.json();
      const seen = new Set();
      arr.forEach(r => {
        const ad = r.address || {};
        const name = r.name || ad.city || ad.town || ad.village || ad.state || ad.country || r.display_name.split(',')[0];
        const lastName = s => String(s || '').split(/[;/]/).pop().trim();   // 「美国;美國」只留最後一個（繁體）
        const region = lastName(ad.state || ad.county || ad.region);
        const country = lastName(ad.country);
        const label = [name, region !== name ? region : '', country !== name ? country : ''].filter(Boolean).join('，');
        if (seen.has(label)) return;          // 同一個地點的多筆邊界資料只留一筆
        seen.add(label);
        list.push({ name, label, latitude: parseFloat(r.lat), longitude: parseFloat(r.lon) });
      });
    } catch (e) { list = []; }
    if (!list.length) {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=zh&format=json&fuzzy=true`;
      const res = await fetch(url);
      const json = await res.json();
      list = (json.results || []).map(r => ({
        name: r.name,
        label: [r.name, r.admin1, r.country].filter(Boolean).join('，'),
        latitude: r.latitude, longitude: r.longitude
      }));
    }
    if (!list.length) {
      statusEl.textContent = '找不到此地點，試試其他寫法（例如「埃及 開羅」或英文）';
      return;
    }
    statusEl.textContent = '';
    resultsEl.innerHTML = list.map((r, i) => {
      return `<div onclick="selectWeatherResult(${i})" data-idx="${i}"
        style="padding:12px 14px;border:1.5px solid #EBEBEB;margin-bottom:6px;cursor:pointer;font-family:var(--mono);font-size:14px;color:#1A1A1A;-webkit-tap-highlight-color:transparent"
        id="weather-result-${i}">${esc(r.label)}</div>`;
    }).join('');
    window._weatherResults = list;
  } catch(e) {
    statusEl.textContent = '搜尋失敗，請確認網路連線';
  }
}

function selectWeatherResult(idx) {
  const r = window._weatherResults?.[idx];
  if (!r) return;
  _pendingWeatherCity = { name: r.name, lat: r.latitude, lon: r.longitude };
  // 高亮選中
  document.querySelectorAll('[id^="weather-result-"]').forEach(el => {
    el.style.borderColor = '#EBEBEB';
    el.style.background = '';
  });
  const el = document.getElementById('weather-result-' + idx);
  if (el) { el.style.borderColor = '#F5C518'; el.style.background = '#FFFBEA'; }
  document.getElementById('weather-city-confirm').style.display = 'block';
}

function confirmWeatherCity() {
  if (!_pendingWeatherCity) return;
  data.settings.weatherMode = 'manual';
  data.settings.weatherCity = _pendingWeatherCity.name;
  data.settings.weatherLat  = _pendingWeatherCity.lat;
  data.settings.weatherLon  = _pendingWeatherCity.lon;
  save();
  closeModal('modal-weather-location');
  renderSettings();
  fetchWeather(_pendingWeatherCity.lat, _pendingWeatherCity.lon);
  _pendingWeatherCity = null;
}

function setCurrencyBtn(code, symbol, label) {
  data.settings.currency = code;
  save();
  const disp = document.getElementById('set-currency-display');
  if (disp) disp.textContent = symbol + ' ' + label;
  document.getElementById('set-currency-dropdown')?.classList.remove('open');
  renderExpenseList();
}

function setCurrencyFromSelect() {
  const sel = document.getElementById('set-currency');
  if (!sel) return;
  data.settings.currency = sel.value;
  save();
  const c = CURRENCIES.find(c => c.code === sel.value);
  const disp = document.getElementById('set-currency-display');
  if (disp && c) disp.textContent = c.symbol + ' ' + c.label;
  document.getElementById('set-currency-dropdown')?.classList.remove('open');
  renderExpenseList();
}

function openCurrencySheet(context) {
  document.getElementById('currency-sheet-context').value = context;
  const list = document.getElementById('currency-sheet-list');
  list.innerHTML = CURRENCIES.map(c =>
    `<div class="currency-option-row" onclick="selectCurrencyFromSheet('${c.code}','${c.symbol}','${c.label}')">
      <span class="currency-option-code">${c.code}</span>
      <span class="currency-option-symbol">${c.symbol}</span>
      <span class="currency-option-label">${c.label}</span>
    </div>`
  ).join('');
  document.getElementById('modal-currency-sheet').classList.add('open');
}

function selectCurrencyFromSheet(code, symbol, label) {
  const context = document.getElementById('currency-sheet-context').value;
  closeModal('modal-currency-sheet');
  if (context === 'trip') {
    // new trip sheet
    _tfCurrencyCode = code;
    const disp = document.getElementById('tf-currency-display');
    if (disp) disp.textContent = symbol + ' ' + label;
  } else {
    // settings page
    data.settings.currency = code;
    save();
    const disp = document.getElementById('set-currency-display');
    if (disp) disp.textContent = symbol + ' ' + label;
    renderExpenseList();
  }
}

function renderSettingsTags() {
  const cloud = document.getElementById('set-tags-cloud');
  if (!cloud) return;
  const tags = data.settings.tags || [];
  cloud.innerHTML = tags.map((t, i) =>
    `<span class="set-tag-chip ${t.active?'active':''}" onclick="toggleSettingsTag(${i})">${esc(t.text)}</span>`
  ).join('');
  const disp = document.getElementById('set-tags-display');
  if (disp) {
    const active = tags.filter(t => t.active).map(t => t.text);
    disp.textContent = active.length ? active.join('，') : '加入標籤';
  }
}

function openTagSheet() {
  if (!data.settings.tags) data.settings.tags = [];
  renderSettingsTags();
  document.getElementById('modal-tag-sheet').classList.add('open');
  setTimeout(() => document.getElementById('set-tag-input')?.focus(), 340);
}

function addSettingsTag() {
  const inp = document.getElementById('set-tag-input');
  const text = inp?.value.trim();
  if (!text) return;
  if (!data.settings.tags) data.settings.tags = [];
  data.settings.tags.push({ text, active: true });
  save();
  inp.value = '';
  renderSettingsTags();
}

function toggleSettingsTag(idx) {
  if (!data.settings.tags) return;
  data.settings.tags[idx].active = !data.settings.tags[idx].active;
  save();
  renderSettingsTags();
}

// Close currency dropdown on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.set-field-select')) {
    document.getElementById('set-currency-dropdown')?.classList.remove('open');
  }
});

function fmtTripDates(el) {
  const digits = el.value.replace(/\D/g, '').slice(0, 12);
  const len = digits.length;
  if (len === 0) { el.value = ''; return; }

  const y = digits.slice(0, 4);
  const mo = digits.slice(4, 6);
  const d1 = digits.slice(6, 8);
  const mo2 = digits.slice(8, 10);
  const d2 = digits.slice(10, 12);

  if (len === 5 && parseInt(digits[4]) > 1) {
    el.value = y + '/0' + digits[4] + '/'; return;
  }
  if (len === 7 && parseInt(digits[6]) > 3) {
    el.value = y + '/' + mo + '/0' + digits[6] + '–'; return;
  }
  if (len === 9 && parseInt(digits[8]) > 1) {
    el.value = y + '/' + mo + '/' + d1 + '–0' + digits[8] + '/'; return;
  }
  if (len === 11 && parseInt(digits[10]) > 3) {
    el.value = y + '/' + mo + '/' + d1 + '–' + mo2 + '/0' + digits[10]; return;
  }

  let result = '';
  if (len <= 4)       result = y;
  else if (len <= 6)  result = y + '/' + mo;
  else if (len <= 8)  result = y + '/' + mo + '/' + d1;
  else if (len <= 10) result = y + '/' + mo + '/' + d1 + '–' + mo2;
  else                result = y + '/' + mo + '/' + d1 + '–' + mo2 + '/' + d2;
  el.value = result;
}

function saveSettings() {
  if (!data) return;
  const oldDates = data.settings.tripDates || '';
  data.settings.tripName  = document.getElementById('set-trip-name')?.value.trim() || '';
  data.settings.tripDates = document.getElementById('set-trip-dates')?.value.trim() || '';

  // Sync back to meta
  const trip = meta.trips.find(t => t.id === currentTripId);
  if (trip) {
    trip.name = data.settings.tripName;
    const sub = document.getElementById('set-trip-sub')?.value.trim() || '';
    if (sub) trip.sub = sub; else delete trip.sub;
  }
  saveMeta();

  // Sync days if dates changed
  if (data.settings.tripDates && data.settings.tripDates !== oldDates) {
    syncDaysToDateRange(data.settings.tripDates);
  }

  save();
  renderBanner();
  renderDayTabs();
}

function syncDaysToDateRange(tripDates) {
  const { startDate, endDate, days: newCount } = _parseTripSheetDates(tripDates);
  if (!startDate || newCount < 1) return;

  const startD = new Date(startDate.replace(/\//g, '-'));

  // Build map of existing days by their banner date (YYYY/MM/DD)
  const existingByDate = {};
  data.days.forEach(day => {
    const raw = day.banner?.date || '';
    // Extract YYYY/MM/DD from banner date like "2026/05/01（五）"
    const m = raw.match(/(\d{4}\/\d{2}\/\d{2})/);
    if (m) existingByDate[m[1]] = day;
  });

  // Build new days array
  const newDays = [];
  const newExpenses = [];
  for (let i = 0; i < newCount; i++) {
    const d = new Date(startD);
    d.setDate(d.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const wd = ['日','一','二','三','四','五','六'][d.getDay()];
    const dateKey = `${yyyy}/${mm}/${dd}`;
    const dateStr = `${dateKey}（${wd}）`;

    if (existingByDate[dateKey]) {
      // Reuse existing day, update banner date
      const day = existingByDate[dateKey];
      day.banner.date = dateStr;
      newDays.push(day);
    } else {
      // New blank day
      newDays.push({ banner: { date: dateStr, subtitle: '', photos: [] }, events: [] });
    }

    // Preserve expense for this day if it existed
    const oldIdx = data.days.findIndex(day => {
      const m = (day.banner?.date || '').match(/(\d{4}\/\d{2}\/\d{2})/);
      return m && m[1] === dateKey;
    });
    newExpenses.push(oldIdx >= 0 ? (data.expenses[oldIdx] || []) : []);
  }

  data.days = newDays;
  data.expenses = newExpenses;
  currentDay = Math.min(currentDay, newDays.length - 1);
}

function setCurrency(code) {
  data.settings.currency = code;
  save();
  renderSettings();
  renderExpenseList();
}

function setTheme(mode) {
  data.settings.theme = mode;
  save();
  applyTheme(mode);
  renderSettings();
}

function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
}

function getCurrencySymbol() {
  const c = CURRENCIES.find(c => c.code === (data.settings?.currency || 'TWD'));
  return c ? c.symbol : 'NT$';
}

/* ═══════════════════════════════════════
   備份與還原：一個 .zip ＝ data.json（所有行程資料）＋ photos/<id>.<副檔名>（本機照片）
   照片本身已壓縮過，zip 內直接「不壓縮」存放，所以自己打包就好，不用外部套件、離線也能用。
   舊的 .json 備份檔仍然可以匯入。
═══════════════════════════════════════ */
const BACKUP_LAST_KEY = 'travel_last_backup';
const BK_CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function bkCrc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = BK_CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
// files: [{ name, data: Uint8Array | Blob, crc?, size? }] → zip Blob（store、不壓縮）
// data 是 Blob 時要先給 crc 和 size，這樣照片不用全部讀進記憶體（照片多時手機會記憶體不足而閃退）
function bkZip(files) {
  const enc = new TextEncoder();
  const parts = [], central = [];
  let offset = 0;
  // zip 用 DOS 格式記錄檔案時間；沒填的話「檔案」App 會顯示成 1979 年
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const f of files) {
    const name = enc.encode(f.name), crc = f.crc ?? bkCrc32(f.data), size = f.size ?? f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
    lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true);
    lh.setUint16(26, name.length, true);
    parts.push(lh.buffer, name, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
    ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true);
    ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
    central.push(ch.buffer, name);
    offset += 30 + name.length + size;
  }
  const cdSize = central.reduce((n, p) => n + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}
// 不把整個 zip 讀進記憶體：只讀檔尾的目錄，照片之後一張一張從檔案切出來（匯入照片很多時才不會閃退）
async function bkZipIndex(file) {
  const tailLen = Math.min(file.size, 65557);
  const tail = new DataView(await file.slice(file.size - tailLen).arrayBuffer());
  let eocd = -1;
  for (let i = tailLen - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('不是有效的備份檔');
  const count = tail.getUint16(eocd + 10, true);
  const cdSize = tail.getUint32(eocd + 12, true), cdOff = tail.getUint32(eocd + 16, true);
  const v = new DataView(await file.slice(cdOff, cdOff + cdSize).arrayBuffer());
  const dec = new TextDecoder();
  const out = {};
  let p = 0;
  for (let i = 0; i < count; i++) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error('備份檔已損毀');
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true);
    const nlen = v.getUint16(p + 28, true), xlen = v.getUint16(p + 30, true), clen = v.getUint16(p + 32, true);
    const lho = v.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(v.buffer, p + 46, nlen));
    p += 46 + nlen + xlen + clen;
    if (!name.endsWith('/')) out[name] = { method, csize, lho };
  }
  return out;
}
// 取出 zip 裡的一個檔案成 Blob（支援不壓縮和 deflate）
async function bkZipEntryBlob(file, ent, type) {
  const lh = new DataView(await file.slice(ent.lho, ent.lho + 30).arrayBuffer());
  const start = ent.lho + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
  const raw = file.slice(start, start + ent.csize);
  if (ent.method === 0) return raw.slice(0, raw.size, type || '');
  if (ent.method === 8) {
    const b = await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
    return new Blob([b], { type: type || '' });
  }
  throw new Error('不支援的壓縮格式');
}

const _EXT_BY_MIME = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/heic': 'heic', 'image/heif': 'heif' };
const _MIME_BY_EXT = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic', heif: 'image/heif' };

function updateBackupHint() {
  const el = document.getElementById('last-backup-hint');
  if (!el) return;
  const t = Number(localStorage.getItem(BACKUP_LAST_KEY));
  if (!t) { el.textContent = '尚未備份'; return; }
  const d = new Date(t);
  el.textContent = `上次 ${d.getMonth() + 1}/${d.getDate()}`;
}

let _backupBusy = false;
async function exportBackup(skipCompressCheck) {
  if (_backupBusy || _compressingPhotos || _migratingPhotos) return;
  // 手機裡還有超過大小上限的照片：先問要不要壓縮，壓完自動接著匯出
  if (skipCompressCheck !== true) {
    try {
      const need = await _photosNeedingCompress();
      if (need.todo.length) {
        showConfirm('先壓縮照片再匯出？',
          `有 ${need.todo.length} 張照片尺寸或大小超過規定（「照片」頁最長邊 1200px、其他地方 800px；共 ${_fmtMB(need.bytes)}）。壓縮後備份檔會小很多，匯出也比較不會當掉。壓縮無法還原成原圖；壓縮期間請保持螢幕亮著，完成後會自動匯出。`,
          async () => {
            let r;
            try { r = await _compressPhotos(need); }
            catch (e) { showToast('壓縮失敗：' + e.message); return; }
            if (r.stopped) { showToast('已停止，沒有匯出（已壓縮的照片會保留）'); return; }
            exportBackup(true);
          }, null, '壓縮並匯出');
        return;
      }
    } catch (e) { console.log('檢查照片大小失敗', e); }
  }
  _backupBusy = true;
  try {
    showToast('打包中…');
    const allTrips = {};
    (meta.trips || []).forEach(trip => {
      try {
        const raw = localStorage.getItem(TRIP_PREFIX + trip.id);
        if (raw) allTrips[trip.id] = JSON.parse(raw);
      } catch (e) {}
    });
    const json = JSON.stringify({ _version: 2, meta: meta, trips: allTrips, currentTripId: currentTripId }, null, 2);
    const files = [{ name: 'data.json', data: new TextEncoder().encode(json) }];
    const ids = [...new Set((json.match(/idb:[A-Za-z0-9_-]+/g) || []).map(s => s.slice(4)))];
    let missing = 0;
    let n = 0;
    progressBegin(`打包照片 0/${ids.length}…`);
    for (const id of ids) {
      progressShow(`打包照片 ${++n}/${ids.length}…`);
      progressCheck();
      const blob = await photoGet(id).catch(() => null);
      if (!blob) { missing++; continue; }
      // 一次只把一張照片讀進記憶體算 CRC，之後只留 Blob 參照，不把整包 zip 複製進記憶體
      const crc = bkCrc32(new Uint8Array(await blob.arrayBuffer()));
      files.push({ name: `photos/${id}.${_EXT_BY_MIME[blob.type] || 'bin'}`, data: blob, crc, size: blob.size });
    }
    progressEnd();
    // 檔名固定不帶日期：存到「檔案」時直接覆蓋舊的，永遠只留最新一份；想留多份再自己改名
    const fileName = '旅遊誌備份.zip';
    const zip = bkZip(files);
    const file = new File([zip], fileName, { type: 'application/zip' });
    const done = () => {
      localStorage.setItem(BACKUP_LAST_KEY, String(Date.now()));
      updateBackupHint();
      showToast(missing ? `已匯出備份（有 ${missing} 張照片在手機上找不到）` : `已匯出備份（${ids.length - missing} 張照片）`);
    };
    const download = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(zip); a.download = fileName;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      done();
    };
    // iPhone 上用系統分享選單，才能「儲存到檔案」/ AirDrop；不支援分享檔案的瀏覽器就直接下載
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: fileName });
        done();
      } catch (e) {
        if (e.name === 'AbortError') return;
        if (e.name === 'NotAllowedError') {
          // 打包太久，系統認為已經不是「剛按下去」的操作，需要再點一次才能開啟分享選單
          showConfirm('備份已打包完成', '再按一次「儲存」即可選擇存放位置。',
            async () => {
              try { await navigator.share({ files: [file], title: fileName }); done(); }
              catch (e2) { if (e2.name !== 'AbortError') showToast('匯出失敗：' + e2.message); }
            }, null, '儲存');
          return;
        }
        throw e;
      }
    } else {
      download();
    }
  } catch (e) {
    console.log('匯出失敗', e);
    showToast(e.message === STOP_MSG ? '已停止匯出' : '匯出失敗：' + e.message);
  } finally {
    progressEnd();
    showUploadStatus('');
    _backupBusy = false;
  }
}

async function importBackup(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  let imported, photos = {}, zipIndex = null;
  try {
    const head = new Uint8Array(await file.slice(0, 2).arrayBuffer());
    if (head[0] === 0x50 && head[1] === 0x4B) {            // "PK" ＝ zip
      zipIndex = await bkZipIndex(file);
      if (!zipIndex['data.json']) throw new Error('不是有效的備份檔');
      imported = JSON.parse(await (await bkZipEntryBlob(file, zipIndex['data.json'])).text());
      for (const [name, ent] of Object.entries(zipIndex)) {
        const m = name.match(/^photos\/([A-Za-z0-9_-]+)\.([A-Za-z0-9]+)$/);
        if (m) photos[m[1]] = { ent, type: _MIME_BY_EXT[m[2].toLowerCase()] || 'application/octet-stream' };
      }
    } else {
      imported = JSON.parse(await file.text());   // 舊的 .json 備份
    }
  } catch (err) {
    console.log('讀取備份失敗', err);
    showToast('檔案格式錯誤');
    return;
  }

  // v2 format: has meta + trips
  if (imported._version === 2 && imported.meta) {
    const photoCount = Object.keys(photos).length;
    // 覆蓋之前先核對：資料裡用到的照片，備份檔或手機上有沒有；對不上就先講清楚，不要蓋掉才發現
    const refIds = [...new Set((JSON.stringify(imported).match(/idb:[A-Za-z0-9_-]+/g) || []).map(s => s.slice(4)))];
    const lacking = [];
    for (const id of refIds) {
      if (photos[id]) continue;
      if (!(await photoGet(id).catch(() => null))) lacking.push(id);
    }
    const warn = lacking.length
      ? `\n\n⚠️ 資料裡用到 ${refIds.length} 張照片，但備份檔裡有 ${photoCount} 張，其中 ${lacking.length} 張在備份檔和這支手機上都找不到，匯入後這些會顯示不出來。如果手上有更完整的備份，建議改用那一份。`
      : '';
    console.log('匯入核對', { 資料用到: refIds.length, 備份檔照片: photoCount, 找不到: lacking });
    showConfirm('匯入資料', `將匯入 ${(imported.meta.trips||[]).length} 筆行程${photoCount ? `、${photoCount} 張照片` : ''}，現有資料將被覆蓋，確定繼續？` + warn, async () => {
      try {
        showToast('匯入中…');
        // 先把照片寫進手機，再換資料，中途失敗也不會變成「資料指向不存在的照片」
        let n = 0;
        const total = Object.keys(photos).length;
        progressBegin(`匯入照片 0/${total}…`);
        for (const [id, ph] of Object.entries(photos)) {
          progressShow(`匯入照片 ${++n}/${total}…`);
          progressCheck();
          // 一次只處理一張；並且真的複製成獨立的資料再存，不要只存「指向所選備份檔」的參照
          const slice = await bkZipEntryBlob(file, ph.ent, ph.type);
          const blob = new Blob([await slice.arrayBuffer()], { type: ph.type });
          if (ph.ent.method === 0 && blob.size !== ph.ent.csize) throw new Error('照片讀取不完整，備份檔可能已損毀');
          await photoPut(id, blob);
        }
        progressEnd();
        meta = imported.meta;
        if (!meta.trips) meta.trips = [];
        saveMeta();
        Object.entries(imported.trips || {}).forEach(([id, tripData]) => {
          localStorage.setItem(TRIP_PREFIX + id, JSON.stringify(tripData));
        });
        const firstId = imported.currentTripId || meta.trips[0]?.id;
        if (firstId) loadTrip(firstId);
        await preloadPhotos(JSON.stringify(meta) + JSON.stringify(data || {}));
        if (firstId) {
          renderItinerary();
          renderExpense();
          renderSettings();
        }
        switchTab('home');
        showToast('匯入成功');
        // 匯入後逐張檢查照片真的讀得出來；有問題就明確告知，不要等到翻行程才發現
        showUploadStatus('檢查照片…');
        const health = await checkPhotoHealth(true);
        showUploadStatus('');
        reportBadPhotos(health);
      } catch (err) {
        console.log('匯入失敗', err);
        showToast(err.message === STOP_MSG ? '已停止匯入，原有資料沒有變動' : '匯入失敗：' + err.message);
      } finally {
        progressEnd();
        showUploadStatus('');
      }
    }, null, '覆蓋匯入');
    return;
  }

  // v1 legacy format: single trip (has days)
  if (imported.days) {
    showConfirm('匯入資料', '現有資料將被覆蓋，確定繼續？', () => {
      data = imported;
      if (!data.settings) data.settings = { tripName: '', budget: 0, currency: 'TWD', theme: 'light' };
      data.days.forEach(d => {
        if (!d.banner) d.banner = { date: '', subtitle: '', photos: [] };
        if (!d.banner.photos) d.banner.photos = [];
        d.banner.photos = d.banner.photos.filter(p => p && !p.startsWith('blob-key:'));
      });
      save();
      renderItinerary();
      renderExpense();
      renderSettings();
      showToast('匯入成功');
    }, null, '覆蓋匯入');
    return;
  }

  showToast('檔案格式錯誤');
}

function exportItinerary() {
  if (!data || !Array.isArray(data.days) || data.days.length === 0) {
    showToast('沒有行程資料');
    return;
  }
  const WEEKDAYS = ['日','一','二','三','四','五','六'];
  const lines = [];
  data.days.forEach((day, idx) => {
    const d = parseBannerDate(day.banner?.date);
    const dateStr = d
      ? `${d.getMonth()+1}/${d.getDate()} (週${WEEKDAYS[d.getDay()]})`
      : `Day ${idx + 1}`;
    const subtitle = (day.banner?.subtitle || '').trim();
    lines.push(subtitle ? `${dateStr} ${subtitle}` : dateStr);
    lines.push('');
    const events = [...(day.events || [])].sort((a, b) =>
      (a.time || '').localeCompare(b.time || '')
    );
    events.forEach(ev => {
      const time = ev.time || '';
      const title = (ev.title || '').trim();
      const note = (ev.note || '').trim();
      if (time) {
        lines.push(`* ${time} ${title}`);
      } else {
        lines.push(`* ${title}`);
      }
      if (note) {
        lines.push(`   * ${note}`);
      }
    });
    if (idx < data.days.length - 1) lines.push('');
  });
  const text = lines.join('\n');
  const ta = document.getElementById('export-itinerary-text');
  if (ta) ta.textContent = text;
  document.getElementById('screen-export-itinerary').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function selectExportText() {
  const el = document.getElementById('export-itinerary-text');
  if (!el) return;
  const text = el.textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('已複製到剪貼簿');
    }).catch(() => {
      _fallbackCopy(el, text);
    });
  } else {
    _fallbackCopy(el, text);
  }
}

function _fallbackCopy(el, text) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  try {
    document.execCommand('copy');
    showToast('已複製到剪貼簿');
  } catch(e) {
    showToast('請長按手動複製');
  }
}


function clearAllData() {
  showConfirm('清除此行程資料', '此行程所有行程、帳單、資訊將永久刪除。', () => {
    if (!currentTripId) return;
    data = freshTripData();
    const trip = meta.trips.find(t => t.id === currentTripId);
    if (trip) { data.settings.tripName = trip.name; data.settings.currency = trip.currency || 'TWD'; }
    currentDay  = 0;
    expenseDay  = 0;
    save();
    renderItinerary();
    renderExpense();
    renderSettings();
    switchTab('itinerary');
    showToast('已清除所有資料');
  });
}


/* ─── Itinerary Swipe Gesture ─── */
(function() {
  let startX = 0, startY = 0, isDragging = false;
  const THRESHOLD = 50;   // px 最小滑動距離
  const ANGLE = 35;       // 允許的角度偏差

  function onTouchStart(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isDragging = true;
  }

  function onTouchEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    // 確認是水平滑動（角度夠小）
    if (Math.abs(dx) < THRESHOLD) return;
    if (Math.abs(dy) / Math.abs(dx) > Math.tan(ANGLE * Math.PI / 180)) return;

    // 循環：左滑→下一天，右滑→上一天，頭尾相連
    if (Math.abs(dx) >= THRESHOLD) {
      switchDay((currentDay + (dx < 0 ? 1 : -1) + data.days.length) % data.days.length);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('screen-itinerary');
    if (!el) return;
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
  });
})();

/* ─── Info Sub-Screen Swipe Gesture ─── */
(function() {
  // 左右滑的順序永遠跟著「旅遊資訊」清單實際顯示的順序走（DOM 順序 + 目前可見的項目），
  // 不再另外寫死一份順序，避免跟清單本身的排序兜不起來。地圖跟記帳有自己的手勢，不參與滑動。
  const SWIPE_EXCLUDE = new Set(['expense', 'map', 'guide']);
  function _allInfoSubIds() {
    return [...document.querySelectorAll('.info-list-item')]
      .map(btn => btn.id.replace(/^info-btn-/, ''))
      .filter(id => id && !SWIPE_EXCLUDE.has(id));
  }
  function _visibleInfoSubOrder() {
    return [...document.querySelectorAll('.info-list-item')]
      .filter(btn => btn.style.display !== 'none')
      .map(btn => btn.id.replace(/^info-btn-/, ''))
      .filter(id => id && !SWIPE_EXCLUDE.has(id));
  }

  let _currentInfoSub = null;
  let _startX = 0, _startY = 0;
  const THRESHOLD = 50;
  const ANGLE = 35;

  // 記錄目前開啟的 sub
  const _origOpenInfoSub = openInfoSub;
  window.openInfoSub = function(name) {
    _currentInfoSub = name;
    _origOpenInfoSub(name);
  };

  function swipeInfoSub(dir) {
    if (!_currentInfoSub || _currentInfoSub === 'map') return; // map: no swipe
    const order = _visibleInfoSubOrder();
    const idx = order.indexOf(_currentInfoSub);
    if (idx === -1) return;
    const nextIdx = (idx + dir + order.length) % order.length; // wrapping, map/expense excluded
    const nextName = order[nextIdx];
    document.getElementById('screen-info-' + _currentInfoSub)?.classList.remove('active');
    _currentInfoSub = nextName;
    _origOpenInfoSub(nextName);
  }

  function onTouchStart(e) {
    _startX = e.touches[0].clientX;
    _startY = e.touches[0].clientY;
  }

  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - _startX;
    const dy = e.changedTouches[0].clientY - _startY;
    if (Math.abs(dx) < THRESHOLD) return;
    if (Math.abs(dy) / Math.abs(dx) > Math.tan(ANGLE * Math.PI / 180)) return;
    swipeInfoSub(dx < 0 ? 1 : -1);
  }

  // 對所有 sub-screen 加 swipe（不論目前是否顯示在清單中，之後被打開都可以滑）
  document.addEventListener('DOMContentLoaded', () => {
    _allInfoSubIds().forEach(name => {
      const el = document.getElementById('screen-info-' + name);
      if (!el) return;
      el.addEventListener('touchstart', onTouchStart, { passive: true });
      el.addEventListener('touchend', onTouchEnd, { passive: true });
    });
  });
})();


/* ─── Weather Fetch ─── */
const WMO_DESC = {
    0:'Sunny', 1:'Clear', 2:'Partly Cloudy', 3:'Overcast',
    45:'Foggy', 48:'Icy Fog',
    51:'Light Drizzle', 53:'Drizzle', 55:'Heavy Drizzle',
    61:'Light Rain', 63:'Rainy', 65:'Heavy Rain',
    71:'Light Snow', 73:'Snowy', 75:'Heavy Snow', 77:'Snow',
    80:'Showers', 81:'Rainy', 82:'Heavy Showers',
    85:'Snow Showers', 86:'Heavy Snow',
    95:'Stormy', 96:'Thunder', 99:'Hail Storm',
  };

  function getWeatherDesc(code) {
    return WMO_DESC[code] || 'Cloudy';
  }

let _liveTemp = '';  // 即時溫度快取

  // 把溫度顯示到 DOM
function applyWeatherToDOM() {
  const iconEl = document.getElementById('banner-weather-icon');
  const storedKey = data.days[currentDay]?.weatherKey;
  if (iconEl) iconEl.innerHTML = getWeatherSvg(storedKey || _liveWeatherKey);
  const tempEl = document.getElementById('banner-weather-temp');
  if (!tempEl) return;

  // 1. 優先：已永久儲存的溫度
  const stored = data.days[currentDay]?.weather;
  if (stored) { tempEl.textContent = stored; return; }

  // 2. 今天即時溫度
  const todayIdx = _todayDayIndex();
  if (currentDay === todayIdx && _liveTemp) {
    tempEl.textContent = _liveTemp; return;
  }

  // 3. 未來7天預報 — 先用自己的日期，沒有就從第一個有日期的天推算
  let dayDate = parseBannerDate(data.days[currentDay]?.banner?.date);
  if (!dayDate) {
    for (let i = 0; i < data.days.length; i++) {
      const anchor = parseBannerDate(data.days[i]?.banner?.date);
      if (anchor) {
        dayDate = new Date(anchor);
        dayDate.setDate(dayDate.getDate() + (currentDay - i));
        break;
      }
    }
  }
  if (dayDate) {
    const key = _dateKey(dayDate);
    if (_forecastCache[key]) { tempEl.textContent = _forecastCache[key]; return; }
  }

  // 4. Fallback：顯示今天即時溫度
  if (_liveTemp) { tempEl.textContent = _liveTemp; return; }
  tempEl.textContent = '';
}

  // 找今天對應的行程 index
function _todayDayIndex() {
    const today = new Date();
    today.setHours(0,0,0,0);
    for (let i = 0; i < data.days.length; i++) {
      const d = parseBannerDate(data.days[i].banner.date);
      if (d) {
        d.setHours(0,0,0,0);
        if (d.getTime() === today.getTime()) return i;
      }
    }
    return -1;
  }

const WEATHER_PATHS = {
  sunny_day: 'M440-760v-160h80v160h-80Zm266 110-55-55 112-115 56 57-113 113Zm54 210v-80h160v80H760ZM440-40v-160h80v160h-80ZM254-652 140-763l57-56 113 113-56 54Zm508 512L651-255l54-54 114 110-57 59ZM40-440v-80h160v80H40Zm157 300-56-57 112-112 29 27 29 28-114 114Zm113-170q-70-70-70-170t70-170q70-70 170-70t170 70q70 70 70 170t-70 170q-70 70-170 70t-170-70Zm283-57q47-47 47-113t-47-113q-47-47-113-47t-113 47q-47 47-47 113t47 113q47 47 113 47t113-47ZM480-480Z',
  sunny_night: 'M484-80q-84 0-157.5-32t-128-86.5Q144-253 112-326.5T80-484q0-146 93-257.5T410-880q-18 99 11 193.5T521-521q71 71 165.5 100T880-410q-26 144-138 237T484-80Zm0-80q88 0 163-44t118-121q-86-8-163-43.5T464-465q-61-61-97-138t-43-163q-77 43-120.5 118.5T160-484q0 135 94.5 229.5T484-160Zm-20-305Z',
  cloudy_day: 'M440-760v-160h80v160h-80Zm266 110-56-56 113-114 56 57-113 113Zm54 210v-80h160v80H760Zm3 299L650-254l56-56 114 112-57 57ZM254-650 141-763l57-57 112 114-56 56Zm-14 450h180q25 0 42.5-17.5T480-260q0-25-17-42.5T421-320h-51l-20-48q-14-33-44-52.5T240-440q-50 0-85 35t-35 85q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T40-320q0-83 58.5-141.5T240-520q60 0 109.5 32.5T423-400q58 0 97.5 43T560-254q-2 57-42.5 95.5T420-120H240Zm320-134q-5-20-10-39t-10-39q45-19 72.5-59t27.5-89q0-66-47-113t-113-47q-60 0-105 39t-53 99q-20-5-41-9t-41-9q14-88 82.5-144T480-720q100 0 170 70t70 170q0 77-44 138.5T560-254Zm-79-226Z',
  cloudy_night: 'M504-465Zm20 385H420l20-12.5q20-12.5 43.5-28t43.5-28l20-12.5q81-6 149.5-49T805-325q-86-8-163-43.5T504-465q-61-61-97-138t-43-163q-77 43-120.5 118.5T200-484v12l-12 5.5q-12 5.5-26.5 11.5T135-443.5l-12 5.5q-2-11-2.5-23t-.5-23q0-146 93-257.5T450-880q-18 99 11 193.5T561-521q71 71 165.5 100T920-410q-26 144-138 237T524-80Zm-284-80h180q25 0 42.5-17.5T480-220q0-25-17-42.5T422-280h-52l-20-48q-14-33-44-52.5T240-400q-50 0-85 34.5T120-280q0 50 35 85t85 35Zm0 80q-83 0-141.5-58.5T40-280q0-83 58.5-141.5T240-480q60 0 109.5 32.5T423-360q57 2 97 42.5t40 97.5q0 58-41 99t-99 41H240Z',
  drizzle: 'M558-84q-15 8-30.5 2.5T504-102l-60-120q-8-15-2.5-30.5T462-276q15-8 30.5-2.5T516-258l60 120q8 15 2.5 30.5T558-84Zm240 0q-15 8-30.5 2.5T744-102l-60-120q-8-15-2.5-30.5T702-276q15-8 30.5-2.5T756-258l60 120q8 15 2.5 30.5T798-84Zm-480 0q-15 8-30.5 2.5T264-102l-60-120q-8-15-2.5-30.5T222-276q15-8 30.5-2.5T276-258l60 120q8 15 2.5 30.5T318-84Zm-18-236q-91 0-155.5-64.5T80-540q0-83 55-145t136-73q32-57 87.5-89.5T480-880q90 0 156.5 57.5T717-679q69 6 116 57t47 122q0 75-52.5 127.5T700-320H300Zm0-80h400q42 0 71-29t29-71q0-42-29-71t-71-29h-60v-40q0-66-47-113t-113-47q-48 0-87.5 26T333-704l-10 24h-25q-57 2-97.5 42.5T160-540q0 58 41 99t99 41Zm180-200Z',
  heavy_rain: 'M338-204q-15 8-30.5 2.5T284-222L44-702q-8-15-2.5-30.5T62-756q15-8 30.5-2.5T116-738l240 480q8 15 2.5 30.5T338-204Zm187 0q-15 8-30.5 2.5T471-222L231-702q-8-15-2.5-30.5T249-756q15-8 30-2.5t23 20.5l241 480q8 15 2.5 30.5T525-204Zm187-1q-15 8-30.5 3T658-222L418-702q-8-15-2.5-30.5T436-756q15-8 30-2.5t23 20.5l241 480q8 15 2.5 30T712-205Zm155.5 3.5Q852-207 844-222L604-702q-8-15-2.5-30.5T622-756q15-8 30.5-2.5T676-738l240 480q8 15 2.5 30.5T898-204q-15 8-30.5 2.5Z',
  showers: 'M198-484q-15 8-30.5 2.5T144-502L44-702q-8-15-2.5-30.5T62-756q15-8 30.5-2.5T116-738l100 200q8 15 2.5 30.5T198-484Zm140 280q-15 8-30.5 2.5T284-222l-80-160q-8-15-2.5-30.5T222-436q15-8 30.5-2.5T276-418l80 160q8 15 2.5 30.5T338-204Zm82-200q-15 8-30.5 2.5T366-422L226-702q-8-15-2.5-30.5T244-756q15-8 30.5-2.5T298-738l140 280q8 15 2.5 30.5T420-404Zm86-200q-15 8-30.5 2.5T452-622l-39-80q-8-15-2.5-30.5T431-756q15-8 30-2.5t23 20.5l40 80q8 15 2.5 30.5T506-604Zm-6.5 402q-15.5-5-23.5-20l-40-80q-8-15-2.5-30.5T454-356q15-8 30.5-2.5T508-338l40 80q8 15 2.5 30T530-205q-15 8-30.5 3Zm216.5-3q-15 8-30.5 3T662-222L522-502q-8-15-2.5-30.5T540-556q15-8 30.5-2.5T594-538l140 280q8 15 2.5 30T716-205Zm62-239q-15 8-30.5 2.5T724-462L604-702q-8-15-2.5-30.5T622-756q15-8 30.5-2.5T676-738l120 240q8 15 2.5 30.5T778-444Zm120 240q-15 8-30.5 2.5T844-222l-60-120q-8-15-2.5-30.5T802-396q15-8 30.5-2.5T856-378l60 120q8 15 2.5 30.5T898-204Z',
  snow: 'M440-80v-166L310-118l-56-56 186-186v-80h-80L174-254l-56-56 128-130H80v-80h166L118-650l56-56 186 186h80v-80L254-786l56-56 130 128v-166h80v166l130-128 56 56-186 186v80h80l186-186 56 56-128 130h166v80H714l128 130-56 56-186-186h-80v80l186 186-56 56-130-128v166h-80Z',
  thunderstorm: 'm300-40 36-100h-76l50-140h100l-43 100h83L340-40h-40Zm270-40 28-80h-78l43-120h100l-35 80h82L610-80h-40ZM300-320q-91 0-155.5-64.5T80-540q0-83 55-145t136-73q32-57 87.5-89.5T480-880q90 0 156.5 57.5T717-679q69 6 116 57t47 122q0 75-52.5 127.5T700-320H300Zm0-80h400q42 0 71-29t29-71q0-42-29-71t-71-29h-60v-40q0-66-47-113t-113-47q-48 0-87.5 26T333-704l-10 24h-25q-57 2-97.5 42.5T160-540q0 58 41 99t99 41Zm180-200Z',
  windy: 'M460-160q-50 0-85-35t-35-85h80q0 17 11.5 28.5T460-240q17 0 28.5-11.5T500-280q0-17-11.5-28.5T460-320H80v-80h380q50 0 85 35t35 85q0 50-35 85t-85 35ZM80-560v-80h540q26 0 43-17t17-43q0-26-17-43t-43-17q-26 0-43 17t-17 43h-80q0-59 40.5-99.5T620-840q59 0 99.5 40.5T760-700q0 59-40.5 99.5T620-560H80Zm660 320v-80q26 0 43-17t17-43q0-26-17-43t-43-17H80v-80h660q59 0 99.5 40.5T880-380q0 59-40.5 99.5T740-240Z',
};

function getWeatherSvg(key) {
  const d = WEATHER_PATHS[key] || WEATHER_PATHS.sunny_day;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="#F5C518" style="width:100%;height:100%"><path d="${d}"/></svg>`;
}

function getWeatherIconKey(code, wind, isDay) {
  if (wind >= 40) return 'windy';
  if (code === 0)                       return isDay ? 'sunny_day' : 'sunny_night';
  if (code <= 3)                        return isDay ? 'cloudy_day' : 'cloudy_night';
  if (code <= 49)                       return isDay ? 'cloudy_day' : 'cloudy_night';
  if (code <= 67)                       return code <= 57 ? 'drizzle' : 'heavy_rain';
  if (code <= 77)                       return 'snow';
  if (code <= 82)                       return 'showers';
  if (code >= 95)                       return 'thunderstorm';
  return isDay ? 'sunny_day' : 'sunny_night';
}

let _forecastCache = {};
let _liveWeatherKey = 'sunny_day'; // default

function _dateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function fetchWeather(lat, lon) {
    try {
      // 一次抓：即時 + 未來7天日最高溫
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weathercode,windspeed_10m&daily=temperature_2m_max,weathercode&temperature_unit=celsius&timezone=auto&forecast_days=7`;
      const res = await fetch(url);
      const json = await res.json();

      // 即時溫度
      const temp = Math.round(json.current.temperature_2m);
      _liveTemp = temp + '°';
      // Weather icon
      const wcode = json.current.weathercode || 0;
      const wind  = json.current.windspeed_10m || 0;
      const hour  = new Date().getHours();
      const isDay = hour >= 7 && hour < 19;
      _liveWeatherKey = getWeatherIconKey(wcode, wind, isDay);

      // 存進今天對應的行程天（永久），非行程日期就只存 _liveTemp 不寫 data
      const todayIdx = _todayDayIndex();
      if (todayIdx !== -1) {
        if (!data.days[todayIdx].weather) {
          data.days[todayIdx].weather = _liveTemp;
          data.days[todayIdx].weatherKey = _liveWeatherKey;
          save();
        }
      }

      // 未來預報 cache（只存 session，不寫 localStorage）
      const dailyDates = json.daily?.time || [];
      const dailyTemps = json.daily?.temperature_2m_max || [];
      _forecastCache = {};
      dailyDates.forEach((d, i) => {
        _forecastCache[d] = Math.round(dailyTemps[i]) + '°';
      });

      applyWeatherToDOM();
    } catch(e) {
      console.warn('Weather fetch failed:', e);
    }
  }

function initWeather() {
  const s = data?.settings || {};
  if (s.weatherMode === 'manual' && s.weatherLat && s.weatherLon) {
    // Use saved manual location
    fetchWeather(s.weatherLat, s.weatherLon);
    return;
  }
  // Fall back to GPS
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    pos => fetchWeather(pos.coords.latitude, pos.coords.longitude),
    () => {},
    { timeout: 8000 }
  );
}

document.addEventListener('DOMContentLoaded', () => {
    initWeather();
    // 每30分鐘更新一次（只更新今天）
    setInterval(initWeather, 30 * 60 * 1000);
  });


/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
loadMeta();
applyTheme('light');

// Start on Home screen
switchTab('home');
// 本機封面照片載入後再重畫首頁；稍後順手清掉沒在使用的舊照片
preloadPhotos(JSON.stringify(meta)).then(() => {
  if (document.getElementById('screen-home')?.classList.contains('active')) renderHome();
}).catch(() => {});
setTimeout(() => { gcLocalPhotos().catch(() => {}); }, 15000);
setTimeout(() => { checkPhotoHealth(false).then(reportBadPhotos).catch(() => {}); }, 20000);






/* ═══════════════════════════════════════
   INPUT CLEAR BUTTONS v3
   - Wrap each input/textarea in .field-wrap
   - × positioned absolute inside wrapper
   - Show only on focus + has value
   - Hide on blur
═══════════════════════════════════════ */
function initInputClearBtns(root) {
  const target = root || document;

  // Remove ALL previous field-x and input-clear-btn buttons
  target.querySelectorAll('.field-x, .input-clear-btn').forEach(b => b.remove());

  // Reset init flag so we can re-init
  target.querySelectorAll('[data-xv3]').forEach(el => delete el.dataset.xv3);

  const selector = 'input.ff-input, input.ev-big-input, textarea.ff-input, textarea.ev-big-input, textarea.note-sheet-textarea';

  target.querySelectorAll(selector).forEach(field => {
    const parent = field.parentNode;

    // Wrap just the field in a relative container for correct positioning
    const wrap = document.createElement('span');
    wrap.style.cssText = 'position:relative;display:block;width:100%';
    parent.insertBefore(wrap, field);
    wrap.appendChild(field);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'field-x';
    btn.textContent = '×';
    btn.tabIndex = -1;
    wrap.appendChild(btn);

    // 預留空間給 44px 的點擊區，避免文字被 × 蓋住
    field.style.paddingRight = '40px';

    const show = () => btn.classList.toggle('show', field.value.length > 0);
    const hide = () => btn.classList.remove('show');

    field.addEventListener('focus', show);
    field.addEventListener('input', () => {
      if (document.activeElement === field) show();
    });
    field.addEventListener('blur', () => setTimeout(hide, 150));
    const clear = () => {
      field.value = '';
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.focus();
      hide();
    };
    // 觸控：touchstart 的 preventDefault 會讓瀏覽器不再送出 click，所以改在 touchend 直接清除
    btn.addEventListener('mousedown', e => e.preventDefault());
    btn.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    btn.addEventListener('touchend', e => { e.preventDefault(); clear(); }, { passive: false });
    btn.addEventListener('click', clear);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    const obs = new MutationObserver(() => {
      if (modal.classList.contains('open')) initInputClearBtns(modal);
    });
    obs.observe(modal, { attributes: true, attributeFilter: ['class'] });
  });
});
