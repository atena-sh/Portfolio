import os
import re

# فایل‌هایی که باید ویرایش شوند
extensions = (
    ".html", ".css", ".js",
    ".json", ".txt",
    ".jinja", ".jinja2",
    ".php", ".jsx", ".tsx", ".vue"
)

# png / jpg / jpeg -> webp
pattern = re.compile(r'\.(png|jpg|jpeg)\b', re.IGNORECASE)

files_changed = 0
links_changed = 0

for root, dirs, files in os.walk("."):
    for file in files:

        if not file.lower().endswith(extensions):
            continue

        path = os.path.join(root, file)

        with open(path, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read()

        new_content, count = pattern.subn(".webp", content)

        if count:
            with open(path, "w", encoding="utf-8") as f:
                f.write(new_content)

            files_changed += 1
            links_changed += count
            print(f"✔ {path} ({count} تغییر)")

print("\n============================")
print(f"Files Changed : {files_changed}")
print(f"Links Changed : {links_changed}")
print("============================")