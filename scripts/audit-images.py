"""Audit imagini: ieșiri din container, imagini mărite peste rezoluție, deformări.

Rulare: python3 scripts/audit-images.py dist out_dir
"""
import json
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

DIST = Path(sys.argv[1]).resolve()
OUT = Path(sys.argv[2]).resolve()
OUT.mkdir(parents=True, exist_ok=True)
THRESH = float(sys.argv[3]) if len(sys.argv) > 3 else 1.25


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = super().translate_path(path)
        if not Path(p).exists() and Path(p + ".html").exists():
            return p + ".html"
        if Path(p).is_dir() and (Path(p) / "index.html").exists():
            return str(Path(p) / "index.html")
        return p

    def log_message(self, *a):
        pass


srv = ThreadingHTTPServer(("127.0.0.1", 4399), partial(Handler, directory=str(DIST)))
threading.Thread(target=srv.serve_forever, daemon=True).start()

pages = sorted("/" + str(f.relative_to(DIST).with_suffix("")).replace("index", "").rstrip("/")
               for f in DIST.rglob("*.html"))
pages = [p if p else "/" for p in pages]

JS = """
() => {
  const vw = document.documentElement.clientWidth;
  const out = {pageOverflow: document.documentElement.scrollWidth - vw, imgs: []};
  for (const img of document.querySelectorAll('img')) {
    const r = img.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(img);
    let par = img.parentElement, pr = null;
    while (par && par !== document.body) {
      const ps = getComputedStyle(par);
      if (ps.display !== 'inline' && ps.display !== 'contents') { pr = par.getBoundingClientRect(); break; }
      par = par.parentElement;
    }
    const nw = img.naturalWidth, nh = img.naturalHeight;
    const fit = cs.objectFit;
    // scara efectivă: câți pixeli ecran pe pixel imagine (pentru cover = max)
    let scale;
    if (fit === 'cover') scale = Math.max(r.width / nw, r.height / nh);
    else if (fit === 'contain') scale = Math.min(r.width / nw, r.height / nh);
    else scale = r.width / nw;
    const distort = (fit === 'fill' || fit === '') && nw && nh ?
      Math.abs((r.width / r.height) / (nw / nh) - 1) : 0;
    const overflowR = pr ? Math.max(0, r.right - pr.right - 1, pr.left - r.left - 1) : 0;
    const offscreen = Math.max(0, r.right - vw - 1, -r.left - 1);
    out.imgs.push({src: img.currentSrc || img.src, alt: img.alt, w: Math.round(r.width), h: Math.round(r.height),
      nw, nh, fit, scale: +scale.toFixed(2), distort: +distort.toFixed(3),
      overflow: Math.round(overflowR), offscreen: Math.round(offscreen),
      x: r.left + scrollX, y: r.top + scrollY});
  }
  return out;
}
"""

report = []
with sync_playwright() as pw:
    br = pw.chromium.launch()
    for name, vp in (("desktop", {"width": 1440, "height": 900}), ("mobil", {"width": 390, "height": 844})):
        ctx = br.new_context(viewport=vp, device_scale_factor=1)
        page = ctx.new_page()
        for path in pages:
            page.goto(f"http://127.0.0.1:4399{path}", wait_until="networkidle")
            page.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
            page.wait_for_timeout(300)
            page.evaluate("Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})))")
            res = page.evaluate(JS)
            for i, im in enumerate(res["imgs"]):
                issues = []
                if im["nw"] == 0:
                    issues.append("nu se încarcă")
                else:
                    if im["scale"] > THRESH:
                        issues.append(f"mărită x{im['scale']} (rezoluție mică)")
                    if im["distort"] > 0.04:
                        issues.append(f"deformată {round(im['distort']*100)}%")
                if im["overflow"] > 2:
                    issues.append(f"iese din container cu {im['overflow']}px")
                if im["offscreen"] > 2:
                    issues.append(f"iese din ecran cu {im['offscreen']}px")
                if issues:
                    shot = OUT / f"{name}{path.replace('/', '_') or '_home'}_{i}.png"
                    clip = {"x": max(0, im["x"] - 20), "y": max(0, im["y"] - 20),
                            "width": min(vp["width"], im["w"] + 40), "height": min(1200, im["h"] + 40)}
                    try:
                        page.screenshot(path=str(shot), clip=clip, full_page=True)
                    except Exception:
                        shot = None
                    report.append({"view": name, "page": path, **im, "issues": issues,
                                   "shot": shot.name if shot else None})
            if res["pageOverflow"] > 2:
                report.append({"view": name, "page": path, "issues": [f"pagina are scroll orizontal {res['pageOverflow']}px"]})
        ctx.close()
    br.close()

(OUT / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1))
for r in report:
    print(r["view"], r["page"], (r.get("src") or "").split("/")[-1], r.get("w"), "x", r.get("h"),
          "nat", r.get("nw"), "x", r.get("nh"), r.get("fit"), "|", "; ".join(r["issues"]))
