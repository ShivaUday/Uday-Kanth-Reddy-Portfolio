import cv2
import numpy as np
import shutil
from pathlib import Path

path = Path("public/images/anime-boy.png")
backup = Path("public/images/anime-boy-original.png")

if not path.exists():
    raise FileNotFoundError(f"Image not found: {path}")

shutil.copy2(path, backup)

image = cv2.imread(str(path), cv2.IMREAD_COLOR)
if image is None:
    raise RuntimeError("Could not read anime image")

gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
maximum = image.max(axis=2).astype(np.int16)
minimum = image.min(axis=2).astype(np.int16)

# Identify neutral, bright checkerboard background pixels.
background = ((gray > 175) & ((maximum - minimum) < 45)).astype(np.uint8)

# Remove only background regions connected to the image edges.
count, labels = cv2.connectedComponents(background, connectivity=4)

edge_labels = set(np.unique(labels[0, :]))
edge_labels.update(np.unique(labels[-1, :]))
edge_labels.update(np.unique(labels[:, 0]))
edge_labels.update(np.unique(labels[:, -1]))

remove = np.isin(labels, list(edge_labels)) & (background == 1)

rgba = cv2.cvtColor(image, cv2.COLOR_BGR2BGRA)
rgba[remove, 3] = 0

# Slightly soften transparency around the cutout.
alpha = rgba[:, :, 3]
alpha = cv2.GaussianBlur(alpha, (3, 3), 0.5)
rgba[:, :, 3] = alpha

cv2.imwrite(str(path), rgba)

print("Processed image:", path)
print("Original backup:", backup)
print("Image dimensions:", image.shape[1], "x", image.shape[0])
