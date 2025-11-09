# Screenshot Mockup Generator

A minimalist web app and Chrome extension for creating beautiful screenshot mockups instantly.

## Features

### Web App
- ✅ Drag & drop or browse files
- ✅ Paste from clipboard
- ✅ Window mockups (Plain & Browser styles)
- ✅ Regular & Minimal window styles
- ✅ Background options: Solid colors, Gradients, Transparent
- ✅ Adjustable padding and shadow
- ✅ High-quality PNG export
- ✅ Minimalist, clean UI
- ✅ Privacy-first (100% local processing)

### Chrome Extension
- ✅ One-click screenshot capture
- ✅ Keyboard shortcut (Cmd/Ctrl + Shift + S)
- ✅ Automatic mockup generation
- ✅ Clean popup interface

## Installation

### Using Web App (No Installation)
1. Open [index.html](index.html) in your browser
2. Start creating mockups!

### Installing Chrome Extension

#### Step 1: Generate Icons
1. Open `extension/create-icons.html` in your browser
2. Click all 4 buttons to download icons:
   - Download 16x16
   - Download 32x32
   - Download 48x48
   - Download 128x128
3. Save all icons to the `extension/` folder

#### Step 2: Load Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the entire `ChupManHinh-addon` folder
5. The extension is now installed!

## Usage

### Web App
1. **Upload Image**
   - Drag & drop
   - Click "Browse Files"
   - Paste from clipboard (Cmd/Ctrl + V)

2. **Customize**
   - Choose window type (Plain/Browser)
   - Select window style (Regular/Minimal)
   - Pick background (Solid/Gradient/Transparent)
   - Adjust padding (Vertical & Horizontal)
   - Set shadow intensity

3. **Download**
   - Click "Download" button
   - Get high-quality PNG

### Chrome Extension
1. **Quick Capture**
   - Click extension icon → "Capture Visible Area"
   - Or use shortcut: `Cmd + Shift + S` (Mac) / `Ctrl + Shift + S` (Windows)
   - Mockup generator opens with screenshot

2. **Manual Mode**
   - Click extension icon → "Open Generator"
   - Upload images manually

## Project Structure

```
ChupManHinh-addon/
├── index.html              # Main web app
├── css/
│   └── style.css          # Minimalist styles
├── js/
│   └── app.js             # App logic
├── extension/
│   ├── manifest.json      # Extension config
│   ├── background.js      # Screenshot capture
│   ├── popup.html         # Extension popup
│   ├── popup.js           # Popup logic
│   ├── create-icons.html  # Icon generator
│   ├── icon16.png        # Extension icons
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Technical Details

### Web App
- **Framework**: Vanilla JavaScript
- **Rendering**: HTML5 Canvas API
- **Image Processing**: Client-side only
- **Export**: High-quality PNG with device pixel ratio support
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)

### Chrome Extension
- **Manifest**: V3
- **Permissions**:
  - `activeTab` - Capture screenshots
  - `tabs` - Create new tabs
  - `storage` - Temporary data storage
- **API**: `chrome.tabs.captureVisibleTab()`

## Privacy

- **100% Local Processing**: All image processing happens in your browser
- **No Upload**: Images are never sent to any server
- **No Tracking**: No analytics or tracking
- **No Data Collection**: Extension doesn't collect any data

## Browser Compatibility

### Web App
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

### Extension
- ✅ Chrome 88+
- ✅ Edge 88+

## Keyboard Shortcuts

### Extension
- `Cmd/Ctrl + Shift + S` - Capture screenshot

### Web App
- `Cmd/Ctrl + V` - Paste image from clipboard

## Tips

1. **Best Quality**: Upload high-resolution screenshots for best results
2. **Transparent Background**: Perfect for presentations and documentation
3. **Gradient Backgrounds**: Great for social media posts
4. **Browser Mockup**: Ideal for website screenshots
5. **Minimal Style**: Clean look for professional presentations

## Troubleshooting

### Extension Issues
- **Icons not showing**: Make sure you generated all 4 icon sizes
- **Can't capture**: Check if extension has necessary permissions
- **Screenshot not loading**: Refresh the mockup generator page

### Web App Issues
- **Image not loading**: Check file format (PNG, JPG, WebP supported)
- **Mockup looks distorted**: Image aspect ratio is always preserved
- **Download not working**: Check browser's download settings

## Development

### Local Development
```bash
# No build required - open index.html directly
open index.html
```

### Extension Development
1. Make changes to extension files
2. Go to `chrome://extensions/`
3. Click "Reload" button on the extension card

## License

Free to use for personal and commercial projects.

## Credits

Built with:
- Vanilla JavaScript
- HTML5 Canvas
- Chrome Extension APIs
- Minimalist design principles

---

Made with ❤️ for better screenshots
