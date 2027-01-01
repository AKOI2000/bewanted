"use client";

import { useState } from "react";
import { computeBountyProfile } from "@/app/data/stories";
import IdentityStep from "./IdentityStep";
import StorySelectStep from "./StorySelectStep";
import MangaStoryStep from "./MangaStoryStep";
import PosterStep from "./PosterStep";
import styles from "./BeWantedApp.module.css";

const STEPS = [
  { id: "identity", num: "01", label: "ROOKIE" },
  { id: "select", num: "02", label: "VOLUME" },
  { id: "manga", num: "03", label: "CHAPTERS" },
  { id: "poster", num: "04", label: "POSTER" },
];

export default function BeWantedApp() {
  const [step, setStep] = useState("identity");
  const [pirateName, setPirateName] = useState("");
  const [rawPhoto, setRawPhoto] = useState("");
  const [croppedPhoto, setCroppedPhoto] = useState("");
  const [selectedStory, setSelectedStory] = useState(null);
  const [bountyProfile, setBountyProfile] = useState(null);

  const currentStepIndex = STEPS.findIndex((s) => s.id === step);

  const handleIdentityContinue = ({
    pirateName: nextName,
    rawPhoto: nextRaw,
    croppedPhoto: nextCropped,
  }) => {
    setPirateName(nextName);
    setRawPhoto(nextRaw);
    setCroppedPhoto(nextCropped);
    setStep("select");
  };

  const handleSelectStory = (story) => {
    setSelectedStory(story);
    setBountyProfile(null);
    setStep("manga");
  };

  const handleFinishStory = (choices) => {
    if (!selectedStory) return;
    const profile = computeBountyProfile(selectedStory, choices);
    setBountyProfile(profile);
    setStep("poster");
  };

  const handleResetAll = () => {
    setPirateName("");
    setRawPhoto("");
    setCroppedPhoto("");
    setSelectedStory(null);
    setBountyProfile(null);
    setStep("identity");
  };

  return (
    <div className={styles.appShell}>
      <header className={styles.topBar}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>BEWANTED</span>
          <span className={styles.brandJp}>手配書メーカー</span>
          <span className={styles.brandTag}>NO DATA SAVED</span>
        </div>

        <nav className={styles.stepper} aria-label="Progress">
          {STEPS.map((item, idx) => {
            const isActive = idx === currentStepIndex;
            const isDone = idx < currentStepIndex;
            return (
              <span
                key={item.id}
                className={`${styles.stepPill} ${
                  isActive
                    ? styles.stepPillActive
                    : isDone
                      ? styles.stepPillDone
                      : ""
                }`}
              >
                <span className={styles.stepNum}>{item.num}</span>
                {item.label}
              </span>
            );
          })}
        </nav>
      </header>

      <main className={styles.mainContent}>
        {step === "identity" && (
          <IdentityStep
            initialName={pirateName}
            initialRawPhoto={rawPhoto}
            onContinue={handleIdentityContinue}
          />
        )}

        {step === "select" && (
          <StorySelectStep
            pirateName={pirateName}
            croppedPhoto={croppedPhoto}
            onBack={() => setStep("identity")}
            onSelectStory={handleSelectStory}
          />
        )}

        {step === "manga" && selectedStory && (
          <MangaStoryStep
            key={selectedStory.id}
            story={selectedStory}
            pirateName={pirateName}
            croppedPhoto={croppedPhoto}
            onBackToStories={() => setStep("select")}
            onFinishStory={handleFinishStory}
          />
        )}

        {step === "poster" && selectedStory && bountyProfile && (
          <PosterStep
            pirateName={pirateName}
            croppedPhoto={croppedPhoto}
            story={selectedStory}
            bountyProfile={bountyProfile}
            onPlayAnotherStory={() => setStep("select")}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      <footer className={styles.mangaFooter}>
        <div className={styles.mangaFooterTop}>
          <span>WEEKLY GRAND LINE ISSUE • 100% CLIENT-SIDE</span>
          <span>NOTHING IS STORED • REFRESH TO CLEAR</span>
        </div>
        <div className={styles.mangaFooterCreator}>
          <span>
            Built by <strong>Olayinka Ismail Alausa</strong> (Full-Stack Developer,
            Lagos)
          </span>
          <nav className={styles.creatorLinks} aria-label="Creator links">
            <a
              href="https://github.com/AKOI2000"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://x.com/codeAlausa"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            <a
              href="https://www.linkedin.com/in/codeAlausa"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/olayinkaalausa"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://make-a-site.alausayinka.workers.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Make-A-Site
            </a>
          </nav>
        </div>
        <p className={styles.mangaFooterDisclaimer}>
          Fan-made <strong>One Piece</strong> tribute, built by a fan just for
          fun. Not affiliated with or endorsed by Eiichiro Oda, Shueisha, or Toei
          Animation.
        </p>
      </footer>
    </div>
  );
}
