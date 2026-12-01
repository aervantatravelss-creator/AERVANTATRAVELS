import cv2
import numpy as np

img = cv2.imread("public/videos/frame_sample.jpg")
h, w, _ = img.shape

# Let's save crops of:
# 1. Top 20%
cv2.imwrite("public/videos/crop_top.jpg", img[0:int(h*0.2), :])
# 2. Bottom 20%
cv2.imwrite("public/videos/crop_bottom.jpg", img[int(h*0.8):h, :])
# 3. Center
cv2.imwrite("public/videos/crop_center.jpg", img[int(h*0.4):int(h*0.6), :])

print("Crops saved. Top, bottom, center.")
