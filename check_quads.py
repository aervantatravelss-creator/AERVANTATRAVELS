import cv2

# Let's save a clear quarter-scale image or check the text in different patches
img = cv2.imread("public/videos/frame_sample.jpg")

# Let's save 4 quadrants
h, w = img.shape[:2]
cv2.imwrite("public/videos/quad_top_left.jpg", img[0:h//2, 0:w//2])
cv2.imwrite("public/videos/quad_top_right.jpg", img[0:h//2, w//2:w])
cv2.imwrite("public/videos/quad_bot_left.jpg", img[h//2:h, 0:w//2])
cv2.imwrite("public/videos/quad_bot_right.jpg", img[h//2:h, w//2:w])

print(f"Full size: {w}x{h}. Saved 4 quadrants.")
