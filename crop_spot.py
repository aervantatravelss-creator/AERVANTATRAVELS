import cv2

img = cv2.imread("public/videos/frame_sample.jpg")
cv2.imwrite("public/videos/spot_left_bottom.jpg", img[800:1280, 0:200])
cv2.imwrite("public/videos/spot_center_bottom.jpg", img[1000:1280, 200:520])
cv2.imwrite("public/videos/spot_right_bottom.jpg", img[1000:1280, 520:720])
print("Saved 3 bottom spots")
