"""Build a static site archive and a single-file game. No third-party dependencies."""
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent
output = root.parent
html = (root / "index.html").read_text(encoding="utf-8")
assets = re.findall(r'(?:href|src)="([\w.-]+\.(?:css|js))"', html)

with ZipFile(output / "Peachy-Place-deploy.zip", "w", ZIP_DEFLATED) as site:
    site.write(root / "index.html", "index.html")
    for name in assets:
        site.write(root / name, name)
        content = (root / name).read_text(encoding="utf-8")
        if name.endswith(".css"):
            old = f'<link rel="stylesheet" href="{name}" />'
            new = f"<style>\n{content}\n</style>"
        else:
            old = f'<script src="{name}"></script>'
            new = f"<script>\n{content}\n</script>"
        if old not in html:
            raise ValueError(f"Check the tag for {name}")
        html = html.replace(old, new)

(output / "Play-Peachy-Place.html").write_text(html, encoding="utf-8")
print(f"Bundled {len(assets)} assets and index.html in {output}")
