import { formatBounty } from "@/app/data/stories";

let cachedParchmentImg = null;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function getParchmentTexture() {
  if (cachedParchmentImg) return cachedParchmentImg;
  try {
    cachedParchmentImg = await loadImage("/poster/parchment-weathered.jpg");
    return cachedParchmentImg;
  } catch {
    return null;
  }
}

function getResolvedFonts() {
  if (typeof window === "undefined") {
    return {
      serif: 'Georgia, "Times New Roman", serif',
      bounty: 'Georgia, serif',
      disclaimer: "Arial, sans-serif",
    };
  }
  const style = getComputedStyle(document.documentElement);
  const serif =
    style.getPropertyValue("--font-poster-serif").trim() ||
    'Georgia, "Times New Roman", serif';
  const bounty =
    style.getPropertyValue("--font-poster-bounty").trim() || "Georgia, serif";
  const disclaimer =
    style.getPropertyValue("--font-poster-disclaimer").trim() || "sans-serif";

  return { serif, bounty, disclaimer };
}

function drawSpacedText(
  ctx,
  text,
  centerX,
  y,
  letterSpacing,
  scaleX = 1,
  scaleY = 1,
  strokeColor = null,
  strokeWidth = 0
) {
  ctx.save();
  ctx.translate(centerX, y);
  ctx.scale(scaleX, scaleY);

  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) +
    letterSpacing * Math.max(0, chars.length - 1);

  let currentX = -totalWidth / 2;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (let i = 0; i < chars.length; i += 1) {
    if (strokeColor && strokeWidth > 0) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = "round";
      ctx.strokeText(chars[i], currentX, 0);
    }
    ctx.fillText(chars[i], currentX, 0);
    currentX += widths[i] + letterSpacing;
  }

  ctx.restore();
}

/**
 * Draws the iconic left & right ornate curly scroll flourishes flanking
 * DEAD OR ALIVE, the Pirate Name, and the Bounty section.
 */
function drawSideFlourish(ctx, x, topY, bottomY, mirror = false, inkColor) {
  const h = bottomY - topY;
  const dir = mirror ? -1 : 1;

  ctx.save();
  ctx.translate(x, topY);
  ctx.scale(dir, 1);

  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.moveTo(22, 22);
  ctx.bezierCurveTo(22, 2, -2, 0, -4, 22);
  ctx.bezierCurveTo(-6, 52, 22, 78, 18, h * 0.34);
  ctx.bezierCurveTo(15, h * 0.44, -8, h * 0.44, -6, h * 0.37);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(20, 22, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.moveTo(-6, h * 0.56);
  ctx.bezierCurveTo(-8, h * 0.47, 18, h * 0.48, 20, h * 0.63);
  ctx.bezierCurveTo(22, h * 0.78, -14, h * 0.87, -8, h * 0.96);
  ctx.bezierCurveTo(-3, h * 1.03, 22, h * 1.02, 22, h * 0.92);
  ctx.bezierCurveTo(22, h * 0.86, 10, h * 0.85, 8, h * 0.91);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(10, h * 0.91, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the custom One Piece Berry symbol (stylized B with S-curve vertical slash).
 */
function drawBerrySymbol(ctx, centerX, centerY, size, inkColor) {
  ctx.save();
  ctx.translate(centerX, centerY);
  const s = size / 64;
  ctx.scale(s, s);

  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(-12, -20);
  ctx.lineTo(-12, 20);
  ctx.moveTo(-16, -20);
  ctx.bezierCurveTo(16, -22, 18, -2, -12, -1);
  ctx.moveTo(-12, -1);
  ctx.bezierCurveTo(22, -1, 22, 22, -16, 20);
  ctx.stroke();

  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(6, -30);
  ctx.bezierCurveTo(-4, -36, -12, -26, -3, -15);
  ctx.bezierCurveTo(6, -4, 4, 8, -4, 18);
  ctx.bezierCurveTo(-12, 27, -2, 36, 7, 30);
  ctx.stroke();

  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-3, -27);
  ctx.lineTo(-3, 27);
  ctx.stroke();

  ctx.restore();
}

/**
 * Hand-inked manga edge ticks along the parchment perimeter.
 */
function drawPaperEdgeTicks(ctx, x, y, w, h, inkColor) {
  ctx.save();
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 1.6;
  ctx.globalAlpha = 0.65;

  const drawTickCluster = (tx, ty, dx, dy, count, spacing, lengths) => {
    for (let i = 0; i < count; i += 1) {
      const len = lengths[i % lengths.length];
      ctx.beginPath();
      ctx.moveTo(tx + dy * i * spacing, ty + dx * i * spacing);
      ctx.lineTo(
        tx + dy * i * spacing + dx * len,
        ty + dx * i * spacing + dy * len
      );
      ctx.stroke();
    }
  };

  drawTickCluster(x + 150, y, 0, 1, 3, 7, [14, 19, 10]);
  drawTickCluster(x + w - 165, y, 0, 1, 2, 8, [18, 12]);
  drawTickCluster(x, y + 390, 1, 0, 3, 7, [24, 14, 18]);
  drawTickCluster(x, y + 690, 1, 0, 3, 7, [18, 25, 13]);
  drawTickCluster(x + 70, y + h, 0, -1, 3, 6, [12, 16, 10]);
  drawTickCluster(x + 210, y + h, 0, -1, 3, 6, [10, 15, 9]);
  drawTickCluster(x + 485, y + h, 0, -1, 3, 6, [14, 18, 11]);
  drawTickCluster(x + w - 140, y + h, 0, -1, 3, 6, [15, 11, 13]);

  ctx.restore();
}

async function drawPosterPaper(ctx, width, height, paperStyle) {
  const matColor = "#4b3c32";
  ctx.fillStyle = matColor;
  ctx.fillRect(0, 0, width, height);

  const padX = 20;
  const padY = 22;
  const paperW = width - padX * 2;
  const paperH = height - padY * 2;

  if (paperStyle === "clean") {
    const grad = ctx.createLinearGradient(0, padY, 0, padY + paperH);
    grad.addColorStop(0, "#dfd0ba");
    grad.addColorStop(0.5, "#e5d7c2");
    grad.addColorStop(1, "#d9c8b0");
    ctx.fillStyle = grad;
    ctx.fillRect(padX, padY, paperW, paperH);

    ctx.fillStyle = "rgba(76, 58, 42, 0.03)";
    for (let i = 0; i < 650; i += 1) {
      const gx = padX + ((i * 197.3) % paperW);
      const gy = padY + ((i * 313.7) % paperH);
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  } else {
    const parchmentImg = await getParchmentTexture();
    if (parchmentImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(padX, padY, paperW, paperH);
      ctx.clip();
      ctx.drawImage(parchmentImg, padX, padY, paperW, paperH);
      ctx.restore();
    } else {
      // Fallback procedural weathered parchment
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        paperW * 0.14,
        width * 0.5,
        height * 0.5,
        paperH * 0.68
      );
      grad.addColorStop(0, "#e5d0a8");
      grad.addColorStop(0.68, "#d0b180");
      grad.addColorStop(1, "#9a7445");
      ctx.fillStyle = grad;
      ctx.fillRect(padX, padY, paperW, paperH);
    }

    // Subtle rich sepia edge vignette so perimeter feels authentically aged
    const edgeVig = ctx.createRadialGradient(
      width * 0.5,
      height * 0.48,
      paperW * 0.34,
      width * 0.5,
      height * 0.5,
      paperH * 0.64
    );
    edgeVig.addColorStop(0, "rgba(76, 48, 20, 0)");
    edgeVig.addColorStop(1, "rgba(68, 42, 18, 0.28)");
    ctx.fillStyle = edgeVig;
    ctx.fillRect(padX, padY, paperW, paperH);
  }

  // Crisp inner paper edge & manga hatch ticks
  ctx.strokeStyle = "rgba(54, 38, 24, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(padX, padY, paperW, paperH);

  drawPaperEdgeTicks(ctx, padX, padY, paperW, paperH, "#3b2618");
}

/**
 * Adds a very fine paper-fiber grain pass over the ink so printed letters
 * look genuinely absorbed into vintage parchment rather than flat digital vectors.
 */
function applyInkPaperDistress(ctx, width, height) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = "rgba(232, 208, 168, 0.085)";
  for (let i = 0; i < 2400; i += 1) {
    const x = (i * 173.9) % width;
    const y = (i * 293.3) % height;
    const sz = (i % 2) + 1;
    ctx.fillRect(x, y, sz, sz);
  }
  ctx.restore();
}

export async function renderWantedPoster(canvas, options) {
  const {
    pirateName,
    croppedPhoto,
    bounty,
    epithet,
    status = "DEAD OR ALIVE",
    photoFilter = "color",
    paperStyle = "weathered",
    showEpithet = false,
    hideBounty = false,
  } = options;

  const fonts = getResolvedFonts();

  if (typeof document !== "undefined" && document.fonts) {
    await Promise.allSettled([
      document.fonts.load(`900 164px ${fonts.serif}`),
      document.fonts.load(`700 64px ${fonts.bounty}`),
      document.fonts.load(`700 16px ${fonts.disclaimer}`),
      document.fonts.ready,
    ]);
  }

  const width = 900;
  const height = 1320;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  await drawPosterPaper(ctx, width, height, paperStyle);

  const inkColor = paperStyle === "clean" ? "#4a3b32" : "#3d2517";
  const darkInk = "#2e1b10";

  // 2. Portrait Frame (4:3, drawn in normal blend mode so photo stays vibrant & crisp)
  const frameX = 88;
  const frameY = 286;
  const frameW = width - 176; // 724
  const frameH = 542;

  ctx.fillStyle = "#c9b595";
  ctx.fillRect(frameX, frameY, frameW, frameH);

  if (croppedPhoto) {
    try {
      const img = await loadImage(croppedPhoto);
      ctx.save();
      ctx.beginPath();
      ctx.rect(frameX, frameY, frameW, frameH);
      ctx.clip();

      if (photoFilter === "sepia") {
        ctx.filter = "sepia(0.32) contrast(1.08) brightness(0.98)";
      } else if (photoFilter === "manga") {
        ctx.filter = "grayscale(1) contrast(1.36) brightness(1.02)";
      } else {
        ctx.filter = "contrast(1.03) saturate(1.04)";
      }

      const scale = Math.max(frameW / img.width, frameH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = frameX + (frameW - drawW) / 2;
      const dy = frameY + (frameH - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    } catch {
      // Fallback already filled
    }
  }

  // Thin crisp dark-sepia ink border around portrait (matches onepiecewanted.com)
  ctx.strokeStyle = darkInk;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(frameX, frameY, frameW, frameH);

  // Switch to MULTIPLY ink compositing so all typography soaks into the parchment texture!
  ctx.save();
  ctx.globalCompositeOperation =
    paperStyle === "weathered" ? "multiply" : "source-over";
  ctx.globalAlpha = paperStyle === "weathered" ? 0.93 : 1;
  ctx.fillStyle = inkColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // 1. Massive full-width woodblock serif WANTED header
  ctx.font = `900 164px ${fonts.serif}`;
  const wantedText = "WANTED";
  const wantedSpacing = 6;
  const wantedMeasured =
    Array.from(wantedText).reduce(
      (sum, c) => sum + ctx.measureText(c).width,
      0
    ) +
    wantedSpacing * (wantedText.length - 1);
  const wantedTargetWidth = width - 108; // 792px
  const wantedScaleX = wantedTargetWidth / Math.max(1, wantedMeasured);
  drawSpacedText(
    ctx,
    wantedText,
    width / 2,
    166,
    wantedSpacing,
    wantedScaleX,
    1.46
  );

  // 3. Left & Right Ornate Scroll Flourishes
  drawSideFlourish(ctx, 56, 858, 1212, false, inkColor);
  drawSideFlourish(ctx, width - 56, 858, 1212, true, inkColor);

  // 4. DEAD OR ALIVE / ONLY ALIVE (spans cleanly between the flourishes)
  const statusText = status.toUpperCase();
  const statusSpacing = 6;
  ctx.font = `900 58px ${fonts.serif}`;
  const statusMeasured =
    Array.from(statusText).reduce(
      (sum, c) => sum + ctx.measureText(c).width,
      0
    ) +
    statusSpacing * Math.max(0, statusText.length - 1);
  const statusTargetWidth = width - 192; // 708px
  const statusScaleX = Math.min(
    1.45,
    statusTargetWidth / Math.max(1, statusMeasured)
  );
  drawSpacedText(
    ctx,
    statusText,
    width / 2,
    886,
    statusSpacing,
    statusScaleX,
    1.24
  );

  // 5. Optional Epithet + Massive Vertically-Stretched Pirate Name
  const displayName = (pirateName || "UNKNOWN PIRATE")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, " · ");

  let nameY = 1000;
  let nameScaleY = 1.44;
  if (showEpithet && epithet) {
    ctx.fillStyle = "#523523";
    ctx.font = `700 24px ${fonts.serif}`;
    drawSpacedText(ctx, `"${epithet.toUpperCase()}"`, width / 2, 934, 4, 1, 1);
    nameY = 1012;
    nameScaleY = 1.28;
  }

  ctx.fillStyle = inkColor;
  let nameFontSize = 94;
  const maxNameWidth = width - 196;
  do {
    ctx.font = `900 ${nameFontSize}px ${fonts.serif}`;
    if (ctx.measureText(displayName).width * 0.92 <= maxNameWidth) break;
    nameFontSize -= 3;
  } while (nameFontSize > 34);

  ctx.save();
  ctx.translate(width / 2, nameY);
  ctx.scale(0.92, nameScaleY);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = darkInk;
  ctx.lineJoin = "round";
  ctx.strokeText(displayName, 0, 0);
  ctx.fillText(displayName, 0, 0);
  ctx.restore();

  // 6. Custom One Piece Berry Symbol + Classic Serif Bounty Numerals (or ???)
  const bountyDigits = hideBounty ? "???" : `${formatBounty(bounty)} -`;
  let bountyFontSize = 72;
  const maxDigitsWidth = width - 265;
  do {
    ctx.font = `700 ${bountyFontSize}px ${fonts.bounty}`;
    const estWidth =
      ctx.measureText(bountyDigits).width + (bountyDigits.length - 1) * 7;
    if (estWidth <= maxDigitsWidth) break;
    bountyFontSize -= 2;
  } while (bountyFontSize > 38);

  const digitSpacing = hideBounty ? 16 : bountyDigits.length > 12 ? 5 : 9;
  const chars = Array.from(bountyDigits);
  const charWidths = chars.map((c) => ctx.measureText(c).width);
  const digitsTotalWidth =
    charWidths.reduce((sum, w) => sum + w, 0) +
    digitSpacing * Math.max(0, chars.length - 1);

  const berrySize = Math.round(bountyFontSize * 0.88);
  const gap = 22;
  const rowTotalWidth = berrySize + gap + digitsTotalWidth;
  const rowStartX = width / 2 - rowTotalWidth / 2;
  const bountyY = 1122;

  drawBerrySymbol(ctx, rowStartX + berrySize * 0.48, bountyY, berrySize, inkColor);

  ctx.fillStyle = inkColor;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  let cursorX = rowStartX + berrySize + gap;
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], cursorX, bountyY + 4);
    cursorX += charWidths[i] + digitSpacing;
  }

  // 7. Bottom Condensed Disclaimer (left) + Tall Condensed MARINE Stamp (right)
  ctx.fillStyle = inkColor;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = `700 16px ${fonts.disclaimer}`;
  ctx.fillText(
    "KONO SAKUHIN HA FICTION DETHUNODE JITSUZAISURU JINBUTSU DANTAI",
    102,
    1190
  );
  ctx.fillText(
    "SONOTA NO SOSHIKI TO DOITSU NO MEISHOU GA GEKICHU NI TOUJYOU",
    102,
    1212
  );
  ctx.fillText(
    "SHITATOSHITEMO JITSUZAI NA MONOTOHA ISSAI MUKANKEDETHU.",
    102,
    1234
  );

  ctx.save();
  ctx.translate(width - 96, 1212);
  ctx.scale(0.84, 1.44);
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.font = `900 54px ${fonts.serif}`;
  ctx.fillStyle = inkColor;
  ctx.fillText("MARINE", 0, 0);
  ctx.restore();

  ctx.restore();

  if (paperStyle === "weathered") {
    applyInkPaperDistress(ctx, width, height);
  }
}
