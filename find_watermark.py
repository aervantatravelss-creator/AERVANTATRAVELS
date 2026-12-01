import cv2
import numpy as np

cap = cv2.VideoCapture("public/videos/hero-video.mp4")
frames = []
for i in range(60):
    ret, f = cap.read()
    if not ret: break
    if i % 5 == 0:
        gray = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
        frames.append(gray.astype(np.float32))
cap.release()

frames = np.array(frames)
variance = np.var(frames, axis=0)
mean_val = np.mean(frames, axis=0)

# Static bright text has low variance and high mean
static_mask = (variance < 20) & (mean_val > 140)

# Let's find connected components of static_mask
num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(static_mask.astype(np.uint8))

print("Found static components:", num_labels)
watermark_candidates = []
for i in range(1, num_labels):
    x, y, w, h, area = stats[i]
    if area > 30 and area < 50000:
        print(f"Component {i}: x={x}, y={y}, w={w}, h={h}, area={area}, centroid={centroids[i]}")
        watermark_candidates.append((x, y, w, h, area))

# Save image highlighting static regions
vis = cv2.imread("public/videos/frame_sample.jpg")
for (x, y, w, h, area) in watermark_candidates:
    cv2.rectangle(vis, (x, y), (x+w, y+h), (0, 0, 255), 2)
cv2.imwrite("public/videos/watermark_detected.jpg", vis)
print("Saved watermark_detected.jpg")
