// App State
const state = {
    image: null,
    windowType: 'plain', // plain, browser
    windowStyle: 'regular', // regular, minimal
    background: '#2563eb',
    backgroundType: 'solid', // solid, gradient, transparent
    paddingVertical: 75,
    paddingHorizontal: 100,
    shadowIntensity: 30,
    maxImageWidth: 1400 // Maximum width for better quality control
};

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const canvasWrapper = document.getElementById('canvasWrapper');
const canvas = document.getElementById('mockupCanvas');
const ctx = canvas.getContext('2d');
const downloadBtn = document.getElementById('downloadBtn');

// Control Elements
const windowTypeBtns = document.querySelectorAll('.window-type-btn');
const styleBtns = document.querySelectorAll('.style-btn');
const bgTabs = document.querySelectorAll('.bg-tab');
const colorSwatches = document.querySelectorAll('.color-swatch');
const gradientSwatches = document.querySelectorAll('.gradient-swatch');
const customColorInput = document.getElementById('customColor');
const paddingVerticalInput = document.getElementById('paddingVertical');
const paddingHorizontalInput = document.getElementById('paddingHorizontal');
const shadowIntensityInput = document.getElementById('shadowIntensity');

// Initialize
function init() {
    setupEventListeners();
    checkForScreenshot();
}

// Check if screenshot was captured from extension
function checkForScreenshot() {
    // Check if running in Chrome extension context
    if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.get(['screenshot'], (result) => {
            if (result.screenshot) {
                // Load screenshot
                loadImageFromDataUrl(result.screenshot);
                // Clear stored screenshot
                chrome.storage.local.remove(['screenshot']);
            }
        });
    }
}

// Load image from data URL
function loadImageFromDataUrl(dataUrl) {
    const img = new Image();
    img.onload = () => {
        state.image = img;
        uploadArea.classList.add('hidden');
        canvasWrapper.classList.add('active');
        downloadBtn.disabled = false;
        renderMockup();
    };
    img.src = dataUrl;
}

// Event Listeners
function setupEventListeners() {
    // File Upload
    browseBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and Drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Paste from clipboard
    document.addEventListener('paste', handlePaste);

    // Window Type
    windowTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            windowTypeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.windowType = btn.dataset.type;
            renderMockup();
        });
    });

    // Window Style
    styleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            styleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.windowStyle = btn.dataset.style;
            renderMockup();
        });
    });

    // Background Tabs
    bgTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            bgTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const bgType = tab.dataset.bgType;
            state.backgroundType = bgType;

            document.querySelectorAll('.bg-content').forEach(c => c.classList.remove('active'));

            if (bgType === 'solid') {
                document.getElementById('solidColors').classList.add('active');
            } else if (bgType === 'gradient') {
                document.getElementById('gradients').classList.add('active');
            }
            // transparent has no content panel

            renderMockup();
        });
    });

    // Color Swatches
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            colorSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            state.background = swatch.dataset.color;
            state.backgroundType = 'solid';
            customColorInput.value = swatch.dataset.color;
            renderMockup();
        });
    });

    // Gradient Swatches
    gradientSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            gradientSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            state.background = swatch.dataset.gradient;
            state.backgroundType = 'gradient';
            renderMockup();
        });
    });

    // Custom Color
    customColorInput.addEventListener('input', (e) => {
        state.background = e.target.value;
        state.backgroundType = 'solid';
        colorSwatches.forEach(s => s.classList.remove('active'));
        renderMockup();
    });

    // Padding Controls
    paddingVerticalInput.addEventListener('input', (e) => {
        state.paddingVertical = parseInt(e.target.value);
        document.getElementById('paddingVerticalValue').textContent = `${e.target.value}px`;
        renderMockup();
    });

    paddingHorizontalInput.addEventListener('input', (e) => {
        state.paddingHorizontal = parseInt(e.target.value);
        document.getElementById('paddingHorizontalValue').textContent = `${e.target.value}px`;
        renderMockup();
    });

    // Shadow Intensity
    shadowIntensityInput.addEventListener('input', (e) => {
        state.shadowIntensity = parseInt(e.target.value);
        document.getElementById('shadowIntensityValue').textContent = `${e.target.value}%`;
        renderMockup();
    });

    // Download
    downloadBtn.addEventListener('click', downloadMockup);
}

// File Handling
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        loadImage(file);
    }
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        loadImage(file);
    }
}

function handlePaste(e) {
    const items = e.clipboardData.items;
    for (let item of items) {
        if (item.type.startsWith('image/')) {
            const file = item.getAsFile();
            loadImage(file);
            break;
        }
    }
}

function loadImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.image = img;
            uploadArea.classList.add('hidden');
            canvasWrapper.classList.add('active');
            downloadBtn.disabled = false;
            renderMockup();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Mockup Rendering
function renderMockup() {
    if (!state.image) return;

    const img = state.image;
    const windowChrome = state.windowType === 'browser' ? 80 : 40;
    const cornerRadius = 12;

    // Get original dimensions
    const originalWidth = img.naturalWidth;
    const originalHeight = img.naturalHeight;
    const aspectRatio = originalWidth / originalHeight;

    // Calculate maximum available width (considering padding)
    const previewPanel = document.querySelector('.preview-panel');
    const maxAvailableWidth = Math.min(
        state.maxImageWidth,
        (previewPanel ? previewPanel.clientWidth - (state.paddingHorizontal * 2) - 80 : state.maxImageWidth)
    );

    // Calculate display dimensions (preserve aspect ratio)
    let displayWidth = originalWidth;
    let displayHeight = originalHeight;

    // Scale down if image is too large
    if (displayWidth > maxAvailableWidth) {
        displayWidth = maxAvailableWidth;
        displayHeight = Math.round(displayWidth / aspectRatio);
    }

    // Calculate canvas size
    const mockupWidth = displayWidth + (state.paddingHorizontal * 2);
    const mockupHeight = displayHeight + windowChrome + (state.paddingVertical * 2);

    // Set canvas size with device pixel ratio for sharp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = mockupWidth * dpr;
    canvas.height = mockupHeight * dpr;
    canvas.style.width = mockupWidth + 'px';
    canvas.style.height = mockupHeight + 'px';

    // Clear and reset canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Draw background
    drawBackground(mockupWidth, mockupHeight);

    // Calculate window position
    const windowX = state.paddingHorizontal;
    const windowY = state.paddingVertical;
    const windowWidth = displayWidth;
    const windowHeight = displayHeight + windowChrome;

    // Draw window shadow
    if (state.shadowIntensity > 0) {
        ctx.shadowColor = `rgba(0, 0, 0, ${state.shadowIntensity / 100})`;
        ctx.shadowBlur = 40 * (dpr > 1 ? 0.8 : 1);
        ctx.shadowOffsetY = 20;
    }

    // Draw window background
    ctx.fillStyle = state.windowStyle === 'regular' ? '#ffffff' : '#f9fafb';
    drawRoundedRect(ctx, windowX, windowY, windowWidth, windowHeight, cornerRadius);
    ctx.fill();

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    // Draw window chrome
    drawWindowChrome(windowX, windowY, windowWidth, windowChrome);

    // Enable image smoothing for best quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Draw image - using full source dimensions and scaling to display size
    // This ensures no distortion regardless of padding changes
    ctx.drawImage(
        img,
        0, 0, originalWidth, originalHeight,  // Full source image
        windowX, windowY + windowChrome, displayWidth, displayHeight  // Scaled destination
    );
}

function drawBackground(width, height) {
    if (state.backgroundType === 'transparent') {
        // Leave transparent, but draw checkered pattern for preview only
        // The actual export will have transparent background
        return;
    }

    if (state.backgroundType === 'gradient') {
        // Parse gradient from CSS
        const gradientMatch = state.background.match(/linear-gradient\((\d+)deg,\s*(.+?)\s+(\d+)%,\s*(.+?)\s+(\d+)%\)/);
        if (gradientMatch) {
            const angle = parseInt(gradientMatch[1]);
            const color1 = gradientMatch[2];
            const color2 = gradientMatch[4];

            // Convert angle to canvas gradient coordinates
            const angleRad = (angle - 90) * Math.PI / 180;
            const x1 = width / 2 + Math.cos(angleRad) * width / 2;
            const y1 = height / 2 + Math.sin(angleRad) * height / 2;
            const x2 = width / 2 - Math.cos(angleRad) * width / 2;
            const y2 = height / 2 - Math.sin(angleRad) * height / 2;

            const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
            gradient.addColorStop(0, color1);
            gradient.addColorStop(1, color2);
            ctx.fillStyle = gradient;
        }
    } else {
        ctx.fillStyle = state.background;
    }

    ctx.fillRect(0, 0, width, height);
}

function drawCheckeredBackground(width, height) {
    const checkSize = 20;
    const color1 = '#e5e7eb';
    const color2 = '#f3f4f6';

    for (let y = 0; y < height; y += checkSize) {
        for (let x = 0; x < width; x += checkSize) {
            ctx.fillStyle = ((x / checkSize + y / checkSize) % 2 === 0) ? color1 : color2;
            ctx.fillRect(x, y, checkSize, checkSize);
        }
    }
}

function drawWindowChrome(x, y, width, chromeHeight) {
    const padding = 12;
    const lightRadius = state.windowStyle === 'regular' ? 6 : 4;
    const spacing = state.windowStyle === 'regular' ? 8 : 6;

    if (state.windowStyle === 'regular') {
        // Colored traffic lights
        const colors = ['#ff5f56', '#ffbd2e', '#27c93f'];
        colors.forEach((color, i) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(
                x + padding + (lightRadius * 2 * i) + (spacing * i),
                y + padding + lightRadius,
                lightRadius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });
    } else {
        // Minimal gray lights
        const colors = ['#d1d5db', '#d1d5db', '#d1d5db'];
        colors.forEach((color, i) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(
                x + padding + (lightRadius * 2 * i) + (spacing * i),
                y + padding + lightRadius,
                lightRadius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });
    }

    // Browser address bar
    if (state.windowType === 'browser') {
        const barY = y + padding + (lightRadius * 2) + padding;
        const barHeight = 30;
        const barPadding = padding;

        ctx.fillStyle = '#f3f4f6';
        drawRoundedRect(
            ctx,
            x + barPadding,
            barY,
            width - (barPadding * 2),
            barHeight,
            6
        );
        ctx.fill();

        // Browser icons (simplified)
        ctx.fillStyle = '#9ca3af';

        // Back/Forward arrows
        ctx.beginPath();
        ctx.arc(x + barPadding + 10, barY + barHeight / 2, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x + barPadding + 25, barY + barHeight / 2, 3, 0, Math.PI * 2);
        ctx.fill();

        // URL bar
        ctx.fillStyle = '#ffffff';
        drawRoundedRect(
            ctx,
            x + barPadding + 40,
            barY + 5,
            width - (barPadding * 2) - 80,
            barHeight - 10,
            4
        );
        ctx.fill();
    }
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

// Download
function downloadMockup() {
    const link = document.createElement('a');
    link.download = 'screenshot-mockup.png';
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
}

// Initialize app
init();
