import os

files = []

for root, dirs, filenames in os.walk("."):
    for f in filenames:
        path = os.path.join(root, f)
        try:
            size = os.path.getsize(path)
            files.append((size, path))
        except:
            pass

files.sort(reverse=True)

print("\n====== 50 Largest Files ======\n")

for size, path in files[:50]:
    print(f"{size/1024/1024:8.2f} MB   {path}")