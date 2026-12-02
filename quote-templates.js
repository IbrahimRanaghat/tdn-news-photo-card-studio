(() => {
  'use strict';

  const QUOTE_TEMPLATES = [
    { id: 'q-green-cutout', name: 'গ্রিন কোট কাটআউট', desc: 'জ্যামিতিক ব্যাকগ্রাউন্ড ও কোট কাটআউট', defaultAccent: '#16a34a' },
    { id: 'q-blue-torn', name: 'ব্লু টর্ন পেপার', desc: 'নীল টেক্সচার ও হলুদ আউটলাইন', defaultAccent: '#eab308' },
    { id: 'q-orange-circle', name: 'অরেঞ্জ সার্কেল', desc: 'সার্কেল স্পটলাইট পোর্ট্রেট', defaultAccent: '#f97316' },
    { id: 'q-purple-arc', name: 'পার্পল আর্ক', desc: 'হোয়াইট কার্ড ও পার্পল কার্ভ', defaultAccent: '#7c3aed' },
    { id: 'q-red-ribbon', name: 'রেড রিবন', desc: 'ডান পাশে লাল ভার্টিক্যাল ব্যান্ড', defaultAccent: '#dc2626' },
    { id: 'q-red-diagonal', name: 'রেড ডায়াগোনাল', desc: 'লাল জ্যামিতিক ডায়াগোনাল স্প্লিট', defaultAccent: '#b91c1c' },
    { id: 'q-red-concentric', name: 'কনসেন্ট্রিক সার্কেল', desc: 'বৃত্তাকার রিং ও মিনিমাল লেআউট', defaultAccent: '#b91c1c' },
    { id: 'q-red-duotone', name: 'ডুওটোন এক্সপোজার', desc: 'বাম পাশে ডাবল এক্সপোজার পোর্ট্রেট', defaultAccent: '#dc2626' },
    { id: 'q-teal-framed', name: 'ডিপ টিল ফ্রেম', desc: 'হোয়াইট কলাম ও টিল স্পিচ ফ্রেম', defaultAccent: '#064e4e' },
  ];

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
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

  function layoutStyledQuote(ctx, text, maxWidth, font) {
    ctx.font = font;
    const paras = text.split('\n');
    const lines = [];
    for (const para of paras) {
      if (!para.trim()) {
        lines.push([]);
        continue;
      }
      const rawParts = para.split(/(\*[^*]+\*)/g).filter(Boolean);
      const words = [];
      for (const part of rawParts) {
        const isHi = part.startsWith('*') && part.endsWith('*') && part.length > 2;
        const clean = isHi ? part.slice(1, -1) : part;
        for (const t of clean.split(/(\s+)/).filter(Boolean)) {
          words.push({ text: t, highlight: isHi });
        }
      }
      let cur = [];
      let cw = 0;
      for (const w of words) {
        const isSp = /^\s+$/.test(w.text);
        const ww = ctx.measureText(w.text).width;
        if (cur.length === 0 && isSp) continue;
        if (cw + ww > maxWidth && cur.length > 0 && !isSp) {
          while (cur.length && /^\s+$/.test(cur[cur.length - 1].text)) cur.pop();
          lines.push(cur);
          cur = [w];
          cw = ww;
        } else {
          cur.push(w);
          cw += ww;
        }
      }
      if (cur.length) {
        while (cur.length && /^\s+$/.test(cur[cur.length - 1].text)) cur.pop();
        if (cur.length) lines.push(cur);
      }
    }
    return lines;
  }

  function drawQuoteLines(ctx, lines, x, y, maxW, align, fontSize, fontFamily, baseColor, hiColor, hiMode = 'color') {
    const font = `700 ${fontSize}px ${fontFamily}`;
    const lh = Math.round(fontSize * 1.32);
    ctx.font = font;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';

    let cy = y;
    for (const line of lines) {
      if (line.length === 0) {
        cy += lh * 0.4;
        continue;
      }
      const lineW = line.reduce((a, s) => a + ctx.measureText(s.text).width, 0);
      let dx = x;
      if (align === 'center') dx = x + (maxW - lineW) / 2;
      else if (align === 'right') dx = x + maxW - lineW;

      for (const seg of line) {
        const sw = ctx.measureText(seg.text).width;
        if (seg.highlight && hiMode === 'box') {
          ctx.save();
          drawRoundedRect(ctx, dx - 5, cy - 4, sw + 10, Math.round(fontSize * 1.24), 6);
          ctx.fillStyle = hiColor;
          ctx.fill();
          ctx.restore();
          ctx.fillStyle = isLightColor(hiColor) ? '#0f172a' : '#ffffff';
          ctx.fillText(seg.text, dx, cy);
          dx += sw + 3;
        } else {
          ctx.fillStyle = seg.highlight ? hiColor : baseColor;
          ctx.fillText(seg.text, dx, cy);
          dx += sw;
        }
      }
      cy += lh;
    }
    return cy;
  }

  function drawPortrait(ctx, portraitCanvas, boxX, boxY, boxW, boxH, state, alignBottom = true) {
    if (portraitCanvas) {
      const scale = Math.max(boxW / portraitCanvas.width, boxH / portraitCanvas.height) * (state.quotePhotoZoom / 100);
      const dw = portraitCanvas.width * scale;
      const dh = portraitCanvas.height * scale;
      const dx = boxX + (boxW - dw) / 2 + state.quotePhotoX * 2;
      const dy = alignBottom
        ? boxY + boxH - dh + state.quotePhotoY * 2
        : boxY + (boxH - dh) / 2 + state.quotePhotoY * 2;
      ctx.drawImage(portraitCanvas, dx, dy, dw, dh);
    } else {
      // Clean editorial silhouette placeholder
      const cx = boxX + boxW / 2;
      const cy = boxY + boxH * 0.42;
      const r = Math.min(boxW, boxH) * 0.16;
      ctx.save();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 2.35, r * 1.9, r * 1.45, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
      ctx.font = `600 20px ${state.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('👤 ছবি আপলোড করুন', cx, boxY + boxH * 0.82);
      ctx.restore();
    }
  }

  function drawLogoAt(ctx, logoImg, x, y, maxW, maxH, alignRight = false) {
    if (!logoImg) return;
    const ratio = Math.min(maxW / logoImg.width, maxH / logoImg.height);
    const lw = logoImg.width * ratio;
    const lh = logoImg.height * ratio;
    const dx = alignRight ? x - lw : x;
    ctx.drawImage(logoImg, dx, y, lw, lh);
  }

  function drawSocialRowAt(ctx, socials, drawSocialIconFn, x, y, iconR = 13, alignRight = false) {
    if (!socials.length) return;
    const gap = 10;
    const totalW = socials.length * (iconR * 2) + (socials.length - 1) * gap;
    let cx = alignRight ? x - totalW + iconR : x + iconR;
    for (const s of socials) {
      drawSocialIconFn(s, cx, y, iconR);
      cx += iconR * 2 + gap;
    }
  }

  function renderQuotePoster(ctx, W, H, state, helpers) {
    const {
      portraitCanvas,
      rawPortraitCanvas,
      loadedLogo,
      socials,
      drawSocialIcon,
      drawCommentPill,
    } = helpers;

    const tpl = state.quoteTemplate;
    const accent = state.quoteAccentOverrideEnabled
      ? state.quoteAccentOverride
      : (QUOTE_TEMPLATES.find((t) => t.id === tpl)?.defaultAccent || '#16a34a');

    const quoteFont = `700 ${state.quoteSize}px ${state.fontFamily}`;
    const speakerText = state.quoteSpeaker.trim();
    const roleText = state.quoteRole.trim();
    const website = state.channelWebsite.trim();

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // 1. GREEN QUOTE CUTOUT (Bill Gates style)
    if (tpl === 'q-green-cutout') {
      // Subtle geometric facets
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W * 0.45, 0); ctx.lineTo(W * 0.2, H * 0.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(W * 0.45, 0); ctx.lineTo(W, H * 0.3); ctx.lineTo(W * 0.35, H * 0.55); ctx.closePath(); ctx.fill();

      // Top-right Logo
      drawLogoAt(ctx, loadedLogo, W - 44, 34, 190, 76, true);

      // Left green accent square behind portrait
      ctx.fillStyle = accent;
      ctx.fillRect(72, H * 0.27, W * 0.38, H * 0.28);

      // Left portrait
      ctx.save();
      drawRoundedRect(ctx, 52, H * 0.14, W * 0.44, H * 0.72, 24);
      ctx.clip();
      drawPortrait(ctx, portraitCanvas, 52, H * 0.14, W * 0.44, H * 0.72, state);
      ctx.restore();

      // Right gray quote box
      const boxX = W * 0.50;
      const boxY = H * 0.26;
      const boxW = W * 0.43;
      const lines = layoutStyledQuote(ctx, state.quoteText, boxW - 56, quoteFont);
      const boxH = Math.max(260, lines.length * Math.round(state.quoteSize * 1.32) + 84);

      ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
      drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 24);
      ctx.fill();

      // Green quote marks
      ctx.fillStyle = accent;
      ctx.font = '800 84px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', boxX + 20, boxY - 26);
      ctx.fillText('”', boxX + boxW - 72, boxY + boxH - 30);

      drawQuoteLines(ctx, lines, boxX + 28, boxY + 42, boxW - 56, 'left', state.quoteSize, state.fontFamily, '#0f172a', accent, 'color');

      // Speaker name
      if (speakerText) {
        ctx.fillStyle = accent;
        ctx.font = `800 32px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.fillText(`- ${speakerText.toUpperCase()}`, boxX + 10, boxY + boxH + 46);
        if (roleText) {
          ctx.fillStyle = '#475569';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.fillText(roleText, boxX + 10, boxY + boxH + 88);
        }
      }

      // Bottom Socials & Website
      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 48, H - 44, 16, false);
      if (website) {
        ctx.fillStyle = '#0f172a';
        ctx.font = `700 24px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W - 48, H - 44);
      }
      if (state.showCommentBadge) drawCommentPill(W / 2, H - 64, false, true);
      return;
    }

    // 2. BLUE TORN PAPER (Ajit Doval style)
    if (tpl === 'q-blue-torn') {
      ctx.fillStyle = '#12538c';
      ctx.fillRect(0, 0, W, H);

      // Subtle halftone/watermark
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2;
      ctx.font = `800 58px ${state.fontFamily}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      const wm = `#${(state.channelName || 'TDNBANGLA').replace(/\s+/g, '').toUpperCase()}`;
      ctx.strokeText(wm, 42, 34);
      ctx.strokeText(wm, 42, 96);
      ctx.restore();

      // White torn paper strip across middle
      ctx.save();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.24);
      for (let x = 0; x <= W; x += 40) {
        ctx.lineTo(x, H * 0.24 + Math.sin(x * 0.08) * 8);
      }
      ctx.lineTo(W, H * 0.62);
      for (let x = W; x >= 0; x -= 40) {
        ctx.lineTo(x, H * 0.62 + Math.cos(x * 0.07) * 9);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Portrait on right with yellow outline glow (only when photo is uploaded)
      ctx.save();
      if (portraitCanvas) {
        ctx.shadowColor = accent;
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = -8;
        ctx.shadowOffsetY = -6;
      }
      drawPortrait(ctx, portraitCanvas, W * 0.45, H * 0.25, W * 0.54, H * 0.75, state);
      ctx.restore();

      // Yellow Quote mark
      ctx.fillStyle = accent;
      ctx.font = '800 100px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', 44, H * 0.16);

      // Quote on torn paper with yellow box highlight
      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.46, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, 48, H * 0.29, W * 0.46, 'left', state.quoteSize, state.fontFamily, '#0f172a', accent, 'box');

      // Speaker + Role
      if (speakerText) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 34px ${state.fontFamily}`;
        ctx.fillText(speakerText, 48, Math.max(H * 0.66, qEnd + 36));
        if (roleText) {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = `500 22px ${state.fontFamily}`;
          ctx.fillText(roleText, 48, Math.max(H * 0.66, qEnd + 36) + 46);
        }
      }

      // Bottom channel logo, website & socials
      drawLogoAt(ctx, loadedLogo, W - 44, 30, 170, 68, true);
      if (website) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `600 20px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.fillText(website, 48, H - 92);
      }
      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 48, H - 46, 14, false);
      if (state.showCommentBadge) drawCommentPill(48, H - 150, false, false);
      return;
    }

    // 3. ORANGE CIRCLE SPOTLIGHT (Warren Buffett style)
    if (tpl === 'q-orange-circle') {
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(0, 0, W, H);

      // Big circle top-right
      const cx = W * 0.78;
      const cy = H * 0.30;
      const cr = W * 0.35;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();

      // Portrait clipped cleanly inside circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.clip();
      drawPortrait(ctx, portraitCanvas, cx - cr, cy - cr * 0.9, cr * 1.9, cr * 1.9, state);
      ctx.restore();

      // Top-left logo
      drawLogoAt(ctx, loadedLogo, 48, 36, 180, 70, false);

      // Black Quote mark
      ctx.fillStyle = '#111827';
      ctx.font = '800 96px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', 48, H * 0.25);

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.44, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, 52, H * 0.35, W * 0.44, 'left', state.quoteSize, state.fontFamily, '#111827', accent, 'color');

      if (speakerText) {
        ctx.fillStyle = '#111827';
        ctx.font = `700 28px ${state.fontFamily}`;
        ctx.fillText(speakerText, 52, qEnd + 24);
        if (roleText) {
          ctx.fillStyle = '#57534e';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.fillText(roleText, 52, qEnd + 62);
        }
      }

      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 52, H - 46, 15, false);
      if (website) {
        ctx.fillStyle = '#111827';
        ctx.font = `700 22px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W - 48, H - 46);
      }
      if (state.showCommentBadge) drawCommentPill(W - 48, H - 104, true, false);
      return;
    }

    // 4. PURPLE ARC EDITORIAL (Nelson Mandela style)
    if (tpl === 'q-purple-arc') {
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, W, H);

      // White card frame
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.08)';
      ctx.shadowBlur = 24;
      drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 24);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();

      // Purple arc on right
      ctx.save();
      drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 24);
      ctx.clip();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(W * 0.85, H * 0.42, W * 0.38, 0, Math.PI * 2);
      ctx.fill();

      // Darker bottom-right swoosh
      ctx.fillStyle = '#1e1b4b';
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(W * 0.88, H * 0.92, W * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      drawPortrait(ctx, portraitCanvas, W * 0.44, H * 0.14, W * 0.54, H * 0.72, state);
      ctx.restore();

      // Soft circle quote icon top-left
      ctx.fillStyle = 'rgba(124, 58, 237, 0.12)';
      ctx.beginPath();
      ctx.arc(112, 126, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.font = '800 56px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('“', 112, 138);

      drawLogoAt(ctx, loadedLogo, W - 64, 58, 160, 62, true);

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.40, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, 78, 200, W * 0.40, 'left', state.quoteSize, state.fontFamily, '#0f172a', accent, 'color');

      ctx.fillStyle = accent;
      ctx.fillRect(78, qEnd + 18, 90, 3);

      if (speakerText) {
        ctx.fillStyle = accent;
        ctx.font = `800 26px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(speakerText.toUpperCase(), 78, qEnd + 36);
        if (roleText) {
          ctx.fillStyle = '#64748b';
          ctx.font = `500 19px ${state.fontFamily}`;
          ctx.fillText(roleText, 78, qEnd + 72);
        }
      }

      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 78, H - 78, 14, false);
      if (website) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 20px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W - 68, H - 78);
      }
      if (state.showCommentBadge) drawCommentPill(78, H - 144, false, false);
      return;
    }

    // 5. RED VERTICAL RIBBON (Elon Musk style)
    if (tpl === 'q-red-ribbon') {
      ctx.fillStyle = '#faf8f5';
      ctx.fillRect(0, 0, W, H);

      // Vertical ribbon behind portrait on right
      ctx.fillStyle = accent;
      ctx.fillRect(W * 0.64, 0, W * 0.28, H - 56);

      // Top-left logo
      drawLogoAt(ctx, loadedLogo, 52, 42, 200, 74, false);

      // Portrait on right
      drawPortrait(ctx, portraitCanvas, W * 0.36, H * 0.16, W * 0.62, H * 0.80, state);

      // Quote marks & Quote with red highlight boxes
      ctx.fillStyle = '#1e293b';
      ctx.font = '800 92px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', 52, H * 0.18);

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.44, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, 54, H * 0.28, W * 0.44, 'left', state.quoteSize, state.fontFamily, '#1e293b', accent, 'box');

      if (speakerText) {
        ctx.fillStyle = '#1e293b';
        ctx.font = `800 28px ${state.fontFamily}`;
        ctx.fillText(`- ${speakerText}`, 54, qEnd + 22);
      }

      if (state.quoteSubtext.trim()) {
        ctx.fillStyle = accent;
        ctx.fillRect(54, H * 0.76, 4, 58);
        ctx.fillStyle = '#334155';
        ctx.font = `600 20px ${state.fontFamily}`;
        ctx.fillText(state.quoteSubtext.trim(), 70, H * 0.77);
      }

      // Bottom dark bar + red website pill
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, H - 58, W, 58);

      if (website) {
        ctx.font = `700 22px ${state.fontFamily}`;
        const ww = ctx.measureText(website).width + 48;
        drawRoundedRect(ctx, W / 2 - ww / 2, H - 72, ww, 44, 22);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W / 2, H - 50);
      }
      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 44, H - 29, 13, false);
      if (state.showCommentBadge) drawCommentPill(W - 44, H - 48, true, false);
      return;
    }

    // 6. RED DIAGONAL SPLIT (Bill Gates Learning style)
    if (tpl === 'q-red-diagonal') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, W, H);

      // Diagonal red block at bottom
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.72);
      ctx.lineTo(W, H * 0.50);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Decorative red circles on right
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(W * 0.86, H * 0.20, 62, 0, Math.PI * 2);
      ctx.fill();

      // Logo top-left, socials top-right
      drawLogoAt(ctx, loadedLogo, 44, 34, 180, 68, false);
      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, W - 44, 62, 15, true);

      // Portrait on right overlapping diagonal
      drawPortrait(ctx, portraitCanvas, W * 0.42, H * 0.14, W * 0.56, H * 0.86, state);

      // Gray quote mark
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '800 96px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', 48, H * 0.15);

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.46, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, 50, H * 0.24, W * 0.46, 'left', state.quoteSize, state.fontFamily, '#0f172a', accent, 'color');

      if (speakerText) {
        ctx.fillStyle = '#475569';
        ctx.font = `700 28px ${state.fontFamily}`;
        ctx.fillText(`— ${speakerText}`, 50, qEnd + 22);
      }

      if (website) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 24px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, 50, H - 48);
      }
      if (state.showCommentBadge) drawCommentPill(50, H - 120, false, false);
      return;
    }

    // 7. RED CONCENTRIC CIRCLES (Hamid Ali style)
    if (tpl === 'q-red-concentric') {
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, W, H);

      // Solid circle + concentric rings on right
      const cx = W * 0.72;
      const cy = H * 0.78;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(cx, cy, W * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      for (const rad of [W * 0.42, W * 0.48]) {
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawLogoAt(ctx, loadedLogo, 48, 36, 180, 68, false);

      // Portrait on right
      drawPortrait(ctx, portraitCanvas, W * 0.38, H * 0.22, W * 0.60, H * 0.78, state);

      // Speaker Name large at top-left
      let cyPos = 150;
      if (speakerText) {
        ctx.fillStyle = accent;
        ctx.font = `800 50px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(speakerText, 48, cyPos);
        cyPos += 62;
      }
      if (roleText) {
        ctx.fillStyle = '#334155';
        ctx.font = `700 28px ${state.fontFamily}`;
        ctx.fillText(roleText, 48, cyPos);
        cyPos += 48;
      }

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.44, quoteFont);
      drawQuoteLines(ctx, lines, 48, cyPos + 12, W * 0.44, 'left', Math.min(state.quoteSize, 36), state.fontFamily, '#1e293b', accent, 'color');

      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 48, H - 86, 15, false);
      if (website) {
        ctx.fillStyle = '#0f172a';
        ctx.font = `700 22px ${state.fontFamily}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, 48, H - 42);
      }
      if (state.showCommentBadge) drawCommentPill(W - 44, H - 58, true, false);
      return;
    }

    // 8. RED DUOTONE DOUBLE EXPOSURE (Beard Man style)
    if (tpl === 'q-red-duotone') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, W, H);

      // Red vertical column on left
      const colX = 64;
      const colW = W * 0.34;
      ctx.fillStyle = accent;
      ctx.fillRect(colX, 0, colW, H * 0.62);

      // Faded duotone portrait inside top of red column
      if (rawPortraitCanvas && window.BgRemover) {
        const tinted = window.BgRemover.createTintedPortraitCanvas(rawPortraitCanvas, accent);
        ctx.save();
        ctx.beginPath();
        ctx.rect(colX, 0, colW, H * 0.62);
        ctx.clip();
        ctx.globalAlpha = 0.55;
        drawPortrait(ctx, tinted, colX, 0, colW, H * 0.45, state, false);
        ctx.restore();
      }

      // Main crisp portrait at bottom-left overlapping red column
      drawPortrait(ctx, portraitCanvas, 10, H * 0.24, W * 0.52, H * 0.76, state);

      // Top-right logo
      drawLogoAt(ctx, loadedLogo, W - 44, 34, 180, 70, true);

      // Right-side quote
      ctx.fillStyle = '#1e293b';
      ctx.font = '800 92px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('“', W * 0.52, H * 0.17);

      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.42, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, W * 0.52, H * 0.27, W * 0.42, 'left', state.quoteSize, state.fontFamily, '#0f172a', accent, 'box');

      if (speakerText) {
        ctx.fillStyle = accent;
        ctx.font = `800 28px ${state.fontFamily}`;
        ctx.fillText(`— ${speakerText}`, W * 0.52, qEnd + 24);
      }

      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, W - 44, H - 86, 15, true);
      if (website) {
        ctx.fillStyle = '#0f172a';
        ctx.font = `700 22px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W - 44, H - 44);
      }
      if (state.showCommentBadge) drawCommentPill(W - 44, H - 144, true, false);
      return;
    }

    // 9. DEEP TEAL FRAMED BOX (Peter Drucker style)
    if (tpl === 'q-teal-framed') {
      const bgTeal = accent;
      ctx.fillStyle = bgTeal;
      ctx.fillRect(0, 0, W, H);

      // White vertical center column behind portrait
      const colW = W * 0.40;
      const colX = (W - colW) / 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(colX, 0, colW, H * 0.53);

      // Thin white speech-bubble outline frame
      const frameX = W * 0.23;
      const frameY = H * 0.18;
      const frameW = W * 0.54;
      const frameH = H * 0.54;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2;
      ctx.strokeRect(frameX, frameY, frameW, frameH);
      ctx.restore();

      // Top-left logo
      drawLogoAt(ctx, loadedLogo, 44, 34, 175, 68, false);

      // Center portrait
      drawPortrait(ctx, portraitCanvas, W * 0.24, H * 0.14, W * 0.52, H * 0.58, state);

      // White square quote badge on right edge of frame
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(frameX + frameW - 36, H * 0.35, 72, 72);
      ctx.fillStyle = bgTeal;
      ctx.font = '800 56px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('”', frameX + frameW, H * 0.35 + 42);

      // Quote with teal highlight boxes overlapping lower portrait
      const lines = layoutStyledQuote(ctx, state.quoteText, W * 0.54, quoteFont);
      const qEnd = drawQuoteLines(ctx, lines, W * 0.23, H * 0.56, W * 0.54, 'center', Math.min(state.quoteSize, 38), state.fontFamily, '#ffffff', 'rgba(6, 78, 78, 0.92)', 'box');

      if (speakerText) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 32px ${state.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(speakerText, W / 2, Math.max(H * 0.74, qEnd + 20));
        if (roleText) {
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.font = `500 20px ${state.fontFamily}`;
          ctx.fillText(roleText, W / 2, Math.max(H * 0.74, qEnd + 20) + 42);
        }
      }

      if (state.quoteSubtext.trim()) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = `500 20px ${state.fontFamily}`;
        ctx.textAlign = 'center';
        ctx.fillText(state.quoteSubtext.trim(), W / 2, H - 96);
      }

      if (state.showSocialRow) drawSocialRowAt(ctx, socials, drawSocialIcon, 44, H - 42, 14, false);
      if (website) {
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 21px ${state.fontFamily}`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(website, W - 44, H - 42);
      }
      if (state.showCommentBadge) drawCommentPill(W / 2, H - 48, false, true);
    }
  }

  window.QuoteTemplates = {
    LIST: QUOTE_TEMPLATES,
    render: renderQuotePoster,
  };
})();
