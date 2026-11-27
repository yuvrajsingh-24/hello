import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const introPopupMessages = [
  "You can't say No! 😂❤️",
  "Chupchaap YES kar do! 💗",
  "Nice try! But NO is not an option! 😜",
  "Nahi dekhoge? Dekhna toh padega! 🥺✨",
  "Don't even think about saying No! 😏💖",
];

const proposalPopupMessages = [
  "You can't say No! 😂❤️",
  "Chupchaap YES kar do! 💗",
  "Nice try! But NO is not an option! 😜",
  "You have to say Yes. Don't even think about it! 😏❤️",
  "Pakka nahi karoge? Please maan jao na! 🥺✨",
  "Catch that NO button if you can — spoiler: you can't! 🏃‍♂️😂",
  "Bas bhi karo, YES button right there wait kar raha hai! 👉💖",
];

const noLabels = ["NO 🙈", "NOPE 😜", "NICE TRY 🏃", "CAN'T CATCH ME 😂", "STILL TRYING? 🤭"];

type EscapedPos = {
  x: number;
  y: number;
  startX: number;
  startY: number;
  rotate: number;
};

type PopupState = {
  id: number;
  message: string;
};

function rectsOverlap(
  a: { left: number; top: number; right: number; bottom: number },
  b: { left: number; top: number; right: number; bottom: number },
  buffer = 20,
) {
  return !(
    a.right + buffer < b.left ||
    a.left - buffer > b.right ||
    a.bottom + buffer < b.top ||
    a.top - buffer > b.bottom
  );
}

export default function ChoiceButtons({
  onYes,
  proposal = false,
}: {
  onYes: () => void;
  proposal?: boolean;
}) {
  const [count, setCount] = useState(0);
  const [pos, setPos] = useState<EscapedPos | null>(null);
  const [popup, setPopup] = useState<PopupState | null>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const lastEscapeAt = useRef(0);

  const pickNextPosition = useCallback((currentX: number, currentY: number, btnW: number, btnH: number) => {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const pad = vw < 700 ? 16 : 24;
    const bottomPad = vw < 700 ? 78 : 88; // keep clear of floating music player
    const safeW = Math.max(btnW, 195); // reserve room for longer playful labels

    const minX = pad;
    const maxX = Math.max(pad, vw - safeW - pad);
    const minY = pad;
    const maxY = Math.max(pad, vh - btnH - bottomPad);

    const yesRect = yesRef.current?.getBoundingClientRect();
    const minJump = Math.min(150, Math.max(vw, vh) * 0.22);

    let bestX = minX;
    let bestY = minY;
    let bestDist = -1;

    for (let attempt = 0; attempt < 30; attempt++) {
      const candidateX = minX + Math.random() * Math.max(1, maxX - minX);
      const candidateY = minY + Math.random() * Math.max(1, maxY - minY);

      if (
        yesRect &&
        rectsOverlap(
          { left: candidateX, top: candidateY, right: candidateX + safeW, bottom: candidateY + btnH },
          yesRect,
          24,
        )
      ) {
        continue;
      }

      const dist = Math.hypot(candidateX - currentX, candidateY - currentY);
      if (dist >= minJump) {
        bestX = candidateX;
        bestY = candidateY;
        bestDist = dist;
        break;
      }
      if (dist > bestDist) {
        bestX = candidateX;
        bestY = candidateY;
        bestDist = dist;
      }
    }

    return {
      x: Math.round(Math.min(Math.max(bestX, minX), maxX)),
      y: Math.round(Math.min(Math.max(bestY, minY), maxY)),
      rotate: Math.round((Math.random() - 0.5) * 20),
    };
  }, []);

  const escapeNo = useCallback(() => {
    const now = Date.now();
    if (now - lastEscapeAt.current < 180) return;
    lastEscapeAt.current = now;

    const rect = noRef.current?.getBoundingClientRect();
    const btnW = rect?.width || 124;
    const btnH = rect?.height || 47;
    const currentX = pos ? pos.x : (rect?.left ?? window.innerWidth / 2);
    const currentY = pos ? pos.y : (rect?.top ?? window.innerHeight / 2);

    const next = pickNextPosition(currentX, currentY, btnW, btnH);
    const nextCount = count + 1;
    const messages = proposal ? proposalPopupMessages : introPopupMessages;
    const message = messages[(nextCount - 1) % messages.length];

    setPos((prev) => ({
      x: next.x,
      y: next.y,
      startX: prev ? prev.startX : currentX,
      startY: prev ? prev.startY : currentY,
      rotate: next.rotate,
    }));
    setCount(nextCount);
    setPopup({ id: nextCount, message });
  }, [count, pickNextPosition, pos, proposal]);

  // Auto-dismiss the popup after 2.4s so the user can try again or click YES.
  useEffect(() => {
    if (!popup) return;
    const timer = window.setTimeout(() => {
      setPopup(null);
    }, 2400);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopup(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [popup]);

  // Keep the escaped No button inside the visible viewport if the screen resizes/rotates.
  useEffect(() => {
    if (!pos) return;
    const onResize = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = document.documentElement.clientHeight || window.innerHeight;
      const rect = noRef.current?.getBoundingClientRect();
      const btnW = rect?.width || 124;
      const btnH = rect?.height || 47;
      const pad = vw < 700 ? 16 : 24;
      const bottomPad = vw < 700 ? 78 : 88;
      setPos((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          x: Math.min(Math.max(prev.x, pad), Math.max(pad, vw - btnW - pad)),
          y: Math.min(Math.max(prev.y, pad), Math.max(pad, vh - btnH - bottomPad)),
        };
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos !== null]);

  const noLabel = noLabels[Math.min(count, noLabels.length - 1)];

  const escapedButton =
    pos !== null &&
    createPortal(
      <motion.button
        ref={noRef}
        type="button"
        className="secondary-button escaping-no-button"
        initial={{ x: pos.startX, y: pos.startY, rotate: 0, scale: 1 }}
        animate={{ x: pos.x, y: pos.y, rotate: pos.rotate, scale: [1, 1.08, 1] }}
        transition={{
          type: "spring",
          stiffness: 380,
          damping: 22,
          mass: 0.75,
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse" && !popup) escapeNo();
        }}
        onClick={(e) => {
          e.preventDefault();
          escapeNo();
        }}
        aria-label="No (escaping button)"
      >
        {noLabel}
      </motion.button>,
      document.body,
    );

  const popupModal = createPortal(
    <AnimatePresence>
      {popup && (
        <motion.div
          key="no-popup-backdrop"
          className="no-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setPopup(null)}
          role="dialog"
          aria-modal="true"
          aria-live="assertive"
          aria-label="Playful message"
        >
          <motion.div
            key={popup.id}
            className="no-popup-card"
            initial={{ opacity: 0, scale: 0.76, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: -10 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="no-popup-hearts" aria-hidden="true">
              <Sparkles className="no-popup-sparkle sparkle-left" size={16} />
              <span className="no-popup-heart-badge">
                <Heart size={26} fill="currentColor" />
              </span>
              <Sparkles className="no-popup-sparkle sparkle-right" size={16} />
            </div>
            <p className="no-popup-title">{popup.message}</p>
            <span className="no-popup-subtitle">
              Hint: only the YES button actually works ❤️
            </span>
            <div className="no-popup-timer" aria-hidden="true">
              <motion.span
                key={`bar-${popup.id}`}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 2.4, ease: "linear" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );

  return (
    <div className="choices">
      <div className="choice-row">
        <motion.button
          ref={yesRef}
          type="button"
          whileHover={{ scale: 1.045 }}
          whileTap={{ scale: 0.96 }}
          className={`primary-button ${count >= 2 ? "pulse" : ""}`}
          onClick={onYes}
        >
          YES <Heart size={17} fill="currentColor" />
          <ArrowUpRight size={17} />
        </motion.button>
        {pos === null ? (
          <motion.button
            ref={noRef}
            type="button"
            whileHover={{ y: -3 }}
            className="secondary-button"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !popup) escapeNo();
            }}
            onClick={(e) => {
              e.preventDefault();
              escapeNo();
            }}
          >
            NO <span>🙈</span>
          </motion.button>
        ) : (
          <span className="secondary-button choice-ghost" aria-hidden="true">
            NO <span>🙈</span>
          </span>
        )}
      </div>
      {escapedButton}
      {popupModal}
    </div>
  );
}
