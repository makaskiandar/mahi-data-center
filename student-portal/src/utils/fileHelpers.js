export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_EXTENSIONS = [
  "pdf", "doc", "docx", "ppt", "pptx", "xls", "xlsx", "txt",
  "png", "jpg", "jpeg", "gif", "webp", "zip",
];

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getExtension(name = "") {
  return name.split(".").pop().toLowerCase();
}

export function removeExtension(name = "") {
  return name.replace(/\.[^/.]+$/, "");
}

export function isImage(name) {
  return ["png", "jpg", "jpeg", "gif", "webp"].includes(getExtension(name));
}

export function validateFile(file) {
  if (!file) return "No file selected.";
  if (!ALLOWED_EXTENSIONS.includes(getExtension(file.name)))
    return "This file type is not supported.";
  if (file.size > MAX_FILE_SIZE) return "File is larger than 10 MB.";
  return null; // valid
}