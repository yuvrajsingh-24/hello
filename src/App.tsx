import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Heart, MoveUpRight, Sparkles } from "lucide-react";
import Character from "./components/Character";
import ChoiceButtons from "./components/ChoiceButtons";
import MusicController from "./components/MusicController";
import PhotoGallery from "./components/PhotoGallery";
import { photos } from "./config/images";

const chapters = ["A little hello", "Beautiful you", "The question", "Our beginning"];

function Atmosphere({ celebration }: { celebration: boolean }) {
  return (
    <div className={`atmosphere ${celebration ? "party" : ""}`} aria-hidden="true">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      {Array.from({ length: 27 }, (_, i) => (
        <span
          key={i}
          className={`particle ${i % 4 === 0 ? "heart-particle" : ""}`}
          style={{
            left: `${(i * 37 + 7) % 100}%`,
            top: `${(i * 23 + 11) % 100}%`,
            animationDelay: `${-i * 0.7}s`,
            animationDuration: `${5 + (i % 5)}s`,
          }}
        >
          {i % 4 === 0 ? <Heart size={(i % 3) * 6 + 9} fill="currentColor" /> : "✦"}
        </span>
      ))}
      {celebration &&
        Array.from({ length: 36 }, (_, i) => (
          <Heart
            key={`c${i}`}
            className="confetti-heart"
            size={10 + (i % 4) * 5}
            fill="currentColor"
            style={{
              left: `${i * 2.9}%`,
              animationDelay: `${-(i % 9)}s`,
              animationDuration: `${6 + (i % 5)}s`,
              color: ["#ff8fab", "#e83e8c", "#f9d4aa"][i % 3],
            }}
          />
        ))}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const navigate = (next: number) => {
    setPage(next);
    setFurthest((f) => Math.max(f, next));
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  useEffect(() => {
    document.title = `${chapters[page]} · For you, always`;
  }, [page]);
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Atmosphere celebration={page === 3} />
        <header className="site-header">
          <button
            className="brand"
            onClick={() => navigate(0)}
            aria-label="Return to the beginning"
          >
            <span className="brand-icon">
              <Heart size={20} />
            </span>
            for you<span className="brand-comma">,</span>
            <span className="brand-always"> always.</span>
          </button>
          <nav className="top-nav" aria-label="Our story">
            {chapters.map((chapter, i) => (
              <button
                key={chapter}
                disabled={i > furthest}
                onClick={() => navigate(i)}
                className={page === i ? "active" : ""}
                aria-current={page === i ? "step" : undefined}
              >
                <span>0{i + 1}</span>
                {chapter}
              </button>
            ))}
          </nav>
          <div className="header-note">
            <span /> A LITTLE SOMETHING, JUST FOR YOU
          </div>
        </header>
        <main id="main-content">
          <motion.div key={page} className="page-transition" initial={false}>
            {page === 0 && (
              <section className="intro-page">
                <div className="intro-copy">
                  <span className="eyebrow">
                    <span /> A SMALL SURPRISE. A VERY BIG FEELING.
                  </span>
                  <h1>
                    Some things
                    <br />
                    are better
                    <br />
                    <em>with you.</em>
                    <span className="title-star">✧</span>
                  </h1>
                  <p>
                    I made a little corner of the universe for you.
                    <br className="desktop-break" /> There’s someone I’d really love you to meet...
                  </p>
                  <div className="tiny-love-note">
                    <span className="little-line" />
                    <Heart size={13} /> A FEW CLICKS. A WHOLE LOT OF LOVE.
                  </div>
                  <div className="photo-preview">
                    <div className="mini-photos">
                      {photos.slice(0, 3).map((p, i) => (
                        <img
                          key={p.src}
                          src={p.src}
                          alt=""
                          style={{ transform: `rotate(${(i - 1) * 9}deg)` }}
                        />
                      ))}
                    </div>
                    <div>
                      A familiar face.
                      <br />
                      <span>A very special place in my heart.</span>
                    </div>
                    <MoveUpRight size={20} />
                  </div>
                </div>
                <div className="character-scene">
                  <div className="scene-orbit orbit-one" />
                  <div className="scene-orbit orbit-two" />
                  <span className="handwritten scene-note">
                    psst… this is for you{" "}
                    <svg width="69" height="48" viewBox="0 0 69 48">
                      <path
                        d="M4 2q0 38 56 31m-12-8 14 8-10 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                      />
                    </svg>
                  </span>
                  <span className="scene-heart heart-one">
                    <Heart fill="currentColor" />
                  </span>
                  <span className="scene-heart heart-two">
                    <Heart fill="currentColor" size={16} />
                  </span>
                  <Sparkles className="scene-sparkle" size={29} />
                  <Character />
                  <div className="message-board">
                    <div className="board-pin pin-left" />
                    <div className="board-pin pin-right" />
                    <span className="board-kicker">I HAVE A LITTLE QUESTION...</span>
                    <h2>
                      Kya aap duniya ki sabse
                      <br className="desktop-break" /> khoobsurat lady ko
                      <br className="desktop-break" /> dekhna chahte ho? <span>❤️</span>
                    </h2>
                    <span className="board-scribble">hint: she’s closer than you think</span>
                  </div>
                  <ChoiceButtons onYes={() => navigate(1)} />
                </div>
              </section>
            )}
            {page === 1 && <PhotoGallery onNext={() => navigate(2)} />}
            {page === 2 && (
              <section className="proposal-page">
                <span className="eyebrow">
                  <span /> CHAPTER THREE · STRAIGHT FROM THE HEART
                </span>
                <div className="proposal-layout">
                  <div className="proposal-character">
                    <div className="scene-orbit" />
                    <Character panda />
                    <span className="handwritten">a little nervous, a lot in love.</span>
                  </div>
                  <div className="proposal-copy">
                    <span className="handwritten">Okay, deep breath...</span>
                    <h1>
                      Toh ek baat
                      <br />
                      <em>poochni thi... ❤️</em>
                    </h1>
                    <div className="proposal-question">
                      <Heart size={19} />
                      <h2>
                        Would you like to go
                        <br />
                        on a date with me? 🥺
                      </h2>
                      <p>You, me, and a memory we’ll never forget.</p>
                    </div>
                    <div className="proposal-dialogue">
                      <div className="board-pin pin-left" />
                      <div className="board-pin pin-right" />
                      <span className="board-kicker">
                        <Sparkles size={11} /> A LITTLE NOTE FROM MY HEART
                      </span>
                      <p>
                        Every moment with you feels like my favourite daydream — your smile, your
                        eyes, and the warmth you bring into my world. So here I am, heart in my
                        hands, hoping you’ll make me the luckiest person today.
                      </p>
                      <span className="board-scribble">pretty please? 🥺✨</span>
                    </div>
                    <ChoiceButtons proposal onYes={() => navigate(3)} />
                  </div>
                </div>
              </section>
            )}
            {page === 3 && (
              <section className="celebration-page">
                <span className="eyebrow">
                  <span /> CHAPTER FOUR · THE START OF SOMETHING BEAUTIFUL
                </span>
                <div className="celebration-badge">
                  <Check size={13} /> ONE LITTLE YES. INFINITE POSSIBILITIES.
                </div>
                <h1>YAYYYYY!!! ❤️🥹</h1>
                <h2>
                  Ab toh date <em>pakki!</em> 🫶
                </h2>
                <div className="celebration-character">
                  <Character panda celebration />
                  <span className="celebration-heart">
                    <Heart fill="currentColor" size={40} />
                  </span>
                </div>
                <h3>Thank you for making me the happiest person! ❤️</h3>
                <p className="future-message">
                  “I don't know what the future holds, but I'd really love to make some beautiful
                  memories with you. ❤️”
                </p>
                <span className="handwritten">Here’s to our beautiful beginning.</span>
                <button className="replay-button" onClick={() => navigate(0)}>
                  Relive our little story <ArrowUpRight size={15} />
                </button>
              </section>
            )}
          </motion.div>
        </main>
        <footer className="site-footer">
          <div className="footer-made">
            <Heart size={12} /> MADE WITH A LITTLE COURAGE & A LOT OF LOVE
          </div>
          <div className="chapter-progress">
            {page > 0 && (
              <button onClick={() => navigate(page - 1)} aria-label="Previous chapter">
                <ArrowLeft size={14} />
              </button>
            )}
            {chapters.map((c, i) => (
              <span key={c} className={i === page ? "current" : i < page ? "complete" : ""} />
            ))}
            <small>
              0{page + 1} <span>/ 04</span>
            </small>
          </div>
        </footer>
        <MusicController />
      </div>
    </MotionConfig>
  );
}
