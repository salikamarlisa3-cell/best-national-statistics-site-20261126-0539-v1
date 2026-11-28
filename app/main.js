// SPDX-License-Identifier: MIT
// Nusantara Angka — application logic. Hash routing, own canvas charts, no network.
import { NATIONAL, TREND, PROVINCES, SOURCES } from "./data.js";

const app = document.getElementById("app");
const fmt = (x) => x.toLocaleString("id-ID");
const fmtPct = (x) => x.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
const byPop = [...PROVINCES].sort((a, b) => b.pop - a.pop);

function setNav(key) {
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
}
function barChart(canvas, labels, values, opts = {}) {
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 980, H = opts.height || 300;
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.height = H + "px";
  const c = canvas.getContext("2d"); c.scale(dpr, dpr);
  const max = Math.max(...values) * 1.12, min = opts.min ?? 0;
  const padL = 46, padB = 42, padT = 14, iw = W - padL - 10, ih = H - padB - padT;
  c.font = "11px Verdana"; c.fillStyle = "#5a6f74"; c.strokeStyle = "#ddd8c9";
  for (let i = 0; i <= 4; i++) {
    const y = padT + ih - (ih * i) / 4, v = min + ((max - min) * i) / 4;
    c.beginPath(); c.moveTo(padL, y); c.lineTo(W - 10, y); c.stroke();
    c.fillText(opts.fmt ? opts.fmt(v) : Math.round(v), 4, y + 4);
  }
  const bw = iw / values.length;
  values.forEach((v, i) => {
    const h = ((v - min) / (max - min)) * ih, x = padL + i * bw + bw * 0.18, y = padT + ih - h;
    c.fillStyle = i === 0 ? "#f2b33d" : "#0b5563";
    c.beginPath(); c.roundRect(x, y, bw * 0.64, h, [5, 5, 0, 0]); c.fill();
    c.fillStyle = "#12262b"; c.save(); c.translate(x + bw * 0.32, padT + ih + 8); c.rotate(-0.5);
    c.textAlign = "right"; c.fillText(labels[i], 0, 0); c.restore();
  });
}
function lineChart(canvas, years, series) {
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 980, H = 300;
  canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.height = H + "px";
  const c = canvas.getContext("2d"); c.scale(dpr, dpr);
  const all = series.flatMap((s) => s.values);
  const min = Math.floor(Math.min(...all) - 1), max = Math.ceil(Math.max(...all) + 1);
  const padL = 40, padB = 30, padT = 14, iw = W - padL - 14, ih = H - padB - padT;
  c.font = "11px Verdana"; c.fillStyle = "#5a6f74"; c.strokeStyle = "#ddd8c9";
  for (let i = 0; i <= 4; i++) {
    const y = padT + ih - (ih * i) / 4, v = min + ((max - min) * i) / 4;
    c.beginPath(); c.moveTo(padL, y); c.lineTo(W - 14, y); c.stroke(); c.fillText(v.toFixed(0), 8, y + 4);
  }
  years.forEach((y, i) => c.fillText(String(y), padL + (iw * i) / (years.length - 1) - 12, H - 8));
  series.forEach((s) => {
    c.strokeStyle = s.color; c.fillStyle = s.color; c.lineWidth = 2.5; c.beginPath();
    s.values.forEach((v, i) => {
      const x = padL + (iw * i) / (years.length - 1), y = padT + ih - ((v - min) / (max - min)) * ih;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    });
    c.stroke();
    s.values.forEach((v, i) => {
      const x = padL + (iw * i) / (years.length - 1), y = padT + ih - ((v - min) / (max - min)) * ih;
      c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill();
    });
  });
}
function kpi(label, value, note, cls = "") {
  return `<article class="kpi ${cls}"><div class="k-label">${label}</div><div class="k-value">${value}</div><div class="k-note">${note}</div></article>`;
}
function viewHome() {
  setNav("home");
  const javaPop = PROVINCES.filter((p) => p.island === "Jawa").reduce((s, p) => s + p.pop, 0);
  const javaShare = ((javaPop / NATIONAL.population2024) * 100).toFixed(1).replace(".", ",");
  app.innerHTML = `
  <div class="hero">
    <p class="kicker">Statistik Nasional · Republik Indonesia · Data BPS 2024</p>
    <h1>Indonesia dalam <em>angka yang bisa dipercaya.</em></h1>
    <p class="lede">Nusantara Angka merangkum potret resmi negeri ini — 281,6 juta penduduk, 38 provinsi, satu ekonomi yang tumbuh 5,03% — langsung dari rilis Badan Pusat Statistik, tanpa angka karangan dan tanpa pelacak.</p>
  </div>
  <div class="kpi-grid">
    ${kpi("Penduduk · pertengahan 2024", fmt(NATIONAL.population2024), `Proyeksi BPS · naik ke ${fmt(NATIONAL.population2025)} pada 2025`)}
    ${kpi("Pertumbuhan PDB · 2024", fmtPct(NATIONAL.gdpGrowth2024), `PDB harga berlaku Rp${fmt(NATIONAL.gdpNominalTrillion)} triliun`, "amber")}
    ${kpi("Kemiskinan · September 2024", fmtPct(NATIONAL.povertySep2024), `${NATIONAL.poorPeopleSep2024.toLocaleString("id-ID")} juta orang · terendah dalam catatan BPS`)}
    ${kpi("Pengangguran Terbuka · Agustus 2024", fmtPct(NATIONAL.unemploymentAug2024), `${NATIONAL.unemployedAug2024.toLocaleString("id-ID")} juta orang · di bawah level prapandemi`, "amber")}
    ${kpi("IPM · 2024", NATIONAL.hdi2024.toLocaleString("id-ID"), `Naik dari ${NATIONAL.hdi2023.toLocaleString("id-ID")} (2023) · kategori tinggi`)}
    ${kpi("Garis Kemiskinan · Sep 2024", "Rp" + fmt(NATIONAL.povertyLineSep2024), "per kapita per bulan · BPS Susenas September 2024", "amber")}
  </div>
  <section class="block"><h2>Provinsi terpadat</h2>
    <p class="sub">Jawa Barat sendiri menampung lebih banyak orang daripada gabungan 20 provinsi terkecil. Pulau Jawa dihuni ${javaShare}% penduduk Indonesia. Angka: penduduk pertengahan 2024 (BPS).</p>
    <div class="panel">${byPop.slice(0, 10).map((p) => {
      const w = ((p.pop / byPop[0].pop) * 100).toFixed(1);
      return `<div class="bar-row"><span>${p.n}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${w}%"></span></span><span class="bar-val">${(p.pop / 1e6).toFixed(1).replace(".", ",")} jt</span></div>`;
    }).join("")}
    <p><a href="#/provinsi">Lihat tabel lengkap 38 provinsi →</a></p></div>
  </section>
  <section class="block"><h2>Tren enam tahun</h2>
    <p class="sub">Pertumbuhan ekonomi (%), kemiskinan (%) dan pengangguran (%) 2019–2024. Ekonomi sempat terkontraksi −2,07% pada 2020, lalu pulih; kemiskinan menyentuh rekor terendah 8,57% pada September 2024.</p>
    <div class="panel"><canvas class="chart" id="trendChart" role="img" aria-label="Grafik garis tren pertumbuhan ekonomi, kemiskinan, dan pengangguran 2019 sampai 2024"></canvas>
    <p class="foot-small" style="color:var(--muted)">■ <span style="color:#0b5563">Pertumbuhan PDB</span> · ■ <span style="color:#b3402a">Kemiskinan</span> · ■ <span style="color:#c07f13">Pengangguran (TPT)</span> — Sumber: BPS.</p></div>
  </section>
  <section class="block"><div class="note"><strong>Cara membaca situs ini:</strong> setiap angka menyebut tahun dan rilis BPS-nya. Buka <a href="#/banding">Bandingkan</a> untuk mengadu dua provinsi, atau <a href="#/sumber">Sumber Data</a> untuk daftar rilis resminya.</div></section>`;
  lineChart(document.getElementById("trendChart"), TREND.years, [
    { values: TREND.gdpGrowth, color: "#0b5563" },
    { values: TREND.poverty, color: "#b3402a" },
    { values: TREND.unemployment, color: "#c07f13" },
  ]);
}
function viewProvinces() {
  setNav("provinsi");
  app.innerHTML = `
  <div class="hero"><p class="kicker">38 Provinsi</p><h1>Cari dan urutkan <em>provinsi.</em></h1>
  <p class="lede">Penduduk pertengahan 2024, IPM 2024, kemiskinan September 2024, dan Tingkat Pengangguran Terbuka Agustus 2024 — semuanya dari BPS.</p></div>
  <div class="controls">
    <label class="field">Cari provinsi<input id="q" type="search" placeholder="mis. Jawa, Papua, Bali…" autocomplete="off"></label>
    <label class="field">Pulau / kawasan<select id="island"><option value="">Semua kawasan</option>${[...new Set(PROVINCES.map((p) => p.island))].map((i) => `<option>${i}</option>`).join("")}</select></label>
    <label class="field">Urutkan<select id="sort"><option value="pop">Penduduk terbanyak</option><option value="hdi">IPM tertinggi</option><option value="poverty">Kemiskinan terendah</option><option value="tpt">Pengangguran terendah</option><option value="name">Nama A–Z</option></select></label>
  </div>
  <div class="panel table-wrap"><table class="data"><thead><tr><th>Provinsi</th><th>Kawasan</th><th class="num">Penduduk 2024</th><th class="num">IPM 2024</th><th class="num">Miskin Sep 2024</th><th class="num">TPT Ags 2024</th></tr></thead><tbody id="rows"></tbody></table>
  <p id="count" class="foot-small" style="color:var(--muted)"></p></div>`;
  const draw = () => {
    const q = document.getElementById("q").value.toLowerCase();
    const isl = document.getElementById("island").value, s = document.getElementById("sort").value;
    let rows = PROVINCES.filter((p) => p.n.toLowerCase().includes(q) && (!isl || p.island === isl));
    rows.sort((a, b) => s === "pop" ? b.pop - a.pop : s === "hdi" ? b.hdi - a.hdi : s === "poverty" ? a.poverty - b.poverty : s === "tpt" ? a.tpt - b.tpt : a.n.localeCompare(b.n));
    document.getElementById("rows").innerHTML = rows.map((p) => `<tr><td><strong>${p.n}</strong></td><td>${p.island}</td><td class="num">${fmt(p.pop)}</td><td class="num">${p.hdi.toLocaleString("id-ID")}</td><td class="num">${fmtPct(p.poverty)}</td><td class="num">${fmtPct(p.tpt)}</td></tr>`).join("") || `<tr><td colspan="6">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>`;
    document.getElementById("count").textContent = `Menampilkan ${rows.length} dari 38 provinsi · Total penduduk baris tampil: ${fmt(rows.reduce((x, p) => x + p.pop, 0))} jiwa`;
  };
  ["q", "island", "sort"].forEach((id) => document.getElementById(id).addEventListener("input", draw));
  draw();
}
function vsCard(p, other) {
  const row = (label, v, o, better) => {
    const win = better === "low" ? v < o : v > o;
    return `<div class="vs-row"><span>${label}</span><b class="${win ? "win" : ""}">${v}</b></div>`;
  };
  return `<article class="vs-card"><h3>${p.n}</h3>
    ${row("Penduduk 2024", fmt(p.pop), other.pop, "high")}
    ${row("IPM 2024", p.hdi.toLocaleString("id-ID"), other.hdi, "high")}
    ${row("Kemiskinan Sep 2024", fmtPct(p.poverty), other.poverty, "low")}
    ${row("Pengangguran Ags 2024", fmtPct(p.tpt), other.tpt, "low")}
    <div class="vs-row"><span>Kawasan</span><b>${p.island}</b></div>
    <div class="vs-row"><span>Pangsa penduduk nasional</span><b>${((p.pop / NATIONAL.population2024) * 100).toFixed(2).replace(".", ",")}%</b></div></article>`;
}
function viewCompare() {
  setNav("banding");
  const opts = (sel) => byPop.map((p) => `<option ${p.n === sel ? "selected" : ""}>${p.n}</option>`).join("");
  app.innerHTML = `
  <div class="hero"><p class="kicker">Bandingkan</p><h1>Dua provinsi, <em>berdampingan.</em></h1>
  <p class="lede">Pilih dua provinsi dan lihat siapa unggul di tiap indikator BPS 2024. Nilai yang menang diwarnai hijau.</p></div>
  <div class="controls">
    <label class="field">Provinsi pertama<select id="a">${opts("Jawa Barat")}</select></label>
    <label class="field">Provinsi kedua<select id="b">${opts("DKI Jakarta")}</select></label>
  </div>
  <div class="vs-grid" id="vs"></div>
  <section class="block"><h2>Grafik perbandingan penduduk</h2><div class="panel"><canvas class="chart" id="vsChart" role="img" aria-label="Grafik batang perbandingan jumlah penduduk dua provinsi terpilih"></canvas></div></section>`;
  const draw = () => {
    const a = PROVINCES.find((p) => p.n === document.getElementById("a").value);
    const b = PROVINCES.find((p) => p.n === document.getElementById("b").value);
    document.getElementById("vs").innerHTML = vsCard(a, b) + `<div class="vs-mid">VS</div>` + vsCard(b, a);
    barChart(document.getElementById("vsChart"), [a.n, b.n], [a.pop / 1e6, b.pop / 1e6], { height: 240, fmt: (v) => v.toFixed(0) + " jt" });
  };
  ["a", "b"].forEach((id) => document.getElementById(id).addEventListener("input", draw));
  draw();
}
function viewEconomy() {
  setNav("ekonomi");
  app.innerHTML = `
  <div class="hero"><p class="kicker">Ekonomi &amp; Kesejahteraan</p><h1>Mesin ekonomi dan <em>wajah kesejahteraannya.</em></h1>
  <p class="lede">PDB Indonesia 2024 sebesar Rp${fmt(NATIONAL.gdpNominalTrillion)} triliun (harga berlaku) tumbuh ${fmtPct(NATIONAL.gdpGrowth2024)}. Di baliknya: kemiskinan rekor terendah, pengangguran di bawah level prapandemi, dan IPM yang terus naik.</p></div>
  <div class="kpi-grid">
    ${kpi("PDB harga berlaku 2024", "Rp" + fmt(NATIONAL.gdpNominalTrillion) + " T", "Produk Domestik Bruto atas dasar harga berlaku")}
    ${kpi("PDB harga konstan 2024", "Rp" + fmt(NATIONAL.gdpRealTrillion) + " T", "Atas dasar harga konstan 2010", "amber")}
    ${kpi("Rasio Gini · Maret 2024", NATIONAL.giniMar2024.toLocaleString("id-ID"), "Ketimpangan pengeluaran · 0 = merata sempurna")}
    ${kpi("Umur Harapan Hidup · 2024", NATIONAL.lifeExpectancy2024.toLocaleString("id-ID") + " th", "Komponen IPM BPS", "amber")}
    ${kpi("Rata-rata Lama Sekolah", NATIONAL.meanSchoolYears2024.toLocaleString("id-ID") + " th", "Penduduk usia 25 tahun ke atas")}
    ${kpi("Harapan Lama Sekolah", NATIONAL.expectedSchoolYears2024.toLocaleString("id-ID") + " th", "Anak usia 7 tahun, komponen IPM", "amber")}
  </div>
  <section class="block"><h2>IPM menurut provinsi — tertinggi dan terendah</h2>
  <p class="sub">Indeks Pembangunan Manusia 2024 menggabungkan kesehatan, pendidikan, dan pengeluaran. Kesenjangan antara DI Yogyakarta dan Papua Pegunungan masih lebar — itulah pekerjaan rumah pembangunan.</p>
  <div class="panel"><canvas class="chart" id="hdiChart" role="img" aria-label="Grafik batang IPM provinsi tertinggi dan terendah tahun 2024"></canvas></div></section>
  <section class="block"><h2>Penduduk menurut kawasan</h2>
  <p class="sub">Dari 281,6 juta penduduk pertengahan 2024, lebih dari separuh tinggal di Jawa. Tabel ini menjumlahkan penduduk 38 provinsi per kawasan dari data BPS yang sama.</p>
  <div class="panel table-wrap"><table class="data"><thead><tr><th>Kawasan</th><th class="num">Provinsi</th><th class="num">Penduduk 2024</th><th class="num">Pangsa nasional</th></tr></thead><tbody>
  ${[...new Set(PROVINCES.map((p) => p.island))].map((isl) => {
    const rows = PROVINCES.filter((p) => p.island === isl);
    const tot = rows.reduce((s, p) => s + p.pop, 0);
    return `<tr><td><strong>${isl}</strong></td><td class="num">${rows.length}</td><td class="num">${fmt(tot)}</td><td class="num">${((tot / NATIONAL.population2024) * 100).toFixed(1).replace(".", ",")}%</td></tr>`;
  }).join("")}
  </tbody></table></div></section>
  <section class="block"><h2>Kemiskinan menurut provinsi — tertinggi</h2>
  <p class="sub">Persentase penduduk miskin September 2024. Nasional: 8,57%. Papua Pegunungan (34,43%) dan Papua Tengah (32,97%) jauh di atas rata-rata; Bali terendah di 3,80%.</p>
  <div class="panel"><canvas class="chart" id="povChart" role="img" aria-label="Grafik batang persentase kemiskinan provinsi tertinggi September 2024"></canvas></div></section>`;
  const topHdi = [...PROVINCES].sort((a, b) => b.hdi - a.hdi).slice(0, 5);
  const lowHdi = [...PROVINCES].sort((a, b) => a.hdi - b.hdi).slice(0, 3);
  const hdiSet = [...topHdi, ...lowHdi.reverse()];
  barChart(document.getElementById("hdiChart"), hdiSet.map((p) => p.n.replace("Kepulauan ", "Kep. ")), hdiSet.map((p) => p.hdi), { min: 40, fmt: (v) => v.toFixed(0) });
  const topPov = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).slice(0, 8);
  barChart(document.getElementById("povChart"), topPov.map((p) => p.n.replace("Sulawesi ", "Sul. ")), topPov.map((p) => p.poverty), { fmt: (v) => v.toFixed(0) + "%" });
}
function viewSources() {
  setNav("sumber");
  app.innerHTML = `
  <div class="hero"><p class="kicker">Sumber Data</p><h1>Setiap angka bisa <em>dilacak pulang.</em></h1>
  <p class="lede">Nusantara Angka hanya memakai rilis resmi Badan Pusat Statistik (bps.go.id). Di bawah ini rilis yang menjadi dasar setiap halaman, beserta angka kuncinya.</p></div>
  ${SOURCES.map((s) => `<div class="source-item"><strong>${s.label}</strong><p>${s.detail}</p></div>`).join("")}
  <div class="note"><strong>Catatan metode:</strong> penduduk adalah proyeksi pertengahan tahun berbasis Sensus Penduduk 2020, bukan hasil cacah baru. Kemiskinan diukur dari Susenas September 2024; pengangguran dari Sakernas Agustus 2024. Angka provinsi untuk IPM, kemiskinan, dan TPT adalah rilis provinsi BPS tahun yang sama. Situs ini karya independen dan bukan afiliasi BPS.</div>`;
}
function route() {
  const h = location.hash || "#/";
  if (h.startsWith("#/provinsi")) viewProvinces();
  else if (h.startsWith("#/banding")) viewCompare();
  else if (h.startsWith("#/ekonomi")) viewEconomy();
  else if (h.startsWith("#/sumber")) viewSources();
  else viewHome();
  app.focus({ preventScroll: true }); window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
