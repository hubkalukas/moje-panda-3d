(function () {
  var STORE_KEY = 'pandacare3d_web_v7';
  var CAT = window.PANDA_CATALOG;

  var FOODS = [
    { id: 0, name: 'Čerstvý bambus', desc: '+28 % sytost · +10 M odměna', cost: 0, hunger: 28, happy: 10, rewardCoins: 10, xp: 14, bg: '#2f854d', img: 'common/mg_bamboo.png' },
    { id: 1, name: 'Rýžová kulička', desc: '+44 % sytost · +18 % radost', cost: 25, hunger: 44, happy: 18, rewardCoins: 0, xp: 24, bg: '#c9782c', img: 'common/mg_bamboo.png' },
    { id: 2, name: 'Sladké jablko', desc: '+55 % sytost · +30 % radost', cost: 60, hunger: 55, happy: 30, rewardCoins: 0, xp: 36, bg: '#c94444', img: 'common/mg_peach.png' },
    { id: 3, name: 'Medový dortík', desc: '+75 % sytost · +45 % radost', cost: 180, hunger: 75, happy: 45, rewardCoins: 0, xp: 60, bg: '#c9881e', img: 'common/mg_peach.png' },
    { id: 4, name: 'Zlatý ramen', desc: '+100 % sytost · +70 % radost', cost: 1200, hunger: 100, happy: 70, rewardCoins: 0, xp: 140, bg: '#8a3fb8', img: 'common/mg_star.png' },
    { id: 5, name: 'Císařská hostina', desc: '100 % VŠE · +450 XP', cost: 12000, hunger: 100, happy: 100, rewardCoins: 0, xp: 450, bg: '#b87e14', img: 'common/mg_star.png' }
  ];

  // 16 3D Pandas (12 coin pandas + 4 exclusive Rebirth pandas!)
  var PANDAS = [
    { id: 0, name: 'Klasická panda', price: 0, mul: 1.0, img: 'common/panda_0.png', arm: '#242222' },
    { id: 1, name: 'Červená panda', price: 500, mul: 1.5, img: 'common/panda_1.png', arm: '#963417' },
    { id: 2, name: 'Sněžná panda', price: 1500, mul: 2.0, img: 'common/panda_2.png', arm: '#4c7ca8' },
    { id: 3, name: 'Sakurová panda', price: 4000, mul: 2.5, img: 'common/panda_3.png', arm: '#b84f7b' },
    { id: 4, name: 'Zlatavá panda', price: 10000, mul: 3.0, img: 'common/panda_4.png', arm: '#9c6416' },
    { id: 5, name: 'Smaragdová panda', price: 25000, mul: 4.0, img: 'common/panda_5.png', arm: '#18663e' },
    { id: 6, name: 'Královská fialová', price: 60000, mul: 5.0, img: 'common/panda_6.png', arm: '#5e2491' },
    { id: 7, name: 'Ohnivá panda', price: 140000, mul: 6.5, img: 'common/panda_7.png', arm: '#8c1d0e' },
    { id: 8, name: 'Kyber panda', price: 280000, mul: 8.0, img: 'common/panda_8.png', arm: '#182c4a' },
    { id: 9, name: 'Galaktická panda', price: 500000, mul: 10.0, img: 'common/panda_9.png', arm: '#321f6e' },
    { id: 10, name: 'Diamantová panda', price: 750000, mul: 12.5, img: 'common/panda_10.png', arm: '#3392b8' },
    { id: 11, name: 'Císařská zlatá', price: 1000000, mul: 16.0, img: 'common/panda_11.png', arm: '#b8760e' },
    { id: 12, name: 'Fénixová panda', price: 0, rbCost: 1, mul: 35.0, img: 'common/panda_12.png', arm: '#9c2214' },
    { id: 13, name: 'Časoprostorová', price: 0, rbCost: 2, mul: 80.0, img: 'common/panda_13.png', arm: '#0e7a68' },
    { id: 14, name: 'Plazmový titán', price: 0, rbCost: 3, mul: 180.0, img: 'common/panda_14.png', arm: '#7b1fa2' },
    { id: 15, name: 'Vesmírný Bůh', price: 0, rbCost: 5, mul: 500.0, img: 'common/panda_15.png', arm: '#b88b1e' }
  ];

  var HOUSES = [
    { id: 0, name: 'Zelená louka', desc: 'Otevřená bambusová zahrada', price: 0, bonus: 15, img: '' },
    { id: 1, name: 'Bambusová chýše', desc: 'Útulný 3D domek s lucernou', price: 100, bonus: 40, img: 'common/house_1.png' },
    { id: 2, name: 'Dřevěný srub', desc: 'Teplá 3D roubenka s květinami', price: 300, bonus: 90, img: 'common/house_2.png' },
    { id: 3, name: 'Japonská pagoda', desc: '3D pavilon s bonsají', price: 900, bonus: 200, img: 'common/house_3.png' },
    { id: 4, name: 'Pandí zámeček', desc: 'Pohádkový 3D hrad s věžičkami', price: 2500, bonus: 450, img: 'common/house_4.png' },
    { id: 5, name: 'Sakurový stromodům', desc: '3D domek v kvetoucí sakuře', price: 8000, bonus: 1100, img: 'common/house_5.png' },
    { id: 6, name: 'Křišťálové iglú', desc: '3D ledový domek s krbem', price: 24000, bonus: 2800, img: 'common/house_6.png' },
    { id: 7, name: 'Zlatý nebeský palác', desc: '3D mramorový palác se zlatem', price: 75000, bonus: 6500, img: 'common/house_7.png' },
    { id: 8, name: 'Smaragdová vila', desc: '3D moderní vila s bazénem', price: 200000, bonus: 14000, img: 'common/house_8.png' },
    { id: 9, name: 'Hvězdná observatoř', desc: '3D kosmická věž s planetami', price: 450000, bonus: 28000, img: 'common/house_9.png' },
    { id: 10, name: 'Diamantová citadela', desc: '3D vznášející se pevnost', price: 850000, bonus: 55000, img: 'common/house_10.png' }
  ];

  var LUXURY = [
    { id: 0, name: 'Bambusový mlýn', desc: 'Zvyšuje všechny vydělané mince', prices: [250, 1200, 6000, 25000, 90000], eff: '+30 % mincí / úroveň' },
    { id: 1, name: 'Královský šéfkuchař', desc: 'Krmení dává extra mince a XP', prices: [600, 3000, 14000, 55000, 180000], eff: '+40 % bonus z jídla' },
    { id: 2, name: 'Křišťálové lázně', desc: 'Mytí pandy přináší velké mince', prices: [1500, 7500, 30000, 110000, 320000], eff: '+60 % bonus z mytí' },
    { id: 3, name: 'Zahrada hojnosti', desc: 'Vyšší odměny v 3D minihře', prices: [4000, 18000, 70000, 220000, 520000], eff: '+50 % v Chytej bambus' },
    { id: 4, name: 'Diamantový trezor', desc: 'Každé pohlazení sype zlato', prices: [12000, 48000, 160000, 420000, 780000], eff: '+120 % za pohlazení' },
    { id: 5, name: 'Císařský poklad', desc: 'Královský násobič všech mincí', prices: [50000, 150000, 350000, 650000, 1000000], eff: '+100 % ke všem mincím!' },
    { id: 6, name: 'Zlatá panda banka', desc: 'Tiskne zlaté bambusové cihly', prices: [250000, 1000000, 4000000, 15000000, 50000000], eff: '+150 % ke všem mincím!' },
    { id: 7, name: 'Kosmický důl', desc: 'Těží drahokamy na oběžné dráze', prices: [1500000, 6000000, 20000000, 60000000, 150000000], eff: '+250 % ke všem mincím!' },
    { id: 8, name: 'Kvantová mincovna', desc: 'Násobí bohatství rychlostí světla', prices: [10000000, 35000000, 100000000, 250000000, 500000000], eff: '+400 % ke všem mincím!' },
    { id: 9, name: 'Galaktické impérium', desc: 'Nejvyšší luxus pro miliardové Rebirthy', prices: [50000000, 150000000, 400000000, 900000000, 2000000000], eff: '+800 % ke všem mincím!' }
  ];

  var DEFAULT_RIVALS = [
    { id: 'r1', name: 'Císař Max', score: 1250000, level: 30, pandaIdx: 11, hatIdx: 24, glassesIdx: 19, neckIdx: 25, houseIdx: 10 },
    { id: 'r2', name: 'Galaxie Klára', score: 620000, level: 26, pandaIdx: 9, hatIdx: 21, glassesIdx: 13, neckIdx: 22, houseIdx: 9 },
    { id: 'r3', name: 'Kyber Tomáš', score: 310000, level: 22, pandaIdx: 8, hatIdx: 11, glassesIdx: 21, neckIdx: 21, houseIdx: 8 },
    { id: 'r4', name: 'Sakura Eliška', score: 95000, level: 16, pandaIdx: 3, hatIdx: 9, glassesIdx: 6, neckIdx: 13, houseIdx: 5 },
    { id: 'r5', name: 'Vikingský Matěj', score: 28000, level: 11, pandaIdx: 5, hatIdx: 19, glassesIdx: 10, neckIdx: 24, houseIdx: 4 },
    { id: 'r6', name: 'Sněžná Sofie', score: 6500, level: 7, pandaIdx: 2, hatIdx: 6, glassesIdx: 16, neckIdx: 6, houseIdx: 2 },
    { id: 'r7', name: 'Červený Honza', score: 1400, level: 4, pandaIdx: 1, hatIdx: 2, glassesIdx: 3, neckIdx: 9, houseIdx: 1 }
  ];

  var TITLES = ['Mláďátko', 'Jedlík', 'Průzkumník', 'Zahradník', 'Stavitel', 'Módní ikona', 'Bambus mistr', 'Strážce', 'Šampion', 'Pandí král'];
  var MAX_LEVEL = 30, XP_PER_LEVEL = 60;
  var SYNC_SECRET = 'P4ND4#F1T5!9X7K@2026$Z';

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmtCoins(n) {
    if (n >= 1000000000000) return (Math.floor(n / 10000000000) / 100) + 'T M';
    if (n >= 1000000000) return (Math.floor(n / 10000000) / 100) + 'B M';
    if (n >= 1000000) return (Math.floor(n / 10000) / 100) + 'M M';
    if (n >= 10000) return (Math.floor(n / 100) / 10) + 'k M';
    return Math.floor(n) + ' M';
  }
  function getRebirthCost(rb) {
    return 500000000 * Math.pow(2, rb || 0);
  }
  function defOwned(len) { var a = [true]; for (var i = 1; i < len; i++) a.push(false); return a; }
  function arrToHex(arr) { var m = 0; for (var i = 0; i < arr.length; i++) if (arr[i]) m |= (1 << i); return (m >>> 0).toString(16); }
  function hexToArr(hex, len) {
    var m = parseInt(hex, 16); if (isNaN(m)) m = 1;
    var a = []; for (var i = 0; i < len; i++) a.push(i === 0 ? true : ((m & (1 << i)) !== 0)); return a;
  }
  function countOwned(arr) { var c = 0; for (var i = 1; i < arr.length; i++) if (arr[i]) c++; return c; }
  function vib(longMode) { try { if (window.PandaBridge) window.PandaBridge.vibrate(!!longMode); } catch (e) {} }
  function escHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  // Anti-cheat keyed MAC + Feistel obfuscation (100% identical to Watch Fit 5 v7 & Android!)
  function syncHash32(str, seed) {
    var h = (seed ^ 0x811c9dc5) >>> 0;
    for (var i = 0; i < str.length; i++) {
      h = (h ^ str.charCodeAt(i)) >>> 0;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    h = (h ^ (h >>> 16)) >>> 0;
    h = (h * 0x45d9f3b) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  }
  function computeQrMac(body) {
    var s = SYNC_SECRET + '|' + body + '|' + SYNC_SECRET;
    var h1 = syncHash32(s, 0x5a17c3d1);
    var h2 = syncHash32(body + '#' + h1 + '#' + SYNC_SECRET, 0x9e3779b9);
    return (h1.toString(36).padStart(4, '0').slice(-4) + h2.toString(36).padStart(4, '0').slice(-4)).toUpperCase();
  }
  function codeMac4(p1, p2) {
    var h = syncHash32(SYNC_SECRET + '|C16|' + p1 + '|' + p2, 0x3c6ef372);
    var h2 = syncHash32(h + '|' + p2 + '|' + SYNC_SECRET + '|' + p1, 0xbb67ae85);
    return String(((h ^ h2) >>> 0) % 10000).padStart(4, '0');
  }
  function scrambleDigits(digits12, mac4, decode) {
    var seed = syncHash32(SYNC_SECRET + '|MASK|' + mac4, 0x1f83d9ab);
    var out = '';
    for (var i = 0; i < 12; i++) {
      seed = syncHash32(String(seed) + ':' + i + ':' + mac4, 0x27d4eb2d);
      var k = seed % 10;
      var d = parseInt(digits12.charAt(i), 10) || 0;
      out += String(decode ? ((d + 10 - k) % 10) : ((d + k) % 10));
    }
    return out;
  }

  var state = {
    nick: 'Lukáš',
    coins: 200, xp: 0, hunger: 75, clean: 85, happy: 90, streak: 1,
    lastDay: todayStr(), fedToday: false, washedToday: false, lastTs: Date.now(),
    hatIdx: 0, glassesIdx: 0, neckIdx: 0, accIdx: 0, houseIdx: 0, pandaIdx: 0, themeMode: 0,
    ownedHats: defOwned(CAT.HATS.length),
    ownedGlasses: defOwned(CAT.GLASSES.length),
    ownedNecks: defOwned(CAT.NECKS.length),
    ownedAccs: defOwned(CAT.ACCS.length),
    ownedHouses: defOwned(HOUSES.length),
    ownedPandas: defOwned(PANDAS.length),
    lux: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    rebirths: 0,
    rebirthPts: 0,
    isDead: false,
    deathCount: 0,
    starveTicks: 0,
    syncSeq: 1,
    lastQrSig: '',
    friends: []
  };

  var washMode = false, washScrubs = 0, petCooldown = 0, feedFxTimer = null;
  var activePanel = window.innerWidth >= 900 ? 'leaderboard' : null;
  var wardTab = 0;
  var lbBuddyId = 'r1';
  var lbHugTimer = null;
  var btStatusMsg = 'Klepni na "Připojit BT" pro vyhledání HUAWEI WATCH FIT 5 v Huawei Zdraví.';
  var toastTimer = null;

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY) || localStorage.getItem('pandacare3d_android_v5');
      if (raw) Object.assign(state, JSON.parse(raw));
    } catch (e) {}
    if (!Array.isArray(state.friends)) state.friends = [];
    while (state.ownedPandas.length < PANDAS.length) state.ownedPandas.push(false);
    if (!Array.isArray(state.lux)) state.lux = [];
    while (state.lux.length < LUXURY.length) state.lux.push(0);
    if (typeof state.rebirths !== 'number') state.rebirths = 0;
    if (typeof state.rebirthPts !== 'number') state.rebirthPts = 0;
    if (typeof state.deathCount !== 'number') state.deathCount = 0;
    if (typeof state.starveTicks !== 'number') state.starveTicks = 0;
    applyDecay();
  }

  function persist() {
    state.lastTs = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    try {
      if (window.PandaBridge && window.PandaBridge.scheduleHungerReminder) {
        var hrs = Math.max(0.5, (state.hunger - 30) / 14.0);
        window.PandaBridge.scheduleHungerReminder(Math.round(hrs * 60));
      }
    } catch (e) {}
  }

  function getMul() {
    var p = PANDAS[state.pandaIdx] || PANDAS[0];
    var rbMul = 1 + (state.rebirths || 0) * 2;
    return p.mul * rbMul *
      (1 + (state.lux[0] || 0) * 0.30) *
      (1 + (state.lux[5] || 0) * 1.0) *
      (1 + (state.lux[6] || 0) * 1.5) *
      (1 + (state.lux[7] || 0) * 2.5) *
      (1 + (state.lux[8] || 0) * 4.0) *
      (1 + (state.lux[9] || 0) * 8.0);
  }
  function getHappyDrainMul() {
    return (state.isDead ? 3.0 : 1.0) + Math.min(4, state.deathCount || 0) * 0.75;
  }
  function calcLevel(xp) { return clamp(1 + Math.floor(xp / XP_PER_LEVEL), 1, MAX_LEVEL); }
  function calcMyScore() {
    var ownedScore = countOwned(state.ownedPandas) * 8000 + countOwned(state.ownedHouses) * 5000 +
      (countOwned(state.ownedHats) + countOwned(state.ownedGlasses) + countOwned(state.ownedNecks) + countOwned(state.ownedAccs)) * 600;
    var luxScore = state.lux.reduce(function (a, b) { return a + b; }, 0) * 12000;
    return state.coins + calcLevel(state.xp) * 500 + ownedScore + luxScore + (state.rebirths || 0) * 50000000;
  }

  function addXp(amt) {
    var o = calcLevel(state.xp);
    state.xp += amt;
    var n = calcLevel(state.xp);
    if (n > o) {
      var b = Math.round((n - o) * 60 * getMul());
      state.coins += b; state.happy = 100; vib(true);
      return 'LEVEL ' + n + '! +' + fmtCoins(b);
    }
    return '';
  }

  function applyDecay() {
    var now = Date.now();
    var hrs = Math.min(48, (now - (state.lastTs || now)) / 3600000);
    if (hrs > 0.015) {
      var rawHunger = state.hunger - hrs * 14.0;
      if (rawHunger <= -25 && !state.isDead) {
        state.isDead = true;
        state.deathCount = (state.deathCount || 0) + 1;
      }
      state.hunger = clamp(Math.round(rawHunger), 0, 100);
      state.clean = clamp(Math.round(state.clean - hrs * 8.0), 5, 100);
      state.happy = clamp(Math.round(state.happy - hrs * 5.0 * getHappyDrainMul()), 0, 100);
    }
    var td = todayStr();
    if (state.lastDay !== td) {
      var h = HOUSES[state.houseIdx] || HOUSES[0];
      var bonus = Math.round(h.bonus * getMul());
      state.coins += bonus;
      state.streak = (state.fedToday || state.washedToday) ? (state.streak + 1) : 1;
      state.lastDay = td; state.fedToday = false; state.washedToday = false;
      showToast('Nový den! Domek +' + fmtCoins(bonus), '#2f854d');
    } else if (state.isDead) {
      showToast('Panda zemřela hlady! Oživ ji!', '#c94444');
    } else if (state.hunger < 45) {
      showToast('Mám hlad! Nakrm mě!', '#d9483b');
    }
    persist();
  }

  // ==================== ANTI-CHEAT SYNC ====================
  function buildP6Payload() {
    state.syncSeq = (state.syncSeq || 1) + 1;
    persist();
    var core = [state.coins, state.xp, state.hunger, state.clean, state.happy, state.streak].join(',');
    var wear = [state.hatIdx, state.glassesIdx, state.neckIdx, state.accIdx, state.houseIdx, state.pandaIdx, state.themeMode].join(',');
    var o1 = [arrToHex(state.ownedHats), arrToHex(state.ownedGlasses), arrToHex(state.ownedNecks)].join(',');
    var o2 = [arrToHex(state.ownedAccs), arrToHex(state.ownedHouses), arrToHex(state.ownedPandas), state.lux.join('')].join(',');
    var nonce = String(state.syncSeq) + 't' + String(Math.floor(Date.now() / 1000) % 100000);
    var body = 'P6|' + core + '|' + wear + '|' + o1 + '|' + o2 + '|' + nonce;
    return body + '|' + computeQrMac(body);
  }

  function parseVerifiedP6(str) {
    if (!str || str.indexOf('P6|') !== 0) return { err: 'invalid' };
    var lp = str.lastIndexOf('|');
    if (lp < 10) return { err: 'invalid' };
    var body = str.slice(0, lp), sig = str.slice(lp + 1);
    if (computeQrMac(body) !== sig) return { err: 'forged' };
    var segs = body.split('|');
    if (segs.length < 6) return { err: 'invalid' };
    var c = segs[1].split(','), w = segs[2].split(','), o1 = segs[3].split(','), o2 = segs[4].split(',');
    if (c.length < 6 || w.length < 7 || o1.length < 3 || o2.length < 4) return { err: 'invalid' };
    return {
      err: null, sig: sig,
      coins: Math.max(0, parseInt(c[0], 10) || 0),
      xp: Math.max(0, parseInt(c[1], 10) || 0),
      hunger: clamp(parseInt(c[2], 10) || 75, 0, 100),
      clean: clamp(parseInt(c[3], 10) || 85, 5, 100),
      happy: clamp(parseInt(c[4], 10) || 90, 5, 100),
      streak: Math.max(1, parseInt(c[5], 10) || 1),
      hatIdx: clamp(parseInt(w[0], 10) || 0, 0, CAT.HATS.length - 1),
      glassesIdx: clamp(parseInt(w[1], 10) || 0, 0, CAT.GLASSES.length - 1),
      neckIdx: clamp(parseInt(w[2], 10) || 0, 0, CAT.NECKS.length - 1),
      accIdx: clamp(parseInt(w[3], 10) || 0, 0, CAT.ACCS.length - 1),
      houseIdx: clamp(parseInt(w[4], 10) || 0, 0, HOUSES.length - 1),
      pandaIdx: clamp(parseInt(w[5], 10) || 0, 0, PANDAS.length - 1),
      themeMode: clamp(parseInt(w[6], 10) || 0, 0, 2),
      ownedHats: hexToArr(o1[0], CAT.HATS.length),
      ownedGlasses: hexToArr(o1[1], CAT.GLASSES.length),
      ownedNecks: hexToArr(o1[2], CAT.NECKS.length),
      ownedAccs: hexToArr(o2[0], CAT.ACCS.length),
      ownedHouses: hexToArr(o2[1], HOUSES.length),
      ownedPandas: hexToArr(o2[2], PANDAS.length),
      lux: o2[3].split('').slice(0, 6).map(function (ch) { return clamp(parseInt(ch, 10) || 0, 0, 5); })
    };
  }

  function applyP6Payload(str) {
    var p = parseVerifiedP6(str.trim());
    if (p.err) return p.err;
    if (state.lastQrSig === p.sig) return 'replay';
    state.coins = p.coins; state.xp = p.xp; state.hunger = p.hunger; state.clean = p.clean; state.happy = p.happy; state.streak = p.streak;
    state.hatIdx = p.hatIdx; state.glassesIdx = p.glassesIdx; state.neckIdx = p.neckIdx; state.accIdx = p.accIdx;
    state.houseIdx = p.houseIdx; state.pandaIdx = p.pandaIdx; state.themeMode = p.themeMode;
    state.ownedHats = p.ownedHats; state.ownedGlasses = p.ownedGlasses; state.ownedNecks = p.ownedNecks;
    state.ownedAccs = p.ownedAccs; state.ownedHouses = p.ownedHouses; state.ownedPandas = p.ownedPandas;
    while (p.lux.length < 6) p.lux.push(0);
    state.lux = p.lux;
    state.lastQrSig = p.sig;
    persist(); renderAll();
    return 'ok';
  }

  function build16DigitEncryptedCodeForWatch() {
    var c = Math.max(0, Math.min(9800000, Math.round(state.coins)));
    var dec = 0;
    while (c >= 1000 && dec < 4) { c = Math.round(c / 10); dec++; }
    var step = clamp(Math.round(c / 20), 0, 49);
    var v1 = (((dec * 50 + step) * 12 + state.pandaIdx) * 11 + state.houseIdx) * 30 + clamp(calcLevel(state.xp) - 1, 0, 29);
    var p1 = String(v1).padStart(6, '0');
    var oPack = (((state.hatIdx * 26 + state.glassesIdx) * 26 + state.neckIdx) * 26 + state.accIdx);
    var luxBit = (state.lux[0] > 0 || state.lux[5] > 0) ? 1 : 0;
    var p2 = String(luxBit * 456976 + oPack).padStart(6, '0');
    var mac4 = codeMac4(p1, p2);
    var enc = scrambleDigits(p1 + p2, mac4, false) + mac4;
    return enc.slice(0, 4) + '-' + enc.slice(4, 8) + '-' + enc.slice(8, 12) + '-' + enc.slice(12, 16);
  }

  window.onWatchQrScanned = function (data) {
    var res = applyP6Payload(data);
    if (res === 'ok') { vib(true); bouncePanda(); showToast('Data nahrána! ' + fmtCoins(state.coins), '#1d7a8c'); }
    else if (res === 'replay') showToast('Tento kód už byl použit!', '#c9782c');
    else showToast('Neplatný nebo padělaný kód!', '#c94444');
  };
  window.onBtStatus = function (msg) {
    btStatusMsg = msg;
    var el = document.getElementById('bt-status-box');
    if (el) el.textContent = msg;
  };
  window.handleAndroidBack = function () {
    if (!document.getElementById('minigame').classList.contains('hidden')) { exitMiniGame(); return 'handled'; }
    if (activePanel && window.innerWidth < 900) { closePanel(); return 'handled'; }
    return 'exit';
  };

  // ==================== LEADERBOARD HELPER (WALK + SHOULDER HUG!) ====================
  function getLeaderboardEntries() {
    var myEntry = {
      id: 'me', me: true,
      name: state.nick || 'Lukáš',
      score: calcMyScore(),
      level: calcLevel(state.xp),
      pandaIdx: state.pandaIdx,
      hatIdx: state.hatIdx,
      glassesIdx: state.glassesIdx,
      neckIdx: state.neckIdx,
      houseIdx: state.houseIdx
    };
    var all = [myEntry].concat(DEFAULT_RIVALS).concat(state.friends);
    all.sort(function (a, b) { return b.score - a.score; });
    return all;
  }

  function renderMiniPandaHtml(entry) {
    var p = PANDAS[entry.pandaIdx] || PANDAS[0];
    var h = CAT.HATS[entry.hatIdx], g = CAT.GLASSES[entry.glassesIdx], n = CAT.NECKS[entry.neckIdx];
    function lay(it) {
      if (!it || !it.img) return '';
      return '<img class="outfit-img" src="' + it.img + '" style="left:' + it.lx + 'px;top:' + it.ly + 'px;width:' + it.w + 'px;height:' + it.h + 'px"/>';
    }
    return '<div class="lb-mini-wrap">' +
      '<img class="panda-base" src="' + p.img + '"/>' +
      lay(n) + lay(g) + lay(h) +
      '</div>';
  }

  window._triggerBuddyHug = function (buddyId) {
    if (buddyId) lbBuddyId = buddyId;
    renderPanelContent();
    setTimeout(function () {
      var duo = document.getElementById('lb-duo');
      if (!duo) return;
      duo.classList.remove('hugging', 'step-in');
      duo.classList.add('walking');
      void duo.offsetWidth;
      duo.classList.remove('walking');
      duo.classList.add('step-in');
      clearTimeout(lbHugTimer);
      lbHugTimer = setTimeout(function () {
        if (duo) { duo.classList.remove('step-in'); duo.classList.add('hugging'); }
      }, 1050);
    }, 30);
  };

  // ==================== UI RENDERING ====================
  function showToast(msg, bg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.style.background = bg || '#2f854d'; t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 2500);
  }
  function bouncePanda() {
    var a = document.getElementById('panda-anchor');
    a.classList.add('bounce'); setTimeout(function () { a.classList.remove('bounce'); }, 200);
  }
  function setLayer(id, item) {
    var el = document.getElementById(id);
    if (!item || !item.img) { el.classList.add('hidden'); return; }
    el.src = item.img; el.style.width = item.w + 'px'; el.style.height = item.h + 'px';
    el.style.left = item.lx + 'px'; el.style.top = item.ly + 'px'; el.classList.remove('hidden');
  }

  function renderAll() {
    var hr = new Date().getHours();
    var night = state.themeMode === 2 || (state.themeMode === 0 && (hr >= 19 || hr < 6));
    var bgImg = document.getElementById('scene-bg');
    var wantSrc = night ? 'common/phone_bg_night.jpg' : 'common/phone_bg_day.jpg';
    if (bgImg && bgImg.getAttribute('src') !== wantSrc) bgImg.setAttribute('src', wantSrc);
    document.getElementById('btn-day').textContent = night ? 'NOC' : 'DEN';

    var lvl = calcLevel(state.xp);
    var title = TITLES[clamp(Math.floor((lvl - 1) / 3), 0, TITLES.length - 1)];
    document.getElementById('hud-coins').textContent = fmtCoins(state.coins);
    var rbTag = state.rebirths > 0 ? (' · RB ' + state.rebirths) : '';
    var deadTag = state.deathCount > 0 ? (' · Radost x' + (Math.round(getHappyDrainMul() * 10) / 10) + '↓') : '';
    document.getElementById('hud-sub').textContent = 'L' + lvl + ' ' + title + ' · x' + (Math.round(getMul() * 10) / 10) + rbTag + deadTag;

    var anchor = document.getElementById('panda-anchor');
    anchor.classList.toggle('dead', !!state.isDead);
    var halo = document.getElementById('dead-halo');
    if (halo) halo.classList.toggle('hidden', !state.isDead);
    var deadBan = document.getElementById('dead-banner');
    if (deadBan) deadBan.classList.toggle('hidden', !state.isDead);

    var syt = document.getElementById('bar-syt');
    syt.style.width = Math.max(5, state.hunger) + '%';
    syt.style.background = state.hunger < 45 ? '#f05454' : '#50c878';
    document.getElementById('lbl-syt').classList.toggle('warn', state.hunger < 45);
    var df = document.getElementById('dock-feed');
    df.classList.toggle('d-red', state.hunger < 45); df.classList.toggle('d-green', state.hunger >= 45);

    var cis = document.getElementById('bar-cis');
    cis.style.width = Math.max(5, state.clean) + '%'; cis.style.background = state.clean < 35 ? '#f05454' : '#56c2ff';
    var rad = document.getElementById('bar-rad');
    rad.style.width = Math.max(5, state.happy) + '%'; rad.style.background = state.happy < 35 ? '#f05454' : '#ffbe3d';

    document.getElementById('panda-img').src = (PANDAS[state.pandaIdx] || PANDAS[0]).img;
    var h = HOUSES[state.houseIdx] || HOUSES[0];
    var hEl = document.getElementById('house-img');
    if (h.img) { hEl.src = h.img; hEl.classList.remove('hidden'); } else hEl.classList.add('hidden');

    document.getElementById('mud-1').classList.toggle('hidden', state.clean >= 55);
    document.getElementById('mud-2').classList.toggle('hidden', state.clean >= 55);

    setLayer('layer-acc', CAT.ACCS[state.accIdx]);
    setLayer('layer-neck', CAT.NECKS[state.neckIdx]);
    setLayer('layer-glasses', CAT.GLASSES[state.glassesIdx]);
    setLayer('layer-hat', CAT.HATS[state.hatIdx]);

    document.getElementById('dock-wash').textContent = washMode ? 'Hotovo' : 'Mýt';
    document.getElementById('wash-banner').classList.toggle('hidden', !washMode);
    if (washMode) {
      document.getElementById('wash-txt').textContent = 'Přejížděj nebo klepej! (' + washScrubs + '/3)';
      document.getElementById('wash-fill').style.width = Math.max(10, Math.round((washScrubs / 3) * 100)) + '%';
    }

    document.querySelectorAll('.dnav-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === activePanel);
    });
    if (activePanel) renderPanelContent();
  }

  // ==================== INTERACTIONS ====================
  window.toggleDayNight = function () {
    var hr = new Date().getHours();
    var night = state.themeMode === 2 || (state.themeMode === 0 && (hr >= 19 || hr < 6));
    state.themeMode = night ? 1 : 2;
    vib(false); persist(); renderAll();
  };

  window.toggleWash = function () {
    vib(false); washMode = !washMode; washScrubs = 0;
    var b = document.getElementById('layer-bubbles');
    if (washMode) { b.style.left = '10px'; b.style.top = '18px'; b.classList.remove('hidden'); }
    else b.classList.add('hidden');
    renderAll();
  };

  function scrubPanda() {
    if (!washMode) return;
    washScrubs += 1;
    var pos = [[2, 12], [22, 26], [6, 30], [18, 10]][washScrubs % 4];
    var b = document.getElementById('layer-bubbles');
    b.style.left = pos[0] + 'px'; b.style.top = pos[1] + 'px'; b.classList.remove('hidden');
    state.clean = clamp(state.clean + 32, 0, 100);
    state.happy = clamp(state.happy + 5, 0, 100);
    bouncePanda(); vib(false);

    if (washScrubs >= 3) {
      washMode = false; washScrubs = 0;
      setTimeout(function () { b.classList.add('hidden'); }, 500);
      state.clean = 100; state.hunger = clamp(state.hunger - 4, 0, 100); state.happy = clamp(state.happy + 15, 0, 100);
      var bonus = Math.round((state.washedToday ? 18 : 35) * getMul() * (1 + state.lux[2] * 0.6));
      state.washedToday = true; state.coins += bonus;
      var lm = addXp(24);
      persist(); renderAll(); vib(true);
      showToast(lm || ('Čisťounká! +' + fmtCoins(bonus)), lm ? '#c9881e' : '#2c7fb8');
    } else { persist(); renderAll(); }
  }

  window.revivePanda = function () {
    if (!state.isDead) return;
    state.isDead = false;
    state.starveTicks = 0;
    state.hunger = 75;
    state.clean = 80;
    state.happy = 65;
    vib(true); persist(); renderAll(); bouncePanda();
    showToast('Panda oživena! Radost ale ubývá rychleji (' + (Math.round(getHappyDrainMul() * 10) / 10) + 'x).', '#2c7fb8');
  };

  function playFeedAnimation(food) {
    var anchor = document.getElementById('panda-anchor');
    var fx = document.getElementById('feed-fx');
    var img = document.getElementById('feed-food-img');
    var lbl = document.getElementById('feed-pop-lbl');
    if (!anchor || !fx) return;
    if (img) img.src = food.img || 'common/mg_bamboo.png';
    if (lbl) lbl.textContent = 'Mňam! +' + food.hunger + ' %';
    anchor.classList.remove('eating');
    fx.classList.add('hidden');
    void anchor.offsetWidth;
    anchor.classList.add('eating');
    fx.classList.remove('hidden');
    clearTimeout(feedFxTimer);
    feedFxTimer = setTimeout(function () {
      anchor.classList.remove('eating');
      fx.classList.add('hidden');
    }, 1450);
  }

  function petPanda() {
    if (state.isDead) { showToast('Panda zemřela! Nejdřív ji oživ.', '#c94444'); return; }
    bouncePanda(); vib(false);
    state.happy = clamp(state.happy + 8, 0, 100);
    var lm = '', gain = 0;
    if (petCooldown === 0) {
      gain = Math.max(5, Math.round(6 * getMul() * (1 + state.lux[4] * 1.2)));
      state.coins += gain; lm = addXp(8); petCooldown = 2; persist();
    }
    renderAll();
    if (lm) showToast(lm, '#c9881e');
    else if (state.hunger < 45) showToast('Mám hlad! Nakrm mě!', '#d9483b');
    else if (state.clean < 50) showToast('Potřebuji umýt!', '#2c7fb8');
    else if (gain > 0) showToast('Spokojeně vrní! +' + fmtCoins(gain), '#2f854d');
  }

  var stageEl = document.getElementById('stage'), lastScrubT = 0;
  stageEl.addEventListener('click', function () { if (washMode) scrubPanda(); else petPanda(); });
  stageEl.addEventListener('touchmove', function () {
    if (!washMode) return;
    var now = Date.now(); if (now - lastScrubT > 340) { lastScrubT = now; scrubPanda(); }
  }, { passive: true });
  stageEl.addEventListener('mousemove', function (e) {
    if (!washMode || e.buttons !== 1) return;
    var now = Date.now(); if (now - lastScrubT > 340) { lastScrubT = now; scrubPanda(); }
  });

  // ==================== PANELS ====================
  window.openPanel = function (name) {
    washMode = false;
    document.getElementById('layer-bubbles').classList.add('hidden');
    activePanel = name;
    vib(false);
    document.getElementById('panel').classList.remove('closed');
    renderAll();
    if (name === 'leaderboard') window._triggerBuddyHug(lbBuddyId);
  };

  window.closePanel = function () {
    if (window.innerWidth >= 900) return;
    activePanel = null;
    document.getElementById('panel').classList.add('closed');
    renderAll();
  };

  function renderBuddyPawSvg(color, idSuffix, flip) {
    var tr = flip ? ' transform="translate(36,0) scale(-1,1)"' : '';
    return '<svg viewBox="0 0 36 32" width="34" height="30" aria-hidden="true">' +
      '<defs>' +
        '<radialGradient id="pawG' + idSuffix + '" cx="38%" cy="30%" r="72%">' +
          '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>' +
          '<stop offset="45%" stop-color="' + color + '"/>' +
          '<stop offset="100%" stop-color="#0d0d0d" stop-opacity="0.92"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<g' + tr + '>' +
        '<path d="M4,15 C6,5 20,4 28,11 C33,15 32,24 24,26 C15,28 5,24 4,15 Z" fill="' + color + '"/>' +
        '<path d="M4,15 C6,5 20,4 28,11 C33,15 32,24 24,26 C15,28 5,24 4,15 Z" fill="url(#pawG' + idSuffix + ')"/>' +
        '<ellipse cx="22" cy="19" rx="3.2" ry="2.6" fill="rgba(255,220,215,0.22)"/>' +
        '<circle cx="15" cy="15" r="2.1" fill="rgba(255,220,215,0.24)"/>' +
        '<circle cx="20" cy="12.5" r="2.1" fill="rgba(255,220,215,0.24)"/>' +
        '<circle cx="25.5" cy="13.5" r="2.0" fill="rgba(255,220,215,0.24)"/>' +
      '</g></svg>';
  }

  function renderBackArmsSvg(armL, armR) {
    return '<svg class="lb-back-arms" viewBox="0 0 210 62" aria-hidden="true">' +
      '<path d="M58,42 C88,16 140,14 176,30" fill="none" stroke="' + armL + '" stroke-width="19" stroke-linecap="round"/>' +
      '<path d="M58,40 C88,14 140,12 176,28" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M152,42 C122,16 70,14 34,30" fill="none" stroke="' + armR + '" stroke-width="19" stroke-linecap="round"/>' +
      '<path d="M152,40 C122,14 70,12 34,28" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="6" stroke-linecap="round"/>' +
    '</svg>';
  }

  function renderPanelContent() {
    var titleEl = document.getElementById('panel-title');
    var subEl = document.getElementById('panel-sub');
    var tabsEl = document.getElementById('panel-tabs');
    var bodyEl = document.getElementById('panel-body');
    subEl.textContent = fmtCoins(state.coins) + ' · Sytost ' + state.hunger + ' %';
    tabsEl.classList.add('hidden');
    tabsEl.innerHTML = '';

    if (activePanel === 'leaderboard') {
      var entries = getLeaderboardEntries();
      var myRank = entries.findIndex(function (e) { return e.me; }) + 1;
      var meEntry = entries[myRank - 1];
      var buddy = entries.find(function (e) { return e.id === lbBuddyId && !e.me; }) || entries.find(function (e) { return !e.me; });
      lbBuddyId = buddy.id;
      var armL = (PANDAS[meEntry.pandaIdx] || PANDAS[0]).arm;
      var armR = (PANDAS[buddy.pandaIdx] || PANDAS[0]).arm;

      titleEl.textContent = 'Žebříček přátel';
      subEl.textContent = 'Tvoje místo: #' + myRank + ' · Skóre ' + fmtCoins(meEntry.score).replace(' M', ' b.');

      bodyEl.innerHTML =
        '<div class="lb-stage">' +
          '<img class="lb-bg-img" src="common/phone_bg_day.jpg" alt="" />' +
          '<div class="lb-stage-vignette"></div>' +
          '<div class="lb-stage-caption">' +
            '<span class="lb-badge-title">#' + myRank + ' ' + escHtml(meEntry.name) + ' &amp; ' + escHtml(buddy.name) + '</span>' +
            '<button class="lb-hug-btn" onclick="window._triggerBuddyHug()">Oslavit spolu!</button>' +
          '</div>' +
          '<div class="lb-podium-floor"></div>' +
          '<div id="lb-duo" class="lb-duo hugging">' +
            renderBackArmsSvg(armL, armR) +
            '<div class="lb-panda-actor lb-p-left">' +
              renderMiniPandaHtml(meEntry) +
              '<div class="buddy-paw paw-on-left-shoulder">' + renderBuddyPawSvg(armR, 'R', false) + '</div>' +
              '<div class="lb-name-tag me">' + escHtml(meEntry.name) + '</div>' +
            '</div>' +
            '<div class="lb-panda-actor lb-p-right">' +
              renderMiniPandaHtml(buddy) +
              '<div class="buddy-paw paw-on-right-shoulder">' + renderBuddyPawSvg(armL, 'L', true) + '</div>' +
              '<div class="lb-name-tag">' + escHtml(buddy.name) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lb-sparkles">✦ ★ ✦</div>' +
        '</div>' +
        '<div class="nick-bar">' +
          '<input id="nick-in" class="txt-input" maxlength="16" value="' + escHtml(state.nick) + '" placeholder="Tvoje přezdívka"/>' +
          '<button class="small-btn" onclick="window._saveNick()">Uložit jméno</button>' +
        '</div>' +
        '<div class="stack-list">' +
          entries.map(function (e, idx) {
            var rk = idx + 1;
            var rCls = rk === 1 ? 'r1' : (rk === 2 ? 'r2' : (rk === 3 ? 'r3' : ''));
            var sel = !e.me && e.id === lbBuddyId;
            return '<div class="lb-row' + (e.me ? ' me' : '') + (sel ? ' selected' : '') + '" onclick="' + (e.me ? 'window._triggerBuddyHug()' : ("window._triggerBuddyHug('" + e.id + "')")) + '">' +
              '<div class="lb-rank ' + rCls + '">' + rk + '</div>' +
              '<img class="lb-avatar" src="' + (PANDAS[e.pandaIdx] || PANDAS[0]).img + '" loading="lazy" decoding="async"/>' +
              '<div class="lb-info"><div class="lb-pname">' + escHtml(e.name) + (e.me ? ' (Ty)' : '') + '</div>' +
              '<div class="lb-pmeta">L' + e.level + ' · ' + (PANDAS[e.pandaIdx] || PANDAS[0]).name + '</div></div>' +
              '<div class="lb-pts">' + fmtCoins(e.score).replace(' M', ' b.') + '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="sync-card" style="margin-top:12px">' +
          '<h3>Přidat kamaráda do žebříčku (Anti-Cheat P6)</h3>' +
          '<p>Vlož podepsaný P6 kód kamaráda (z mobilu, PC nebo hodinek). Nepadělatelný podpis ověří jeho pravé skóre a jeho panda se objeví v žebříčku.</p>' +
          '<div class="nick-bar"><input id="friend-name" class="txt-input" placeholder="Jméno kamaráda"/></div>' +
          '<div class="nick-bar"><input id="friend-p6" class="txt-input" placeholder="P6|...|MAC8"/>' +
          '<button class="small-btn" onclick="window._addFriendP6()">Přidat</button></div>' +
        '</div>';
    } else if (activePanel === 'feed') {
      titleEl.textContent = 'Nakrmit pandu';
      bodyEl.innerHTML = '<div class="stack-list">' + FOODS.map(function (f) {
        return '<div class="food-card"><div><h4>' + f.name + '</h4><p>' + f.desc + '</p></div>' +
          '<button class="buy-pill" style="width:104px;background:' + f.bg + '" onclick="window._buyFood(' + f.id + ')">' +
          (f.cost === 0 ? 'Zdarma' : fmtCoins(f.cost)) + '</button></div>';
      }).join('') + '</div>';
    } else if (activePanel === 'wardrobe') {
      titleEl.textContent = 'Šatník (100 3D kousků)';
      tabsEl.classList.remove('hidden');
      ['Hlava (25)', 'Brýle (25)', 'Krk (25)', 'Doplňky (25)'].forEach(function (lbl, idx) {
        var b = document.createElement('button');
        b.className = 'tab-btn' + (wardTab === idx ? ' active' : '');
        b.textContent = lbl;
        b.onclick = function () { wardTab = idx; vib(false); renderPanelContent(); };
        tabsEl.appendChild(b);
      });
      var list = [CAT.HATS, CAT.GLASSES, CAT.NECKS, CAT.ACCS][wardTab];
      var owned = [state.ownedHats, state.ownedGlasses, state.ownedNecks, state.ownedAccs][wardTab];
      var cur = [state.hatIdx, state.glassesIdx, state.neckIdx, state.accIdx][wardTab];
      bodyEl.innerHTML = '<div class="grid-3">' + list.map(function (it, i) {
        var isEq = cur === i, isOwn = owned[i];
        var cls = isEq ? 'bp-eq' : (isOwn ? 'bp-wear' : (state.coins >= it.price ? 'bp-buy' : 'bp-lock'));
        var txt = isEq ? 'Oblečeno' : (isOwn ? 'Obléct' : fmtCoins(it.price));
        return '<div class="item-card' + (isEq ? ' equipped' : '') + '">' +
          '<div class="item-thumb">' + (it.img ? '<img src="' + it.img + '" loading="lazy" decoding="async"/>' : '<span style="font-size:12px;color:#8ea699">Bez</span>') + '</div>' +
          '<div class="item-name">' + it.name + '</div>' +
          '<button class="buy-pill ' + cls + '" onclick="window._pickWard(' + i + ')">' + txt + '</button></div>';
      }).join('') + '</div>';
    } else if (activePanel === 'pandas') {
      titleEl.textContent = 'Pandy (16 3D druhů)';
      bodyEl.innerHTML = '<div class="grid-2">' + PANDAS.map(function (p, i) {
        var isEq = state.pandaIdx === i, isOwn = state.ownedPandas[i];
        var isRb = !!p.rbCost;
        var canBuy = isRb ? ((state.rebirthPts || 0) >= p.rbCost) : (state.coins >= p.price);
        var cls = isEq ? 'bp-eq' : (isOwn ? 'bp-wear' : (canBuy ? (isRb ? 'bp-rb' : 'bp-vio') : 'bp-lock'));
        var txt = isEq ? 'Aktivní' : (isOwn ? 'Vybrat' : (isRb ? (p.rbCost + ' RB') : fmtCoins(p.price)));
        return '<div class="item-card' + (isEq ? ' equipped' : '') + '">' +
          '<div class="item-thumb tall"><img src="' + p.img + '" loading="lazy" decoding="async"/></div>' +
          '<div class="item-name">' + p.name + (isRb ? ' ★' : '') + '</div>' +
          '<div class="item-bonus">Mince x' + p.mul + '</div>' +
          '<button class="buy-pill ' + cls + '" onclick="window._pickPanda(' + i + ')">' + txt + '</button></div>';
      }).join('') + '</div>';
    } else if (activePanel === 'rebirth') {
      var rbCost = getRebirthCost(state.rebirths || 0);
      var canRb = state.coins >= rbCost;
      var rbPandas = PANDAS.filter(function (p) { return !!p.rbCost; });
      titleEl.textContent = 'Rebirth (Znovuzrození)';
      subEl.textContent = 'Rebirth body: ' + (state.rebirthPts || 0) + ' RB · Celkem: ' + (state.rebirths || 0);
      bodyEl.innerHTML =
        '<div class="rebirth-hero">' +
          '<h3>Rebirth #' + ((state.rebirths || 0) + 1) + '</h3>' +
          '<p style="margin:0;font-size:12px;color:#d6c9e0;line-height:1.4">Sebere všechny mince, oblečky, domky i <strong>veškerý Luxus</strong>, ale <strong>všechny tvé Pandy zůstanou</strong>! Získáš +1 RB bod na legendární Rebirth pandy a trvalý bonus +200 % mincí.</p>' +
          '<div class="rebirth-stats">' +
            '<div class="rb-stat"><b>' + (state.rebirthPts || 0) + ' RB</b><span>Volné Rebirth body</span></div>' +
            '<div class="rb-stat"><b>x' + (1 + (state.rebirths || 0) * 2) + '</b><span>Trvalý Rebirth bonus</span></div>' +
          '</div>' +
          '<div class="rb-cost-box">Cena: ' + fmtCoins(rbCost) + '</div>' +
          '<button class="act-btn ' + (canRb ? 'bp-rb' : 'bp-lock') + '" onclick="window._doRebirth()">' +
            (canRb ? 'PROVÉST REBIRTH (+1 RB)' : ('Chybí ' + fmtCoins(Math.max(0, rbCost - state.coins)))) +
          '</button>' +
          '<div style="margin-top:8px;font-size:11px;color:#a8b8b0">1. = 500M · 2. = 1B · 3. = 2B · 4. = 4B ...</div>' +
        '</div>' +
        '<div class="grid-2">' + rbPandas.map(function (p) {
          var isEq = state.pandaIdx === p.id, isOwn = state.ownedPandas[p.id];
          var canBuy = (state.rebirthPts || 0) >= p.rbCost;
          var cls = isEq ? 'bp-eq' : (isOwn ? 'bp-wear' : (canBuy ? 'bp-rb' : 'bp-lock'));
          var txt = isEq ? 'Aktivní' : (isOwn ? 'Vybrat' : ('Koupit ' + p.rbCost + ' RB'));
          return '<div class="item-card' + (isEq ? ' equipped' : '') + '">' +
            '<div class="item-thumb tall"><img src="' + p.img + '" loading="lazy" decoding="async"/></div>' +
            '<div class="item-name">' + p.name + '</div>' +
            '<div class="item-bonus">Mince x' + p.mul + '</div>' +
            '<button class="buy-pill ' + cls + '" onclick="window._pickPanda(' + p.id + ')">' + txt + '</button></div>';
        }).join('') + '</div>';
    } else if (activePanel === 'houses') {
      titleEl.textContent = '3D Domečky (10 staveb)';
      bodyEl.innerHTML = '<div class="grid-2">' + HOUSES.map(function (h, i) {
        var isEq = state.houseIdx === i, isOwn = state.ownedHouses[i];
        var cls = isEq ? 'bp-eq' : (isOwn ? 'bp-wear' : (state.coins >= h.price ? 'bp-buy' : 'bp-lock'));
        var txt = isEq ? 'Bydlí tady' : (isOwn ? 'Nastěhovat' : fmtCoins(h.price));
        return '<div class="item-card' + (isEq ? ' equipped' : '') + '">' +
          '<div class="item-thumb tall">' + (h.img ? '<img src="' + h.img + '" loading="lazy" decoding="async"/>' : '<span style="color:#8ea699">Louka</span>') + '</div>' +
          '<div class="item-name">' + h.name + '</div>' +
          '<div class="item-bonus">+' + fmtCoins(h.bonus) + ' / den</div>' +
          '<button class="buy-pill ' + cls + '" onclick="window._pickHouse(' + i + ')">' + txt + '</button></div>';
      }).join('') + '</div>';
    } else if (activePanel === 'luxury') {
      titleEl.textContent = 'Luxusní vylepšení (10 úrovní až 2B)';
      bodyEl.innerHTML = '<div class="stack-list">' + LUXURY.map(function (u, i) {
        var lv = state.lux[i] || 0, isMax = lv >= 5, price = isMax ? 0 : u.prices[lv];
        var cls = isMax ? 'bp-eq' : (state.coins >= price ? 'bp-buy' : 'bp-lock');
        var txt = isMax ? 'MAX (5/5)' : ('Koupit ' + fmtCoins(price));
        return '<div class="item-card" style="align-items:stretch;text-align:left;padding:14px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center"><strong>' + u.name + '</strong><span style="color:#ffd15c;font-weight:800">' + lv + '/5</span></div>' +
          '<div class="item-desc" style="margin:4px 0">' + u.desc + ' · <span style="color:#6ce09a">' + u.eff + '</span></div>' +
          '<div class="lux-prog"><div class="lux-prog-fill" style="width:' + (lv * 20) + '%"></div></div>' +
          '<button class="buy-pill ' + cls + '" onclick="window._buyLux(' + i + ')">' + txt + '</button></div>';
      }).join('') + '</div>';
    } else if (activePanel === 'sync') {
      titleEl.textContent = 'Sync: Hodinky ↔ Mobil ↔ PC';
      var watchCode = build16DigitEncryptedCodeForWatch();
      var myP6 = buildP6Payload();
      var isAndroid = !!(window.PandaBridge && window.PandaBridge.scanQr);
      bodyEl.innerHTML =
        '<div class="sync-card">' +
          '<h3>1. Přenos do hodinek (Šifrovaný 16místný kód)</h3>' +
          '<p>Na hodinkách otevři <strong>SYNC → Z mobilu</strong> a zadej tento kód (přenese mince, pandu, domek, všechny 4 oblečky i level; chráněný MAC podpisem):</p>' +
          '<div class="sync-code-box">' + watchCode + '</div>' +
        '</div>' +
        '<div class="sync-card">' +
          '<h3>2. Plný přenos mezi Hodinkami, Mobilem a PC (P6 Anti-Cheat)</h3>' +
          '<p>Přenáší 100 % všeho (všech 12 pand, 100 oblečků, 10 domků i 6 luxusních vylepšení).</p>' +
          (isAndroid ? '<button class="act-btn a-teal" style="margin-bottom:10px" onclick="window._scanQr()">Naskenovat QR z hodinek</button>' : '') +
          '<div class="sync-code-box p6-box" id="my-p6-box">' + myP6 + '</div>' +
          '<button class="act-btn a-dark" style="margin-bottom:10px" onclick="window._copyP6()">Zkopírovat můj P6 kód</button>' +
          '<div class="nick-bar"><input id="import-p6" class="txt-input" placeholder="Vlož P6|...|MAC8 kód"/><button class="small-btn" onclick="window._importP6()">Načíst</button></div>' +
        '</div>' +
        (isAndroid ? (
          '<div class="sync-card">' +
            '<h3>3. Bluetooth Sync (Huawei Wear Engine)</h3>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
              '<button class="act-btn a-dark" onclick="window._btConnect()">Připojit BT</button>' +
              '<button class="act-btn a-green" onclick="window._btSend()">Odeslat do hodinek</button>' +
            '</div>' +
            '<div id="bt-status-box" class="bt-status">' + btStatusMsg + '</div>' +
          '</div>'
        ) : '');
    }
  }

  window._saveNick = function () {
    var inp = document.getElementById('nick-in');
    if (inp && inp.value.trim()) {
      state.nick = inp.value.trim().slice(0, 16);
      persist(); renderAll(); showToast('Přezdívka uložena!', '#2f854d');
    }
  };
  window._addFriendP6 = function () {
    var nEl = document.getElementById('friend-name');
    var pEl = document.getElementById('friend-p6');
    var parsed = parseVerifiedP6(pEl ? pEl.value.trim() : '');
    if (parsed.err) { showToast('Padělaný nebo neplatný P6 kód!', '#c94444'); return; }
    var fn = (nEl && nEl.value.trim()) ? nEl.value.trim().slice(0, 16) : ('Hráč #' + (state.friends.length + 1));
    var fScore = parsed.coins + calcLevel(parsed.xp) * 500 + countOwned(parsed.ownedPandas) * 8000 + countOwned(parsed.ownedHouses) * 5000;
    var fId = 'fr_' + Date.now();
    state.friends.push({
      id: fId, name: fn, score: fScore, level: calcLevel(parsed.xp),
      pandaIdx: parsed.pandaIdx, hatIdx: parsed.hatIdx, glassesIdx: parsed.glassesIdx, neckIdx: parsed.neckIdx, houseIdx: parsed.houseIdx
    });
    persist(); showToast('Kamarád ' + fn + ' ověřen a přidán!', '#2f854d');
    window._triggerBuddyHug(fId);
  };
  window._copyP6 = function () {
    var el = document.getElementById('my-p6-box');
    if (!el) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(el.textContent).then(function () { showToast('P6 kód zkopírován!', '#1d7a8c'); });
    } else showToast('Vyber a zkopíruj kód výše', '#1d7a8c');
  };
  window._importP6 = function () {
    var inp = document.getElementById('import-p6');
    if (inp && inp.value.trim()) window.onWatchQrScanned(inp.value.trim());
  };

  window._buyFood = function (id) {
    if (state.isDead) { showToast('Panda zemřela! Nejdřív klikni na Oživit.', '#c94444'); return; }
    var f = FOODS[id];
    if (state.coins < f.cost) { vib(false); showToast('Chybí mince: ' + fmtCoins(f.cost), '#c94444'); return; }
    state.coins -= f.cost;
    var chef = 1 + state.lux[1] * 0.4, daily = !state.fedToday ? 25 : 0;
    state.fedToday = true;
    state.starveTicks = 0;
    var gain = Math.round((f.rewardCoins + daily) * getMul() * chef);
    state.coins += gain;
    state.hunger = clamp(state.hunger + f.hunger, 0, 100);
    state.happy = clamp(state.happy + f.happy, 0, 100);
    var lm = addXp(Math.round(f.xp * chef));
    persist(); closePanel(); vib(false); renderAll();
    playFeedAnimation(f);
    showToast(lm || (gain > 0 ? ('Mňam! +' + fmtCoins(gain)) : ('Mňam! ' + f.name)), f.bg);
  };
  window._pickWard = function (idx) {
    var list = [CAT.HATS, CAT.GLASSES, CAT.NECKS, CAT.ACCS][wardTab];
    var owned = [state.ownedHats, state.ownedGlasses, state.ownedNecks, state.ownedAccs][wardTab];
    var it = list[idx];
    if (!owned[idx]) {
      if (state.coins < it.price) { vib(false); return; }
      state.coins -= it.price; owned[idx] = true; state.happy = clamp(state.happy + 15, 0, 100); addXp(25);
    }
    if (wardTab === 0) state.hatIdx = idx; else if (wardTab === 1) state.glassesIdx = idx;
    else if (wardTab === 2) state.neckIdx = idx; else state.accIdx = idx;
    persist(); vib(false); renderAll();
  };
  window._pickPanda = function (idx) {
    var p = PANDAS[idx];
    if (!state.ownedPandas[idx]) {
      if (p.rbCost) {
        if ((state.rebirthPts || 0) < p.rbCost) { vib(false); showToast('Potřebuješ ' + p.rbCost + ' RB!', '#c92a58'); return; }
        state.rebirthPts -= p.rbCost;
      } else {
        if (state.coins < p.price) { vib(false); return; }
        state.coins -= p.price;
      }
      state.ownedPandas[idx] = true; state.happy = 100; addXp(90); vib(true);
    } else vib(false);
    state.pandaIdx = idx; persist(); closePanel(); bouncePanda(); renderAll();
    showToast('Nová panda: ' + p.name + '!', p.rbCost ? '#c92a58' : '#7b3fb5');
  };
  window._doRebirth = function () {
    var cost = getRebirthCost(state.rebirths || 0);
    if (state.coins < cost) { vib(false); showToast('Potřebuješ ' + fmtCoins(cost) + '!', '#c94444'); return; }
    state.rebirths = (state.rebirths || 0) + 1;
    state.rebirthPts = (state.rebirthPts || 0) + 1;
    // Reset EVERYTHING (coins, XP, outfits, houses, ALL Luxury) EXCEPT Pandas!
    state.coins = 200;
    state.xp = 0;
    state.hatIdx = 0; state.glassesIdx = 0; state.neckIdx = 0; state.accIdx = 0; state.houseIdx = 0;
    state.ownedHats = defOwned(CAT.HATS.length);
    state.ownedGlasses = defOwned(CAT.GLASSES.length);
    state.ownedNecks = defOwned(CAT.NECKS.length);
    state.ownedAccs = defOwned(CAT.ACCS.length);
    state.ownedHouses = defOwned(HOUSES.length);
    state.lux = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    state.hunger = 100; state.clean = 100; state.happy = 100;
    state.isDead = false; state.starveTicks = 0;
    persist(); vib(true); bouncePanda(); renderAll();
    showToast('REBIRTH #' + state.rebirths + '! +1 RB bod a bonus x' + (1 + state.rebirths * 2) + '!', '#c92a58');
  };
  window._pickHouse = function (idx) {
    var h = HOUSES[idx];
    if (!state.ownedHouses[idx]) {
      if (state.coins < h.price) { vib(false); return; }
      state.coins -= h.price; state.ownedHouses[idx] = true; state.happy = 100; addXp(60); vib(true);
    } else vib(false);
    state.houseIdx = idx; persist(); closePanel(); bouncePanda(); renderAll();
    showToast('Nový domov: ' + h.name + '!', '#2f854d');
  };
  window._buyLux = function (idx) {
    var u = LUXURY[idx], lv = state.lux[idx] || 0;
    if (lv >= 5 || state.coins < u.prices[lv]) { vib(false); return; }
    state.coins -= u.prices[lv]; state.lux[idx] = lv + 1; addXp(80);
    persist(); vib(true); renderAll();
  };
  window._scanQr = function () { if (window.PandaBridge && window.PandaBridge.scanQr) window.PandaBridge.scanQr(); };
  window._btConnect = function () { if (window.PandaBridge && window.PandaBridge.btConnect) window.PandaBridge.btConnect(); };
  window._btSend = function () { if (window.PandaBridge && window.PandaBridge.btSend) window.PandaBridge.btSend(buildP6Payload()); };

  // ==================== 60 FPS 3D MINI-GAME (+ PC KEYBOARD ARROWS / A-D!) ====================
  var mgRun = false, mgRaf = null, mgLastT = 0, mgSpawnT = 0;
  var mgCol = 1, mgScore = 0, mgTime = 28, mgStreak = 0, mgCombo = 1, mgBest = 1, mgCaught = 0;
  var mgItems = [], MG_LANES = [20, 50, 80], mgPopT = null;

  window.openMiniGame = function () {
    washMode = false;
    if (window.innerWidth < 900) closePanel();
    document.getElementById('minigame').classList.remove('hidden');
    document.getElementById('mg-result').classList.add('hidden');
    mgCol = 1; mgScore = 0; mgTime = 28; mgStreak = 0; mgCombo = 1; mgBest = 1; mgCaught = 0;
    mgItems = []; mgSpawnT = 0; mgRun = true; mgLastT = performance.now();
    document.getElementById('mg-items-layer').innerHTML = '';
    updateMgHud(); updateMgLane();
    if (mgRaf) cancelAnimationFrame(mgRaf);
    mgRaf = requestAnimationFrame(mgLoop);
  };
  window.exitMiniGame = function () {
    mgRun = false; if (mgRaf) { cancelAnimationFrame(mgRaf); mgRaf = null; }
    document.getElementById('minigame').classList.add('hidden'); renderAll();
  };
  window.mgMove = function (d) { if (!mgRun) return; mgCol = clamp(mgCol + d, 0, 2); updateMgLane(); };
  function updateMgLane() {
    document.getElementById('mg-catcher').style.left = MG_LANES[mgCol] + '%';
    for (var i = 0; i < 3; i++) document.getElementById('mg-pad-' + i).classList.toggle('active', i === mgCol);
  }
  function updateMgHud() {
    document.getElementById('mg-score').textContent = '+' + fmtCoins(mgScore);
    document.getElementById('mg-combo').textContent = 'x' + mgCombo;
    document.getElementById('mg-time').textContent = Math.ceil(mgTime) + 's';
    var f = document.getElementById('mg-time-fill');
    f.style.width = clamp((mgTime / 28) * 100, 2, 100) + '%';
    f.style.background = mgTime <= 6 ? '#f05454' : '#50c878';
  }
  function showMgPop(txt, bg) {
    var p = document.getElementById('mg-pop');
    p.textContent = txt; p.style.background = bg; p.classList.remove('hidden');
    clearTimeout(mgPopT); mgPopT = setTimeout(function () { p.classList.add('hidden'); }, 900);
  }

  var mgField = document.getElementById('mg-field');
  function pickLane(e) {
    if (!mgRun) return;
    var x = e.touches ? e.touches[0].clientX : e.clientX;
    var rect = mgField.getBoundingClientRect();
    var rel = (x - rect.left) / rect.width;
    mgCol = rel < 0.34 ? 0 : (rel > 0.66 ? 2 : 1);
    updateMgLane();
  }
  mgField.addEventListener('touchstart', pickLane, { passive: true });
  mgField.addEventListener('touchmove', pickLane, { passive: true });
  mgField.addEventListener('mousedown', pickLane);
  window.addEventListener('keydown', function (e) {
    if (!mgRun) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') window.mgMove(-1);
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') window.mgMove(1);
    else if (e.key === 'Escape') window.exitMiniGame();
  });

  function mgLoop(now) {
    if (!mgRun) return;
    var dt = Math.min(0.05, (now - mgLastT) / 1000); mgLastT = now;
    mgTime -= dt; if (mgTime <= 0) { finishMiniGame(); return; }
    var fh = mgField.clientHeight || 480;
    mgSpawnT += dt;
    if (mgSpawnT >= 0.52) {
      mgSpawnT = 0;
      var lane = Math.floor(Math.random() * 3), r = Math.random();
      var kind = r < 0.22 ? 'mud' : (r < 0.34 ? 'peach' : (r < 0.58 ? 'star' : 'bamboo'));
      var img = document.createElement('img'); img.className = 'mg-drop'; img.src = 'common/mg_' + kind + '.png';
      img.style.left = MG_LANES[lane] + '%'; img.style.top = '-58px';
      document.getElementById('mg-items-layer').appendChild(img);
      mgItems.push({ el: img, lane: lane, y: -58, spd: (kind === 'peach' ? 275 : 245) * (fh / 480), kind: kind });
    }
    var catchY = fh - 118, mgMul = getMul() * (1 + state.lux[3] * 0.5);
    for (var i = mgItems.length - 1; i >= 0; i--) {
      var it = mgItems[i]; it.y += it.spd * dt; it.el.style.top = it.y + 'px';
      if (it.y >= catchY && it.y <= fh - 36 && it.lane === mgCol) {
        if (it.kind === 'mud') {
          mgStreak = 0; mgCombo = 1; state.clean = clamp(state.clean - 8, 5, 100);
          showMgPop('AU! Špičaté bláto!', '#c94444'); vib(true);
        } else {
          mgCaught += 1; mgStreak += 1;
          mgCombo = mgStreak >= 8 ? 3 : (mgStreak >= 4 ? 2 : 1);
          if (mgCombo > mgBest) mgBest = mgCombo;
          var cEl = document.getElementById('mg-catcher'); cEl.classList.add('hop');
          setTimeout(function () { cEl.classList.remove('hop'); }, 120);
          if (it.kind === 'peach') {
            var g = Math.round(24 * mgCombo * mgMul); mgScore += g; mgTime = Math.min(34, mgTime + 3);
            showMgPop('BONUS +' + fmtCoins(g) + ' · +3s!', '#c94466'); vib(true);
          } else if (it.kind === 'star') {
            var s = Math.round(14 * mgCombo * mgMul); mgScore += s; showMgPop('HVĚZDA +' + fmtCoins(s), '#c9881e'); vib(false);
          } else {
            var b = Math.round(8 * mgCombo * mgMul); mgScore += b; showMgPop('BAMBUS +' + fmtCoins(b), '#2f854d'); vib(false);
          }
        }
        it.el.remove(); mgItems.splice(i, 1);
      } else if (it.y > fh + 10) {
        if (it.kind !== 'mud') { mgStreak = 0; mgCombo = 1; }
        it.el.remove(); mgItems.splice(i, 1);
      }
    }
    updateMgHud(); mgRaf = requestAnimationFrame(mgLoop);
  }

  function finishMiniGame() {
    mgRun = false;
    var earned = Math.max(Math.round(15 * getMul()), mgScore);
    state.coins += earned; state.hunger = clamp(state.hunger - 8, 0, 100); state.happy = clamp(state.happy + 20, 0, 100);
    addXp(28 + Math.min(40, mgCaught * 2)); persist(); vib(true);
    document.getElementById('mg-res-coins').textContent = '+' + fmtCoins(earned);
    document.getElementById('mg-res-stat').textContent = 'Chyceno: ' + mgCaught + ' · Max x' + mgBest;
    document.getElementById('mg-result').classList.remove('hidden');
  }

  setInterval(function () {
    if (petCooldown > 0) petCooldown--;
    var hDrain = Math.max(1, Math.round(getHappyDrainMul()));
    if (state.isDead) {
      state.happy = clamp(state.happy - hDrain, 0, 100);
      persist(); renderAll();
      return;
    }
    if (state.hunger > 0) {
      state.hunger = clamp(state.hunger - 1, 0, 100);
      state.starveTicks = 0;
      if (state.hunger < 35 || state.deathCount > 0) {
        state.happy = clamp(state.happy - (state.hunger < 35 ? hDrain : Math.max(1, Math.floor(hDrain / 2))), 0, 100);
      }
      if (!mgRun && (state.hunger === 40 || state.hunger === 20)) showToast('Kručí mi v bříšku! Dej jídlo!', '#d9483b');
      persist(); renderAll();
    } else {
      state.starveTicks = (state.starveTicks || 0) + 1;
      state.happy = clamp(state.happy - hDrain, 0, 100);
      if (state.starveTicks >= 3) {
        state.isDead = true;
        state.deathCount = (state.deathCount || 0) + 1;
        vib(true);
        showToast('Panda zemřela hlady! Radost ubývá rychleji!', '#c94444');
      } else if (!mgRun) {
        showToast('UMÍRÁM HLADY! Rychle mě nakrm!', '#c94444');
      }
      persist(); renderAll();
    }
  }, 18000);

  loadState();
  renderAll();
  if (activePanel === 'leaderboard') window._triggerBuddyHug(lbBuddyId);

  // Dismiss instant boot loader once first hero image is ready (or within 450ms max)
  (function hideBoot() {
    var loader = document.getElementById('boot-loader');
    if (!loader) return;
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      loader.classList.add('done');
      setTimeout(function () { if (loader.parentNode) loader.remove(); }, 300);
    }
    var bg = document.getElementById('scene-bg');
    if (bg && bg.complete) requestAnimationFrame(finish);
    else if (bg) { bg.addEventListener('load', finish, { once: true }); bg.addEventListener('error', finish, { once: true }); }
    setTimeout(finish, 450);
  })();

  // Register offline/fast-cache Service Worker on HTTPS (GitHub Pages)
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
})();
