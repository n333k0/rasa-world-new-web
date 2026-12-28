"""V3 (/final-v3/, Ahmad 12-28): after `VITE_VARIANT=v3 npx vite build --outDir DIR`, run `python3 scripts/v3-pages.py DIR`.
The inner pages are static HTML shared by every build, so the V3 menu and footer are applied to its copy here:
no Tabulah in the menu (the software stays off for now), no Nights of Wonder line, the V3 footer links and the
"Access RASA World" button."""
import re, sys, pathlib

out = pathlib.Path(sys.argv[1])
AR = '<svg class="ar" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4.2 3H9v4.8"/></svg>'
for f in sorted((out / "pages").glob("*.html")):
    s = f.read_text()
    # desktop menu: drop Tabulah and renumber /01.. in order
    def dnav(m):
        nav = re.sub(r'<a href="tabulah\.html"[^>]*>.*?</a>', "", m.group(0))
        n = iter(range(1, 20))
        return re.sub(r"<sup>/\d\d</sup>", lambda _: f"<sup>/{next(n):02d}</sup>", nav)
    s = re.sub(r'<nav class="d-nav".*?</nav>', dnav, s, flags=re.S)
    # phone menu: drop Tabulah and the old event line
    s = re.sub(r'<a style="--i:\d+" href="tabulah\.html">Tabulah</a>', "", s)
    s = re.sub(r'<p style="--i:\d+" class="m-ev">.*?</p>', "", s)
    # footer: no "Event technology"; Atelier is the door for brands; the community link says what it is
    s = s.replace('<a href="tabulah.html">Event technology</a>', "")
    s = s.replace("Our corporate events: Atelier by RASA", "For brands: Atelier by RASA")
    s = s.replace("Attend our community <span", "Join the <span").replace('<span class="nw">events ' + AR, '<span class="nw">community ' + AR)
    s = s.replace("© 2026 Atelier by RASA", "© 2026 RASA World")
    s = s.replace("Attend our community events", "Join the community").replace("https://www.rasa.fyi/events", "https://www.rasa.fyi")
    f.write_text(s)
print("v3 pages done")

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
