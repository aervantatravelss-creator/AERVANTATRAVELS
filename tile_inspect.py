import cv2

img = cv2.imread("public/videos/frame_sample.jpg")
h, w = img.shape[:2]

# Let's save a grid of 12 sub-images (3 columns x 4 rows)
rows = 4
cols = 3
rh = h // rows
cw = w // cols

for r in range(rows):
    for c in range(cols):
        patch = img[r*rh:(r+1)*rh, c*cw:(c+1)*cw]
        cv2.imwrite(f"public/videos/tile_r{r}_c{c}.jpg", patch)

print("Saved 12 tiles across the frame.")
