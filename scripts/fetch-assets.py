import urllib.request, json, base64, re, pathlib, io
from PIL import Image
root = pathlib.Path(__file__).resolve().parents[1] / 'public' / 'projects'
root.mkdir(parents=True, exist_ok=True)
headers = {'User-Agent': 'Portfolio-Asset-Review'}
for repo, name in [('altrex-gms','altrex'), ('tencio-menu-hub','menu'), ('bloomspace-web','bloom'), ('mensclub','mensclub')]:
    try:
        req=urllib.request.Request(f'https://api.github.com/repos/Irshad-konnola/{repo}/readme',headers=headers)
        data=json.load(urllib.request.urlopen(req,timeout=30))
        text=base64.b64decode(data['content']).decode()
        urls=re.findall(r'https://github.com/user-attachments/assets/[a-zA-Z0-9-]+',text)
        if not urls:
            req=urllib.request.Request(f'https://api.github.com/repos/Irshad-konnola/{repo}/contents/ABOUT.md',headers=headers)
            data=json.load(urllib.request.urlopen(req,timeout=30))
            text=base64.b64decode(data['content']).decode()
            urls=re.findall(r'https://github.com/user-attachments/assets/[a-zA-Z0-9-]+',text)
        if urls:
            binary=urllib.request.urlopen(urllib.request.Request(urls[0],headers=headers),timeout=30).read()
            img=Image.open(io.BytesIO(binary)).convert('RGB'); img.thumbnail((1500,1100)); img.save(root / f'{name}.webp','WEBP',quality=82)
            print(name, img.size, (root / f'{name}.webp').stat().st_size)
        else: print(name, 'no screenshot found')
    except Exception as error: print(name,str(error))
