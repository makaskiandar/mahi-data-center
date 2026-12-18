// Shrinks a photo so it fits comfortably in localStorage
export function resizeToDataUrl(source, size = 400) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const min = Math.min(img.width, img.height);
      canvas.width = size;
      canvas.height = size;
      // center-crop to a square
      const sx = (img.width - min) / 2;
      const sy = (img.height - min) / 2;
      canvas.getContext("2d").drawImage(img, sx, sy, min, min, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = reject;
    img.src = source;
  });
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}