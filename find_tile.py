import cv2
import numpy as np

for r in range(4):
    for c in range(3):
        fn = f"public/videos/tile_r{r}_c{c}.jpg"
        tile = cv2.imread(fn)
        gray = cv2.cvtColor(tile, cv2.COLOR_BGR2GRAY)
        # Text has sharp edges
        lap = cv2.Laplacian(gray, cv2.CV_64F)
        score = np.var(lap)
        print(f"Tile r{r}_c{c}: Laplacian var = {score:.1f}")
