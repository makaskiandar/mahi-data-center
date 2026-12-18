export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatTotalSize(bytes = 0) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getExtension(name = "") {
  return name.split(".").pop().toLowerCase();
}

export function isImage(name) {
  return ["png", "jpg", "jpeg", "gif", "webp"].includes(getExtension(name));
}