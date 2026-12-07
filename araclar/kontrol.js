// Soru denetimi / question audit (read-only).
// Kullanım / usage:
//   node araclar/kontrol.js                 tüm dersler, özet / all courses, summary
//   node araclar/kontrol.js 1016            tek ders / one course
//   node araclar/kontrol.js 1016 --liste    doğru şıkkın en uzun olduğu soruları da listeler
//                                           also lists questions whose correct option is the longest
//   node araclar/kontrol.js 1016 --sayfa    kaynağı (k) günün sayfa aralığı dışında kalan günlük soruları listeler
//                                           lists daily questions whose source page (k) is outside the day's page range
// Also checks that program.js and the content files match, and that the shuffle rule in
// araclar/yukle.js is the same as the one in ortak/js/app.js.
// Hata (biçim hatası, soru sayısı, belirgin uzun doğru şık) varsa çıkış kodu 1'dir.
// Exit code 1 if any error (format, question count, clearly longest correct option).
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { KOK, SABIT_SIK, SAYISAL_SIK, sabitMi, yukle, sorular, secilenler } = require("./yukle");

const argv = process.argv.slice(2);
const liste = argv.includes("--liste");
const sayfaListe = argv.includes("--sayfa");
// Statement lists ("Yalnız I", "I ve II") whose order is meaningful; they are not length-checked.
const ROMA_SIK = /^(Yalnız\s+(I|II|III|IV|V)\b|(I|II|III|IV|V)(\s|,|$))/;

// The app and the tools must use the same shuffle rule.
const genelHata = [];
const app = fs.readFileSync(path.join(KOK, "ortak", "js", "app.js"), "utf8");
for (const [ad, re] of [["SABIT_SIK", SABIT_SIK], ["SAYISAL_SIK", SAYISAL_SIK]]) {
  const m = app.match(new RegExp("var " + ad + " = /(.*)/;"));
  if (!m || m[1] !== re.source) genelHata.push(ad + ": araclar/yukle.js ile ortak/js/app.js farklı / differs between the tools and the app");
}

// Course plans: each level's program.js, loaded in order (Level 2 builds on Level 1, Level 3 on Level 2).
// A shared course is checked against the plan of the level that owns its files.
const plan = {};
{
  const pencere = {};
  for (const duzey of fs.readdirSync(KOK).filter(x => /^duzey-\d+$/.test(x)).sort()) {
    const dosya = path.join(KOK, duzey, "uygulama", "veri", "program.js");
    if (!fs.existsSync(dosya)) continue;
    vm.runInNewContext(fs.readFileSync(dosya, "utf8"), { window: pencere, Object });
    for (const d of pencere.SPL_PROGRAM.dersler) if (!d.kok && !plan[d.kod]) plan[d.kod] = d;
  }
}
const GUN_SORU = 8, SONU_SORU = 25, DENEME_SORU = 50, GUCLU = 1.3;
// Highest allowed rate (%) of questions whose correct option is the longest; chance is 20%.
const SINIR = 28;

let toplamHata = genelHata.length;
genelHata.forEach(h => console.log("HATA  " + h));
const satirlar = [];

for (const d of secilenler(argv)) {
  const S = yukle(d.klasor);
  const hatalar = S.hatalar.slice();
  const uyari = [];

  // program.js and the files on disk must match: the app loads only days marked hazir: true.
  const P = plan[d.kod];
  if (!P) hatalar.push("program.js içinde ders yok / course missing from program.js");
  else {
    for (const g of P.gunler) {
      if (g.hazir && !S.gunler[g.no]) hatalar.push("gün " + g.no + ": hazir: true ama dosya yok / marked ready but no file");
    }
    for (const no of Object.keys(S.gunler)) {
      const g = P.gunler.find(x => x.no === Number(no));
      if (!g) hatalar.push("gün " + no + ": dosya var ama program.js'te gün yok / file but no day in program.js");
      else if (!g.hazir) hatalar.push("gün " + no + ": dosya var ama hazir: false (uygulama yüklemez) / file not loaded by the app");
    }
    if (!!S.sonu !== !!P.dersSonu) hatalar.push("ders-sonu.js ile program.js'teki dersSonu uyuşmuyor / dersSonu flag mismatch");
    if (!!S.deneme !== !!P.deneme) hatalar.push("deneme.js ile program.js'teki deneme uyuşmuyor / deneme flag mismatch");
  }
  let sayfaDisi = 0;

  for (const [no, v] of Object.entries(S.gunler)) {
    if (!v.okuma) hatalar.push("gün " + no + ": okuma yok / no reading");
    if ((v.sorular || []).length !== GUN_SORU) hatalar.push("gün " + no + ": " + (v.sorular || []).length + " soru (beklenen " + GUN_SORU + ")");
  }
  if (S.sonu && S.sonu.sorular.length !== SONU_SORU) hatalar.push("ders sonu: " + S.sonu.sorular.length + " soru (beklenen " + SONU_SORU + ")");
  if (S.deneme && S.deneme.sorular.length !== DENEME_SORU) hatalar.push("deneme: " + S.deneme.sorular.length + " soru (beklenen " + DENEME_SORU + ")");

  const Q = sorular(S);
  let karisik = 0, enUzun = 0;
  const dag = [0, 0, 0, 0, 0], sabitDag = [0, 0, 0, 0, 0];

  for (const { id, q } of Q) {
    if (!q.s || !Array.isArray(q.c) || q.c.length !== 5 || !Number.isInteger(q.d) || q.d < 0 || q.d > 4 || !q.a || !q.k) {
      hatalar.push(id + ": biçim hatası / bad format (s, c[5], d 0-4, a, k)");
      continue;
    }
    if (new Set(q.c.map(c => String(c).trim())).size !== 5) hatalar.push(id + ": tekrarlı şık / duplicate option");
    if (!new RegExp("^" + d.kod + " ").test(q.k)) uyari.push(id + ": kaynak '" + q.k + "' ders koduyla başlamıyor");
    const gm = id.match(/^g(\d+)\./), gun = gm && P && P.gunler.find(x => x.no === Number(gm[1]));
    if (gun) {
      const sayfalar = (String(q.k).replace(/^.*?s\.\s*/, "").match(/\d+/g) || []).map(Number);
      if (sayfalar.some(n => n < gun.sayfa[0] || n > gun.sayfa[1])) {
        sayfaDisi++;
        if (sayfaListe) uyari.push(id + ": kaynak " + q.k + " günün aralığı dışında [" + gun.sayfa.join("–") + "]");
      }
    }
    dag[q.d]++;
    // Roma rakamlı ve sayısal şıklarda sıra anlamlıdır; uzunluk denetlenmez.
    // "Yalnız ..." veya "Hiçbiri" yüzünden sabit kalan sorular karıştırılmadığı için uzunluk yine denetlenir.
    // Roman-numeral and numeric option sets keep a meaningful order, so length is not checked there;
    // sets that stay fixed only because of "Yalnız ..."/"Hiçbiri" are still checked.
    if (sabitMi(q)) {
      sabitDag[q.d]++;
      const anlamliSira = q.sabit || q.c.some(c => ROMA_SIK.test(String(c).trim())) ||
        q.c.every(c => SAYISAL_SIK.test(String(c).trim()));
      if (anlamliSira) continue;
    }
    karisik++;
    const L = q.c.map(c => String(c).length);
    const mx = Math.max(...L);
    if (L[q.d] !== mx) continue;
    // Ties share the credit: if k options tie for longest, the correct one counts 1/k,
    // so a set with no length cue at all scores the chance rate (20%).
    enUzun += 1 / L.filter(x => x === mx).length;
    const ikinci = [...L].sort((a, b) => b - a)[1];
    if (mx >= GUCLU * ikinci) hatalar.push(id + ": doğru şık belirgin uzun / correct option clearly longest (" + mx + " vs " + ikinci + ")");
    else if (liste) uyari.push(id + ": doğru şık en uzun (" + mx + " vs " + ikinci + ")");
  }

  const oran = karisik ? Math.round(100 * enUzun / karisik) : 0;
  // Fixed-order questions show their answer where it was written: warn when a position is badly under- or over-used.
  const sabitTop = sabitDag.reduce((a, b) => a + b, 0);
  if (sabitTop >= 20 && sabitDag.some(n => n < 0.5 * sabitTop / 5 || n > 1.6 * sabitTop / 5)) {
    uyari.push("sabit sıralı sorularda doğru cevap dağılımı dengesiz / fixed-order answers unevenly spread: " + sabitDag.join("/"));
  }
  if (sayfaDisi && !sayfaListe) uyari.push(sayfaDisi + " günlük sorunun kaynağı günün sayfa aralığı dışında (ayrıntı: --sayfa)");
  if (oran > SINIR) hatalar.push("doğru=en uzun oranı %" + oran + " (sınır %" + SINIR + ")");
  toplamHata += hatalar.length;

  satirlar.push([
    d.kod, Object.keys(S.gunler).length, Q.length,
    "%" + oran, dag.join("/"), sabitDag.join("/"), hatalar.length
  ]);
  if (hatalar.length || uyari.length) {
    console.log("\n== " + d.duzey + "/" + d.kod);
    hatalar.forEach(h => console.log("  HATA  " + h));
    uyari.forEach(u => console.log("  not   " + u));
  }
}

console.log("\nders  gün  soru  doğru=en uzun  A/B/C/D/E (tümü)  A/B/C/D/E (sabit sıralı)  hata");
for (const s of satirlar) {
  console.log(String(s[0]).padEnd(6) + String(s[1]).padEnd(5) + String(s[2]).padEnd(6) +
    String(s[3]).padEnd(15) + String(s[4]).padEnd(19) + String(s[5]).padEnd(25) + s[6]);
}
console.log(toplamHata ? "\n" + toplamHata + " hata" : "\nHata yok / no errors");
process.exit(toplamHata ? 1 : 0);
