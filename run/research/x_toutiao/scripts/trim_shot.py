from PIL import Image
import sys

src = sys.argv[1] if len(sys.argv) > 1 else '/tmp/tweet_shot3.png'
dst = sys.argv[2] if len(sys.argv) > 2 else '/tmp/tweet_shot3_trim.png'

im = Image.open(src).convert('RGB')
w, h = im.size
print('size:', w, h)

# find last row that is not near-white (trim bottom whitespace)
px = im.load()
last = h - 1
for y in range(h - 1, -1, -1):
    row_nonwhite = False
    for x in range(0, w, 7):
        r, g, b = px[x, y]
        if r < 245 or g < 245 or b < 245:
            row_nonwhite = True
            break
    if row_nonwhite:
        last = y
        break
print('last non-white row:', last)
if last < h - 1:
    im = im.crop((0, 0, w, last + 1))
    im.save(dst)
    print('trimmed ->', dst, im.size)
else:
    im.save(dst)
    print('no trim ->', dst, im.size)
