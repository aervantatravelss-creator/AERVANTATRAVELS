import cv2

cap = cv2.VideoCapture("public/videos/hero-video.mp4")
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
fps = cap.get(cv2.CAP_PROP_FPS)
count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

print(f"Video info: {width}x{height}, FPS: {fps}, Frames: {count}")

# Save frame at 1 second to inspect watermark location
ret, frame = cap.read()
if ret:
    cv2.imwrite("public/videos/frame_sample.jpg", frame)
    print("Saved sample frame to public/videos/frame_sample.jpg")

cap.release()
