# Hướng dẫn cài đặt Extension

## Đã làm xong:
✅ Icons đã được tạo
✅ Files đã được copy vào extension folder
✅ Paths đã được fix

## Cài đặt ngay:

1. **Mở Chrome Extensions**
   - Vào `chrome://extensions/`

2. **Bật Developer mode**
   - Toggle "Developer mode" ở góc phải trên

3. **Load Extension**
   - Click "Load unpacked"
   - Chọn folder: `ChupManHinh-addon/extension`
   - Click "Select"

4. **Reload Extension** (nếu đã cài trước đó)
   - Click nút "Reload" trên extension card

## Sử dụng:

### Cách 1: Click Extension
- Click icon extension
- Click "Capture Visible Area"
- Screenshot sẽ tự động mở trong mockup generator

### Cách 2: Keyboard Shortcut
- Nhấn `Cmd + Shift + S` (Mac) hoặc `Ctrl + Shift + S` (Windows)
- Screenshot sẽ tự động mở trong mockup generator

### Cách 3: Mở Generator trực tiếp
- Click icon extension
- Click "Open Generator"
- Upload ảnh thủ công

## Troubleshooting:

### Extension không hiện icon?
- Đảm bảo đã chọn đúng folder `extension`
- Reload extension tại `chrome://extensions/`

### Screenshot không load?
- Reload extension
- Thử capture lại

### Lỗi khác?
- Xem console: Right-click extension icon → "Inspect popup"
- Hoặc vào `chrome://extensions/` → Click "Errors" trên extension

---

**Lưu ý:** Extension folder đã có đầy đủ:
- ✅ manifest.json
- ✅ background.js
- ✅ popup.html & popup.js
- ✅ index.html
- ✅ css/ & js/
- ✅ All icons (16, 32, 48, 128)
