import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { BirthdayHero } from "./components/BirthdayHero";
import { BirthdayLetter } from "./components/BirthdayLetter";
import { FinalSurprise } from "./components/FinalSurprise";
import { MemoryGallery } from "./components/MemoryGallery";
import { MiniGame } from "./components/MiniGame";
import { MusicPlayer } from "./components/MusicPlayer";
import { OpeningInvitation } from "./components/OpeningInvitation";
import { birthdayContent } from "./data/birthdayContent";

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [audioInitialized, setAudioInitialized] = useState(false);
  const [openedKeepsakes, setOpenedKeepsakes] = useState<number[]>([]);
  const [isLetterRevealed, setIsLetterRevealed] = useState(false);

  const isSurpriseUnlocked =
    birthdayContent.miniGame.items.length > 0 &&
    openedKeepsakes.length === birthdayContent.miniGame.items.length;

  const handleOpenExperience = () => {
    setHasEntered(true);
    setAudioInitialized(true);
  };

  const handleToggleKeepsake = (index: number) => {
    setOpenedKeepsakes((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );
  };

  const handleResetGame = () => {
    setOpenedKeepsakes([]);
  };

  const handleReplay = () => {
    setOpenedKeepsakes([]);
    setIsLetterRevealed(false);
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!hasEntered) {
    return (
      <OpeningInvitation
        eyebrow={birthdayContent.invitation.eyebrow}
        title={birthdayContent.invitation.title}
        subtitle={birthdayContent.invitation.subtitle}
        ctaLabel={birthdayContent.invitation.ctaLabel}
        onOpen={handleOpenExperience}
      />
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <main>
        <BirthdayHero
          shortName={birthdayContent.shortName}
          recipientName={birthdayContent.recipientName}
          greeting={birthdayContent.birthdayGreeting}
          subtitle={birthdayContent.heroSubtitle}
          year={birthdayContent.footer.year}
          heroImage={birthdayContent.heroImage}
        />

        <MemoryGallery memories={birthdayContent.memories} />

        <BirthdayLetter
          title={birthdayContent.letter.title}
          revealLabel={birthdayContent.letter.revealLabel}
          paragraphs={birthdayContent.letter.paragraphs}
          signature={birthdayContent.letter.signature}
          isRevealed={isLetterRevealed}
          onReveal={() => setIsLetterRevealed(true)}
        />

        <MiniGame
          title={birthdayContent.miniGame.title}
          instruction={birthdayContent.miniGame.instruction}
          items={birthdayContent.miniGame.items}
          completionMessage={birthdayContent.miniGame.completionMessage}
          openedIndices={openedKeepsakes}
          onToggleItem={handleToggleKeepsake}
          onReset={handleResetGame}
        />

        <FinalSurprise
          isUnlocked={isSurpriseUnlocked}
          title={birthdayContent.finalSurprise.title}
          message={birthdayContent.finalSurprise.message}
          image={birthdayContent.finalSurprise.image}
          imageAlt={birthdayContent.finalSurprise.imageAlt}
          onReplay={handleReplay}
        />
      </main>

      <footer className="border-t border-line py-12 pb-24 sm:pb-20">
        <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-between gap-4 px-5 text-[13px] text-muted sm:flex-row sm:px-8 lg:px-12">
          <p>
            {birthdayContent.footer.closingLine} · {birthdayContent.footer.year}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <MusicPlayer
        src={birthdayContent.music.src}
        title={birthdayContent.music.title}
        shouldAutoInitialize={audioInitialized}
      />
    </div>
  );
}

export default App;

