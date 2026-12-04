(() => {
  'use strict';

  const PRESET_STORAGE_KEY = 'tdn_news_card_preset_v3';

  const LAYOUT_TEMPLATES = [
    { id: 'classic-top', name: 'ক্লাসিক টপ', desc: 'উপরে শিরোনাম, মাঝে ছবি' },
    { id: 'breaking-banner', name: 'ব্রেকিং ব্যানার', desc: 'উপরে বোল্ড ব্রেকিং ব্যান্ড' },
    { id: 'photo-overlay', name: 'ফুল ফটো ওভারলে', desc: 'পুরো কার্ডে ছবি ও ওভারলে' },
    { id: 'bottom-headline', name: 'ম্যাগাজিন স্টাইল', desc: 'উপরে ছবি, নিচে শিরোনাম' },
    { id: 'framed-editorial', name: 'ফ্রেমড এডিটোরিয়াল', desc: 'সাইড বার ও বর্ডার ফ্রেম' },
    { id: 'split-poster', name: 'স্প্লিট পোস্টার', desc: 'উপরে রঙিন ব্যানার হেডার' },
    { id: 'minimal-card', name: 'মিনিমাল কার্ড', desc: 'প্রশস্ত ও পরিচ্ছন্ন লুক' },
    { id: 'quote-news', name: 'কোট / বক্তব্য', desc: 'বক্তব্য ও কোটেশন স্টাইল' },
  ];

  const PALETTES = {
    'tdn-royal': {
      name: 'TDN রয়্যাল ব্লু',
      bgColor: '#0f172a',
      accentColor: '#2563eb',
      textColor: '#f8fafc',
      highlightColor: '#facc15',
      footerBgColor: '#090d16',
    },
    'midnight-crimson': {
      name: 'মিডনাইট ক্রিমসন',
      bgColor: '#111827',
      accentColor: '#e11d48',
      textColor: '#f8fafc',
      highlightColor: '#facc15',
      footerBgColor: '#090d16',
    },
    'editorial-ivory': {
      name: 'এডিটোরিয়াল আইভরি',
      bgColor: '#fafaf9',
      accentColor: '#dc2626',
      textColor: '#111827',
      highlightColor: '#fef08a',
      footerBgColor: '#f1f5f9',
    },
    'pure-minimal': {
      name: 'পিওর মিনিমাল',
      bgColor: '#ffffff',
      accentColor: '#1d4ed8',
      textColor: '#09090b',
      highlightColor: '#fde047',
      footerBgColor: '#f4f4f5',
    },
    'deep-emerald': {
      name: 'ডিপ এমেরাল্ড',
      bgColor: '#022c22',
      accentColor: '#10b981',
      textColor: '#f8fafc',
      highlightColor: '#fde047',
      footerBgColor: '#011c16',
    },
    'obsidian-gold': {
      name: 'অবসিডিয়ান গোল্ড',
      bgColor: '#121214',
      accentColor: '#eab308',
      textColor: '#fafafa',
      highlightColor: '#facc15',
      footerBgColor: '#09090b',
    },
    'slate-minimal': {
      name: 'স্লেট মিনিমাল',
      bgColor: '#1e293b',
      accentColor: '#f97316',
      textColor: '#f8fafc',
      highlightColor: '#fed7aa',
      footerBgColor: '#0f172a',
    },
    'burgundy-press': {
      name: 'বার্গান্ডি প্রেস',
      bgColor: '#2a0a18',
      accentColor: '#f43f5e',
      textColor: '#fff1f2',
      highlightColor: '#fde047',
      footerBgColor: '#18050d',
    },
    'teal-studio': {
      name: 'টিল স্টুডিও',
      bgColor: '#042f2e',
      accentColor: '#14b8a6',
      textColor: '#f0fdfa',
      highlightColor: '#99f6e4',
      footerBgColor: '#021d1c',
    },
    'warm-terracotta': {
      name: 'ওয়ার্ম টেরাকোটা',
      bgColor: '#fff7ed',
      accentColor: '#c2410c',
      textColor: '#1c1917',
      highlightColor: '#fed7aa',
      footerBgColor: '#ffedd5',
    },
    'indigo-night': {
      name: 'ইন্ডিগো নাইট',
      bgColor: '#1e1b4b',
      accentColor: '#818cf8',
      textColor: '#eef2ff',
      highlightColor: '#fde047',
      footerBgColor: '#110f2e',
    },
    'monochrome-ink': {
      name: 'মনোক্রোম ইঙ্ক',
      bgColor: '#09090b',
      accentColor: '#e4e4e7',
      textColor: '#fafafa',
      highlightColor: '#ffffff',
      footerBgColor: '#000000',
    },
  };

  function getBengaliDateString() {
    try {
      return new Intl.DateTimeFormat('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return new Date().toLocaleDateString();
    }
  }

  const DEFAULT_STATE = {
    mode: 'news', // 'news' | 'quote'

    categoryTag: 'ব্রেকিং নিউজ',
    showCategory: true,
    headlineText:
      'দেশে প্রযুক্তি খাতে *নতুন বিনিয়োগের ঘোষণা*, তরুণদের জন্য তৈরি হবে হাজারো কর্মসংস্থান',
    headlineSize: 48,
    headlineHighlightStyle: 'box',
    headlineAlign: 'center',
    fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif",
    dateText: getBengaliDateString(),
    showDate: true,

    photoLayout: 'single',
    photo1DataUrl: null,
    photo1Zoom: 100,
    photo1X: 50,
    photo1Y: 50,

    photo2DataUrl: null,
    photo2Zoom: 100,
    photo2X: 50,
    photo2Y: 50,

    photoRadius: 16,
    mergeGap: 6,

    showWatermark: true,
    watermarkType: 'text',
    watermarkPattern: 'tiled',
    watermarkText: 'TDN বাংলা • www.tdnbangla.in',
    watermarkOpacity: 16,

    channelName: 'TDN বাংলা',
    showChannelName: true,
    channelWebsite: 'www.tdnbangla.in',
    logoDataUrl: window.DEFAULT_TDN_LOGO || null,
    logoSize: 62,
    logoShape: 'contain',

    showSocialRow: true,
    socialLabel: 'Follow us on:',
    socFacebook: true,
    socYoutube: true,
    socInstagram: true,
    socTwitter: true,
    socWhatsapp: false,
    socTelegram: false,

    showCommentBadge: true,
    commentText: 'বিস্তারিত কমেন্টে',
    commentPosition: 'footer-right',

    cardTemplate: 'classic-top',
    template: 'tdn-royal',
    cardRatio: '1080x1080',
    bgColor: '#0f172a',
    accentColor: '#2563eb',
    textColor: '#f8fafc',
    highlightColor: '#facc15',
    footerBgColor: '#090d16',

    // Quotation Poster state
    quoteText: 'নিজের উপর বিশ্বাস রাখো, *কঠোর পরিশ্রম* আর সততা তোমাকে একদিন ঠিকই সফলতার শীর্ষে পৌঁছে দেবে।',
    quoteSpeaker: 'এ. পি. জে. আব্দুল কালাম',
    quoteRole: 'বিশিষ্ট বিজ্ঞানী ও প্রাক্তন রাষ্ট্রপতি',
    quoteSize: 42,
    quoteSubtext: 'Quote of the day',
    quoteTemplate: 'q-green-cutout',
    quoteAccentOverride: '#16a34a',
    quoteAccentOverrideEnabled: false,
    quoteAutoBgRemove: true,
    quoteBwPortrait: true,
    quotePhotoDataUrl: null,
    quotePhotoZoom: 100,
    quotePhotoX: 0,
    quotePhotoY: 0,
  };

  let state = { ...DEFAULT_STATE };
  let loadedPhoto1 = null;
  let loadedPhoto2 = null;
  let loadedLogo = null;
  let loadedQuoteRawImg = null;
  let cutoutQuoteCanvas = null;
  let styledQuoteCanvas = null;
  let renderQueued = false;

  const canvas = document.getElementById('cardCanvas');
  const ctx = canvas.getContext('2d');
  const toastEl = document.getElementById('toast');
  const resolutionInfo = document.getElementById('resolutionInfo');

  const bindings = [
    ['categoryTag', 'value'],
    ['showCategory', 'checked'],
    ['headlineText', 'value'],
    ['headlineSize', 'value', Number],
    ['headlineHighlightStyle', 'value'],
    ['headlineAlign', 'value'],
    ['fontFamily', 'value'],
    ['dateText', 'value'],
    ['showDate', 'checked'],
    ['photo1Zoom', 'value', Number],
    ['photo1X', 'value', Number],
    ['photo1Y', 'value', Number],
    ['photo2Zoom', 'value', Number],
    ['photo2X', 'value', Number],
    ['photo2Y', 'value', Number],
    ['photoRadius', 'value', Number],
    ['mergeGap', 'value', Number],
    ['showWatermark', 'checked'],
    ['watermarkType', 'value'],
    ['watermarkPattern', 'value'],
    ['watermarkText', 'value'],
    ['watermarkOpacity', 'value', Number],
    ['channelName', 'value'],
    ['showChannelName', 'checked'],
    ['channelWebsite', 'value'],
    ['logoSize', 'value', Number],
    ['logoShape', 'value'],
    ['showSocialRow', 'checked'],
    ['socialLabel', 'value'],
    ['socFacebook', 'checked'],
    ['socYoutube', 'checked'],
    ['socInstagram', 'checked'],
    ['socTwitter', 'checked'],
    ['socWhatsapp', 'checked'],
    ['socTelegram', 'checked'],
    ['showCommentBadge', 'checked'],
    ['commentText', 'value'],
    ['commentPosition', 'value'],
    ['cardRatio', 'value'],
    ['bgColor', 'value'],
    ['accentColor', 'value'],
    ['textColor', 'value'],
    ['highlightColor', 'value'],
    ['footerBgColor', 'value'],
    ['quoteText', 'value'],
    ['quoteSpeaker', 'value'],
    ['quoteRole', 'value'],
    ['quoteSize', 'value', Number],
    ['quoteSubtext', 'value'],
    ['quoteAutoBgRemove', 'checked'],
    ['quoteBwPortrait', 'checked'],
    ['quotePhotoZoom', 'value', Number],
    ['quotePhotoX', 'value', Number],
    ['quotePhotoY', 'value', Number],
    ['quoteAccentOverride', 'value'],
  ];

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function updateRangeLabels() {
    document.getElementById('headlineSizeVal').textContent = state.headlineSize;
    document.getElementById('photo1ZoomVal').textContent = state.photo1Zoom;
    document.getElementById('photo1XVal').textContent = state.photo1X;
    document.getElementById('photo1YVal').textContent = state.photo1Y;
    document.getElementById('photo2ZoomVal').textContent = state.photo2Zoom;
    document.getElementById('photo2XVal').textContent = state.photo2X;
    document.getElementById('photo2YVal').textContent = state.photo2Y;
    document.getElementById('photoRadiusVal').textContent = state.photoRadius;
    document.getElementById('mergeGapVal').textContent = state.mergeGap;
    document.getElementById('watermarkOpacityVal').textContent = state.watermarkOpacity;
    document.getElementById('logoSizeVal').textContent = state.logoSize;
    document.getElementById('quoteSizeVal').textContent = state.quoteSize;
    document.getElementById('quotePhotoZoomVal').textContent = state.quotePhotoZoom;
    document.getElementById('quotePhotoXVal').textContent = state.quotePhotoX;
    document.getElementById('quotePhotoYVal').textContent = state.quotePhotoY;
  }

  function updateLayoutVisibility() {
    const isMerged = state.photoLayout !== 'single';
    document.getElementById('photo2Container').hidden = !isMerged;
    document.getElementById('mergeGapGroup').hidden = !isMerged;
    document.getElementById('btnClearPhoto1').hidden = !state.photo1DataUrl;
    document.getElementById('btnClearPhoto2').hidden = !state.photo2DataUrl;
    document.getElementById('btnClearQuotePhoto').hidden = !state.quotePhotoDataUrl;

    document.querySelectorAll('#photoLayoutGroup .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.layout === state.photoLayout);
    });

    document.getElementById('commentOptionsBody').classList.toggle('disabled', !state.showCommentBadge);
    document.getElementById('socialOptionsBody').classList.toggle('disabled', !state.showSocialRow);
    document.getElementById('watermarkOptionsBody').classList.toggle('disabled', !state.showWatermark);
  }

  function syncInputsFromState() {
    for (const [id, prop] of bindings) {
      const el = document.getElementById(id);
      if (el) el[prop] = state[id];
    }
    document.querySelectorAll('.palette-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.template === state.template);
    });
    document.querySelectorAll('.layout-tpl-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cardTemplate === state.cardTemplate);
    });
    document.querySelectorAll('.quote-tpl-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.quoteTemplate === state.quoteTemplate);
    });
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    updateRangeLabels();
    updateLayoutVisibility();
  }

  function loadImageFromDataUrl(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function updateQuotePortraitDerived() {
    if (!loadedQuoteRawImg) {
      cutoutQuoteCanvas = null;
      styledQuoteCanvas = null;
      scheduleRender();
      return;
    }

    const statusEl = document.getElementById('bgRemoveStatus');
    let baseSource = loadedQuoteRawImg;

    if (state.quoteAutoBgRemove && window.BgRemover) {
      if (!cutoutQuoteCanvas) {
        statusEl.hidden = false;
        statusEl.textContent = 'ব্যাকগ্রাউন্ড রিমুভ হচ্ছে...';
        cutoutQuoteCanvas = await window.BgRemover.removePortraitBackground(loadedQuoteRawImg);
        statusEl.hidden = true;
      }
      baseSource = cutoutQuoteCanvas;
    }

    if (window.BgRemover) {
      styledQuoteCanvas = window.BgRemover.createStyledPortraitCanvas(
        baseSource,
        state.quoteBwPortrait
      );
    } else {
      styledQuoteCanvas = baseSource;
    }

    scheduleRender();
  }

  async function loadImagesAndRender() {
    const [p1, p2, logo, qRaw] = await Promise.all([
      loadImageFromDataUrl(state.photo1DataUrl),
      loadImageFromDataUrl(state.photo2DataUrl),
      loadImageFromDataUrl(state.logoDataUrl),
      loadImageFromDataUrl(state.quotePhotoDataUrl),
    ]);
    loadedPhoto1 = p1;
    loadedPhoto2 = p2;
    loadedLogo = logo;
    if (qRaw !== loadedQuoteRawImg) {
      loadedQuoteRawImg = qRaw;
      cutoutQuoteCanvas = null;
    }
    updateLayoutVisibility();
    await updateQuotePortraitDerived();
    scheduleRender();
  }

  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      renderCard();
    });
  }

  // Canvas Utilities
  function drawRoundedRectPath(x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function isLightColor(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return false;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
  }

  function layoutStyledText(text, maxWidth, font) {
    ctx.font = font;
    const paragraphs = text.split('\n');
    const lines = [];

    for (const para of paragraphs) {
      if (!para.trim()) {
        lines.push([]);
        continue;
      }

      const rawParts = para.split(/(\*[^*]+\*)/g).filter(Boolean);
      const words = [];

      for (const part of rawParts) {
        const isHighlight = part.startsWith('*') && part.endsWith('*') && part.length > 2;
        const cleanPart = isHighlight ? part.slice(1, -1) : part;
        const tokens = cleanPart.split(/(\s+)/).filter((t) => t.length > 0);
        for (const token of tokens) {
          words.push({ text: token, highlight: isHighlight });
        }
      }

      let currentLine = [];
      let currentWidth = 0;

      for (const word of words) {
        const isSpace = /^\s+$/.test(word.text);
        const w = ctx.measureText(word.text).width;

        if (currentLine.length === 0 && isSpace) continue;

        if (currentWidth + w > maxWidth && currentLine.length > 0 && !isSpace) {
          while (currentLine.length > 0 && /^\s+$/.test(currentLine[currentLine.length - 1].text)) {
            currentLine.pop();
          }
          lines.push(currentLine);
          currentLine = [word];
          currentWidth = w;
        } else {
          currentLine.push(word);
          currentWidth += w;
        }
      }

      if (currentLine.length > 0) {
        while (currentLine.length > 0 && /^\s+$/.test(currentLine[currentLine.length - 1].text)) {
          currentLine.pop();
        }
        if (currentLine.length > 0) lines.push(currentLine);
      }
    }

    return lines;
  }

  function drawHeadlineLines(lines, startX, startY, contentW, align, textColor, highlightColor) {
    const headlineFont = `800 ${state.headlineSize}px ${state.fontFamily}`;
    const lineHeight = Math.round(state.headlineSize * 1.28);
    ctx.font = headlineFont;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    let y = startY;
    for (const line of lines) {
      if (line.length === 0) {
        y += lineHeight * 0.45;
        continue;
      }

      const lineW = line.reduce((acc, seg) => acc + ctx.measureText(seg.text).width, 0);
      let drawX = startX;
      if (align === 'center') {
        drawX = startX + (contentW - lineW) / 2;
      } else if (align === 'right') {
        drawX = startX + contentW - lineW;
      }

      for (const seg of line) {
        const segW = ctx.measureText(seg.text).width;

        if (seg.highlight) {
          if (state.headlineHighlightStyle === 'box') {
            const boxH = Math.round(state.headlineSize * 1.24);
            const boxY = y - 6;
            ctx.save();
            drawRoundedRectPath(drawX - 4, boxY, segW + 8, boxH, 8);
            ctx.fillStyle = highlightColor;
            ctx.fill();
            ctx.restore();

            ctx.fillStyle = isLightColor(highlightColor) ? '#0f172a' : '#ffffff';
            ctx.fillText(seg.text, drawX, y);
            drawX += segW + 2;
            continue;
          } else if (state.headlineHighlightStyle === 'underline') {
            ctx.fillStyle = textColor;
            ctx.fillText(seg.text, drawX, y);
            ctx.fillStyle = highlightColor;
            ctx.fillRect(drawX, y + state.headlineSize + 2, segW, 5);
            drawX += segW;
            continue;
          } else {
            ctx.fillStyle = highlightColor;
            ctx.fillText(seg.text, drawX, y);
            drawX += segW;
            continue;
          }
        }

        ctx.fillStyle = textColor;
        ctx.fillText(seg.text, drawX, y);
        drawX += segW;
      }
      y += lineHeight;
    }
    return y;
  }

  function drawCommentPill(x, y, alignRight = false, centered = false) {
    const text = state.commentText.trim();
    if (!text) return;

    const fontSize = 20;
    ctx.font = `700 ${fontSize}px ${state.fontFamily}`;
    const textWidth = ctx.measureText(text).width;
    const iconSize = 17;
    const padX = 16;
    const gap = 8;
    const pillW = padX * 2 + iconSize + gap + textWidth;
    const pillH = 38;

    let drawX = x;
    if (alignRight) drawX = x - pillW;
    if (centered) drawX = x - pillW / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;

    drawRoundedRectPath(drawX, y, pillW, pillH, pillH / 2);
    ctx.fillStyle = state.accentColor;
    ctx.fill();
    ctx.restore();

    ctx.save();
    const iconX = drawX + padX;
    const iconY = y + (pillH - iconSize) / 2;
    const pillTextColor = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';

    ctx.fillStyle = pillTextColor;
    drawRoundedRectPath(iconX, iconY + 1, iconSize, iconSize - 4, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(iconX + 4, iconY + iconSize - 4);
    ctx.lineTo(iconX + 2, iconY + iconSize + 1);
    ctx.lineTo(iconX + 10, iconY + iconSize - 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pillTextColor;
    ctx.font = `700 ${fontSize}px ${state.fontFamily}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(text, iconX + iconSize + gap, y + pillH / 2 + 1);
    ctx.restore();
  }

  function drawGlobeIcon(cx, cy, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.45, r, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.stroke();
    ctx.restore();
  }

  function drawSocialIcon(type, cx, cy, r) {
    ctx.save();
    const colors = {
      facebook: '#1877f2',
      youtube: '#ef4444',
      instagram: '#e1306c',
      twitter: '#1e293b',
      whatsapp: '#22c55e',
      telegram: '#0ea5e9',
    };

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = colors[type] || state.accentColor;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (type === 'facebook') {
      ctx.font = `800 ${Math.round(r * 1.25)}px sans-serif`;
      ctx.fillText('f', cx + 0.5, cy + 1.5);
    } else if (type === 'youtube') {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.28, cy - r * 0.36);
      ctx.lineTo(cx + r * 0.44, cy);
      ctx.lineTo(cx - r * 0.28, cy + r * 0.36);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'instagram') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      drawRoundedRectPath(cx - r * 0.45, cy - r * 0.45, r * 0.9, r * 0.9, r * 0.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
    } else if (type === 'twitter') {
      ctx.font = `700 ${Math.round(r * 1.05)}px sans-serif`;
      ctx.fillText('𝕏', cx, cy + 1);
    } else if (type === 'whatsapp') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy - 0.5, r * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `800 ${Math.round(r * 0.72)}px sans-serif`;
      ctx.fillText('W', cx, cy + 0.5);
    } else if (type === 'telegram') {
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.44, cy - r * 0.34);
      ctx.lineTo(cx - r * 0.46, cy + r * 0.04);
      ctx.lineTo(cx - r * 0.08, cy + r * 0.16);
      ctx.lineTo(cx + r * 0.16, cy + r * 0.44);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function getActiveSocials() {
    const list = [];
    if (state.socFacebook) list.push('facebook');
    if (state.socYoutube) list.push('youtube');
    if (state.socInstagram) list.push('instagram');
    if (state.socTwitter) list.push('twitter');
    if (state.socWhatsapp) list.push('whatsapp');
    if (state.socTelegram) list.push('telegram');
    return list;
  }

  function drawPhotoSlot(img, px, py, pw, ph, zoomPercent, posXPercent, posYPercent, labelText) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(px, py, pw, ph);
    ctx.clip();

    if (img) {
      const scaleCover = Math.max(pw / img.width, ph / img.height);
      const zoom = zoomPercent / 100;
      const drawW = img.width * scaleCover * zoom;
      const drawH = img.height * scaleCover * zoom;

      const overflowX = drawW - pw;
      const overflowY = drawH - ph;
      const imgX = px - overflowX * (posXPercent / 100);
      const imgY = py - overflowY * (posYPercent / 100);

      ctx.drawImage(img, imgX, imgY, drawW, drawH);
    } else {
      const isLight = isLightColor(state.bgColor);
      const grad = ctx.createLinearGradient(px, py, px + pw, py + ph);
      if (isLight) {
        grad.addColorStop(0, '#e2e8f0');
        grad.addColorStop(1, '#cbd5e1');
      } else {
        grad.addColorStop(0, '#1e293b');
        grad.addColorStop(1, '#0f172a');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, pw, ph);

      const cx = px + pw / 2;
      const cy = py + ph / 2;

      ctx.fillStyle = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.06)';
      drawRoundedRectPath(cx - 130, cy - 38, 260, 76, 12);
      ctx.fill();

      ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
      ctx.font = `600 22px ${state.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, cx, cy);
    }

    ctx.restore();
  }

  function drawPhotoArea(photoX, photoTop, photoW, photoH, radius) {
    ctx.save();
    drawRoundedRectPath(photoX, photoTop, photoW, photoH, radius);
    ctx.clip();

    if (state.photoLayout === 'single') {
      drawPhotoSlot(
        loadedPhoto1,
        photoX,
        photoTop,
        photoW,
        photoH,
        state.photo1Zoom,
        state.photo1X,
        state.photo1Y,
        'ছবি ১ আপলোড করুন'
      );
    } else if (state.photoLayout === 'split-v') {
      const gap = state.mergeGap;
      const halfW = (photoW - gap) / 2;
      drawPhotoSlot(
        loadedPhoto1,
        photoX,
        photoTop,
        halfW,
        photoH,
        state.photo1Zoom,
        state.photo1X,
        state.photo1Y,
        'ছবি ১ (বাম)'
      );
      if (gap > 0) {
        ctx.fillStyle = state.bgColor;
        ctx.fillRect(photoX + halfW, photoTop, gap, photoH);
      }
      drawPhotoSlot(
        loadedPhoto2,
        photoX + halfW + gap,
        photoTop,
        halfW,
        photoH,
        state.photo2Zoom,
        state.photo2X,
        state.photo2Y,
        'ছবি ২ (ডান)'
      );
    } else if (state.photoLayout === 'split-h') {
      const gap = state.mergeGap;
      const halfH = (photoH - gap) / 2;
      drawPhotoSlot(
        loadedPhoto1,
        photoX,
        photoTop,
        photoW,
        halfH,
        state.photo1Zoom,
        state.photo1X,
        state.photo1Y,
        'ছবি ১ (উপরে)'
      );
      if (gap > 0) {
        ctx.fillStyle = state.bgColor;
        ctx.fillRect(photoX, photoTop + halfH, photoW, gap);
      }
      drawPhotoSlot(
        loadedPhoto2,
        photoX,
        photoTop + halfH + gap,
        photoW,
        halfH,
        state.photo2Zoom,
        state.photo2X,
        state.photo2Y,
        'ছবি ২ (নিচে)'
      );
    }

    if (state.showWatermark) {
      drawPhotoWatermark(photoX, photoTop, photoW, photoH);
    }

    if (
      state.showCommentBadge &&
      (state.commentPosition === 'photo-bottom-right' ||
        state.commentPosition === 'photo-bottom-center')
    ) {
      const overlayGrad = ctx.createLinearGradient(0, photoTop + photoH - 96, 0, photoTop + photoH);
      overlayGrad.addColorStop(0, 'rgba(0,0,0,0)');
      overlayGrad.addColorStop(1, 'rgba(0,0,0,0.5)');
      ctx.fillStyle = overlayGrad;
      ctx.fillRect(photoX, photoTop + photoH - 96, photoW, 96);
    }
    ctx.restore();
  }

  function drawPhotoWatermark(px, py, pw, ph) {
    const alpha = Math.max(0.04, Math.min(0.6, state.watermarkOpacity / 100));
    const wmText = (state.watermarkText || state.channelName || 'TDN বাংলা').trim();
    const useLogo = (state.watermarkType === 'logo' || state.watermarkType === 'both') && loadedLogo;
    const useText = state.watermarkType === 'text' || state.watermarkType === 'both' || !loadedLogo;

    ctx.save();
    ctx.globalAlpha = alpha;

    function drawWmStamp(cx, cy, scale = 1) {
      ctx.save();
      ctx.translate(cx, cy);

      if (useLogo && useText) {
        const lh = Math.round(34 * scale);
        const lw = (loadedLogo.width / loadedLogo.height) * lh;
        ctx.font = `700 ${Math.round(22 * scale)}px ${state.fontFamily}`;
        const tw = ctx.measureText(wmText).width;
        const totalW = lw + 10 + tw;
        ctx.drawImage(loadedLogo, -totalW / 2, -lh / 2, lw, lh);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 4;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(wmText, -totalW / 2 + lw + 10, 1);
      } else if (useLogo) {
        const lh = Math.round(52 * scale);
        const lw = (loadedLogo.width / loadedLogo.height) * lh;
        ctx.drawImage(loadedLogo, -lw / 2, -lh / 2, lw, lh);
      } else {
        ctx.font = `700 ${Math.round(24 * scale)}px ${state.fontFamily}`;
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 4;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(wmText, 0, 0);
      }

      ctx.restore();
    }

    if (state.watermarkPattern === 'tiled') {
      const stepX = Math.max(260, Math.round(pw * 0.42));
      const stepY = Math.max(150, Math.round(ph * 0.34));
      for (let row = 0, y = py + 45; y < py + ph + 40; row++, y += stepY) {
        const offsetX = (row % 2) * (stepX / 2);
        for (let x = px + 60 + offsetX; x < px + pw + 60; x += stepX) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(-0.36); // subtle -21deg diagonal anti-theft angle
          drawWmStamp(0, 0, 0.92);
          ctx.restore();
        }
      }
    } else if (state.watermarkPattern === 'center') {
      drawWmStamp(px + pw / 2, py + ph / 2, 1.75);
    } else if (state.watermarkPattern === 'corner') {
      drawWmStamp(px + pw - 165, py + ph - 36, 0.9);
    }

    ctx.restore();
  }

  function drawFooterSection(W, H, padX) {
    const socials = state.showSocialRow ? getActiveSocials() : [];
    const hasSocialStrip = state.showSocialRow && socials.length > 0;
    const socialStripH = hasSocialStrip ? 40 : 0;
    const mainFooterH = Math.max(88, state.logoSize + 30);
    const totalFooterH = mainFooterH + socialStripH;
    const footerY = H - totalFooterH;
    const isLightFooter = isLightColor(state.footerBgColor);

    // Background
    ctx.fillStyle = state.footerBgColor;
    ctx.fillRect(0, footerY, W, totalFooterH);

    // Top hairline divider
    ctx.fillStyle = isLightFooter ? 'rgba(15, 23, 42, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, footerY, W, 1.5);

    const footerCenterY = footerY + mainFooterH / 2;
    const logoBoxSize = state.logoSize;
    const logoX = padX;
    const logoY = footerCenterY - logoBoxSize / 2;

    let textStartX = logoX + logoBoxSize + 16;
    if (loadedLogo) {
      ctx.save();
      if (state.logoShape === 'circle') {
        ctx.beginPath();
        ctx.arc(logoX + logoBoxSize / 2, logoY + logoBoxSize / 2, logoBoxSize / 2, 0, Math.PI * 2);
        ctx.clip();
      } else if (state.logoShape === 'rounded') {
        drawRoundedRectPath(logoX, logoY, logoBoxSize, logoBoxSize, 10);
        ctx.clip();
      }

      if (state.logoShape === 'contain') {
        const ratio = Math.min((logoBoxSize * 2.1) / loadedLogo.width, logoBoxSize / loadedLogo.height);
        const lw = loadedLogo.width * ratio;
        const lh = loadedLogo.height * ratio;
        ctx.drawImage(loadedLogo, logoX, footerCenterY - lh / 2, lw, lh);
        textStartX = logoX + lw + 16;
      } else {
        const ratio = Math.max(logoBoxSize / loadedLogo.width, logoBoxSize / loadedLogo.height);
        const lw = loadedLogo.width * ratio;
        const lh = loadedLogo.height * ratio;
        ctx.drawImage(
          loadedLogo,
          logoX + (logoBoxSize - lw) / 2,
          logoY + (logoBoxSize - lh) / 2,
          lw,
          lh
        );
      }
      ctx.restore();
    } else {
      ctx.save();
      drawRoundedRectPath(
        logoX,
        logoY,
        logoBoxSize,
        logoBoxSize,
        state.logoShape === 'circle' ? logoBoxSize / 2 : 10
      );
      ctx.fillStyle = state.accentColor;
      ctx.fill();
      ctx.fillStyle = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
      const initial = (state.channelName.trim()[0] || 'T').toUpperCase();
      ctx.font = `800 ${Math.round(logoBoxSize * 0.5)}px ${state.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initial, logoX + logoBoxSize / 2, logoY + logoBoxSize / 2 + 2);
      ctx.restore();
    }

    const footerPrimaryColor = isLightFooter ? '#0f172a' : '#f8fafc';
    const footerSecondaryColor = isLightFooter ? '#475569' : '#94a3b8';
    const hasName = state.showChannelName && state.channelName.trim().length > 0;
    const hasSite = state.channelWebsite.trim().length > 0;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    if (hasName && hasSite) {
      ctx.fillStyle = footerPrimaryColor;
      ctx.font = `700 25px ${state.fontFamily}`;
      ctx.fillText(state.channelName.trim(), textStartX, footerCenterY - 13);

      drawGlobeIcon(textStartX + 8, footerCenterY + 15, 7.5, state.accentColor);
      ctx.fillStyle = footerSecondaryColor;
      ctx.font = `600 19px ${state.fontFamily}`;
      ctx.fillText(state.channelWebsite.trim(), textStartX + 23, footerCenterY + 16);
    } else if (hasName) {
      ctx.fillStyle = footerPrimaryColor;
      ctx.font = `700 27px ${state.fontFamily}`;
      ctx.fillText(state.channelName.trim(), textStartX, footerCenterY);
    } else if (hasSite) {
      drawGlobeIcon(textStartX + 9, footerCenterY, 9, state.accentColor);
      ctx.fillStyle = footerPrimaryColor;
      ctx.font = `600 23px ${state.fontFamily}`;
      ctx.fillText(state.channelWebsite.trim(), textStartX + 26, footerCenterY + 1);
    }

    if (state.showCommentBadge && state.commentPosition === 'footer-right') {
      drawCommentPill(W - padX, footerCenterY - 19, true, false);
    }

    // Bottom Social Strip ("Follow us on:")
    if (hasSocialStrip) {
      const stripY = H - socialStripH;
      ctx.fillStyle = isLightFooter ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.04)';
      ctx.fillRect(0, stripY, W, socialStripH);

      const labelText = state.socialLabel.trim() || 'Follow us on:';
      ctx.font = `600 17px ${state.fontFamily}`;
      const labelW = ctx.measureText(labelText).width;
      const iconR = 12;
      const iconGap = 10;
      const iconsTotalW = socials.length * (iconR * 2) + (socials.length - 1) * iconGap;
      const totalRowW = labelW + 14 + iconsTotalW;

      let sx = (W - totalRowW) / 2;
      const sy = stripY + socialStripH / 2;

      ctx.fillStyle = footerSecondaryColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText, sx, sy + 1);

      sx += labelW + 14 + iconR;
      for (const soc of socials) {
        drawSocialIcon(soc, sx, sy, iconR);
        sx += iconR * 2 + iconGap;
      }
    }

    return totalFooterH;
  }

  function renderCard() {
    const [W, H] = state.cardRatio.split('x').map(Number);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    resolutionInfo.textContent = `${W} × ${H} px`;

    if (state.mode === 'quote' && window.QuoteTemplates) {
      window.QuoteTemplates.render(ctx, W, H, state, {
        portraitCanvas: styledQuoteCanvas,
        rawPortraitCanvas: cutoutQuoteCanvas || loadedQuoteRawImg,
        loadedLogo,
        socials: getActiveSocials(),
        drawSocialIcon,
        drawCommentPill,
      });
      return;
    }

    const tpl = state.cardTemplate;
    const isLightBg = isLightColor(state.bgColor);
    const padX = tpl === 'minimal-card' ? Math.round(W * 0.072) : Math.round(W * 0.054);
    const contentW = W - padX * 2;

    // 1. Background
    ctx.fillStyle = state.bgColor;
    ctx.fillRect(0, 0, W, H);

    // Pre-calculate Headline lines
    const headlineFont = `800 ${state.headlineSize}px ${state.fontFamily}`;
    const lines = layoutStyledText(state.headlineText, tpl === 'framed-editorial' ? contentW - 22 : contentW, headlineFont);
    const lineHeight = Math.round(state.headlineSize * 1.28);
    const headlineBlockH = lines.reduce(
      (acc, l) => acc + (l.length === 0 ? lineHeight * 0.45 : lineHeight),
      0
    );

    // Draw Footer first? No, calculate footer height to know bottom boundary
    const totalFooterH = drawFooterSection(W, H, padX);
    const footerY = H - totalFooterH;

    // Template-specific layouts
    if (tpl === 'photo-overlay') {
      // Full-bleed photo behind headline & footer
      drawPhotoArea(0, 0, W, footerY, 0);

      // Top dark gradient for headline legibility
      const topGrad = ctx.createLinearGradient(0, 0, 0, Math.min(footerY, headlineBlockH + 220));
      topGrad.addColorStop(0, 'rgba(0,0,0,0.88)');
      topGrad.addColorStop(0.7, 'rgba(0,0,0,0.58)');
      topGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, W, Math.min(footerY, headlineBlockH + 220));

      ctx.fillStyle = state.accentColor;
      ctx.fillRect(0, 0, W, 6);

      let cy = 32;
      if (state.showCategory || state.showDate) {
        if (state.showCategory && state.categoryTag.trim()) {
          const tag = state.categoryTag.trim();
          ctx.font = `700 20px ${state.fontFamily}`;
          const tagW = ctx.measureText(tag).width + 26;
          drawRoundedRectPath(padX, cy, tagW, 34, 6);
          ctx.fillStyle = state.accentColor;
          ctx.fill();
          ctx.fillStyle = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(tag, padX + 13, cy + 18);
        }
        if (state.showDate && state.dateText.trim()) {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.dateText.trim(), W - padX, cy + 18);
        }
        cy += 54;
      }

      cy = drawHeadlineLines(lines, padX, cy, contentW, state.headlineAlign, '#ffffff', state.highlightColor);
      if (state.showCommentBadge && state.commentPosition === 'below-headline') {
        drawCommentPill(W / 2, cy + 14, false, true);
      } else if (state.showCommentBadge && state.commentPosition === 'photo-bottom-right') {
        drawCommentPill(W - padX, footerY - 56, true, false);
      } else if (state.showCommentBadge && state.commentPosition === 'photo-bottom-center') {
        drawCommentPill(W / 2, footerY - 56, false, true);
      }
      // Redraw footer cleanly over bottom edge
      drawFooterSection(W, H, padX);
      return;
    }

    if (tpl === 'bottom-headline') {
      // Photo on top, headline below photo, footer at bottom
      ctx.fillStyle = state.accentColor;
      ctx.fillRect(0, 0, W, 6);

      let topY = 26;
      if (state.showCategory || state.showDate) {
        if (state.showCategory && state.categoryTag.trim()) {
          const tag = state.categoryTag.trim();
          ctx.font = `700 20px ${state.fontFamily}`;
          const tagW = ctx.measureText(tag).width + 26;
          drawRoundedRectPath(padX, topY, tagW, 34, 6);
          ctx.fillStyle = state.accentColor;
          ctx.fill();
          ctx.fillStyle = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(tag, padX + 13, topY + 18);
        }
        if (state.showDate && state.dateText.trim()) {
          ctx.fillStyle = isLightBg ? '#64748b' : '#94a3b8';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.dateText.trim(), W - padX, topY + 18);
        }
        topY += 48;
      }

      const commentExtraH = state.showCommentBadge && state.commentPosition === 'below-headline' ? 54 : 0;
      const headlineAreaH = headlineBlockH + 34 + commentExtraH;
      const photoH = Math.max(180, footerY - headlineAreaH - topY);

      drawPhotoArea(padX, topY, contentW, photoH, state.photoRadius);
      if (state.showCommentBadge && state.commentPosition === 'photo-bottom-right') {
        drawCommentPill(padX + contentW - 16, topY + photoH - 54, true, false);
      } else if (state.showCommentBadge && state.commentPosition === 'photo-bottom-center') {
        drawCommentPill(W / 2, topY + photoH - 19, false, true);
      }

      let hy = topY + photoH + 22;
      hy = drawHeadlineLines(lines, padX, hy, contentW, state.headlineAlign, state.textColor, state.highlightColor);
      if (state.showCommentBadge && state.commentPosition === 'below-headline') {
        drawCommentPill(W / 2, hy + 10, false, true);
      }
      drawFooterSection(W, H, padX);
      return;
    }

    // Top-headline templates: classic-top, breaking-banner, framed-editorial, split-poster, minimal-card, quote-news
    let cursorY = 30;

    if (tpl === 'breaking-banner') {
      // Full-width accent header bar
      const bannerH = 62;
      ctx.fillStyle = state.accentColor;
      ctx.fillRect(0, 0, W, bannerH);

      const bannerTxtColor = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
      if (state.showCategory && state.categoryTag.trim()) {
        ctx.fillStyle = bannerTxtColor;
        ctx.font = `800 26px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.categoryTag.trim(), padX, bannerH / 2 + 1);
      }
      if (state.showDate && state.dateText.trim()) {
        ctx.fillStyle = bannerTxtColor;
        ctx.font = `600 20px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.dateText.trim(), W - padX, bannerH / 2 + 1);
      }
      cursorY = bannerH + 24;
    } else if (tpl === 'split-poster') {
      const commentExtra = state.showCommentBadge && state.commentPosition === 'below-headline' ? 54 : 0;
      const topBandH = Math.min(footerY - 220, headlineBlockH + (state.showCategory || state.showDate ? 110 : 60) + commentExtra);
      ctx.fillStyle = state.accentColor;
      ctx.fillRect(0, 0, W, topBandH);

      const bandTxtColor = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
      if (state.showCategory || state.showDate) {
        if (state.showCategory && state.categoryTag.trim()) {
          ctx.fillStyle = bandTxtColor;
          ctx.font = `700 21px ${state.fontFamily}`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(`● ${state.categoryTag.trim()}`, padX, 42);
        }
        if (state.showDate && state.dateText.trim()) {
          ctx.fillStyle = bandTxtColor;
          ctx.font = `500 19px ${state.fontFamily}`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.dateText.trim(), W - padX, 42);
        }
        cursorY = 76;
      } else {
        cursorY = 30;
      }

      cursorY = drawHeadlineLines(lines, padX, cursorY, contentW, state.headlineAlign, bandTxtColor, state.highlightColor);
      if (state.showCommentBadge && state.commentPosition === 'below-headline') {
        drawCommentPill(W / 2, cursorY + 10, false, true);
      }

      const photoTop = topBandH + 18;
      const photoBottomPad = state.showCommentBadge && state.commentPosition === 'photo-bottom-center' ? 30 : 18;
      const photoH = Math.max(180, footerY - photoBottomPad - photoTop);
      drawPhotoArea(padX, photoTop, contentW, photoH, state.photoRadius);

      if (state.showCommentBadge && state.commentPosition === 'photo-bottom-right') {
        drawCommentPill(padX + contentW - 16, photoTop + photoH - 54, true, false);
      } else if (state.showCommentBadge && state.commentPosition === 'photo-bottom-center') {
        drawCommentPill(W / 2, photoTop + photoH - 19, false, true);
      }
      drawFooterSection(W, H, padX);
      return;
    } else {
      // Standard top stripe
      ctx.fillStyle = state.accentColor;
      ctx.fillRect(0, 0, W, 6);

      if (tpl === 'framed-editorial') {
        ctx.save();
        ctx.strokeStyle = isLightBg ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, W - 36, footerY - 32);
        ctx.restore();
        cursorY = 38;
      }

      if (state.showCategory || state.showDate) {
        const rowH = 34;
        if (state.showCategory && state.categoryTag.trim()) {
          const tag = state.categoryTag.trim();
          ctx.font = `700 20px ${state.fontFamily}`;
          const tagW = ctx.measureText(tag).width + 28;
          drawRoundedRectPath(padX, cursorY, tagW, rowH, 6);
          ctx.fillStyle = state.accentColor;
          ctx.fill();

          ctx.fillStyle = isLightColor(state.accentColor) ? '#0f172a' : '#ffffff';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(tag, padX + 14, cursorY + rowH / 2 + 1);
        }

        if (state.showDate && state.dateText.trim()) {
          ctx.fillStyle = isLightBg ? '#64748b' : '#94a3b8';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.dateText.trim(), W - padX, cursorY + rowH / 2 + 1);
        }
        cursorY += rowH + 20;
      }
    }

    // Quote mark decoration for quote-news
    if (tpl === 'quote-news') {
      ctx.save();
      ctx.fillStyle = state.accentColor;
      ctx.font = '800 72px Georgia, serif';
      ctx.textAlign = state.headlineAlign === 'right' ? 'right' : state.headlineAlign === 'center' ? 'center' : 'left';
      ctx.textBaseline = 'top';
      const qx = state.headlineAlign === 'center' ? W / 2 : state.headlineAlign === 'right' ? W - padX : padX;
      ctx.fillText('“', qx, cursorY - 12);
      ctx.restore();
      cursorY += 36;
    }

    // Headline drawing (with left accent bar for framed-editorial)
    if (tpl === 'framed-editorial') {
      ctx.fillStyle = state.accentColor;
      ctx.fillRect(padX, cursorY, 7, headlineBlockH - 6);
      cursorY = drawHeadlineLines(
        lines,
        padX + 22,
        cursorY,
        contentW - 22,
        'left',
        state.textColor,
        state.highlightColor
      );
    } else {
      cursorY = drawHeadlineLines(
        lines,
        padX,
        cursorY,
        contentW,
        state.headlineAlign,
        state.textColor,
        state.highlightColor
      );
    }

    cursorY += 16;

    if (state.showCommentBadge && state.commentPosition === 'below-headline') {
      drawCommentPill(W / 2, cursorY, false, true);
      cursorY += 50;
    }

    // Middle Photo Area
    const photoTop = cursorY;
    const photoBottomPad =
      state.showCommentBadge && state.commentPosition === 'photo-bottom-center' ? 30 : 20;
    const photoH = Math.max(180, footerY - photoBottomPad - photoTop);

    drawPhotoArea(padX, photoTop, contentW, photoH, state.photoRadius);

    // Hairline photo border
    ctx.save();
    drawRoundedRectPath(padX, photoTop, contentW, photoH, state.photoRadius);
    ctx.strokeStyle = isLightBg ? 'rgba(15, 23, 42, 0.1)' : 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    if (state.showCommentBadge && state.commentPosition === 'photo-bottom-right') {
      drawCommentPill(padX + contentW - 18, photoTop + photoH - 54, true, false);
    } else if (state.showCommentBadge && state.commentPosition === 'photo-bottom-center') {
      drawCommentPill(W / 2, photoTop + photoH - 19, false, true);
    }

    // Redraw footer on top
    drawFooterSection(W, H, padX);
  }

  // UI Initialization
  function renderLayoutTemplatesGrid() {
    const grid = document.getElementById('layoutTemplateGrid');
    grid.innerHTML = '';
    for (const tpl of LAYOUT_TEMPLATES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'layout-tpl-card';
      btn.dataset.cardTemplate = tpl.id;

      const title = document.createElement('span');
      title.className = 'layout-tpl-title';
      title.textContent = tpl.name;

      const desc = document.createElement('span');
      desc.className = 'layout-tpl-desc';
      desc.textContent = tpl.desc;

      btn.appendChild(title);
      btn.appendChild(desc);

      btn.addEventListener('click', () => {
        state.cardTemplate = tpl.id;
        syncInputsFromState();
        scheduleRender();
      });

      grid.appendChild(btn);
    }
  }

  function renderPaletteGrid() {
    const grid = document.getElementById('paletteGrid');
    grid.innerHTML = '';
    for (const [id, pal] of Object.entries(PALETTES)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-card';
      btn.dataset.template = id;

      const dots = document.createElement('span');
      dots.className = 'palette-dots';
      for (const c of [pal.bgColor, pal.accentColor, pal.highlightColor]) {
        const dot = document.createElement('span');
        dot.style.backgroundColor = c;
        dots.appendChild(dot);
      }

      const label = document.createElement('span');
      label.textContent = pal.name;

      btn.appendChild(dots);
      btn.appendChild(label);

      btn.addEventListener('click', () => {
        state = {
          ...state,
          bgColor: pal.bgColor,
          accentColor: pal.accentColor,
          textColor: pal.textColor,
          highlightColor: pal.highlightColor,
          footerBgColor: pal.footerBgColor,
          template: id,
        };
        syncInputsFromState();
        scheduleRender();
      });

      grid.appendChild(btn);
    }
  }

  function renderQuoteTemplatesGrid() {
    const grid = document.getElementById('quoteTemplateGrid');
    if (!grid || !window.QuoteTemplates) return;
    grid.innerHTML = '';
    for (const tpl of window.QuoteTemplates.LIST) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quote-tpl-card';
      btn.dataset.quoteTemplate = tpl.id;

      const head = document.createElement('div');
      head.className = 'quote-tpl-head';

      const sw = document.createElement('span');
      sw.className = 'quote-tpl-swatch';
      sw.style.backgroundColor = tpl.defaultAccent;

      const name = document.createElement('span');
      name.className = 'quote-tpl-name';
      name.textContent = tpl.name;

      head.appendChild(sw);
      head.appendChild(name);

      const desc = document.createElement('span');
      desc.className = 'quote-tpl-desc';
      desc.textContent = tpl.desc;

      btn.appendChild(head);
      btn.appendChild(desc);

      btn.addEventListener('click', () => {
        state.quoteTemplate = tpl.id;
        state.quoteAccentOverrideEnabled = false;
        state.quoteAccentOverride = tpl.defaultAccent;
        syncInputsFromState();
        scheduleRender();
      });

      grid.appendChild(btn);
    }
  }

  function switchTab(target) {
    let resolvedTarget = target;
    if (state.mode === 'quote') {
      if (target === 'content') resolvedTarget = 'quote-content';
      if (target === 'design') resolvedTarget = 'quote-templates';
    }

    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.mob-nav-btn[data-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === target);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${resolvedTarget}`);
    });
  }

  function switchMode(newMode) {
    state.mode = newMode;
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === newMode);
    });

    const tabContentBtn = document.getElementById('tabBtnContent');
    const tabDesignBtn = document.getElementById('tabBtnDesign');
    const mobContentBtn = document.getElementById('mobTabContent');
    if (newMode === 'quote') {
      tabContentBtn.textContent = '💬 উক্তি ও ছবি';
      tabDesignBtn.textContent = '✨ কোট টেমপ্লেট (৯)';
      mobContentBtn.querySelector('span:last-child').textContent = 'উক্তি ও ছবি';
    } else {
      tabContentBtn.textContent = '📝 খবর ও ছবি';
      tabDesignBtn.textContent = '🎨 টেমপ্লেট ও রঙ';
      mobContentBtn.querySelector('span:last-child').textContent = 'খবর ও ছবি';
    }

    switchTab('content');
    scheduleRender();
  }

  function initTabs() {
    document.querySelectorAll('.tab-btn, .mob-nav-btn[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchMode(btn.dataset.mode);
      });
    });
  }

  function initInputs() {
    for (const [id, prop, transform] of bindings) {
      const el = document.getElementById(id);
      if (!el) continue;
      const evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => {
        state[id] = transform ? transform(el[prop]) : el[prop];
        if (id === 'quoteAccentOverride') {
          state.quoteAccentOverrideEnabled = true;
        }
        updateRangeLabels();
        updateLayoutVisibility();
        if (id === 'quoteAutoBgRemove' || id === 'quoteBwPortrait') {
          updateQuotePortraitDerived();
        } else {
          scheduleRender();
        }
      });
    }

    document.getElementById('btnResetQuoteAccent').addEventListener('click', () => {
      state.quoteAccentOverrideEnabled = false;
      const tpl = window.QuoteTemplates?.LIST.find((t) => t.id === state.quoteTemplate);
      if (tpl) state.quoteAccentOverride = tpl.defaultAccent;
      syncInputsFromState();
      scheduleRender();
    });

    document.querySelectorAll('#photoLayoutGroup .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoLayout = btn.dataset.layout;
        updateLayoutVisibility();
        scheduleRender();
      });
    });
  }

  function handleFileToDataUrl(file, callback) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('অনুগ্রহ করে একটি সঠিক ইমেজ ফাইল (JPG/PNG) নির্বাচন করুন।');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsDataURL(file);
  }

  function bindPhotoDropzone(dropzoneId, inputId, clearBtnId, stateKey, labelNum) {
    const dropzone = document.getElementById(dropzoneId);
    const input = document.getElementById(inputId);
    const clearBtn = document.getElementById(clearBtnId);

    dropzone.addEventListener('click', () => input.click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      const file = e.dataTransfer.files?.[0];
      if (file) {
        handleFileToDataUrl(file, (dataUrl) => {
          state[stateKey] = dataUrl;
          loadImagesAndRender();
          showToast(`ছবি ${labelNum} যুক্ত হয়েছে!`);
        });
      }
    });

    input.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileToDataUrl(file, (dataUrl) => {
          state[stateKey] = dataUrl;
          loadImagesAndRender();
          showToast(`ছবি ${labelNum} যুক্ত হয়েছে!`);
        });
      }
    });

    clearBtn.addEventListener('click', () => {
      state[stateKey] = null;
      input.value = '';
      loadImagesAndRender();
      showToast(`ছবি ${labelNum} সরানো হয়েছে।`);
    });
  }

  function initUploads() {
    bindPhotoDropzone('photoDropzone1', 'photoInput1', 'btnClearPhoto1', 'photo1DataUrl', '১');
    bindPhotoDropzone('photoDropzone2', 'photoInput2', 'btnClearPhoto2', 'photo2DataUrl', '২');
    bindPhotoDropzone('quotePhotoDropzone', 'quotePhotoInput', 'btnClearQuotePhoto', 'quotePhotoDataUrl', 'পোর্ট্রেট');

    const logoInput = document.getElementById('logoInput');
    logoInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileToDataUrl(file, (dataUrl) => {
          state.logoDataUrl = dataUrl;
          loadImagesAndRender();
          showToast('নতুন লোগো যুক্ত হয়েছে!');
        });
      }
    });

    document.getElementById('btnDefaultLogo').addEventListener('click', () => {
      state.logoDataUrl = window.DEFAULT_TDN_LOGO || null;
      logoInput.value = '';
      loadImagesAndRender();
      showToast('TDN বাংলা ডিফল্ট লোগো সেট করা হয়েছে।');
    });
  }

  function triggerDownload() {
    const format = document.getElementById('exportFormat').value;
    const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpeg' ? 'jpg' : 'png';
    const dateSlug = new Date().toISOString().slice(0, 10);

    renderCard();
    const link = document.createElement('a');
    link.download = `tdn-news-card-${dateSlug}.${ext}`;
    link.href = canvas.toDataURL(mime, 0.95);
    link.click();
    showToast(`ফটো কার্ড (${ext.toUpperCase()}) ডাউনলোড হয়েছে!`);
  }

  function initActions() {
    document.getElementById('btnSavePreset').addEventListener('click', () => {
      const preset = {
        channelName: state.channelName,
        showChannelName: state.showChannelName,
        channelWebsite: state.channelWebsite,
        logoDataUrl: state.logoDataUrl,
        logoSize: state.logoSize,
        logoShape: state.logoShape,
        cardTemplate: state.cardTemplate,
        template: state.template,
        bgColor: state.bgColor,
        accentColor: state.accentColor,
        textColor: state.textColor,
        highlightColor: state.highlightColor,
        footerBgColor: state.footerBgColor,
        showSocialRow: state.showSocialRow,
        socialLabel: state.socialLabel,
        socFacebook: state.socFacebook,
        socYoutube: state.socYoutube,
        socInstagram: state.socInstagram,
        socTwitter: state.socTwitter,
        socWhatsapp: state.socWhatsapp,
        socTelegram: state.socTelegram,
        showCommentBadge: state.showCommentBadge,
        commentText: state.commentText,
        commentPosition: state.commentPosition,
        headlineHighlightStyle: state.headlineHighlightStyle,
        showWatermark: state.showWatermark,
        watermarkType: state.watermarkType,
        watermarkPattern: state.watermarkPattern,
        watermarkText: state.watermarkText,
        watermarkOpacity: state.watermarkOpacity,
      };
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(preset));
        showToast('চ্যানেলের তথ্য ও ডিজাইন সেভ হয়েছে!');
      } catch {
        showToast('লোগো ফাইলটি বেশি বড় হওয়ায় সেভ করা যায়নি।');
      }
    });

    document.getElementById('btnResetDemo').addEventListener('click', () => {
      state = { ...DEFAULT_STATE, dateText: getBengaliDateString() };
      syncInputsFromState();
      loadImagesAndRender();
      showToast('ডিফল্ট ডাটা রিসেট করা হয়েছে।');
    });

    document.getElementById('btnDownload').addEventListener('click', triggerDownload);
    document.getElementById('btnMobileDownload').addEventListener('click', triggerDownload);
  }

  function loadSavedPreset() {
    try {
      const raw = localStorage.getItem(PRESET_STORAGE_KEY);
      if (raw) {
        const preset = JSON.parse(raw);
        state = { ...state, ...preset };
      }
    } catch {
      // Ignore invalid localStorage data
    }
  }

  // Boot
  loadSavedPreset();
  renderLayoutTemplatesGrid();
  renderPaletteGrid();
  renderQuoteTemplatesGrid();
  initTabs();
  initInputs();
  initUploads();
  initActions();
  syncInputsFromState();
  loadImagesAndRender();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => scheduleRender());
  }
})();
