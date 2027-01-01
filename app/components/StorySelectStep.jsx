"use client";

import { STORIES, formatBounty } from "@/app/data/stories";
import styles from "./BeWantedApp.module.css";

export default function StorySelectStep({
  pirateName,
  croppedPhoto,
  onBack,
  onSelectStory,
}) {
  return (
    <section className={styles.mangaSpread}>
      {/* Active Pirate Bio Strip */}
      <div className={`${styles.pirateBioPanel} halftone-overlay`}>
        <div className={styles.pirateBioLeft}>
          <div className={styles.bioPortraitWrap}>
            <img
              src={croppedPhoto}
              alt={pirateName}
              className={styles.bioAvatar}
            />
          </div>
          <div>
            <span className={styles.inkTag}>ACTIVE ROOKIE</span>
            <h2 className={styles.bioName}>{pirateName.toUpperCase()}</h2>
          </div>
        </div>

        <button type="button" onClick={onBack} className={styles.inkGhostBtn}>
          ← EDIT NAME / PHOTO
        </button>
      </div>

      {/* Section Title Panel */}
      <div className={`${styles.volumeHeaderPanel} speed-lines`}>
        <div>
          <span className={styles.inkTag}>STEP 02 • PICK 1 OF 4 VOLUMES</span>
          <h2 className={styles.sectionTitle}>CHOOSE YOUR GRAND LINE STORY!!</h2>
        </div>
        <div className={styles.volumeHeaderBubble}>
          EVERY CHOICE YOU MAKE IN THE MANGA RAISES YOUR FINAL NAVY BOUNTY!
        </div>
      </div>

      {/* 4 Manga Volume Cover Cards */}
      <div className={styles.storyGrid}>
        {STORIES.map((story, idx) => (
          <article key={story.id} className={styles.volumeCard}>
            <div className={styles.volumeArtWrap}>
              {story.coverImage && (
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className={styles.volumeArtImg}
                />
              )}
              <span className={styles.volumeNumBadge}>VOL. 0{idx + 1}</span>
              <span className={styles.volumeSfxBadge}>{story.coverSfx}</span>
            </div>

            <div className={styles.volumeBody}>
              <div className={styles.volumeTopMeta}>
                <span className={styles.volumeSea}>{story.subtitle}</span>
                <span className={styles.volumeTone}>{story.tone}</span>
              </div>

              <h3 className={styles.volumeTitle}>{story.title}</h3>
              <p className={styles.volumeSynopsis}>{story.synopsis}</p>

              <div className={styles.volumeFooter}>
                <span className={styles.volumeBounty}>
                  START: ฿ {formatBounty(story.startingBounty)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectStory(story)}
                  className={styles.volumeStartBtn}
                >
                  READ VOLUME →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
