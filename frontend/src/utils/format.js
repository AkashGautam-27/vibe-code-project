export function formatBytes(bytes, decimals = 1) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

export function validateImageFile(file, maxMB = 15) {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
  if (!file) return 'No file selected.';
  if (!allowed.includes(file.type)) {
    return 'Unsupported file type. Please upload JPG, JPEG, PNG, WEBP, or AVIF.';
  }
  if (file.size > maxMB * 1024 * 1024) {
    return `File exceeds the ${maxMB} MB limit for your current plan.`;
  }
  return null;
}

export function downloadDataUrl(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
