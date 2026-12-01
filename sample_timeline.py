import cv2

cap = cv2.VideoCapture("public/videos/hero-video.mp4")
fps = int(cap.get(cv2.CAP_PROP_FPS))
total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

# Sample 10 frames across the video
step = max(1, total // 10)
for idx, f_no in enumerate(range(0, total, step)):
    cap.set(cv2.CAP_PROP_POS_FRAMES, f_no)
    ret, frame = cap.read()
    if ret:
        cv2.imwrite(f"public/videos/timeline_frame_{idx}.jpg", frame)

cap.release()
print(f"Sampled {idx+1} frames across timeline")
