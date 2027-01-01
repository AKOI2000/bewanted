"use client";

import { useEffect, useRef, useState } from "react";
import { formatBounty } from "@/app/data/stories";
import { renderWantedPoster } from "@/app/lib/posterCanvas";
import styles from "./BeWantedApp.module.css";

export default function PosterStep({
  pirateName,
  croppedPhoto,
  story,
  bountyProfile,
  onPlayAnotherStory,
  onResetAll,
}) {
  const canvasRef = useRef(null);
  const [photoFilter, setPhotoFilter] = useState("color");
  const [paperStyle, setPaperStyle] = useState("weathered");
  const [posterStatus, setPosterStatus] = useState(
    bountyProfile.status || "DEAD OR ALIVE"
  );
  const [showEpithet, setShowEpithet] = useState(false);
  const [hideBounty, setHideBounty] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderWantedPoster(canvas, {
      pirateName,
      croppedPhoto,
      bounty: bountyProfile.finalBounty,
      epithet: bountyProfile.epithet,
      status: posterStatus,
      photoFilter,
      paperStyle,
      showEpithet,
      hideBounty,
    });
  }, [
    pirateName,
    croppedPhoto,
    bountyProfile.finalBounty,
    bountyProfile.epithet,
    posterStatus,
    photoFilter,
    paperStyle,
    showEpithet,
    hideBounty,
  ]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setIsDownloading(true);
    try {
      const safeFileName = (pirateName || "pirate")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
      const link = document.createElement("a");
      link.download = `wanted-${safeFileName}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className={styles.mangaSpread}>
      {/* Final Issue Banner */}
      <div className={`${styles.heroBannerPanel} speed-lines`}>
        <div className={styles.heroBannerTop}>
          <span className={styles.inkTag}>
            EXTRA!! NEWS COO SPECIAL • {story.sea.toUpperCase()}
          </span>
          <span className={styles.katakanaBadge}>ドン!!</span>
        </div>
        <div className={styles.heroBannerBody}>
          <h2 className={styles.sectionTitle}>NEW BOUNTY ISSUED!!</h2>
          <div className={styles.heroBubble}>
            <p>
              AFTER YOUR EXPLOITS IN <strong>{story.title.toUpperCase()}</strong>,
              MARINE HQ HAS PRINTED YOUR OFFICIAL WANTED POSTER!!
            </p>
          </div>
        </div>
      </div>

      {/* Double-Page Spread: Poster Canvas + Marine HQ Dossier */}
      <div className={styles.posterSpreadGrid}>
        <div className={`${styles.posterStagePanel} halftone-overlay`}>
          <div className={styles.panelStripHeader}>
            <span>OFFICIAL MARINE PRINT</span>
            <span>900 × 1320 PNG</span>
          </div>
          <div className={styles.posterCanvasWrap}>
            <canvas
              ref={canvasRef}
              className={styles.posterCanvas}
              aria-label={`Wanted poster for ${pirateName}`}
            />
          </div>
        </div>

        <aside className={styles.mangaPanelBox}>
          <div className={styles.panelStripHeader}>
            <span>MARINE HQ DOSSIER</span>
            <span>CONFIDENTIAL</span>
          </div>

          <div className={styles.bountySummaryBox}>
            <span className={styles.summaryRank}>{bountyProfile.threatRank}</span>
            <strong className={styles.summaryAmount}>
              ฿ {hideBounty ? "???" : formatBounty(bountyProfile.finalBounty)}
            </strong>
            <span className={styles.summaryEpithet}>
              &ldquo;{bountyProfile.epithet}&rdquo; {pirateName} • {posterStatus}
            </span>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.fieldLabel}>01. POSTER PAPER STYLE</span>
            <div className={styles.filterButtonsTwo}>
              {[
                { id: "weathered", label: "Aged Parchment" },
                { id: "clean", label: "Clean Print" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaperStyle(opt.id)}
                  className={`${styles.filterBtn} ${
                    paperStyle === opt.id ? styles.filterBtnActive : ""
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.fieldLabel}>02. MARINE MENTION</span>
            <div className={styles.filterButtonsTwo}>
              {["DEAD OR ALIVE", "ONLY ALIVE"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPosterStatus(opt)}
                  className={`${styles.filterBtn} ${
                    posterStatus === opt ? styles.filterBtnActive : ""
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.fieldLabel}>03. PORTRAIT FINISH</span>
            <div className={styles.filterButtons}>
              {[
                { id: "color", label: "Full Color" },
                { id: "sepia", label: "Classic Sepia" },
                { id: "manga", label: "Manga Ink" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPhotoFilter(opt.id)}
                  className={`${styles.filterBtn} ${
                    photoFilter === opt.id ? styles.filterBtnActive : ""
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className={styles.toggleRow}>
            <input
              type="checkbox"
              checked={hideBounty}
              onChange={(e) => setHideBounty(e.target.checked)}
            />
            Hide bounty amount (print <strong>???</strong>)
          </label>

          <label className={styles.toggleRow}>
            <input
              type="checkbox"
              checked={showEpithet}
              onChange={(e) => setShowEpithet(e.target.checked)}
            />
            Show earned epithet (&ldquo;{bountyProfile.epithet}&rdquo;)
          </label>

          <div className={styles.privacySpeech}>
            <strong>NO SERVER STORAGE:</strong> Download your poster now. Your
            photo and bounty vanish as soon as you refresh or close this tab.
          </div>

          <div className={styles.posterActions}>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className={styles.inkPrimaryButton}
            >
              {isDownloading ? "PRINTING PNG..." : "⬇ DOWNLOAD WANTED POSTER"}
            </button>

            <button
              type="button"
              onClick={onPlayAnotherStory}
              className={styles.inkSecondaryButton}
            >
              READ ANOTHER VOLUME (KEEP NAME &amp; PHOTO)
            </button>

            <button
              type="button"
              onClick={onResetAll}
              className={styles.inkGhostBtn}
            >
              START FRESH (CLEAR EVERYTHING)
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
