"use client";

import { useEffect, useState } from "react";
import { formatBounty, interpolateText } from "@/app/data/stories";
import { useNarrator } from "@/app/hooks/useNarrator";
import styles from "./BeWantedApp.module.css";

function splitDialogueForBubbles(dialogue) {
  const cleaned = dialogue.replace(/^["“]|["”]$/g, "").trim();
  const match = cleaned.match(/^(.+?[.!?])\s+(.+)$/);
  if (match) {
    return [match[1], match[2]];
  }
  return [cleaned];
}

export default function MangaStoryStep({
  story,
  pirateName,
  croppedPhoto,
  onBackToStories,
  onFinishStory,
}) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState([]);
  const [currentOutcome, setCurrentOutcome] = useState(null);
  const [runningBounty, setRunningBounty] = useState(story.startingBounty);

  const { isSupported, isSpeaking, isMuted, speak, stop, toggleMute } =
    useNarrator();

  const chapter = story.chapters[chapterIndex];
  const isLastChapter = chapterIndex === story.chapters.length - 1;

  const narrationText = interpolateText(chapter.narration, pirateName);
  const dialogueText = interpolateText(chapter.dialogue, pirateName);
  const dialogueBubbles = splitDialogueForBubbles(dialogueText);
  const witnessLine =
    chapter.witnessLine || "WHAT'S GOING ON?! SOMEONE STOP THAT PIRATE!!";
  const katakanaSfx = chapter.katakanaSfx || "ドン!!";

  useEffect(() => {
    if (!isMuted && isSupported) {
      speak(`${chapter.title}. ${narrationText}`);
    }
    return () => {
      stop();
    };
  }, [chapterIndex, chapter.title, narrationText, isMuted, isSupported, speak, stop]);

  const handleChoose = (choice) => {
    const prevBounty = runningBounty;
    let nextBounty = prevBounty + (choice.bountyDelta || 0);
    if (choice.bountyMultiplier) {
      nextBounty = Math.round(nextBounty * choice.bountyMultiplier);
    }
    const totalIncrease = nextBounty - prevBounty;

    setRunningBounty(nextBounty);
    setSelectedChoices((prev) => [...prev, choice]);
    setCurrentOutcome({
      choice,
      increase: totalIncrease,
      text: interpolateText(choice.outcome, pirateName),
    });

    if (!isMuted && isSupported) {
      speak(interpolateText(choice.outcome, pirateName));
    }
  };

  const handleAdvance = () => {
    stop();
    if (isLastChapter) {
      onFinishStory(selectedChoices);
      return;
    }
    setCurrentOutcome(null);
    setChapterIndex((prev) => prev + 1);
  };

  return (
    <section className={styles.mangaSpread}>
      {/* B&W Manga Chapter HUD */}
      <div className={styles.mangaHud}>
        <div className={styles.hudLeft}>
          <span className={styles.inkTag}>
            {story.title.toUpperCase()} • CH. 0{chapter.chapterNumber} / 0
            {story.chapters.length}
          </span>
          <h2 className={styles.hudTitle}>{chapter.title}</h2>
        </div>

        <div className={styles.hudRight}>
          {isSupported && (
            <div className={styles.narratorControls}>
              <button
                type="button"
                onClick={() =>
                  isSpeaking
                    ? stop()
                    : speak(
                        currentOutcome
                          ? currentOutcome.text
                          : `${chapter.title}. ${narrationText}`
                      )
                }
                className={`${styles.voiceBtn} ${
                  isSpeaking ? styles.voiceBtnActive : ""
                }`}
              >
                {isSpeaking ? "⏹ STOP VOICE" : "🔊 NARRATE"}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className={styles.voiceBtn}
              >
                {isMuted ? "🔇 MUTED" : "🔈 VOICE ON"}
              </button>
            </div>
          )}

          <div className={styles.bountyTicker}>
            <span>MARINE BOUNTY</span>
            <strong>฿ {formatBounty(runningBounty)}</strong>
          </div>
        </div>
      </div>

      {/* Pure Black-and-White Shonen Manga Page */}
      <article className={styles.bwMangaPage}>
        {/* ROW 1: Top Splash Panel with B&W Manga Artwork, Giant SFX & Narrator Box */}
        <div className={`${styles.bwSplashPanel} speed-lines`}>
          {story.coverImage && (
            <img
              src={story.coverImage}
              alt=""
              aria-hidden="true"
              className={styles.bwSplashArt}
            />
          )}
          <div className={styles.bwSplashVeil} aria-hidden="true" />

          <div className={styles.bwSplashTopRow}>
            <span className={styles.bwLocationTag}>{chapter.location}</span>
            <span className={styles.bwKatakanaSfx}>{katakanaSfx}</span>
          </div>

          <div className={styles.bwGiantSfx} aria-hidden="true">
            {chapter.sfx}
          </div>

          <div className={styles.bwNarratorBox}>{narrationText}</div>
        </div>

        {/* ROW 2: Asymmetric 2-Panel Reaction Strip */}
        <div className={styles.bwMidStrip}>
          <div className={`${styles.bwWitnessPanel} halftone-overlay`}>
            <div className={styles.bwOvalBubble}>
              <p>{witnessLine}</p>
            </div>
            <div className={styles.bwMiniBubble}>...!!</div>
          </div>

          <div className={styles.bwTensionPanel}>
            <span className={styles.bwTensionLabel}>MARINE ALERT</span>
            <strong className={styles.bwTensionSfx}>{katakanaSfx}</strong>
            <span className={styles.bwTensionSub}>
              TARGET: {pirateName.toUpperCase()}
            </span>
          </div>
        </div>

        {/* ROW 3: Dramatic Hero Close-Up Panel with Vertical Speech Bubbles */}
        <div className={styles.bwHeroPanel}>
          <div className={`${styles.bwDialogueCol} halftone-overlay`}>
            <div className={styles.bwBgSfx} aria-hidden="true">
              DON!!
            </div>
            <div className={styles.bwBubblesStack}>
              {dialogueBubbles.map((line, i) => (
                <div
                  key={i}
                  className={`${styles.bwHeroBubble} ${
                    i === 1 ? styles.bwHeroBubbleOffset : ""
                  }`}
                >
                  {i === 0 && (
                    <span className={styles.bwSpeakerTag}>{pirateName}</span>
                  )}
                  <p>{line.toUpperCase()}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.bwPortraitCol}>
            <img
              src={croppedPhoto}
              alt={pirateName}
              className={styles.bwPortraitImg}
            />
            <div className={styles.bwPortraitHalftone} aria-hidden="true" />
            <div className={styles.bwPortraitSpeedlines} aria-hidden="true" />
          </div>
        </div>

        {/* ROW 4: Interactive Manga Decision Strip / Consequence Panel */}
        {!currentOutcome ? (
          <div className={styles.bwChoicesWrap}>
            <div className={styles.bwChoicesHeader}>
              <span>NEXT MOVE || {pirateName.toUpperCase()}</span>
              <span className={styles.bwChoicesHint}>
                YOUR CHOICE SETS YOUR BOUNTY
              </span>
            </div>
            <div className={styles.bwChoicesGrid}>
              {chapter.choices.map((choice, idx) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoose(choice)}
                  className={styles.bwChoiceCard}
                >
                  <div className={styles.bwChoiceMeta}>
                    <span className={styles.bwChoiceIndex}>0{idx + 1}</span>
                    <span className={styles.bwChoiceTag}>{choice.tag}</span>
                  </div>
                  <span className={styles.bwChoiceLabel}>{choice.label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={`${styles.bwOutcomePanel} speed-lines`}>
            <div className={styles.bwOutcomeTop}>
              <span className={styles.bwOutcomeStamp}>
                {currentOutcome.choice.tag} • MARINE REPORT
              </span>
              <span className={styles.bwBountyBump}>
                + ฿ {formatBounty(currentOutcome.increase)}
              </span>
            </div>
            <p className={styles.bwOutcomeText}>{currentOutcome.text}</p>
            <div className={styles.actionRow}>
              <button
                type="button"
                onClick={handleAdvance}
                className={styles.inkPrimaryButton}
              >
                {isLastChapter
                  ? "REVEAL MY WANTED POSTER →"
                  : `TURN PAGE || CH. 0${chapterIndex + 2} →`}
              </button>
            </div>
          </div>
        )}
      </article>

      <div className={styles.actionRow}>
        <button
          type="button"
          onClick={() => {
            stop();
            onBackToStories();
          }}
          className={styles.inkGhostBtn}
        >
          ← PICK A DIFFERENT VOLUME
        </button>
      </div>
    </section>
  );
}
