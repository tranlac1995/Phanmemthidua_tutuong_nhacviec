// Dán đường dẫn Web App (/exec) của Apps Script MỚI vào giữa dấu ngoặc kép dưới đây.
window.THIDUA_API_URL = "https://script.google.com/macros/s/AKfycbwr3Se91JK5H2pFCw9oJIJ7zlICg-YGBP4sG6gzKbUNvJLyopqUdHcCFvu5vdrdDU2SYw/exec";

function getThiduaApiUrl() {
  const url = String(window.THIDUA_API_URL || "").trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)) {
    throw new Error("Chưa cấu hình URL Apps Script. Mở thidua-config.js và dán đường dẫn Web App /exec mới.");
  }
  return url;
}
