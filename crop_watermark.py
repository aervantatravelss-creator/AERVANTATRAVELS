import cv2

img = cv2.imread("public/videos/frame_sample.jpg")
cv2.imwrite("public/videos/watermark_region1.jpg", img[700:1000, 350:650])
cv2.imwrite("public/videos/watermark_region2.jpg", img[1000:1280, 350:650])
cv2.imwrite("public/videos/watermark_bottom_strip.jpg", img[1150:1280, :])
cv2.imwrite("public/videos/watermark_top_strip.jpg", img[0:150, :])

print("Saved watermark regions")
