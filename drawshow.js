/* ===== ŽDRIJEB S VIDEOM (8 ili 12 igrača) - drawshow.js =====
 * Kod 12 igrača video ima 12 izvlačenja: iza 7. izvlačenja ponove se snimke 2.-5. izvlačenja, a zadnje
 * izvlačenje je ono s kraja videa. Igrači idu redom za Stol 1, 2 i 3.
 * Ista emisija kao aplikacija "Ždrijeb igrača": uvod iz Kaposvára (20 s, uz pjesmu), video s 8 izvlačenja, odjavna špica s logom,
 * ime na papiriću, glas, stolovi Stol 1, Stol 2 (i Stol 3 kod 12 igrača).
 * DrawShow.open({ names: [8 imena redom kako se izvlače], title }) */
const DrawShow = (() => {
  const M = {"draws":[{"t0":17.667,"t1":20.3,"tr":[[17.667,51.95,60.42],[17.733,52.03,61.25],[17.8,51.95,61.92],[17.867,51.95,62.42],[17.933,51.88,62.92],[18.0,51.72,63.42],[18.067,51.72,63.75],[18.133,51.64,64.08],[18.2,51.56,64.25],[18.267,51.56,64.25],[18.333,51.64,64.42],[18.4,51.64,64.25],[18.467,51.64,64.25],[18.533,51.72,64.25],[18.6,51.8,64.25],[18.667,51.88,64.25],[18.733,51.88,64.42],[18.8,52.03,64.08],[18.867,52.19,63.92],[18.933,52.34,63.92],[19.0,52.42,63.58],[19.067,52.5,63.42],[19.133,52.58,63.42],[19.2,52.66,63.42],[19.267,52.58,63.42],[19.333,52.58,63.25],[19.4,52.5,63.08],[19.467,52.5,63.08],[19.533,52.5,63.08],[19.6,52.5,63.08],[19.667,52.58,63.08],[19.733,52.58,62.75],[19.8,52.58,62.58],[19.867,52.5,62.75],[19.933,52.58,62.42],[20.0,52.5,62.25],[20.067,52.34,62.25],[20.133,52.34,62.75],[20.2,52.19,65.75],[20.267,52.11,71.92],[20.3,51.88,77.75]],"w":12.34},{"t0":31.433,"t1":33.8,"tr":[[31.433,50.08,50.0],[31.5,50.23,49.33],[31.567,50.23,49.0],[31.633,50.23,48.83],[31.7,50.23,49.33],[31.767,50.16,49.33],[31.833,50.23,48.67],[31.9,50.23,48.5],[31.967,50.31,48.33],[32.033,50.39,48.0],[32.1,50.55,48.17],[32.167,50.7,48.83],[32.233,50.94,49.0],[32.3,51.09,49.0],[32.367,51.02,49.33],[32.433,50.94,49.83],[32.5,50.78,50.17],[32.567,50.7,50.5],[32.633,50.55,51.17],[32.7,50.55,51.5],[32.767,50.39,51.5],[32.833,50.31,51.5],[32.9,50.31,51.5],[32.967,50.31,51.33],[33.033,50.31,51.33],[33.1,50.31,51.33],[33.167,50.31,51.5],[33.233,50.47,51.83],[33.3,50.55,52.17],[33.367,50.62,52.67],[33.433,50.86,53.17],[33.5,50.94,53.5],[33.567,50.94,53.83],[33.633,51.09,56.17],[33.7,51.09,60.0],[33.767,50.78,67.17],[33.8,50.39,74.67]],"w":14.06},{"t0":51.733,"t1":53.767,"tr":[[51.733,49.26,50.33],[51.8,49.18,49.83],[51.867,49.18,49.17],[51.933,49.1,48.83],[52.0,49.1,48.67],[52.067,49.1,48.67],[52.133,49.18,49.33],[52.2,49.1,50.5],[52.267,49.02,51.17],[52.333,48.95,51.83],[52.4,48.95,52.0],[52.467,48.95,52.0],[52.533,49.18,52.0],[52.6,49.41,52.0],[52.667,49.65,52.33],[52.733,49.8,52.83],[52.8,50.2,53.0],[52.867,50.43,53.0],[52.933,50.59,53.0],[53.0,50.74,53.17],[53.067,50.82,53.33],[53.133,50.82,53.17],[53.2,50.82,52.83],[53.267,50.82,52.83],[53.333,50.74,53.0],[53.4,50.66,53.0],[53.467,50.66,53.33],[53.533,50.59,53.67],[53.6,50.51,53.83],[53.667,50.35,55.83],[53.733,50.2,61.5],[53.767,49.96,66.67]],"w":10.7},{"t0":66.9,"t1":69.5,"tr":[[66.9,48.01,45.75],[66.967,47.85,45.25],[67.033,47.85,44.92],[67.1,48.01,45.08],[67.167,48.09,45.25],[67.233,48.32,45.58],[67.3,48.4,46.08],[67.367,48.48,46.58],[67.433,48.63,47.25],[67.5,48.63,47.58],[67.567,48.71,48.08],[67.633,48.71,48.75],[67.7,48.71,49.25],[67.767,48.87,49.75],[67.833,49.1,50.75],[67.9,49.41,51.42],[67.967,49.73,52.25],[68.033,50.12,52.75],[68.1,50.35,52.75],[68.167,50.51,52.58],[68.233,50.59,52.25],[68.3,50.59,52.08],[68.367,50.66,52.08],[68.433,50.66,52.08],[68.5,50.59,52.42],[68.567,50.66,52.75],[68.633,50.82,52.92],[68.7,50.82,53.25],[68.767,50.82,53.58],[68.833,50.9,53.75],[68.9,50.9,53.92],[68.967,50.9,53.75],[69.033,50.9,53.92],[69.1,50.82,53.92],[69.167,50.74,53.75],[69.233,50.66,53.58],[69.3,50.51,53.75],[69.367,50.35,54.75],[69.433,50.12,60.75],[69.5,49.8,67.75],[69.5,49.8,67.75]],"w":13.67},{"t0":86.733,"t1":89.6,"tr":[[86.733,52.11,55.08],[86.8,52.27,49.92],[86.867,52.42,47.25],[86.933,52.5,45.42],[87.0,52.58,44.42],[87.067,52.58,44.08],[87.133,52.66,43.58],[87.2,52.66,42.92],[87.267,52.66,42.92],[87.333,52.81,43.25],[87.4,53.05,44.42],[87.467,53.2,45.42],[87.533,53.2,46.08],[87.6,53.28,46.75],[87.667,53.36,47.25],[87.733,53.36,47.58],[87.8,53.44,47.92],[87.867,53.52,48.42],[87.933,53.67,48.92],[88.0,53.67,49.08],[88.067,53.59,48.75],[88.133,53.59,48.25],[88.2,53.75,47.75],[88.267,53.67,47.58],[88.333,53.67,47.42],[88.4,53.67,47.42],[88.467,53.75,47.42],[88.533,53.75,47.58],[88.6,53.75,47.58],[88.667,53.83,47.58],[88.733,53.91,47.42],[88.8,54.06,47.25],[88.867,54.22,47.08],[88.933,54.3,47.08],[89.0,54.37,47.25],[89.067,54.45,47.25],[89.133,54.45,47.25],[89.2,54.37,47.08],[89.267,54.37,46.92],[89.333,54.3,46.75],[89.4,54.22,47.25],[89.467,54.3,49.08],[89.533,54.22,53.75],[89.6,53.98,66.58],[89.6,53.98,66.58]],"w":17.34},{"t0":104.7,"t1":107.4,"tr":[[104.7,52.19,45.83],[104.767,52.66,43.17],[104.833,52.73,42.5],[104.9,52.89,42.0],[104.967,53.05,41.67],[105.033,53.12,41.67],[105.1,53.36,41.83],[105.167,53.36,41.83],[105.233,53.44,41.83],[105.3,53.44,42.17],[105.367,53.52,42.5],[105.433,53.59,42.5],[105.5,53.67,42.5],[105.567,53.75,42.67],[105.633,53.83,42.5],[105.7,53.83,42.33],[105.767,53.83,42.67],[105.833,53.83,43.0],[105.9,53.83,43.17],[105.967,53.91,43.0],[106.033,53.91,43.0],[106.1,53.91,42.5],[106.167,53.75,42.17],[106.233,53.67,42.17],[106.3,53.59,42.33],[106.367,53.59,42.33],[106.433,53.59,42.5],[106.5,53.59,42.83],[106.567,53.59,43.0],[106.633,53.59,43.17],[106.7,53.59,43.67],[106.767,53.67,43.83],[106.833,53.75,44.0],[106.9,53.75,44.17],[106.967,53.75,44.5],[107.033,53.83,44.33],[107.1,53.83,44.5],[107.167,53.83,44.83],[107.233,53.83,45.67],[107.3,53.91,47.17],[107.367,53.91,53.83],[107.4,53.91,56.5]],"w":11.88},{"t0":116.2,"t1":118.933,"tr":[[116.2,52.19,80.5],[116.267,52.03,76.67],[116.333,51.95,74.67],[116.4,52.66,70.67],[116.467,52.73,67.0],[116.533,52.81,61.17],[116.6,53.2,52.17],[116.667,53.2,46.5],[116.733,52.97,42.83],[116.8,52.58,40.0],[116.867,52.19,39.33],[116.933,51.88,38.67],[117.0,51.56,38.0],[117.067,51.48,37.83],[117.133,51.33,37.5],[117.2,51.25,37.17],[117.267,51.25,37.33],[117.333,51.25,37.83],[117.4,51.41,38.83],[117.467,51.48,39.33],[117.533,51.72,39.5],[117.6,51.88,40.17],[117.667,51.95,40.67],[117.733,52.03,41.0],[117.8,52.19,41.33],[117.867,52.27,41.5],[117.933,52.34,41.67],[118.0,52.34,41.83],[118.067,52.34,42.5],[118.133,52.42,43.67],[118.2,52.5,44.67],[118.267,52.66,44.67],[118.333,52.66,44.67],[118.4,52.66,44.83],[118.467,52.73,45.17],[118.533,52.81,45.67],[118.6,52.97,46.33],[118.667,52.97,46.5],[118.733,53.05,46.67],[118.8,53.2,47.17],[118.867,53.2,47.33],[118.933,53.2,47.33],[118.933,53.2,47.33]],"w":13.28},{"t0":129.467,"t1":131.967,"tr":[[129.467,49.84,47.0],[129.533,50.08,47.0],[129.6,50.16,46.67],[129.667,50.23,45.83],[129.733,50.23,45.5],[129.8,50.16,45.0],[129.867,50.16,44.5],[129.933,50.16,44.17],[130.0,50.08,44.5],[130.067,50.0,44.33],[130.133,50.0,44.17],[130.2,50.0,44.33],[130.267,49.92,44.33],[130.333,49.92,44.0],[130.4,50.0,43.67],[130.467,50.16,43.83],[130.533,50.39,43.67],[130.6,50.7,43.5],[130.667,50.94,43.5],[130.733,51.02,43.5],[130.8,51.25,43.17],[130.867,51.48,43.0],[130.933,51.56,43.17],[131.0,51.72,43.17],[131.067,51.8,42.83],[131.133,51.95,42.67],[131.2,51.95,42.33],[131.267,51.95,42.17],[131.333,51.95,42.17],[131.4,51.88,42.67],[131.467,51.88,42.67],[131.533,52.03,43.0],[131.6,52.19,42.83],[131.667,52.34,43.0],[131.733,52.5,43.17],[131.8,52.66,43.0],[131.867,52.81,43.17],[131.933,52.89,43.33],[131.967,52.89,43.33]],"w":17.97}],"ext":[[0.0,8.47],[17.47,20.53],[31.23,34.03],[34.9,44.33],[51.53,58.63],[66.7,75.37],[86.53,96.83],[104.5,108.3],[116.0,124.1],[129.27,132.2]]}
;
  const SPK = [[0,17.9],[1,31.9],[2,52.0],[3,67.2],[4,87.2],[5,104.8],[6,116.6],[7,130.1]];
  let GROUPS = ['STOL 1', 'STOL 2'];
  // ---- virtualni tijek videa: dijelovi videa [a, b] koji se puštaju redom ----
  const D0 = M.draws, VEND = 132.0;
  const mid = k => (D0[k - 1].t1 + D0[k].t0) / 2;
  const SPK_OFF = SPK.map(([k, at]) => at - D0[k].t0);
  let SEGS = [], VD = [], VEXT = [], VSPK = [], TOTAL = VEND, fbSeg = 0;
  function buildTimeline(n) {
    const raw = n === 12
      ? [[0, mid(7)], [mid(1), mid(2)], [mid(2), mid(3)], [mid(3), mid(4)], [mid(4), mid(5)], [mid(7), VEND]]
      : [[0, VEND]];
    SEGS = []; VD = []; VEXT = []; VSPK = []; let vs = 0;
    raw.forEach(([a, b]) => {
      const off = vs - a;
      SEGS.push({ a, b, vs, off });
      D0.forEach((d, k) => {
        if (d.t0 >= a && d.t1 <= b + 0.01) {
          VD.push({ t0: d.t0 + off, t1: d.t1 + off, w: d.w, tr: d.tr.map(([t, x, y]) => [t + off, x, y]) });
          VSPK.push([VD.length - 1, d.t0 + off + SPK_OFF[k]]);
        }
      });
      M.ext.forEach(([x, y]) => { const s = Math.max(x, a), e = Math.min(y, b); if (e > s) VEXT.push([s + off, e + off]); });
      vs += b - a;
    });
    TOTAL = vs;
  }
  function segAt(vt) { for (let i = SEGS.length - 1; i >= 0; i--) if (vt >= SEGS[i].vs) return i; return 0; }
  function toReal(vt) { const s = SEGS[segAt(vt)]; return Math.min(s.b, vt - s.off); }
  const BASE = 'zdrijeb/';
  let skipped = false, root = null, v, slip, names = [], running = false, shown = -2, lastSlip = -1, introT = 0, raf = 0;
  // ---- JEDAN ZVUČNI ZAPIS: pjesma + ton iz dvorane + imena slože se u jedan zapis koji svira kroz običan
  //      <audio>. Video je utišan i samo ga prati. Radi i pri zrcaljenju na TV i na iPhoneu u tihom načinu. ----
  const INTRO = 20, SR = 32000;
  const AUD_SONG = BASE + 'uvod.mp3?v=3', AUD_HALL = BASE + 'zvuk.mp3?v=1';
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const rawCache = {}, decCache = {};
  let decCtx = null, mixEl = null, mixUrl = null, mixState = 'none', mixGen = 0, pending = false, mixMode = false;
  function getRaw(url) {
    if (!rawCache[url]) rawCache[url] = fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .catch(e => { delete rawCache[url]; throw e; });
    return rawCache[url];
  }
  function decode(url) {
    if (!decCache[url]) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!decCtx) decCtx = new OAC(1, SR, SR);
      decCache[url] = getRaw(url).then(b => new Promise((res, rej) => decCtx.decodeAudioData(b.slice(0), res, rej)))
        .catch(e => { delete decCache[url]; throw e; });
    }
    return decCache[url];
  }
  function render(oc) {
    return new Promise((res, rej) => {
      oc.oncomplete = e => res(e.renderedBuffer);
      const p = oc.startRendering(); if (p && p.then) p.then(res, rej);
    });
  }
  function wavUrl(buf) {
    const d = buf.getChannelData(0), n = d.length, ab = new ArrayBuffer(44 + n * 2), dv = new DataView(ab);
    const w = (o, str) => { for (let i = 0; i < str.length; i++) dv.setUint8(o + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, SR, true); dv.setUint32(28, SR * 2, true);
    dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const x = Math.max(-1, Math.min(1, d[i])); dv.setInt16(44 + i * 2, x < 0 ? x * 32768 : x * 32767, true); }
    return URL.createObjectURL(new Blob([ab], { type: 'audio/wav' }));
  }
  async function buildMix(withVoice) {
    const [song, hall] = await Promise.all([decode(AUD_SONG), decode(AUD_HALL)]);
    const voices = withVoice ? await Promise.all(VSPK.map(([k, at]) => {
      const c = clipFor(names[k]); return c ? decode(c.url).then(b => [b, at]).catch(() => null) : null;
    })) : [];
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const len = INTRO + TOTAL + 0.5, oc = new OAC(1, Math.ceil(len * SR), SR);
    const put = (b, t, gain, from, dur) => { const s = oc.createBufferSource(), g = oc.createGain(); s.buffer = b; g.gain.value = gain; s.connect(g); g.connect(oc.destination);
      if (from !== undefined) s.start(t, from, dur); else s.start(t); };
    put(song, 0, 1);
    // ton iz dvorane po dijelovima, isto kao video
    SEGS.forEach((s, i) => put(hall, INTRO + s.vs, 1, s.a, (i === SEGS.length - 1 ? hall.duration : s.b) - s.a));
    voices.forEach(x => { if (x) put(x[0], INTRO + x[1], 1.5); });
    return wavUrl(await render(oc));
  }
  function prepareMix() {
    const gen = ++mixGen; mixState = 'loading';
    const voice = !root || !$('#dsVoice') || $('#dsVoice').checked;
    buildMix(voice).then(url => {
      if (gen !== mixGen || !root) { URL.revokeObjectURL(url); return; }
      if (mixUrl) URL.revokeObjectURL(mixUrl);
      mixUrl = url; mixState = 'ready';
      if (!pending) { mixEl.src = mixUrl; mixEl.load(); }
      else beginMix();
      readyUi();
    }).catch(() => { if (gen === mixGen) { mixState = 'error'; readyUi(); if (pending) beginFallback(); } });
    readyUi();
  }
  const clips = {};
  // glasovi: snimke iz tvog glasa (g0-g7) + računalni glas za Doktor Eougen (n4); više zapisa istog imena
  const VOX=[['g0',['wimp lo','wimplo']],['g1',['tut ankh amon','tutankamon','tutankhamon','tuta','tut']],['g2',['machine gun cvelly','cvelly']],['g3',['n-ergy','nergy','energy']],['g4',['doktor juragan','dr juragan','juragan']],['g5',['enzo']],['g6',['black bird','blackbird']],['g7',['night rider kitt','night rider kit','knight rider kitt','kitt','kit']],['n4',['doktor eougen','dr eougen','eougen']],
    // ONK-BAK: tvoje snimke (v0-v7)
    ['v0',['master pain','master']],['v1',['irvas']],['v2',['usud']],['v3',['mutapa']],['v4',['rodrigo borgia','borgia']],
    ['v5',['nakitu minayashi','nakitu minajaši','nakitu minajasi','nakitu']],['v6',['worf']],['v7',['ataturk','atatürk']],
    ['v8',['titan']]];   // Titan: računalni glas dok ne stigne snimka
  const vkey=s=>String(s).toLowerCase().replace(/[^a-z0-9čćđšž]/g,'');
  function voxFind(name){
   const c=vkey(name);let hit=VOX.find(([,al])=>al.some(a=>vkey(a)===c));if(hit)return hit[0];
   // ime sadrži poznato ime kao riječ (npr. "Big Tuta" -> Tuta); najduže ima prednost
   const w=' '+String(name).toLowerCase().replace(/[^a-z0-9čćđšž]+/g,' ').trim()+' ';let best=null,bl=0;
   VOX.forEach(([f,al])=>al.forEach(a=>{const x=' '+a.replace(/[^a-z0-9čćđšž]+/g,' ').trim()+' ';if(w.includes(x)&&x.length>bl){best=f;bl=x.length}}));
   return best}
  VOX.forEach(([f]) => { clips[f] = { url: BASE + f + '.mp3?v=6', raw: null, buf: null }; });
  function clipFor(name) { const f = voxFind(name); return f ? clips[f] : null; }

  const css = `
  .ds-back{position:fixed;inset:0;z-index:1000;background:rgba(2,4,14,.94);display:flex;align-items:center;justify-content:center;padding:12px;overflow:auto}
  .ds-box{width:min(1180px,100%);max-height:100%;display:flex;flex-direction:column;gap:12px}
  .ds-top{display:flex;align-items:center;gap:10px;color:#f3f6ff;font:700 15px Barlow,system-ui,sans-serif}
  .ds-top b{font:800 20px "Barlow Condensed",sans-serif;color:#ffc83d;margin-right:auto}
  .ds-tv{position:relative;aspect-ratio:1280/600;overflow:hidden;border-radius:10px;background:#000;container-type:size;box-shadow:0 0 0 1px #ffffff1f,0 30px 70px #000b;cursor:pointer;width:100%;max-height:calc(100vh - 220px);margin:0 auto}
  .ds-tv video{position:absolute;inset:0;width:100%;height:100%;display:block}
  .ds-slip{position:absolute;transform:translate(-50%,-50%);font:700 3.9cqh/1 Barlow,sans-serif;color:#fff;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;display:none;text-shadow:0 0 1px #fff8;filter:blur(.3px);pointer-events:none}
  .ds-gfx{position:absolute;top:81.2%;height:18.3%;background:linear-gradient(90deg,#1f2fc4,#2a3fdc);font:700 3.3cqh/1.15 Barlow,sans-serif;pointer-events:none;color:#fff}
  .ds-pot{left:3.4%;width:50.8%;display:grid;grid-template-columns:15% auto 1fr;align-items:center;column-gap:.7em;padding-right:1em}
  .ds-pot .lg{grid-row:1/3;align-self:stretch;background:linear-gradient(160deg,#ffc83d,#e0453a 60%,#7b2ff0);display:grid;place-items:center;font:800 3.4cqh/1 "Barlow Condensed",sans-serif;writing-mode:vertical-rl;transform:rotate(180deg)}
  .ds-pot .k{color:#ff8a5c;font-weight:800;font-size:.85em}
  .ds-pot .r{display:flex;gap:.9em;overflow:hidden;white-space:nowrap}
  .ds-pot .r span{padding:0 .25em}
  .ds-pot .r span.new{background:#2fbf4a}
  .ds-pot.g3{font-size:2.75cqh;line-height:1.05}
  @media (max-width:560px){.ds-low{grid-template-columns:1fr!important}}
  .ds-ext{left:54.5%;width:38.5%;display:none;flex-direction:column;justify-content:center;padding:0 1em;gap:.35em}
  .ds-ext .h{color:#ff8a5c;font-weight:800}
  .ds-ext .b{display:flex;gap:1em;white-space:nowrap;overflow:hidden}
  .ds-intro{position:absolute;inset:0;overflow:hidden;display:none;background:#000}
  .ds-intro.on{display:block}
  .ds-intro img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 58%;animation:dskb 20.4s linear both}
  @keyframes dskb{from{transform:scale(1.02)}to{transform:scale(1.14) translate(-1%,1%)}}
  .ds-intro .cap{position:absolute;left:4%;bottom:9%;display:flex;flex-direction:column;align-items:flex-start;font-family:"Barlow Condensed",sans-serif;animation:dssl .7s .4s cubic-bezier(.2,.9,.2,1) both}
  @keyframes dssl{from{transform:translateX(-120%)}}
  .ds-intro .cap b{background:#e01b2f;color:#fff;font-weight:800;font-size:4.2cqh;padding:.1em .6em}
  .ds-intro .cap span{background:linear-gradient(90deg,#0b1d63,#1d47d6);color:#fff;font-weight:800;font-size:8.5cqh;line-height:1.15;padding:.05em .55em .1em;text-transform:uppercase}
  .ds-intro .cap i{background:#fff;color:#0b1d63;font-style:normal;font-weight:700;font-size:3.8cqh;padding:.15em .7em}
  .ds-live{position:absolute;top:4.5%;left:3%;display:none;align-items:center;gap:.45em;background:#e01b2f;color:#fff;font:800 4.2cqh/1 "Barlow Condensed",sans-serif;letter-spacing:.06em;padding:.35em .6em;border-radius:3px;z-index:5;pointer-events:none}
  .ds-live.on{display:flex}
  .ds-org{position:absolute;top:4%;right:6.5%;height:13cqh;z-index:5;pointer-events:none;opacity:.95}
  .ds-live::before{content:"";width:.5em;height:.5em;border-radius:50%;background:#fff;animation:dsbl 1.2s steps(2) infinite}
  @keyframes dsbl{50%{opacity:0}}
  .ds-pc{position:absolute;inset:0;z-index:6;overflow:hidden;background:#000;visibility:hidden;opacity:0;transition:opacity 1s,visibility 0s 1s;pointer-events:none}
  .ds-pc.on{visibility:visible;opacity:1;transition:opacity 1s}
  .ds-pc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transform-origin:53% 55%}
  .ds-pc.on img{animation:dspc 7.5s ease-out both}
  @keyframes dspc{from{transform:scale(1.02)}to{transform:scale(1.25)}}
  .ds-pc .cap{position:absolute;left:4%;bottom:9%;display:flex;flex-direction:column;align-items:flex-start;font-family:"Barlow Condensed",sans-serif}
  .ds-pc.on .cap{animation:dssl .7s .6s cubic-bezier(.2,.9,.2,1) both}
  .ds-pc .cap b{background:#e01b2f;color:#fff;font-weight:800;font-size:4.2cqh;padding:.1em .6em}
  .ds-pc .cap span{background:linear-gradient(90deg,#0b1d63,#1d47d6);color:#fff;font-weight:800;font-size:8cqh;line-height:1.15;padding:.05em .55em .1em;text-transform:uppercase}
  .ds-pc .cap i{background:#fff;color:#0b1d63;font-style:normal;font-weight:700;font-size:3.8cqh;padding:.15em .7em}
  .ds-ty{position:absolute;inset:0;z-index:6;display:grid;grid-template-columns:1.25fr 1fr;align-items:center;gap:4cqw;padding:0 6cqw;background:radial-gradient(circle at 75% 50%,#1d47d6 0%,#0b1d63 55%,#050d33 100%);visibility:hidden;opacity:0;transition:opacity 1s,visibility 0s 1s;pointer-events:none;font-family:"Barlow Condensed",sans-serif;color:#fff}
  .ds-ty.on{visibility:visible;opacity:1;transition:opacity 1s}
  .ds-ty .t{display:flex;flex-direction:column;align-items:flex-start;gap:1.2cqh}
  .ds-ty .t b{background:#e01b2f;font-weight:800;font-size:4.6cqh;padding:.1em .6em;letter-spacing:.06em}
  .ds-ty .t span{font-weight:800;font-size:8.6cqh;line-height:1.02;text-transform:uppercase}
  .ds-ty .t em{font-style:normal;font-weight:800;font-size:4.8cqh;background:#fff;color:#0b1d63;padding:.12em .55em;margin-top:.6cqh}
  .ds-ty .t i{font-style:normal;font-weight:600;font-size:4.2cqh;color:#ffc83d;font-family:Barlow,sans-serif}
  .ds-ty .ph{justify-self:center;height:80cqh;aspect-ratio:857/994;background:#fff;padding:1.2cqh;border-radius:.6cqh;box-shadow:0 2cqh 5cqh #000b;transform:rotate(2.5deg)}
  .ds-ty .ph img{width:100%;height:100%;object-fit:cover;display:block}
  .ds-ty.on .ph{animation:dsph 1.1s .2s cubic-bezier(.2,.9,.2,1) both}
  .ds-ty.on .t{animation:dssl .8s .5s cubic-bezier(.2,.9,.2,1) both}
  @keyframes dsph{from{opacity:0;transform:rotate(9deg) scale(.85) translateY(6%)}to{opacity:1;transform:rotate(2.5deg)}}
  .ds-final{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;justify-content:center;gap:3cqh;padding:4cqh 5cqw;background:linear-gradient(160deg,#0b1d63f2,#1d47d6e6);visibility:hidden;opacity:0;transition:opacity .8s,visibility 0s .8s;font-family:Barlow,system-ui,sans-serif;color:#fff}
  .ds-final.on{visibility:visible;opacity:1;transition:opacity .8s}
  .ds-final h3{margin:0;font:800 7cqh/1 "Barlow Condensed",sans-serif;letter-spacing:.04em;text-align:center}
  .ds-final h3 small{display:block;font:700 3cqh/1.4 Barlow,sans-serif;color:#ffc83d;letter-spacing:.12em}
  .ds-fcols{display:grid;gap:2.4cqw}
  .ds-fcol{background:#ffffff14;border:1px solid #ffffff33;border-radius:1.4cqh;padding:2cqh 2cqw}
  .ds-fcol h4{margin:0 0 1.4cqh;font:800 4.4cqh/1 "Barlow Condensed",sans-serif;color:#ffc83d;text-transform:uppercase}
  .ds-fcol div{font:700 4.6cqh/1.5 "Barlow Condensed",sans-serif;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;animation:dsfin .5s both}
  @keyframes dsfin{from{opacity:0;transform:translateY(1cqh)}to{opacity:1;transform:none}}
  .ds-outro{position:absolute;inset:0;z-index:7;display:grid;place-items:center;background:radial-gradient(circle at 50% 50%,#fbf6ea 0%,#efe6d3 45%,#b39a68 100%);visibility:hidden;opacity:0;transition:opacity 1.2s,visibility 0s 1.2s}
  .ds-outro.on{visibility:visible;opacity:1;transition:opacity 1.2s}
  .ds-outro img{height:84cqh;width:auto;max-width:92%;object-fit:contain;filter:drop-shadow(0 .6cqh 1.6cqh #0005)}
  .ds-outro.on img{animation:dsout 7s cubic-bezier(.2,.8,.2,1) both}
  @keyframes dsout{from{transform:scale(.55) rotate(-12deg);opacity:0;filter:brightness(2)}35%{opacity:1;filter:brightness(1.2)}to{transform:scale(1) rotate(0);filter:brightness(1)}}
  @keyframes dsglow{to{box-shadow:0 0 0 2px #ffd70066,0 0 90px #ffd70066}}
  .ds-stage{position:relative;width:100%;display:flex;align-items:center;justify-content:center;background:#000;border-radius:10px}
  .ds-stage:fullscreen,.ds-stage:-webkit-full-screen{width:100vw;height:100vh;border-radius:0}
  .ds-stage.ds-pfs{position:fixed;inset:0;z-index:2000;width:100vw;height:100vh;height:100dvh;border-radius:0}
  .ds-stage:fullscreen .ds-tv,.ds-stage:-webkit-full-screen .ds-tv,.ds-stage.ds-pfs .ds-tv{width:min(100vw,calc(100vh * 1280 / 600));max-height:none;border-radius:0;box-shadow:none}
  @media (orientation:landscape) and (max-height:520px){.ds-stage{position:fixed;inset:0;z-index:2000;width:100vw;height:100vh;height:100dvh;border-radius:0}.ds-stage .ds-tv{width:min(100vw,calc(100dvh * 1280 / 600));max-height:none;border-radius:0;box-shadow:none}.ds-fs{display:none}}
  .ds-fs{position:absolute;top:10px;right:10px;z-index:20;width:44px;height:44px;border:0;border-radius:10px;background:rgba(0,0,0,.45);color:#fff;font-size:22px;cursor:pointer;opacity:.75}
  .ds-fs:hover,.ds-fs:focus-visible{opacity:1;outline:2px solid #ffc83d}
  .ds-start{position:absolute;inset:0;display:grid;place-items:center;background:#0008;font:800 max(20px,6cqh) "Barlow Condensed",sans-serif;color:#1a1200}
  .ds-start span{background:#ffc83d;padding:.2em .9em;border-radius:99px}
  .ds-ctrl{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .ds-btn{font:800 18px "Barlow Condensed",sans-serif;padding:8px 22px;min-height:46px;border:0;border-radius:99px;background:#ffffff18;color:#f3f6ff;cursor:pointer}
  .ds-btn.pri{background:linear-gradient(#ffd864,#f0a800);color:#1a1200}
  .ds-btn:disabled{opacity:.45;cursor:default}
  .ds-low{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .ds-grp{background:#ffffff0d;border:1px solid #ffffff1f;border-radius:12px;padding:8px 14px;color:#f3f6ff;font:600 15px Barlow,system-ui,sans-serif}
  .ds-grp h4{margin:0 0 4px;font:800 19px "Barlow Condensed",sans-serif;color:#ffc83d}
  .ds-grp ol{margin:0;padding-left:20px;min-height:84px}
  .ds-snd{display:flex;gap:6px;align-items:center;color:#8d9cc9;font:14px Barlow,system-ui,sans-serif}
  @media (prefers-reduced-motion:reduce){.ds-back *{animation:none!important;transition:none!important}}`;

  const $ = s => root.querySelector(s);
  const span = (t, cls) => { const s = document.createElement('span'); s.textContent = t; if (cls) s.className = cls; return s; };

  function ensureAssets() {
    if (!document.getElementById('ds-css')) {
      const st = document.createElement('style'); st.id = 'ds-css'; st.textContent = css; document.head.appendChild(st);
      const ln = document.createElement('link'); ln.rel = 'stylesheet';
      ln.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Barlow:wght@400;600;700&display=swap';
      document.head.appendChild(ln);
    }
    [AUD_SONG, AUD_HALL].forEach(u => getRaw(u).catch(() => {}));
  }

  function doneAt(t) { let n = 0; VD.forEach(d => { if (t >= d.t1) n++; }); return n; }
  function drawGfx(n) {
    const G = GROUPS.length, grp = GROUPS.map(() => []);
    for (let k = 0; k < n; k++) grp[k % G].push(k);
    const pot = $('.ds-pot');
    pot.classList.toggle('g3', G > 2);
    pot.innerHTML = `<div class="lg" style="grid-row:span ${G}">ŽDRIJEB</div>` + GROUPS.map((g, i) => `<span class="k">${g}</span><div class="r r${i}"></div>`).join('');
    grp.forEach((list, i) => list.forEach(k => pot.querySelector('.r' + i).appendChild(span(names[k].toUpperCase(), k === n - 1 ? 'new' : ''))));
    const eh = $('.ds-ext .h'), eb = $('.ds-ext .b'); eb.innerHTML = '';
    if (n) { const g = (n - 1) % G; eh.textContent = GROUPS[g]; grp[g].forEach(k => eb.appendChild(span(names[k].toUpperCase()))); }
    else { eh.textContent = 'ŽDRIJEB STOLOVA'; eb.appendChild(span(`${names.length} IGRAČA · ${G} STOLA`)); }
    // duga imena: smanji slova da sve stane u traku
    root.querySelectorAll('.ds-pot .r, .ds-ext .b').forEach(r => { r.style.fontSize = ''; let f = 1; while (r.scrollWidth > r.clientWidth + 1 && f > 0.55) { f -= 0.05; r.style.fontSize = f + 'em'; } });
    grp.forEach((list, g) => { const ol = $('#dsG' + g); ol.innerHTML = ''; list.forEach(k => { const li = document.createElement('li'); li.textContent = names[k]; ol.appendChild(li); }); });
  }
  function fitSlip(d) {
    const tv = $('.ds-tv'); const W = tv.clientWidth, H = tv.clientHeight; let fs = H * 0.039; slip.style.fontSize = fs + 'px';
    const max = W * Math.max(d.w, 15) / 100; if (slip.scrollWidth > max) slip.style.fontSize = fs * max / slip.scrollWidth + 'px';
  }
  function tick() {
    if (!root) return;
    if (mixMode && mixEl && !mixEl.paused) {
      // zapis je glavni sat: prvih 20 s uvod, zatim video prati zapis
      const mt = mixEl.currentTime;
      if (mt >= INTRO && !v.ended) {
        if (!running) { $('.ds-intro').classList.remove('on'); running = true; $('#dsPause').disabled = false; }
        const vt = mt - INTRO;
        if (vt < TOTAL - 0.05) {
          const rt = toReal(vt), si = segAt(vt);
          if (v.paused && !v.ended) v.play().catch(() => {});
          // na granici dijela odmah skoči (rez), inače ispravi samo veći pomak
          if (si !== fbSeg || Math.abs(v.currentTime - rt) > 0.35) { fbSeg = si; v.currentTime = rt; }
        }
      }
    } else if (!mixMode && running && !v.paused && fbSeg < SEGS.length - 1 && v.currentTime >= SEGS[fbSeg].b - 0.03) {
      // rezerva bez zapisa: skoči na sljedeći dio videa
      fbSeg++; v.currentTime = SEGS[fbSeg].a;
    }
    let t;
    if (mixMode) t = Math.min(TOTAL, Math.max(0, mixEl.currentTime - INTRO));
    else { const s = SEGS[fbSeg] || SEGS[0]; t = s.vs + (v.currentTime - s.a); }
    const n = doneAt(t); if (n !== shown) { shown = n; drawGfx(n); }
    $('.ds-ext').style.display = VEXT.some(([a, b]) => t >= a && t < b) ? 'flex' : 'none';
    // papirić s imenom prati SLIKU videa (ne sat zvuka), kao na Arena Sudu, da ime mirno sjedi na papiru
    let tv = t;
    if (mixMode) { const s = SEGS[fbSeg]; if (s && v.currentTime >= s.a - 0.05 && v.currentTime <= s.b + 0.05) tv = v.currentTime + s.off; }
    const k = VD.findIndex(d => tv >= d.t0 - 0.02 && tv <= d.t1 + 0.05);
    if (k >= 0 && !$('.ds-final').classList.contains('on')) {
      const d = VD[k]; if (lastSlip !== k) { lastSlip = k; slip.textContent = names[k]; slip.style.display = 'block'; fitSlip(d); }
      const tr = d.tr; let i = tr.findIndex(p => p[0] > tv), x, y;
      if (i <= 0) { [, x, y] = tr[i === 0 ? 0 : tr.length - 1]; } else { const a = tr[i - 1], b = tr[i], q = (tv - a[0]) / (b[0] - a[0]); x = a[1] + (b[1] - a[1]) * q; y = a[2] + (b[2] - a[2]) * q; }
      slip.style.left = x + '%'; slip.style.top = y + '%';
    } else { slip.style.display = 'none'; lastSlip = -1; }
    raf = requestAnimationFrame(tick);
  }

  let finalT = 0, greeting = false;
  const endEl = new Audio(); endEl.preload = 'auto';   // nastavak pjesme na kraju 4. partije
  function stopEndMusic() { try { endEl.pause(); endEl.currentTime = 0; } catch (e) {} }
  function showFinal(thenOutro) {
    const G = GROUPS.length, el = $('.ds-final');
    el.innerHTML = '<h3><small>ŽDRIJEB JE ZAVRŠEN</small>STOLOVI</h3>';
    const cols = document.createElement('div'); cols.className = 'ds-fcols'; cols.style.gridTemplateColumns = `repeat(${G},1fr)`;
    GROUPS.forEach((g, gi) => {
      const col = document.createElement('div'); col.className = 'ds-fcol';
      const h = document.createElement('h4'); h.textContent = g; col.appendChild(h);
      names.forEach((nm, k) => {
        if (k % G !== gi) return;
        const d = document.createElement('div'); d.textContent = nm; d.style.animationDelay = (0.3 + k * 0.15) + 's'; col.appendChild(d);
      });
      cols.appendChild(col);
    });
    el.appendChild(cols);
    el.classList.add('on');
    clearTimeout(finalT);
    // tablica stoji 10 s, zatim odjavna špica s logom
    if (thenOutro) finalT = setTimeout(() => { if (root) $('.ds-outro').classList.add('on'); }, 10000);
  }
  function hideFinal() { clearTimeout(finalT); if (root) { $('.ds-final').classList.remove('on'); $('.ds-pc').classList.remove('on'); $('.ds-ty').classList.remove('on'); } stopEndMusic(); }
  // 4. partija na kraju: pozdrav iz Gojanca (7 s), zahvala domaćinu (8 s), tablica stolova (10 s), odjavna špica
  function showGreeting() {
    clearTimeout(finalT); $('.ds-pc').classList.add('on');
    if ($('#dsSnd').checked) { endEl.muted = false; try { endEl.currentTime = 0; } catch (e) {} endEl.play().catch(() => {}); }
    finalT = setTimeout(() => {
      if (!root) return; $('.ds-ty').classList.add('on');
      setTimeout(() => root && $('.ds-pc').classList.remove('on'), 1000);
      finalT = setTimeout(() => { if (!root) return; showFinal(true); setTimeout(() => root && $('.ds-ty').classList.remove('on'), 900); }, 8000);
    }, 7000);
  }
  function showIntro() {
    const intro = $('.ds-intro');
    [intro.querySelector('img'), intro.querySelector('.cap')].forEach(e => { e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; });
    intro.classList.add('on'); $('.ds-live').classList.add('on');
    $('.ds-start').style.display = 'none';
  }
  function beginMix() {
    pending = false; mixMode = true;
    mixEl.src = mixUrl; mixEl.muted = !$('#dsSnd').checked; mixEl.currentTime = 0;
    v.muted = true; v.pause(); v.currentTime = 0;
    showIntro();
    mixEl.play().catch(() => beginFallback());
  }
  function beginFallback() {
    // rezerva ako se zapis ne može složiti: zvuk iz videa, bez pjesme i imena
    pending = false; mixMode = false; showIntro();
    clearTimeout(introT);
    introT = setTimeout(() => {
      $('.ds-intro').classList.remove('on'); running = true; $('#dsPause').disabled = false;
      fbSeg = 0; v.muted = !$('#dsSnd').checked; v.currentTime = 0; v.play().catch(() => { v.muted = true; v.play(); });
    }, INTRO * 1000);
  }
  // glazba za kraj 4. partije: "otključa" se unutar klika kojim kreće ždrijeb (gumb ili dodir na video),
  // inače je mobitel/preglednik kasnije ne pusti
  function primeEndMusic() {
    if (!greeting) return;
    if (!endEl.src) endEl.src = BASE + 'kraj.mp3?v=1';
    endEl.muted = true;
    const p = endEl.play(); if (p) p.then(() => { if (!$('.ds-pc').classList.contains('on')) { endEl.pause(); endEl.currentTime = 0; } endEl.muted = !$('#dsSnd').checked; }).catch(() => {});
  }
  function start() {
    clearTimeout(introT);
    shown = -2; lastSlip = -1; running = false; skipped = false; fbSeg = 0;
    $('.ds-outro').classList.remove('on'); $('.ds-intro').classList.remove('on'); hideFinal(); primeEndMusic();
    $('#dsPause').disabled = true; $('#dsPause').textContent = 'Pauza';
    try { mixEl.pause(); } catch (e) {}
    // otključaj video i zapis unutar klika (preglednici puštaju zvuk samo nakon klika)
    v.muted = true; v.currentTime = 0;
    const p = v.play(); if (p) p.then(() => { if (!running) { v.pause(); v.currentTime = 0; } }).catch(() => {});
    if (mixState === 'ready') { beginMix(); return; }
    if (mixState === 'error') { beginFallback(); return; }
    // zvuk još nije složen: ne kreći bez zvuka, gumb se uključi kad bude spreman (zvuk mora krenuti na klik)
    if (mixState === 'none') prepareMix();
    readyUi();
  }
  function readyUi() {
    if (!root) return;
    const busy = mixState === 'loading' || mixState === 'none';
    $('#dsGo').disabled = busy;
    if (!running && !$('.ds-intro').classList.contains('on')) {
      $('.ds-start').style.display = '';
      $('.ds-start span').textContent = busy ? '⏳ Pripremam zvuk…' : '▶ Pokreni ždrijeb';
    }
  }
  function togglePause() {
    if (!running) return;
    if (v.paused) { if (mixMode) mixEl.play().catch(() => {}); v.play(); $('#dsPause').textContent = 'Pauza'; }
    else { v.pause(); if (mixMode) mixEl.pause(); $('#dsPause').textContent = 'Nastavi'; }
  }
  function skip() {
    clearTimeout(introT); pending = false; $('.ds-intro').classList.remove('on'); $('.ds-start').style.display = 'none';
    skipped = true; $('.ds-outro').classList.remove('on'); showFinal(false);
    try { mixEl.pause(); } catch (e) {}
    mixMode = false; running = false; v.pause();
    fbSeg = SEGS.length - 1;
    const end = () => { v.currentTime = Math.min(VEND, toReal(VD[VD.length - 1].t1 + 0.1)); };
    if (v.readyState >= 1) end(); else v.addEventListener('loadedmetadata', end, { once: true });
    $('#dsPause').disabled = true;
  }
  function close() {
    clearTimeout(introT); clearTimeout(finalT); stopEndMusic(); cancelAnimationFrame(raf); pending = false; mixGen++;
    if (mixEl) { try { mixEl.pause(); mixEl.removeAttribute('src'); mixEl.load(); } catch (e) {} }
    if (mixUrl) { URL.revokeObjectURL(mixUrl); mixUrl = null; } mixState = 'none'; mixMode = false;
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (fsEl()) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
    if (root) root.remove(); root = null; running = false;
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('fullscreenchange', fsChanged);
    document.removeEventListener('webkitfullscreenchange', fsChanged);
  }
  function onKey(e) {
    if (e.key === 'f' || e.key === 'F') { toggleFs(); return; }
    if (e.key === 'Escape') { if (isFs()) { exitFs(); return; } close(); }
  }
  // ---- cijeli ekran: pravi fullscreen gdje ga preglednik podržava, inače preko cijelog prozora (npr. iPhone) ----
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function isFs() { return !!fsEl() || (root && $('.ds-stage').classList.contains('ds-pfs')); }
  function exitFs() {
    if (fsEl()) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
    if (root) $('.ds-stage').classList.remove('ds-pfs');
    fsChanged();
  }
  function toggleFs() {
    if (!root) return;
    if (isFs()) { exitFs(); return; }
    const st = $('.ds-stage');
    const req = st.requestFullscreen || st.webkitRequestFullscreen;
    if (req) {
      try { const p = req.call(st); if (p && p.catch) p.catch(() => { st.classList.add('ds-pfs'); fsChanged(); }); }
      catch (e) { st.classList.add('ds-pfs'); }
    } else st.classList.add('ds-pfs');
    fsChanged();
  }
  function fsChanged() {
    if (!root) return;
    const on = isFs();
    $('#dsFs').textContent = on ? '✕' : '⛶';
    $('#dsFs').title = on ? 'Izađi iz cijelog ekrana (Esc)' : 'Cijeli ekran (F)';
    $('#dsFs2').textContent = on ? '✕ Izađi iz cijelog ekrana' : '⛶ Cijeli ekran';
    lastSlip = -1;   // ponovno izračunaj veličinu imena na papiriću
  }

  function open(opts) {
    if (root) close();
    greeting = !!opts.greeting;   // Pozdravi iz Gojanca na kraju (samo 4. partija)
    if (greeting) { endEl.src = BASE + 'kraj.mp3?v=1'; endEl.load(); }
    names = (opts.names || []).slice(0, 12);
    if (names.length !== 8 && names.length !== 12) return;
    const G = names.length / 4;
    GROUPS = (opts.groups && opts.groups.length === G ? opts.groups : ['Stol 1', 'Stol 2', 'Stol 3'].slice(0, G)).map(g => String(g).toUpperCase());
    buildTimeline(names.length);
    ensureAssets();
    root = document.createElement('div'); root.className = 'ds-back'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Ždrijeb');
    root.innerHTML = `<div class="ds-box">
      <div class="ds-top"><b></b><button class="ds-btn" id="dsClose" title="Zatvori (Esc)">✕ Zatvori</button></div>
      <div class="ds-stage"><button class="ds-fs" id="dsFs" title="Cijeli ekran (F)" aria-label="Cijeli ekran">⛶</button>
      <div class="ds-tv">
        <video playsinline preload="auto" src="${BASE}zdrijeb.mp4"></video>
        <div class="ds-slip"></div>
        <div class="ds-gfx ds-pot"></div>
        <div class="ds-gfx ds-ext"><div class="h"></div><div class="b"></div></div>
        <div class="ds-intro"><img src="${BASE}kaposvar.jpg" alt="Kaposvár, glavni trg"><div class="cap"><b>UŽIVO</b><span>Kaposvár</span><i>Ždrijeb skupina počinje</i></div></div>
        <div class="ds-live">UŽIVO</div>
        <img class="ds-org" src="${BASE}cuefa.svg?v=2" alt="ČUEFA">
        <div class="ds-pc"><img src="${BASE}gojanec.jpg?v=5" alt="Tabla naselja Gojanec"><div class="cap"><b>GOJANEC</b><span>Pozdravi iz Gojanca</span><i>mjesta gdje je nastao ONK-BAK</i></div></div>
        <div class="ds-ty"><div class="t"><b>HVALA</b><span>Našem gostoljubivom domaćinu</span><em>Gospodin Tomislav Šipek „Ataturk“</em><i>koji nas je primio</i></div><div class="ph"><img src="${BASE}domacin.jpg?v=1" alt="Naš domaćin"></div></div>
        <div class="ds-final"></div>
        <div class="ds-outro"><img src="logo.png" alt="ONK-BAK"></div>
        <div class="ds-start"><span>▶ Pokreni ždrijeb</span></div>
      </div></div>
      <div class="ds-ctrl">
        <button class="ds-btn pri" id="dsGo">Pokreni ždrijeb</button>
        <button class="ds-btn" id="dsPause" disabled>Pauza</button>
        <button class="ds-btn" id="dsSkip">Preskoči na rezultat ⏭</button>
        <button class="ds-btn" id="dsFs2">⛶ Cijeli ekran</button>
        <label class="ds-snd"><input type="checkbox" id="dsSnd" checked> Zvuk</label>
        <label class="ds-snd"><input type="checkbox" id="dsVoice" checked> Glas</label>
      </div>
      <div class="ds-low" style="grid-template-columns:repeat(${G},1fr)">
        ${GROUPS.map((g, i) => `<div class="ds-grp"><h4>${g.charAt(0) + g.slice(1).toLowerCase()}</h4><ol id="dsG${i}"></ol></div>`).join('')}
      </div></div>`;
    document.body.appendChild(root);
    $('.ds-top b').textContent = opts.title || 'Ždrijeb';
    v = $('video'); slip = $('.ds-slip'); v.muted = true;
    mixEl = new Audio(); mixEl.preload = 'auto'; mixState = 'none';
    mixEl.addEventListener('ended', () => { if (mixMode && !v.ended) { v.pause(); } });
    v.addEventListener('ended', () => { running = false; $('.ds-live').classList.remove('on'); if (!skipped) { if (greeting) showGreeting(); else showFinal(true); } $('#dsPause').disabled = true; $('#dsGo').textContent = 'Pogledaj ponovno'; });
    $('#dsGo').addEventListener('click', () => { if (mixState === 'loading' || mixState === 'none') return;
      start(); $('#dsGo').textContent = 'Ispočetka'; });
    $('#dsPause').addEventListener('click', togglePause);
    $('#dsSkip').addEventListener('click', skip);
    $('#dsFs').addEventListener('click', e => { e.stopPropagation(); toggleFs(); });
    $('#dsFs2').addEventListener('click', () => toggleFs());
    document.addEventListener('fullscreenchange', fsChanged);
    document.addEventListener('webkitfullscreenchange', fsChanged);
    $('#dsClose').addEventListener('click', close);
    $('#dsSnd').addEventListener('change', () => { const m = !$('#dsSnd').checked; mixEl.muted = m; endEl.muted = m; if (!mixMode) v.muted = m; });
    $('#dsVoice').addEventListener('change', () => { if (!mixMode || mixEl.paused) prepareMix(); });
    $('.ds-tv').addEventListener('click', () => { if ($('.ds-intro').classList.contains('on') || $('.ds-outro').classList.contains('on') || $('.ds-final').classList.contains('on') || $('.ds-pc').classList.contains('on') || $('.ds-ty').classList.contains('on')) return; running ? togglePause() : start(); });
    document.addEventListener('keydown', onKey);
    new ResizeObserver(() => { lastSlip = -1; }).observe($('.ds-tv'));
    drawGfx(0);
    prepareMix();
    raf = requestAnimationFrame(tick);
    // ždrijeb se ne pokreće sam: zvuk smije krenuti samo na klik (inače ga iPhone i TV-i blokiraju)
  }
  return { open, close };
})();
