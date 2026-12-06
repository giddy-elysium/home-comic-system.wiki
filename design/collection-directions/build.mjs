import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const out = process.argv[2];
mkdirSync(out, { recursive: true });

const runs = [
  {
    id: "nm", title: "New Mutants", years: "2019–2022", publisher: "Marvel", hue: 205, released: 33, owned: 18, wanted: 3,
    issues: [
      { label: "1", status: "owned", read: true, ratio: 2 / 3, grade: "9.4", box: "Box 3" },
      { label: "2", status: "owned", read: true, ratio: 2 / 3, grade: "9.2", box: "Box 3" },
      { label: "3", status: "wanted", ratio: 2 / 3 },
      { label: "4", status: "owned", ratio: 2 / 3, cover: "Cover B", grade: "9.6", box: "Box 3" },
      { label: "5", status: "owned", read: true, ratio: 2 / 3, box: "Box 3" },
      { label: "6", status: "missing", ratio: 2 / 3 }
    ]
  },
  {
    id: "xm91", title: "X-Men", years: "1991–2001", publisher: "Marvel", hue: 48, released: 113, owned: 6, wanted: 2,
    issues: [
      { label: "½", status: "owned", ratio: 2 / 3, grade: "8.5", box: "Box 1" },
      { label: "1", status: "owned", read: true, ratio: 2 / 3, cover: "Cover D", grade: "9.8", box: "Box 1" },
      { label: "2", status: "missing", ratio: 2 / 3 },
      { label: "Annual 1", status: "wanted", ratio: 2 / 3 }
    ]
  },
  {
    id: "xm19", title: "X-Men", years: "2019–2021", publisher: "Marvel", hue: 0, released: 21, owned: 4, wanted: 1,
    issues: [
      { label: "1", status: "owned", read: true, ratio: 2 / 3, cover: "Cover A", box: "Box 7" },
      { label: "1", status: "wanted", ratio: 2 / 3, cover: "Cover B" },
      { label: "2", status: "owned", ratio: 2 / 3, box: "Box 7" }
    ]
  },
  {
    id: "amay", title: "A Man Among Ye", years: "2020–2022", publisher: "Image", hue: 25, released: 8, owned: 8, wanted: 0,
    issues: [
      { label: "1", status: "owned", read: true, ratio: 1200 / 630, box: "Box 9" },
      { label: "2", status: "owned", read: true, ratio: 1200 / 630, box: "Box 9" },
      { label: "3", status: "owned", ratio: 1200 / 630, box: "Box 9" }
    ]
  },
  {
    id: "saga", title: "Saga", years: "2012–", publisher: "Image", hue: 140, released: 66, owned: 1, wanted: 4,
    issues: [
      { label: "1", status: "owned", read: true, ratio: 2 / 3, cover: "2nd printing", grade: "9.0", box: "Box 2" },
      { label: "2", status: "wanted", ratio: 2 / 3 }
    ]
  }
];

const statusText = { owned: "Owned", wanted: "Wanted", missing: "Missing" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const pct = (r) => Math.round((r.owned / r.released) * 100);
const allIssues = runs.flatMap((r) => r.issues.map((i) => ({ ...i, run: r })));

// A drawn placeholder cover with the real aspect ratio. Never cropped.
const cover = (i, { width, className = "cover" } = {}) => {
  const h = i.run.hue;
  const landscape = i.ratio > 1;
  const style = `aspect-ratio:${i.ratio};${width ? `width:${width};` : ""}background:linear-gradient(${landscape ? 100 : 160}deg,hsl(${h} 70% 42%),hsl(${(h + 40) % 360} 65% 22%));`;
  return `<div class="${className}" style="${style}" role="img" aria-label="${esc(i.run.title)} (${i.run.years.slice(0, 4)}) #${esc(i.label)}${i.cover ? ", " + esc(i.cover) : ""}">
    <span class="c-title">${esc(i.run.title.toUpperCase())}</span><span class="c-num">${esc(i.label)}</span>${i.status === "missing" ? '<span class="c-missing"></span>' : ""}</div>`;
};

const searchPlaceholder = "Search: x-men 4, saga, annual…";
const summary = "214 issues · 37 runs · 46 wanted";

// ---------- Direction A: contemporary comic shop ----------
const shop = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Direction A: Contemporary comic shop</title><style>
*{box-sizing:border-box;margin:0}
body{background:#121212;color:#f5f5f5;font:15px/1.4 "Segoe UI",system-ui,sans-serif}
header{display:flex;gap:16px;align-items:center;padding:14px 20px;background:#000;border-bottom:4px solid #ffd400}
.brand{font:900 22px/1 Impact,"Arial Black",sans-serif;letter-spacing:.5px;text-transform:uppercase}
.brand b{color:#ffd400}
.search{flex:1;max-width:520px;display:flex;align-items:center;gap:8px;background:#fff;color:#111;border-radius:999px;padding:0 16px;height:44px;font-size:15px}
.search span{opacity:.55}
nav{display:flex;gap:4px}
nav a{color:#bbb;text-decoration:none;padding:12px 14px;font-weight:700;text-transform:uppercase;font-size:13px;letter-spacing:.6px}
nav a.on{color:#000;background:#ffd400;border-radius:4px}
main{padding:20px}
.hero{display:flex;justify-content:space-between;align-items:end;margin-bottom:18px}
h1{font:900 40px/1 Impact,"Arial Black",sans-serif;text-transform:uppercase;letter-spacing:.5px}
.sub{color:#aaa;margin-top:6px}
.toggles{display:flex;gap:8px}
.chip{border:2px solid #444;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;min-height:44px;display:flex;align-items:center}
.chip.on{border-color:#ffd400;color:#ffd400}
.run{margin:22px 0 10px;display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
.run h2{font:900 24px/1 Impact,"Arial Black",sans-serif;text-transform:uppercase}
.run .yr{background:#e4002b;color:#fff;font-weight:800;font-size:12px;padding:3px 8px;border-radius:3px}
.run .pub{color:#999;font-size:13px}
.run .prog{margin-left:auto;font-weight:800;color:#ffd400}
.rack{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;align-items:end;background:#1d1d1d;padding:14px;border-radius:6px}
.item{position:relative}
.cover{width:100%;display:flex;flex-direction:column;justify-content:space-between;padding:8px;color:#fff;border-radius:2px;box-shadow:0 6px 14px #0008;position:relative;overflow:hidden}
.c-title{font:800 11px/1.1 "Segoe UI",sans-serif;letter-spacing:.8px}
.c-num{font:900 44px/1 Impact,sans-serif;align-self:flex-end}
.c-missing{position:absolute;inset:0;background:repeating-linear-gradient(45deg,#000a 0 8px,#0006 8px 16px)}
.tag{position:absolute;top:-6px;right:-6px;font-weight:900;font-size:11px;padding:4px 8px;border-radius:3px;text-transform:uppercase;letter-spacing:.6px;transform:rotate(4deg)}
.tag.owned{background:#ffd400;color:#000}.tag.wanted{background:#e4002b;color:#fff}.tag.missing{background:#fff;color:#000}
.cap{font-size:12px;color:#bbb;margin-top:6px}
.dock{display:none}
@media (max-width:700px){
  header{padding:12px 14px}
  header .search,nav{display:none}
  main{padding:14px 14px 90px}
  h1{font-size:30px}
  .hero{display:block}.toggles{margin-top:12px;overflow:hidden}
  .rack{grid-template-columns:repeat(2,1fr);padding:10px;gap:12px}
  .run h2{font-size:20px}
  .dock{display:flex;position:fixed;left:0;right:0;bottom:0;padding:10px 12px;background:#000;border-top:4px solid #ffd400;gap:8px}
  .dock .search{display:flex;max-width:none}
}
</style></head><body>
<header><div class="brand">Comic <b>Collection</b></div><div class="search"><span>${searchPlaceholder}</span></div>
<nav><a href="#">Search</a><a class="on" href="#">Collection</a><a href="#">Wishlist</a></nav></header>
<main><div class="hero"><div><h1>My collection</h1><div class="sub">${summary}</div></div>
<div class="toggles"><span class="chip on">Grid</span><span class="chip">List</span><span class="chip">Owned</span><span class="chip">Missing</span></div></div>
${runs.map((r) => `<div class="run"><h2>${esc(r.title)}</h2><span class="yr">${r.years}</span><span class="pub">${r.publisher}</span><span class="prog">${r.owned}/${r.released}</span></div>
<div class="rack">${r.issues.map((i) => `<div class="item">${cover({ ...i, run: r })}<span class="tag ${i.status}">${statusText[i.status]}</span><div class="cap">#${esc(i.label)}${i.cover ? " · " + esc(i.cover) : ""}</div></div>`).join("")}</div>`).join("")}
</main><div class="dock"><div class="search"><span>${searchPlaceholder}</span></div></div></body></html>`;

// ---------- Direction B: editorial shelf ----------
const shelf = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Direction B: Editorial shelf</title><style>
*{box-sizing:border-box;margin:0}
body{background:#f6f1e7;color:#1f1b16;font:16px/1.5 "Segoe UI",system-ui,sans-serif}
header{display:flex;align-items:center;gap:28px;padding:22px 48px;border-bottom:1px solid #d9cfbd}
.brand{font:italic 600 24px/1 Georgia,"Times New Roman",serif}
nav{display:flex;gap:22px;font-size:15px}
nav a{color:#6b6153;text-decoration:none;padding:10px 0}
nav a.on{color:#1f1b16;border-bottom:2px solid #a2412b}
.search{margin-left:auto;width:340px;height:44px;border:1px solid #cbbfa9;border-radius:22px;display:flex;align-items:center;padding:0 18px;color:#8a7f70;background:#fffdf8}
main{padding:36px 48px 48px;max-width:1440px}
h1{font:400 44px/1.1 Georgia,"Times New Roman",serif;letter-spacing:-.5px}
.sub{color:#6b6153;margin:8px 0 6px}
.controls{display:flex;gap:10px;margin:18px 0 8px}
.chip{white-space:nowrap;min-height:44px;display:flex;align-items:center;padding:0 16px;border-radius:22px;border:1px solid #cbbfa9;font-size:14px;color:#4b4338}
.chip.on{background:#1f1b16;color:#f6f1e7;border-color:#1f1b16}
section{margin-top:38px}
.runhead{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.runhead h2{font:400 28px/1.2 Georgia,serif}
.runhead .meta{font:600 12px/1 "Segoe UI",sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#8a7f70}
.runhead .count{margin-left:auto;font-size:14px;color:#4b4338}
.line{height:3px;background:#e3d9c7;margin:12px 0 18px;border-radius:2px}
.line span{display:block;height:100%;background:#a2412b;border-radius:2px}
.shelf{display:flex;gap:26px;align-items:flex-end;padding-bottom:14px;border-bottom:10px solid #e0d3bd;box-shadow:0 14px 0 -6px #cdbfa6;overflow-x:auto}
.book{flex:0 0 auto;width:150px}
.book.wide{width:250px}
.cover{width:100%;display:flex;flex-direction:column;justify-content:space-between;padding:10px;color:#fff;border-radius:2px;box-shadow:0 10px 18px -8px #3d2e1a99;position:relative;overflow:hidden}
.c-title{font:600 10px/1.1 "Segoe UI",sans-serif;letter-spacing:1.2px}
.c-num{font:400 40px/1 Georgia,serif;align-self:flex-end}
.c-missing{position:absolute;inset:0;background:#f6f1e7d9;border:2px dashed #a2412b}
.cap{margin-top:10px;font-size:13px;color:#4b4338;display:flex;align-items:center;gap:8px}
.dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto}
.owned .dot{background:#2f6b45}.wanted .dot{background:#c98a1a}.missing .dot{border:2px solid #a2412b}
.cap small{color:#8a7f70}
.dock{display:none}
@media (max-width:700px){
  header{padding:16px 20px;gap:12px}
  header nav,header .search{display:none}
  main{padding:22px 20px 96px}
  h1{font-size:32px}
  .controls{overflow:hidden}
  section{margin-top:28px}
  .runhead h2{font-size:22px}
  .runhead .count{margin-left:0;width:100%}
  .shelf{gap:16px}
  .book{width:118px}.book.wide{width:210px}
  .dock{display:flex;position:fixed;left:0;right:0;bottom:0;padding:12px 16px 18px;background:#f6f1e7f2;border-top:1px solid #d9cfbd;gap:10px;align-items:center}
  .dock .search{display:flex;width:auto;flex:1;margin:0}
}
</style></head><body>
<header><div class="brand">Comic Collection</div><nav><a href="#">Search</a><a class="on" href="#">Collection</a><a href="#">Wishlist</a></nav><div class="search">${searchPlaceholder}</div></header>
<main><h1>Your shelves</h1><div class="sub">${summary}</div>
<div class="controls"><span class="chip on">Shelves</span><span class="chip">List</span><span class="chip">Missing only</span><span class="chip">Unread</span></div>
${runs.map((r) => `<section><div class="runhead"><h2>${esc(r.title)}</h2><span class="meta">${r.publisher} · ${r.years}</span><span class="count">${r.owned} of ${r.released} released issues</span></div>
<div class="line"><span style="width:${pct(r)}%"></span></div>
<div class="shelf">${r.issues.map((i) => `<div class="book ${i.ratio > 1 ? "wide" : ""} ${i.status}">${cover({ ...i, run: r })}<div class="cap"><span class="dot"></span>#${esc(i.label)} ${statusText[i.status]}${i.cover ? ` <small>${esc(i.cover)}</small>` : ""}</div></div>`).join("")}</div></section>`).join("")}
</main><div class="dock"><div class="search">${searchPlaceholder}</div></div></body></html>`;

// ---------- Direction C: collector's archive ----------
const rows = allIssues.map((i) => `<tr class="${i.status}"><td class="thumb"><div class="tb">${cover(i, { className: "cover mini" })}</div></td>
<td><b>${esc(i.run.title)}</b> <span class="yr">(${i.run.years})</span></td><td class="num">#${esc(i.label)}</td><td>${esc(i.cover ?? "—")}</td>
<td><span class="st ${i.status}">${statusText[i.status]}</span></td><td>${i.read ? "Read" : "—"}</td><td>${esc(i.grade ?? "—")}</td><td>${esc(i.box ?? "—")}</td></tr>`).join("");
const cards = allIssues.map((i) => `<div class="row ${i.status}"><div class="tb">${cover(i, { className: "cover mini" })}</div>
<div class="txt"><b>${esc(i.run.title)} #${esc(i.label)}</b><span>${i.run.years}${i.cover ? " · " + esc(i.cover) : ""}${i.box ? " · " + esc(i.box) : ""}</span></div><span class="st ${i.status}">${statusText[i.status]}</span></div>`).join("");
const archive = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Direction C: Collector's archive</title><style>
*{box-sizing:border-box;margin:0}
body{background:#eef0f3;color:#1c2330;font:14px/1.45 "Segoe UI",system-ui,sans-serif}
header{display:flex;align-items:center;gap:20px;height:56px;padding:0 20px;background:#1c2330;color:#fff}
.brand{font-weight:700;letter-spacing:.3px}
.search{flex:1;max-width:560px;height:38px;border-radius:6px;background:#2c3545;display:flex;align-items:center;padding:0 12px;color:#9aa6b8}
nav{display:flex;gap:2px;margin-left:auto}
nav a{color:#c4ccd8;text-decoration:none;padding:8px 12px;border-radius:6px;font-weight:600}
nav a.on{background:#3a4558;color:#fff}
.layout{display:grid;grid-template-columns:240px 1fr;gap:20px;padding:20px}
aside{background:#fff;border:1px solid #d9dee6;border-radius:8px;padding:16px;align-self:start}
aside h3{font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#5b6678;margin:14px 0 8px}
aside h3:first-child{margin-top:0}
aside label{display:flex;justify-content:space-between;padding:6px 0;color:#2b3445}
aside label span{color:#8592a6}
.panel{background:#fff;border:1px solid #d9dee6;border-radius:8px;overflow:hidden}
.bar{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid #e4e8ee}
.bar h1{font-size:18px}
.bar .sub{color:#5b6678}
.seg{margin-left:auto;display:flex;border:1px solid #c9d0db;border-radius:6px;overflow:hidden}
.seg span{padding:6px 12px;min-height:34px;display:flex;align-items:center}.seg .on{background:#1c2330;color:#fff}
table{width:100%;border-collapse:collapse}
th{text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:.6px;color:#5b6678;padding:8px 12px;background:#f6f7f9;border-bottom:1px solid #e4e8ee}
td{padding:6px 12px;border-bottom:1px solid #eef0f3;vertical-align:middle}
td.num{font-variant-numeric:tabular-nums;font-weight:600}
.yr{color:#5b6678}
.tb{width:40px;height:52px;display:flex;align-items:center;justify-content:center;background:#e9ecf1;border-radius:3px}
.cover.mini{max-width:100%;max-height:100%;height:auto;width:auto;display:flex;align-items:flex-end;justify-content:flex-end;padding:2px;color:#fff;overflow:hidden;position:relative}
.cover.mini{width:34px}
.c-title{display:none}.cover.mini .c-num{display:none}
.c-missing{position:absolute;inset:0;background:#e9ecf1d0}
.st{display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:12px;padding:3px 8px;border-radius:999px}
.st.owned{background:#e3f2e8;color:#1d6b3c}.st.wanted{background:#fdf0d8;color:#8a5a00}.st.missing{background:#f1f2f5;color:#5b6678;border:1px dashed #9aa6b8}
.cards{display:none}
@media (max-width:700px){
  header{gap:10px;padding:0 14px}
  header .search,nav{display:none}
  .layout{display:block;padding:12px 12px 84px}
  aside,table{display:none}
  .bar{flex-wrap:wrap}.seg{margin-left:0}
  .cards{display:block}
  .row{display:flex;align-items:center;gap:12px;padding:8px 12px;border-bottom:1px solid #eef0f3;min-height:64px}
  .row .txt{flex:1;display:flex;flex-direction:column}
  .row .txt span{color:#5b6678;font-size:12px}
  .dock{position:fixed;left:0;right:0;bottom:0;padding:10px 12px;background:#1c2330}
  .dock .search{display:flex;max-width:none;height:44px}
}
@media (min-width:701px){.dock{display:none}}
</style></head><body>
<header><div class="brand">Comic Collection</div><div class="search">${searchPlaceholder}</div><nav><a href="#">Search</a><a class="on" href="#">Collection</a><a href="#">Wishlist</a></nav></header>
<div class="layout"><aside><h3>Status</h3><label>Owned <span>183</span></label><label>Wanted <span>46</span></label><label>Missing <span>212</span></label>
<h3>Publisher</h3><label>Marvel <span>141</span></label><label>Image <span>52</span></label><label>DC <span>21</span></label>
<h3>Reading</h3><label>Unread <span>97</span></label></aside>
<div class="panel"><div class="bar"><h1>Collection</h1><span class="sub">${summary}</span><div class="seg"><span>Grid</span><span class="on">List</span></div></div>
<table><thead><tr><th></th><th>Series</th><th>Issue</th><th>Cover</th><th>Status</th><th>Read</th><th>Grade</th><th>Box</th></tr></thead><tbody>${rows}</tbody></table>
<div class="cards">${cards}</div></div></div>
<div class="dock"><div class="search">${searchPlaceholder}</div></div></body></html>`;

writeFileSync(path.join(out, "a-comic-shop.html"), shop);
writeFileSync(path.join(out, "b-editorial-shelf.html"), shelf);
writeFileSync(path.join(out, "c-collectors-archive.html"), archive);
console.log("written", out);
