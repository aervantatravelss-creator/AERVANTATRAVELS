import cv2

img = cv2.imread("public/videos/frame_sample.jpg")
h, w = img.shape[:2]

# Let's save:
# Bottom 150px
cv2.imwrite("public/videos/bottom_strip.jpg", img[h-150:h, :])
# Top 150px
cv2.imwrite("public/videos/top_strip.jpg", img[0:150, :])
# Left 150px
cv2.imwrite("public/videos/left_strip.jpg", img[:, 0:150])
# Right 150px
cv2.imwrite("public/videos/right_strip.jpg", img[:, w-150:w])

print("Edge strips saved")
