const canvas = document.getElementById('posterCanvas');
const ctx = canvas.getContext('2d');
const textInput = document.getElementById('textInput');
const fontSizeInput = document.getElementById('fontSize');
const fontFamilySelect = document.getElementById('fontFamily');
const textColorInput = document.getElementById('textColor');
const textColor2Input = document.getElementById('textColor2');
const useGradientCheck = document.getElementById('useGradient');
const gradDegInput = document.getElementById('gradDeg');
const outlineColorInput = document.getElementById('outlineColor');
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
const bgColorInput = document.getElementById('bgColor1');
const bgGradColor1Input = document.getElementById('bgGradColor1');
const bgGradColor2Input = document.getElementById('bgGradColor2');
const bgGradDegInput = document.getElementById('bgGradDeg');
const bgStripeColor1Input = document.getElementById('bgStripeColor1');
const bgStripeColor2Input = document.getElementById('bgStripeColor2');
const bgStripeAngleInput = document.getElementById('bgStripeAngle');
const bgStripeWidthInput = document.getElementById('bgStripeWidth');
const bgCheckerColor1Input = document.getElementById('bgCheckerColor1');
const bgCheckerColor2Input = document.getElementById('bgCheckerColor2');
const bgCheckerSizeInput = document.getElementById('bgCheckerSize');
const bgCheckerAngleInput = document.getElementById('bgCheckerAngle');
const bgColorControls = document.getElementById('bgColorControls');
const bgGradientControls = document.getElementById('bgGradientControls');
const bgStripeControls = document.getElementById('bgStripeControls');
const bgCheckerControls = document.getElementById('bgCheckerControls');
const langSwitcherEl = document.getElementById('langSwitcher');
const langToggleBtn = document.getElementById('langToggle');
const langMenuEl = document.getElementById('langMenu');
const langCurrentLabel = document.getElementById('langCurrentLabel');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const saveConfigBtn = document.getElementById('saveConfig');
const loadConfigBtn = document.getElementById('loadConfig');
const configFileInput = document.getElementById('configFile');

// I18N
const translations = {
    'zh': {
        'header_title': 'EasyPoster',
        'preview_hint': '長按或點擊並拖動文字',
        'label_text': '輸入文字 (支援換行)',
        'placeholder_text': '在此輸入文字...',
        'label_font_size': '字體大小',
        'label_font_family': '選擇字體',
        'label_poster_size': '海報尺寸',
        'size_default': '預設 (300x360)',
        'size_mobile': '明信片 (1000x1480)',
        'size_square': '正方形 (1000x1000)',
        'size_custom': '自定義輸入',
        'label_text_color': '文字顏色',
        'label_gradient': '漸層',
        'label_direction': '方向(°)',
        'label_shadow': '陰影設定',
        'label_opacity': '不透明度(%)',
        'label_blur': '模糊',
        'label_offset_x': '偏移 X',
        'label_offset_y': '偏移 Y',
        'label_outline_color': '外框顏色',
        'label_outline_short': '外框',
        'label_angle': '角度(°)',
        'label_stripe_width': '條紋粗細',
        'label_checker_size': '方塊大小',
        'label_bg': '背景風格',
        'bg_type_transparent': '透明',
        'bg_type_color': '純色',
        'bg_type_gradient': '漸層',
        'bg_type_stripes': '條紋',
        'bg_type_checker': '方塊格紋',
        'bg_type_upload': '上傳圖片',
        'dock_size': '尺寸',
        'dock_text': '文字',
        'dock_fontsize': '大小',
        'dock_font': '字體',
        'dock_color': '顏色',
        'dock_shadow': '陰影',
        'dock_bg': '背景',
        'dock_more': '更多',
        'btn_download': '下載PNG海報',
        'btn_reset': '重設文字位置',
        'tip_save': '儲存配置',
        'tip_load': '載入配置'
    },
    'en': {
        'header_title': 'EasyPoster',
        'preview_hint': 'Long press or click and drag text',
        'label_text': 'Input Text (Supports Newlines)',
        'placeholder_text': 'Enter text here...',
        'label_font_size': 'Font Size',
        'label_font_family': 'Font Family',
        'label_poster_size': 'Poster Size',
        'size_default': 'Default (300x360)',
        'size_mobile': 'Postcard (1000x1480)',
        'size_square': 'Square (1000x1000)',
        'size_custom': 'Custom Input',
        'label_text_color': 'Text Color',
        'label_gradient': 'Gradient',
        'label_direction': 'Angle (°)',
        'label_shadow': 'Shadow Settings',
        'label_opacity': 'Opacity (%)',
        'label_blur': 'Blur',
        'label_offset_x': 'Offset X',
        'label_offset_y': 'Offset Y',
        'label_outline_color': 'Outline Color',
        'label_outline_short': 'Outline',
        'label_angle': 'Angle (°)',
        'label_stripe_width': 'Stripe Width',
        'label_checker_size': 'Square Size',
        'label_bg': 'Background Style',
        'bg_type_transparent': 'Transparent',
        'bg_type_color': 'Solid Color',
        'bg_type_gradient': 'Gradient',
        'bg_type_stripes': 'Stripes',
        'bg_type_checker': 'Checkerboard',
        'bg_type_upload': 'Upload Image',
        'dock_size': 'Size',
        'dock_text': 'Text',
        'dock_fontsize': 'Scale',
        'dock_font': 'Font',
        'dock_color': 'Color',
        'dock_shadow': 'Shadow',
        'dock_bg': 'Background',
        'dock_more': 'More',
        'btn_download': 'Download PNG',
        'btn_reset': 'Reset Text Position',
        'tip_save': 'Save Config',
        'tip_load': 'Load Config'
    },
    'ja': {
        'header_title': 'EasyPoster',
        'preview_hint': '長押しまたはクリックして文字をドラッグ',
        'label_text': 'テキスト入力 (改行可)',
        'placeholder_text': 'ここにテキストを入力...',
        'label_font_size': 'フォントサイズ',
        'label_font_family': 'フォント選択',
        'label_poster_size': 'ポスターサイズ',
        'size_default': 'デフォルト (300x360)',
        'size_mobile': 'ハガキ (1000x1480)',
        'size_square': '正方形 (1000x1000)',
        'size_custom': 'カスタム入力',
        'label_text_color': '文字の色',
        'label_gradient': 'グラデーション',
        'label_direction': '角度 (°)',
        'label_shadow': 'シャドウ設定',
        'label_opacity': '不透明度 (%)',
        'label_blur': 'ぼかし',
        'label_offset_x': 'オフセット X',
        'label_offset_y': 'オフセット Y',
        'label_outline_color': '輪郭の色',
        'label_outline_short': '輪郭',
        'label_angle': '角度(°)',
        'label_stripe_width': 'ストライプの太さ',
        'label_checker_size': 'マスのサイズ',
        'label_bg': '背景スタイル',
        'bg_type_transparent': '透明',
        'bg_type_color': '単色',
        'bg_type_gradient': 'グラデーション',
        'bg_type_stripes': 'ストライプ',
        'bg_type_checker': 'チェック柄',
        'bg_type_upload': '画像をアップロード',
        'dock_size': 'サイズ',
        'dock_text': '文字',
        'dock_fontsize': '大きさ',
        'dock_font': 'フォント',
        'dock_color': '色',
        'dock_shadow': '影',
        'dock_bg': '背景',
        'dock_more': 'その他',
        'btn_download': 'PNGを保存',
        'btn_reset': '文字位置をリセット',
        'tip_save': '設定を保存',
        'tip_load': '設定を読み込み'
    }
};

const langShortLabels = { zh: '繁', en: 'EN', ja: 'JP' };

const fontTranslations = {
    'zh': ['黑體 (Noto Sans)', '明體 (Noto Serif)', '楷體 (LXGW WenKai)', '海報體 (LXGW Marker)'],
    'en': ['Sans Serif (Noto Sans)', 'Serif (Noto Serif)', 'Kai Ti (LXGW WenKai)', 'Poster (Noto Marker)'],
    'ja': ['ゴシック体 (Noto Sans)', '明朝体 (Noto Serif)', '楷書体 (LXGW WenKai)', 'ポスター体 (Noto Marker)']
};

function setLanguage(lang) {
    state.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[lang][key]) {
            el.title = translations[lang][key];
        }
    });

    // Update active class on menu options + toggle label
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    if (langCurrentLabel) langCurrentLabel.textContent = langShortLabels[lang] || lang;

    // Update Font Options
    const fontOptions = fontFamilySelect.options;
    for (let i = 0; i < fontOptions.length; i++) {
        fontOptions[i].text = fontTranslations[lang][i];
    }

    // zh readers get the local ECPay tip link; everyone else gets Ko-fi
    const kofiLink = document.querySelector('.footer-link.kofi');
    const ecpayLink = document.querySelector('.footer-link.ecpay');
    if (kofiLink) kofiLink.style.display = lang === 'zh' ? 'none' : 'flex';
    if (ecpayLink) ecpayLink.style.display = lang === 'zh' ? 'flex' : 'none';
}

function detectLanguage() {
    const userLang = navigator.language || navigator.userLanguage;
    if (userLang.startsWith('zh')) return 'zh';
    if (userLang.startsWith('ja')) return 'ja';
    return 'en';
}

// State
let state = {
    lang: detectLanguage(),
    text: '藝術字測試',
    fontSize: 100,
    fontFamily: "'Noto Sans TC', sans-serif",
    textColor: '#C97C7C',
    textColor2: '#C0E1D2',
    useGradient: false,
    gradDeg: 135,
    outlineColor: '#5B4A42',
    shadowColor: '#000000',
    shadowAlpha: 0.5,
    shadowBlur: 20,
    shadowOffX: 10,
    shadowOffY: 10,
    x: canvas.width / 2,
    y: canvas.height / 2,
    bgType: 'transparent',
    bgColor: '#F6F4E8',
    bgGradColor1: '#C0E1D2',
    bgGradColor2: '#DC9B9B',
    bgGradDeg: 135,
    bgStripeColor1: '#F6F4E8',
    bgStripeColor2: '#E5EEE4',
    bgStripeAngle: 45,
    bgStripeWidth: 20,
    bgCheckerColor1: '#F6F4E8',
    bgCheckerColor2: '#C0E1D2',
    bgCheckerSize: 40,
    bgCheckerAngle: 0,
    bgImage: null,
    isDragging: false
};

// Background style categories. Colors here are just the swatch/canvas defaults —
// the pastel palette matches the site's own theme instead of the old saturated colors.
const BG_PRESET_TYPES = ['transparent', 'color', 'gradient', 'stripes', 'checker'];

function getPresetThumbStyle(type) {
    switch (type) {
        case 'transparent':
            return {
                backgroundImage: 'conic-gradient(#ccc 90deg, #fff 90deg 180deg, #ccc 180deg 270deg, #fff 270deg)',
                backgroundSize: '16px 16px'
            };
        case 'color':
            return { background: state.bgColor };
        case 'gradient':
            return { background: `linear-gradient(${state.bgGradDeg}deg, ${state.bgGradColor1}, ${state.bgGradColor2})` };
        case 'stripes':
            return {
                backgroundImage: `repeating-linear-gradient(${state.bgStripeAngle}deg, ${state.bgStripeColor1} 0 6px, ${state.bgStripeColor2} 6px 12px)`
            };
        case 'checker':
            return {
                backgroundImage: `conic-gradient(from ${state.bgCheckerAngle}deg, ${state.bgCheckerColor2} 90deg, ${state.bgCheckerColor1} 90deg 180deg, ${state.bgCheckerColor2} 180deg 270deg, ${state.bgCheckerColor1} 270deg)`,
                backgroundSize: '16px 16px'
            };
        default:
            return { background: '#fff' };
    }
}

function applyThumbStyle(thumb, styleObj) {
    thumb.style.background = '';
    thumb.style.backgroundImage = '';
    thumb.style.backgroundColor = '';
    thumb.style.backgroundSize = '';
    thumb.style.backgroundPosition = '';
    Object.assign(thumb.style, styleObj);
}

function refreshPresetThumbs() {
    BG_PRESET_TYPES.forEach(type => {
        const thumb = bgPresetsContainer.querySelector(`[data-bg-type="${type}"]`);
        if (thumb) applyThumbStyle(thumb, getPresetThumbStyle(type));
    });
}

function initPresets() {
    bgPresetsContainer.innerHTML = '';
    BG_PRESET_TYPES.forEach(type => {
        const thumb = document.createElement('div');
        thumb.className = 'bg-thumb';
        thumb.dataset.bgType = type;
        thumb.setAttribute('data-i18n-title', `bg_type_${type}`);
        applyThumbStyle(thumb, getPresetThumbStyle(type));
        if (type === state.bgType) thumb.classList.add('active');
        thumb.onclick = () => {
            setActiveThumb(thumb);
            selectBgType(type);
        };
        bgPresetsContainer.appendChild(thumb);
    });

    const uploadThumb = document.createElement('div');
    uploadThumb.className = 'bg-thumb upload-btn';
    uploadThumb.setAttribute('data-i18n-title', 'bg_type_upload');
    if (state.bgType === 'image') uploadThumb.classList.add('active');
    uploadThumb.onclick = () => bgUploadInput.click();
    bgPresetsContainer.appendChild(uploadThumb);
}

function setActiveThumb(el) {
    document.querySelectorAll('.bg-thumb').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
}

function selectBgType(type) {
    state.bgType = type;
    state.bgImage = null;
    updateBgSubPanels();
    draw();
}

function updateBgSubPanels() {
    bgColorControls.style.display = state.bgType === 'color' ? 'flex' : 'none';
    bgGradientControls.style.display = state.bgType === 'gradient' ? 'flex' : 'none';
    bgStripeControls.style.display = state.bgType === 'stripes' ? 'block' : 'none';
    bgCheckerControls.style.display = state.bgType === 'checker' ? 'block' : 'none';
}

bgColorInput.oninput = (e) => { state.bgColor = e.target.value; refreshPresetThumbs(); draw(); };
bgGradColor1Input.oninput = (e) => { state.bgGradColor1 = e.target.value; refreshPresetThumbs(); draw(); };
bgGradColor2Input.oninput = (e) => { state.bgGradColor2 = e.target.value; refreshPresetThumbs(); draw(); };
bgGradDegInput.oninput = (e) => { state.bgGradDeg = parseInt(e.target.value); refreshPresetThumbs(); draw(); };
bgStripeColor1Input.oninput = (e) => { state.bgStripeColor1 = e.target.value; refreshPresetThumbs(); draw(); };
bgStripeColor2Input.oninput = (e) => { state.bgStripeColor2 = e.target.value; refreshPresetThumbs(); draw(); };
bgStripeAngleInput.oninput = (e) => { state.bgStripeAngle = parseInt(e.target.value); refreshPresetThumbs(); draw(); };
bgStripeWidthInput.oninput = (e) => { state.bgStripeWidth = parseInt(e.target.value); draw(); };
bgCheckerColor1Input.oninput = (e) => { state.bgCheckerColor1 = e.target.value; refreshPresetThumbs(); draw(); };
bgCheckerColor2Input.oninput = (e) => { state.bgCheckerColor2 = e.target.value; refreshPresetThumbs(); draw(); };
bgCheckerSizeInput.oninput = (e) => { state.bgCheckerSize = parseInt(e.target.value); draw(); };
bgCheckerAngleInput.oninput = (e) => { state.bgCheckerAngle = parseInt(e.target.value); refreshPresetThumbs(); draw(); };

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
                updateBgSubPanels();
                draw();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
};

function createDirectionalGradient(deg, color1, color2) {
    const angleRad = (deg - 90) * (Math.PI / 180);
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const radius = Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2;
    const x1 = cx + Math.cos(angleRad + Math.PI) * radius;
    const y1 = cy + Math.sin(angleRad + Math.PI) * radius;
    const x2 = cx + Math.cos(angleRad) * radius;
    const y2 = cy + Math.sin(angleRad) * radius;
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);
    return grad;
}

function drawDiagonalStripes(color1, color2, angleDeg, stripeWidth) {
    const diag = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
    ctx.save();
    ctx.fillStyle = color1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = color2;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angleDeg * Math.PI / 180);
    for (let x = -diag; x < diag; x += stripeWidth * 2) {
        ctx.fillRect(x, -diag, stripeWidth, diag * 2);
    }
    ctx.restore();
}

function drawCheckerPattern(color1, color2, size, angleDeg) {
    const diag = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
    ctx.save();
    ctx.fillStyle = color1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = color2;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angleDeg * Math.PI / 180);
    let row = 0;
    for (let y = -diag; y < diag; y += size) {
        let col = 0;
        for (let x = -diag; x < diag; x += size) {
            if ((row + col) % 2 === 0) {
                ctx.fillRect(x, y, size, size);
            }
            col++;
        }
        row++;
    }
    ctx.restore();
}

function drawBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    switch (state.bgType) {
        case 'color':
            ctx.fillStyle = state.bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            break;
        case 'gradient':
            ctx.fillStyle = createDirectionalGradient(state.bgGradDeg, state.bgGradColor1, state.bgGradColor2);
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            break;
        case 'stripes':
            drawDiagonalStripes(state.bgStripeColor1, state.bgStripeColor2, state.bgStripeAngle, state.bgStripeWidth);
            break;
        case 'checker':
            drawCheckerPattern(state.bgCheckerColor1, state.bgCheckerColor2, state.bgCheckerSize, state.bgCheckerAngle);
            break;
        case 'image':
            if (state.bgImage) {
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
            break;
        case 'transparent':
        default:
            break;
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
    outlineColorInput.value = state.outlineColor;
    shadowColorInput.value = state.shadowColor;
    shadowAlphaInput.value = state.shadowAlpha * 100;
    shadowBlurInput.value = state.shadowBlur;
    shadowOffXInput.value = state.shadowOffX;
    shadowOffYInput.value = state.shadowOffY;

    textColor2Input.style.display = state.useGradient ? 'block' : 'none';
    document.getElementById('gradientControls').style.display = state.useGradient ? 'block' : 'none';

    bgColorInput.value = state.bgColor;
    bgGradColor1Input.value = state.bgGradColor1;
    bgGradColor2Input.value = state.bgGradColor2;
    bgGradDegInput.value = state.bgGradDeg;
    bgStripeColor1Input.value = state.bgStripeColor1;
    bgStripeColor2Input.value = state.bgStripeColor2;
    bgStripeAngleInput.value = state.bgStripeAngle;
    bgStripeWidthInput.value = state.bgStripeWidth;
    bgCheckerColor1Input.value = state.bgCheckerColor1;
    bgCheckerColor2Input.value = state.bgCheckerColor2;
    bgCheckerSizeInput.value = state.bgCheckerSize;
    bgCheckerAngleInput.value = state.bgCheckerAngle;
    initPresets();
    updateBgSubPanels();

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

    // LAYER B: Outer Stroke (user-adjustable outline color) + Shadow
    drawLayer(true, state.outlineColor, state.fontSize * 0.15, shadowOpts);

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
outlineColorInput.oninput = (e) => { state.outlineColor = e.target.value; draw(); };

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

// Dock: bottom icon bar that expands one settings panel at a time,
// so the canvas preview above always stays visible while adjusting.
const dockIcons = document.querySelectorAll('.dock-icon-btn');
const dockPanels = document.querySelectorAll('.dock-panel');

function openDockPanel(name) {
    dockPanels.forEach(p => p.classList.toggle('active', p.dataset.panel === name));
    dockIcons.forEach(b => b.classList.toggle('active', b.dataset.panelTarget === name));
}
function closeDockPanels() {
    dockPanels.forEach(p => p.classList.remove('active'));
    dockIcons.forEach(b => b.classList.remove('active'));
}
dockIcons.forEach(btn => {
    btn.onclick = () => {
        const name = btn.dataset.panelTarget;
        if (btn.classList.contains('active')) {
            closeDockPanels();
        } else {
            openDockPanel(name);
        }
    };
});

// Language dropdown
langToggleBtn.onclick = (e) => {
    e.stopPropagation();
    const isOpen = langSwitcherEl.classList.toggle('open');
    langToggleBtn.setAttribute('aria-expanded', isOpen);
};
langMenuEl.querySelectorAll('.lang-option').forEach(btn => {
    btn.onclick = () => {
        setLanguage(btn.dataset.lang);
        langSwitcherEl.classList.remove('open');
        langToggleBtn.setAttribute('aria-expanded', 'false');
    };
});
document.addEventListener('click', (e) => {
    if (!langSwitcherEl.contains(e.target)) {
        langSwitcherEl.classList.remove('open');
        langToggleBtn.setAttribute('aria-expanded', 'false');
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        langSwitcherEl.classList.remove('open');
        langToggleBtn.setAttribute('aria-expanded', 'false');
    }
});

initPresets();
updateBgSubPanels();
setLanguage(state.lang);
// Initial draw with font check
document.fonts.load(`900 100px ${state.fontFamily}`).then(() => {
    draw();
});

