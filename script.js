const canvas = document.getElementById('posterCanvas');
const ctx = canvas.getContext('2d');
const textInput = document.getElementById('textInput');
const fontSizeInput = document.getElementById('fontSize');
const fontFamilySelect = document.getElementById('fontFamily');
const textColorInput = document.getElementById('textColor');
const textColor2Input = document.getElementById('textColor2');
const useGradientCheck = document.getElementById('useGradient');
const gradDegInput = document.getElementById('gradDeg');
const shadowColorInput = document.getElementById('shadowColor');
const shadowAlphaInput = document.getElementById('shadowAlpha');
const shadowBlurInput = document.getElementById('shadowBlur');
const shadowOffXInput = document.getElementById('shadowOffX');
const shadowOffYInput = document.getElementById('shadowOffY');
const sizePresetSelect = document.getElementById('sizePreset');
const customWInput = document.getElementById('customW');
const customHInput = document.getElementById('customH');
const bgPresetsContainer = document.getElementById('bgPresets');
const bgUploadInput = document.getElementById('bgUpload');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const saveConfigBtn = document.getElementById('saveConfig');
const loadConfigBtn = document.getElementById('loadConfig');
const configFileInput = document.getElementById('configFile');

// State
let state = {
    text: '藝術字測試',
    fontSize: 100,
    fontFamily: "'Noto Sans TC', sans-serif",
    textColor: '#FF5722',
    textColor2: '#FFEB3B',
    useGradient: false,
    gradDeg: 135,
    shadowColor: '#000000',
    shadowAlpha: 0.5,
    shadowBlur: 20,
    shadowOffX: 10,
    shadowOffY: 10,
    x: canvas.width / 2,
    y: canvas.height / 2,
    bgType: 'gradient',
    bgValue: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    bgImage: null,
    isDragging: false
};

const presets = [
    { type: 'transparent', value: 'rgba(0,0,0,0)' },
    { type: 'gradient', value: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' },
    { type: 'gradient', value: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)' },
    { type: 'gradient', value: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)' },
    { type: 'color', value: '#000000' },
    { type: 'color', value: '#ffffff' },
    { type: 'color', value: '#fef3c7' }
];

function initPresets() {
    bgPresetsContainer.innerHTML = '';
    presets.forEach((preset, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'bg-thumb';
        if (index === 0) {
            thumb.classList.add('active');
            state.bgType = preset.type;
            state.bgValue = preset.value;
        }
        if (preset.type === 'transparent') {
            thumb.style.backgroundImage = 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)';
            thumb.style.backgroundSize = '10px 10px';
        } else {
            thumb.style.background = preset.value;
        }
        thumb.onclick = () => {
            setActiveThumb(thumb);
            state.bgType = preset.type;
            state.bgValue = preset.value;
            state.bgImage = null;
            draw();
        };
        bgPresetsContainer.appendChild(thumb);
    });

    const uploadThumb = document.createElement('div');
    uploadThumb.className = 'bg-thumb upload-btn';
    uploadThumb.onclick = () => bgUploadInput.click();
    bgPresetsContainer.appendChild(uploadThumb);
}

function setActiveThumb(el) {
    document.querySelectorAll('.bg-thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
}

bgUploadInput.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                state.bgType = 'image';
                state.bgImage = img;
                setActiveThumb(bgPresetsContainer.querySelector('.upload-btn'));
                draw();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
};

function drawBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (state.bgType === 'color') {
        ctx.fillStyle = state.bgValue;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (state.bgType === 'gradient') {
        const colors = state.bgValue.match(/#[a-fA-F0-9]{3,6}/g);
        if (colors && colors.length >= 2) {
            const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            grad.addColorStop(0, colors[0]);
            grad.addColorStop(1, colors[1]);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    } else if (state.bgType === 'image' && state.bgImage) {
        const canvasAspect = canvas.width / canvas.height;
        const imgAspect = state.bgImage.width / state.bgImage.height;
        let drawW, drawH, drawX, drawY;
        if (imgAspect > canvasAspect) {
            drawH = canvas.height;
            drawW = state.bgImage.width * (canvas.height / state.bgImage.height);
            drawX = (canvas.width - drawW) / 2;
            drawY = 0;
        } else {
            drawW = canvas.width;
            drawH = state.bgImage.height * (canvas.width / state.bgImage.width);
            drawX = 0;
            drawY = (canvas.height - drawH) / 2;
        }
        ctx.drawImage(state.bgImage, drawX, drawY, drawW, drawH);
    }
}

function hexToRgba(hex, alpha) {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex.substring(1, 3), 16);
        g = parseInt(hex.substring(3, 5), 16);
        b = parseInt(hex.substring(5, 7), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Config Save/Load
saveConfigBtn.onclick = () => {
    const config = { ...state, bgImage: null }; // Don't save image blob
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `easyposter-config-${Date.now()}.json`;
    a.click();
};

loadConfigBtn.onclick = () => configFileInput.click();

configFileInput.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const config = JSON.parse(event.target.result);
                state = { ...state, ...config };
                syncUI();
            } catch (err) {
                alert('載入配置失敗');
            }
        };
        reader.readAsText(file);
    }
};

function syncUI() {
    textInput.value = state.text;
    fontSizeInput.value = state.fontSize;
    fontFamilySelect.value = state.fontFamily;
    textColorInput.value = state.textColor;
    textColor2Input.value = state.textColor2;
    useGradientCheck.checked = state.useGradient;
    gradDegInput.value = state.gradDeg;
    shadowColorInput.value = state.shadowColor;
    shadowAlphaInput.value = state.shadowAlpha * 100;
    shadowBlurInput.value = state.shadowBlur;
    shadowOffXInput.value = state.shadowOffX;
    shadowOffYInput.value = state.shadowOffY;

    textColor2Input.style.display = state.useGradient ? 'block' : 'none';
    document.getElementById('gradientControls').style.display = state.useGradient ? 'block' : 'none';

    // Ensure font is loaded before final sync draw
    document.fonts.load(`900 100px ${state.fontFamily}`).then(() => {
        draw();
    });
}

function drawText() {
    const text = state.text || ' ';
    const lines = text.split('\n');
    const lineHeight = state.fontSize * 1.1;

    ctx.font = `900 ${state.fontSize}px ${state.fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const x = state.x;
    const totalHeight = (lines.length - 1) * lineHeight;
    const startY = state.y - totalHeight / 2;

    const fillStyle = (() => {
        if (state.useGradient) {
            const angleRad = (state.gradDeg - 90) * (Math.PI / 180);
            const radius = state.fontSize;
            const x1 = x + Math.cos(angleRad + Math.PI) * radius;
            const y1 = state.y + Math.sin(angleRad + Math.PI) * radius;
            const x2 = x + Math.cos(angleRad) * radius;
            const y2 = state.y + Math.sin(angleRad) * radius;

            const grad = ctx.createLinearGradient(x1, y1, x2, y2);
            grad.addColorStop(0, state.textColor);
            grad.addColorStop(1, state.textColor2);
            return grad;
        }
        return state.textColor;
    })();

    const shadowColorRgba = hexToRgba(state.shadowColor, state.shadowAlpha);

    const drawLayer = (isStroke, color, width, shadowOpts) => {
        if (shadowOpts) {
            ctx.shadowColor = shadowOpts.color;
            ctx.shadowBlur = shadowOpts.blur;
            ctx.shadowOffsetX = shadowOpts.offX;
            ctx.shadowOffsetY = shadowOpts.offY;
        } else {
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        if (isStroke) {
            ctx.strokeStyle = color;
            ctx.lineWidth = width;
            ctx.lineJoin = 'round';
        } else {
            ctx.fillStyle = color;
        }

        lines.forEach((line, i) => {
            const currentY = startY + i * lineHeight;
            if (isStroke) {
                ctx.strokeText(line, x, currentY);
            } else {
                ctx.fillText(line, x, currentY);
            }
        });
    };

    // LAYER A: Shadow (If blur is 0, it behaves like solid)
    const shadowOpts = {
        color: shadowColorRgba,
        blur: state.shadowBlur,
        offX: state.shadowOffX,
        offY: state.shadowOffY
    };

    // LAYER B: Black Outer Stroke + Shadow
    drawLayer(true, '#000000', state.fontSize * 0.15, shadowOpts);

    // LAYER C: White Middle Stroke
    drawLayer(true, '#FFFFFF', state.fontSize * 0.08, null);

    // LAYER D: Inner Fill
    drawLayer(false, fillStyle, 0, null);
}

function draw() {
    drawBackground();
    drawText();
}

// Event Listeners
textInput.oninput = (e) => { state.text = e.target.value; draw(); };
fontSizeInput.oninput = (e) => { state.fontSize = parseInt(e.target.value); draw(); };

fontFamilySelect.onchange = (e) => {
    const newFont = e.target.value;
    state.fontFamily = newFont;
    // Ensure font is loaded before drawing
    document.fonts.load(`900 100px ${newFont}`).then(() => {
        draw();
    });
};

textColorInput.oninput = (e) => { state.textColor = e.target.value; draw(); };
textColor2Input.oninput = (e) => { state.textColor2 = e.target.value; draw(); };
useGradientCheck.onchange = (e) => {
    state.useGradient = e.target.checked;
    textColor2Input.style.display = e.target.checked ? 'block' : 'none';
    document.getElementById('gradientControls').style.display = e.target.checked ? 'block' : 'none';
    draw();
};
gradDegInput.oninput = (e) => {
    state.gradDeg = parseInt(e.target.value);
    draw();
};

shadowColorInput.oninput = (e) => { state.shadowColor = e.target.value; draw(); };
shadowAlphaInput.oninput = (e) => {
    state.shadowAlpha = parseInt(e.target.value) / 100;
    draw();
};
shadowBlurInput.oninput = (e) => {
    state.shadowBlur = parseInt(e.target.value);
    draw();
};
shadowOffXInput.oninput = (e) => {
    state.shadowOffX = parseInt(e.target.value);
    draw();
};
shadowOffYInput.oninput = (e) => {
    state.shadowOffY = parseInt(e.target.value);
    draw();
};

sizePresetSelect.onchange = (e) => {
    if (e.target.value === 'custom') {
        document.getElementById('customSize').style.display = 'flex';
    } else {
        document.getElementById('customSize').style.display = 'none';
        const [w, h] = e.target.value.split(',').map(Number);
        updateCanvasSize(w, h);
    }
};
customWInput.onchange = () => updateCanvasSize(parseInt(customWInput.value), parseInt(customHInput.value));
customHInput.onchange = () => updateCanvasSize(parseInt(customWInput.value), parseInt(customHInput.value));

function updateCanvasSize(w, h) {
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    state.x = canvas.width / 2;
    state.y = canvas.height / 2;
    draw();
}

resetBtn.onclick = () => {
    state.x = canvas.width / 2;
    state.y = canvas.height / 2;
    draw();
};

downloadBtn.onclick = () => {
    const link = document.createElement('a');
    link.download = `EasyPoster-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
};

function getMousePos(evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
}

const handleStart = (e) => {
    if (e.type === 'touchstart') e.preventDefault();
    state.isDragging = true;
    const pos = getMousePos(e);
    state.x = pos.x; state.y = pos.y;
    draw();
};
const handleMove = (e) => {
    if (state.isDragging) {
        if (e.type === 'touchmove') e.preventDefault();
        const pos = getMousePos(e);
        state.x = pos.x; state.y = pos.y;
        draw();
    }
};
const handleEnd = () => state.isDragging = false;

canvas.addEventListener('mousedown', handleStart);
window.addEventListener('mousemove', handleMove);
window.addEventListener('mouseup', handleEnd);
canvas.addEventListener('touchstart', handleStart, { passive: false });
window.addEventListener('touchmove', handleMove, { passive: false });
window.addEventListener('touchend', handleEnd);

initPresets();
// Initial draw with font check
document.fonts.load(`900 100px ${state.fontFamily}`).then(() => {
    draw();
});

