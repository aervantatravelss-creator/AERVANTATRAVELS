import cv2

img = cv2.imread("public/videos/frame_sample.jpg")
# Crop cliff area
cliff = img[500:1000, 0:250]
# Rotate 90 degrees clockwise
cliff_rot = cv2.rotate(cliff, cv2.ROTATE_90_CLOCKWISE)
cv2.imwrite("public/videos/cliff_text_readable.jpg", cliff_rot)
print("Saved cliff_text_readable.jpg")
