import cv2
import numpy as np

# Load video frames to find the static watermark mask
cap = cv2.VideoCapture("public/videos/hero-video.mp4")
frames = []
for i in range(100):
    ret, f = cap.read()
    if not ret: break
    if i % 4 == 0:
        frames.append(f)
cap.release()

frames_arr = np.array(frames, dtype=np.float32)
variance = np.var(frames_arr, axis=0) # (1280, 720, 3)
max_var = np.max(variance, axis=2)

# Where variance is very low (< 35) and brightness is relatively high (mean > 120)
mean_bgr = np.mean(frames_arr, axis=0)
mean_gray = cv2.cvtColor(mean_bgr.astype(np.uint8), cv2.COLOR_BGR2GRAY)

watermark_mask = (max_var < 35) & (mean_gray > 130)

# Dilate mask slightly to cover edges
kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
watermark_mask = cv2.dilate(watermark_mask.astype(np.uint8), kernel)

print("Watermark mask active pixels:", np.sum(watermark_mask > 0))
cv2.imwrite("public/videos/inpaint_mask.png", watermark_mask * 255)

# Test inpainting on first frame
sample = frames[0]
inpainted = cv2.inpaint(sample, watermark_mask, 5, cv2.INPAINT_TELEA)
cv2.imwrite("public/videos/frame_inpainted.jpg", inpainted)
print("Saved inpaint_mask.png and frame_inpainted.jpg successfully!")
