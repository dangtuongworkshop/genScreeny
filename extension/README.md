# Screenshot Mockup Generator - Chrome Extension

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked"
4. Select the `ChupManHinh-addon` folder

## Usage

### Method 1: Extension Popup
1. Click the extension icon in the toolbar
2. Click "Capture Visible Area" to take a screenshot
3. The mockup generator will open automatically with your screenshot

### Method 2: Keyboard Shortcut
- **Mac**: `Command + Shift + S`
- **Windows/Linux**: `Ctrl + Shift + S`

### Method 3: Open Generator Directly
1. Click the extension icon
2. Click "Open Generator"
3. Manually upload or drag & drop your image

## Creating Icons

Since icons are required for the extension, you need to create placeholder icons:

### Quick Solution:
Create simple PNG icons in the `extension` folder with these sizes:
- icon16.png (16x16)
- icon32.png (32x32)
- icon48.png (48x48)
- icon128.png (128x128)

You can use any image editor or online tool like:
- https://www.favicon-generator.org/
- https://realfavicongenerator.net/

Or use the provided SVG template and convert to PNG.

## Features

- ✅ Capture visible area of current tab
- ✅ Automatic integration with mockup generator
- ✅ Keyboard shortcut support
- ✅ Clean, minimalist popup UI
- ✅ Privacy-focused (local processing only)

## Permissions

- **activeTab**: To capture screenshots
- **tabs**: To create new tabs with mockup generator
- **storage**: To temporarily store screenshot data
- **host_permissions**: To capture any website

## Notes

- Screenshots are processed locally only
- Data is never uploaded to any server
- Temporary storage is cleared after mockup is created
