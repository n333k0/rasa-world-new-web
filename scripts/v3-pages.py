"""V3 deploy to GitHub Pages: after `VITE_VARIANT=v3 npx vite build --outDir DIR`, run `python3 scripts/v3-pages.py DIR --share-img`.
The V3 menu and footer on the inner pages are applied by the build itself (vite.config.ts, "v3-pages"), so Lovable gets
them too; this script only makes the Pages copy reuse /final/'s images."""
import re, sys, pathlib

out = pathlib.Path(sys.argv[1])


# V3 shares /final/'s images and films instead of carrying an 83 MB copy (the Pages repo is close to its 1 GB limit).
# Every relative "assets/img/" in this build resolves inside final-v3/, so "../final/" in front of it lands in /final/.
if "--share-img" in sys.argv:
    import shutil
    for f in list(out.rglob("*.html")) + list(out.rglob("*.js")) + list(out.rglob("*.css")):
        s = f.read_text()
        t = s.replace("/final-v3/assets/img/", "/final/assets/img/")
        t = re.sub(r"(?<![\w-]/)assets/img/", "../final/assets/img/", t)
        if f.suffix == ".css":
            t = re.sub(r"(?<![\w.])\.\./img/", "../../../final/assets/img/", t)
        if t != s:
            f.write_text(t)
    shutil.rmtree(out / "assets" / "img")
    print("images shared from /final/")
