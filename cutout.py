# Remove the white background connected to the image edges, with a soft edge.
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops
for p in sys.argv[1:]:
    im = Image.open(p).convert("RGBA")
    w, h = im.size
    rgb = im.convert("RGB")
    mask_src = rgb.copy()
    # flood fill near-white from every border pixel step
    for x in range(0, w, 4):
        for y in (0, h-1):
            if min(mask_src.getpixel((x, y))) > 235:
                ImageDraw.floodfill(mask_src, (x, y), (255, 0, 255), thresh=28)
    for y in range(0, h, 4):
        for x in (0, w-1):
            if min(mask_src.getpixel((x, y))) > 235:
                ImageDraw.floodfill(mask_src, (x, y), (255, 0, 255), thresh=28)
    # alpha: 0 where filled with magenta
    alpha = Image.new("L", (w, h), 255)
    px, pa = mask_src.load(), alpha.load()
    for y in range(h):
        for x in range(w):
            if px[x, y] == (255, 0, 255):
                pa[x, y] = 0
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    im.putalpha(ImageChops.multiply(alpha, im.getchannel("A")))
    im.save(p.replace(".png", "-cut.png"))
    print("cut", p)
