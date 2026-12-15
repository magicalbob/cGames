import base64, pathlib, re

# Change these if your files are named differently
AUDIO_FILES = [
    "dad", "mum", "robert", "chris",
    "yeah-daddy", "yeah-mummy", "yeah-bob", "yeah-christopher",
    "whoo-whoo", "well-done",
]

def build(src, dst):
    html = pathlib.Path(src).read_text(encoding="utf-8")
    # Build: "dad": "data:audio/mpeg;base64,...."
    parts = []
    for name in AUDIO_FILES:
        p = pathlib.Path(f"audio/{name}.mp3")
        data = p.read_bytes()
        b64 = base64.b64encode(data).decode("ascii")
        parts.append(f'  "{name}": "data:audio/mpeg;base64,{b64}"')
        print(f"{name}: {len(data)} bytes -> embedded")
    new_block = "var AUDIO_FILES = {\n" + ",\n".join(parts) + "\n};"
    # Replace the old AUDIO_FILES = { ... }; block
    new_html, n = re.subn(
        r"var AUDIO_FILES = \{.*?\};",
        new_block,
        html,
        count=1,
        flags=re.DOTALL,
    )
    assert n == 1, f"AUDIO_FILES block not found in {src}"
    pathlib.Path(dst).write_text(new_html, encoding="utf-8")
    print(f"Wrote {dst}: {len(new_html)} bytes")

build("Pairs-Family.html", "Pairs-Family.html")
build("Pairs-Family-Auto.html", "Pairs-Family-Auto.html")
