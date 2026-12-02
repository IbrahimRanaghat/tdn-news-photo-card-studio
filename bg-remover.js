(() => {
  'use strict';

  let segmenter = null;
  let segmenterInitFailed = false;

  function initSegmenter() {
    if (segmenter || segmenterInitFailed) return segmenter;
    if (typeof window.SelfieSegmentation !== 'function') {
      segmenterInitFailed = true;
      return null;
    }
    try {
      segmenter = new window.SelfieSegmentation({
        locateFile: (file) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`,
      });
      segmenter.setOptions({ modelSelection: 1 }); // 1 = landscape/general portrait, fast & accurate
      return segmenter;
    } catch {
      segmenterInitFailed = true;
      return null;
    }
  }

  /**
   * Smart offline fallback: flood-fills background from image edges based on corner color similarity.
   */
  function fallbackEdgeFloodRemove(img) {
    const maxDim = 720;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.drawImage(img, 0, 0, w, h);

    const imgData = cx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Sample top-left, top-right, and top-center edge pixels
    const sampleCoords = [
      [2, 2],
      [w - 3, 2],
      [Math.floor(w * 0.15), 2],
      [Math.floor(w * 0.85), 2],
    ];
    let sr = 0, sg = 0, sb = 0;
    for (const [sx, sy] of sampleCoords) {
      const idx = (sy * w + sx) * 4;
      sr += data[idx];
      sg += data[idx + 1];
      sb += data[idx + 2];
    }
    sr /= sampleCoords.length;
    sg /= sampleCoords.length;
    sb /= sampleCoords.length;

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;

    function pushIfBg(x, y) {
      if (x < 0 || x >= w || y < 0 || y >= h) return;
      const p = y * w + x;
      if (visited[p]) return;
      const idx = p * 4;
      const dr = data[idx] - sr;
      const dg = data[idx + 1] - sg;
      const db = data[idx + 2] - sb;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist < 58) {
        visited[p] = 1;
        queue[tail++] = p;
      }
    }

    for (let x = 0; x < w; x++) {
      pushIfBg(x, 0);
    }
    for (let y = 0; y < Math.floor(h * 0.85); y++) {
      pushIfBg(0, y);
      pushIfBg(w - 1, y);
    }

    while (head < tail) {
      const p = queue[head++];
      const x = p % w;
      const y = (p - x) / w;
      data[p * 4 + 3] = 0; // transparent

      pushIfBg(x + 1, y);
      pushIfBg(x - 1, y);
      pushIfBg(x, y + 1);
      pushIfBg(x, y - 1);
    }

    cx.putImageData(imgData, 0, 0);
    return c;
  }

  /**
   * Removes background from an HTMLImageElement and returns an HTMLCanvasElement with transparent BG.
   */
  async function removePortraitBackground(img) {
    const seg = initSegmenter();
    if (!seg) {
      return fallbackEdgeFloodRemove(img);
    }

    const maxDim = 900;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    try {
      const result = await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Segmentation timeout')), 8000);
        seg.onResults((res) => {
          clearTimeout(timer);
          resolve(res);
        });
        seg.send({ image: img }).catch((err) => {
          clearTimeout(timer);
          reject(err);
        });
      });

      const out = document.createElement('canvas');
      out.width = w;
      out.height = h;
      const octx = out.getContext('2d');

      // Soften mask slightly for clean hair/shoulder edges
      octx.save();
      octx.filter = 'blur(1.2px)';
      octx.drawImage(result.segmentationMask, 0, 0, w, h);
      octx.restore();

      octx.globalCompositeOperation = 'source-in';
      octx.drawImage(img, 0, 0, w, h);
      octx.globalCompositeOperation = 'source-over';
      return out;
    } catch {
      return fallbackEdgeFloodRemove(img);
    }
  }

  /**
   * Returns a filtered canvas (B&W high-contrast or Color) from a source image/canvas.
   */
  function createStyledPortraitCanvas(source, isBw = true) {
    const w = source.width;
    const h = source.height;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    if (isBw) {
      cx.filter = 'grayscale(100%) contrast(1.12) brightness(1.03)';
    }
    cx.drawImage(source, 0, 0, w, h);
    cx.filter = 'none';
    return c;
  }

  /**
   * Creates a duotone tinted portrait canvas (for Template 8 double-exposure style).
   */
  function createTintedPortraitCanvas(source, tintHex) {
    const w = source.width;
    const h = source.height;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.filter = 'grayscale(100%) contrast(1.15)';
    cx.drawImage(source, 0, 0, w, h);
    cx.filter = 'none';
    cx.globalCompositeOperation = 'source-atop';
    cx.fillStyle = tintHex;
    cx.globalAlpha = 0.65;
    cx.fillRect(0, 0, w, h);
    cx.globalAlpha = 1;
    cx.globalCompositeOperation = 'source-over';
    return c;
  }

  window.BgRemover = {
    removePortraitBackground,
    createStyledPortraitCanvas,
    createTintedPortraitCanvas,
  };
})();
