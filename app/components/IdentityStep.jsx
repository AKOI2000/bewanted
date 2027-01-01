"use client";

import { useRef, useState } from "react";
import styles from "./BeWantedApp.module.css";

function cropImageToDataUrl(imgElement, zoom, offsetX, offsetY) {
  const targetWidth = 720;
  const targetHeight = 540; // 4:3 poster frame ratio
  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#d9c298";
  ctx.fillRect(0, 0, targetWidth, targetHeight);

  const imgW = imgElement.naturalWidth;
  const imgH = imgElement.naturalHeight;
  if (!imgW || !imgH) return "";

  const baseScale = Math.max(targetWidth / imgW, targetHeight / imgH);
  const drawW = imgW * baseScale * zoom;
  const drawH = imgH * baseScale * zoom;

  const maxShiftX = Math.max(0, (drawW - targetWidth) / 2);
  const maxShiftY = Math.max(0, (drawH - targetHeight) / 2);

  const dx = (targetWidth - drawW) / 2 + (offsetX / 50) * maxShiftX;
  const dy = (targetHeight - drawH) / 2 + (offsetY / 50) * maxShiftY;

  ctx.drawImage(imgElement, dx, dy, drawW, drawH);
  return canvas.toDataURL("image/jpeg", 0.92);
}

export default function IdentityStep({
  initialName,
  initialRawPhoto,
  onContinue,
}) {
  const [name, setName] = useState(initialName || "");
  const [rawPhoto, setRawPhoto] = useState(initialRawPhoto || "");
  const [zoom, setZoom] = useState(1.1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  const fileInputRef = useRef(null);
  const imgRef = useRef(null);

  const readBlobAsDataUrl = (blob) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Could not read image."));
        }
      };
      reader.onerror = () => reject(new Error("Failed to read image file."));
      reader.readAsDataURL(blob);
    });

  const handleFile = async (file) => {
    if (!file) return;

    const isHeic =
      /\.(heic|heif)$/i.test(file.name || "") ||
      /image\/(heic|heif)/i.test(file.type || "");
    const isStandardImage = (file.type || "").startsWith("image/");

    if (!isHeic && !isStandardImage) {
      setError("Please upload an image file (JPG, PNG, WebP, or iPhone HEIC).");
      return;
    }

    setError("");

    try {
      let targetBlob = file;

      if (isHeic) {
        setIsConverting(true);
        const { default: heic2any } = await import("heic2any");
        const converted = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.92,
        });
        targetBlob = Array.isArray(converted) ? converted[0] : converted;
      }

      const dataUrl = await readBlobAsDataUrl(targetBlob);
      setRawPhoto(dataUrl);
      setZoom(1.1);
      setOffsetX(0);
      setOffsetY(0);
    } catch {
      setError(
        "Could not convert that HEIC photo. Please try another image or export it as JPG/PNG."
      );
    } finally {
      setIsConverting(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter your pirate name to begin the voyage.");
      return;
    }
    if (!rawPhoto) {
      setError("Upload your portrait so we can feature you in the manga & poster.");
      return;
    }

    let cropped = rawPhoto;
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      cropped = cropImageToDataUrl(imgRef.current, zoom, offsetX, offsetY);
    }

    onContinue({
      pirateName: trimmed,
      rawPhoto,
      croppedPhoto: cropped,
    });
  };

  return (
    <section className={styles.mangaSpread}>
      {/* Top Splash Banner Panel */}
      <div className={`${styles.heroBannerPanel} speed-lines`}>
        <div className={styles.heroBannerTop}>
          <span className={styles.inkTag}>PROLOGUE • PAGE 01</span>
          <span className={styles.katakanaBadge}>ドン!!</span>
        </div>

        <div className={styles.heroBannerBody}>
          <h1 className={styles.heroTitle}>CLAIM YOUR BOUNTY!!</h1>
          <div className={styles.heroBubble}>
            <p>
              ENTER YOUR NAME &amp; PHOTO, LIVE A 4-CHAPTER MANGA ADVENTURE, AND
              EARN YOUR OFFICIAL MARINE WANTED POSTER!!
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-Panel Manga Form Spread */}
      <form onSubmit={handleSubmit} className={styles.identitySpreadGrid}>
        <div className={styles.mangaPanelBox}>
          <div className={styles.panelStripHeader}>
            <span>ROOKIE DOSSIER</span>
            <span>NO. 001</span>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="pirate-name" className={styles.fieldLabel}>
              01. WHAT IS YOUR PIRATE NAME?
            </label>
            <input
              id="pirate-name"
              type="text"
              maxLength={28}
              placeholder="e.g. MONKEY D. ALEX"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              className={styles.textInput}
              autoComplete="off"
            />
            <span className={styles.fieldHint}>
              Printed in manga speech bubbles, Marine dispatches, and your final poster.
            </span>
          </div>

          <div className={styles.fieldGroup}>
            <span className={styles.fieldLabel}>02. UPLOAD YOUR PORTRAIT</span>
            <div
              className={`${styles.dropZone} halftone-overlay ${
                isDragging ? styles.dropZoneActive : ""
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.heic,.heif"
                className={styles.hiddenInput}
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              <div className={styles.dropZoneText}>
                <strong>
                  {isConverting
                    ? "CONVERTING IPHONE HEIC PHOTO..."
                    : rawPhoto
                      ? "↻ CHANGE PORTRAIT PHOTO"
                      : "＋ CLICK OR DROP PHOTO HERE"}
                </strong>
                <span>JPG, PNG, WebP, or iPhone HEIC • Stays 100% in browser memory</span>
              </div>
            </div>
          </div>

          {rawPhoto && (
            <div className={styles.cropControls}>
              <div className={styles.cropTitle}>FRAME YOUR SHOT</div>
              <div className={styles.sliderRow}>
                <label htmlFor="zoom-range">ZOOM</label>
                <input
                  id="zoom-range"
                  type="range"
                  min="1"
                  max="2.4"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                />
              </div>
              <div className={styles.sliderRow}>
                <label htmlFor="x-range">PAN X</label>
                <input
                  id="x-range"
                  type="range"
                  min="-50"
                  max="50"
                  step="1"
                  value={offsetX}
                  onChange={(e) => setOffsetX(parseInt(e.target.value, 10))}
                />
              </div>
              <div className={styles.sliderRow}>
                <label htmlFor="y-range">PAN Y</label>
                <input
                  id="y-range"
                  type="range"
                  min="-50"
                  max="50"
                  step="1"
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseInt(e.target.value, 10))}
                />
              </div>
            </div>
          )}

          <div className={styles.privacySpeech}>
            <strong>ZERO STORAGE PROMISE:</strong> We do not save your name or
            photo anywhere. Everything exists only in your browser for this
            story &amp; poster.
          </div>

          {error && <p className={styles.errorBanner}>! {error}</p>}

          <button
            type="submit"
            disabled={isConverting}
            className={styles.inkPrimaryButton}
          >
            {isConverting ? "PROCESSING PHOTO..." : "CHOOSE YOUR MANGA VOLUME →"}
          </button>
        </div>

        {/* Right Panel: Live Wanted Draft Preview */}
        <div className={`${styles.previewPanelBox} halftone-overlay`}>
          <div className={styles.panelStripHeader}>
            <span>MARINE DRAFT PREVIEW</span>
            <span>LIVE</span>
          </div>

          <div className={styles.previewInner}>
            <div className={styles.posterPreviewMock}>
              <div className={styles.miniWantedHeader}>WANTED</div>
              <div className={styles.portraitFrame}>
                {rawPhoto ? (
                  <img
                    ref={imgRef}
                    src={rawPhoto}
                    alt="Pirate portrait preview"
                    className={styles.portraitImg}
                    style={{
                      transform: `translate(${offsetX * 0.6}%, ${offsetY * 0.6}%) scale(${zoom})`,
                    }}
                  />
                ) : (
                  <div className={styles.portraitPlaceholder}>
                    <span>NO PHOTO YET</span>
                    <small>YOUR FACE APPEARS HERE &amp; IN EVERY CHAPTER</small>
                  </div>
                )}
              </div>
              <div className={styles.miniDeadOrAlive}>DEAD OR ALIVE</div>
              <div className={styles.miniWantedName}>
                {name.trim()
                  ? name.trim().toUpperCase().replace(/\s+/g, " · ")
                  : "YOUR PIRATE NAME"}
              </div>
              <div className={styles.miniWantedBounty}>฿ ???,???,??? -</div>
            </div>

            <div className={styles.draftSfx} aria-hidden="true">
              DOOM!!
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
