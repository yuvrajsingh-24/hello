import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, X } from "lucide-react";
import { photos } from "../config/images";

export default function PhotoGallery({ onNext }: { onNext: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  return (
    <section className="gallery-page">
      <div className="section-heading">
        <span className="eyebrow">
          <span /> CHAPTER TWO · MY FAVOURITE VIEW
        </span>
        <h1>
          Oh look. It’s <em>you.</em>
        </h1>
        <p>
          Some people make the world a little more beautiful.
          <br />
          You make mine a whole lot more.
        </p>
      </div>
      <div className="photo-collage">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.compliment}
            className={`polaroid polaroid-${i}`}
            initial={false}
            style={{ animationDelay: `${i * 0.13}s` }}
            onClick={() => setSelected(i)}
            aria-label={`Open photograph ${i + 1}: ${photo.compliment}`}
          >
            <span className="photo-tape" />
            {failed.includes(photo.src) ? (
              <div className="photo-fallback">
                <Heart size={42} />
                <span>A beautiful memory belongs here</span>
              </div>
            ) : (
              <img
                src={photo.src}
                alt={`A favourite portrait, ${i + 1}`}
                onError={() => setFailed((f) => [...f, photo.src])}
              />
            )}
            <span className="photo-note">{photo.note}</span>
            <span className="photo-compliment">{photo.compliment}</span>
          </motion.button>
        ))}
      </div>
      <p className="gallery-aside">
        five little reminders of why you’re so special <Heart size={13} />
      </p>
      <button className="primary-button" onClick={onNext}>
        One more little thing <ArrowUpRight size={18} />
        <span className="sr-only">NEXT</span>
      </button>
      {selected !== null && (
        <motion.div
          className="lightbox page-transition"
          role="dialog"
          aria-modal="true"
          aria-label={photos[selected].compliment}
          initial={false}
          onClick={() => setSelected(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelected(null);
          }}
        >
          <button
            autoFocus
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close photograph"
          >
            <X />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[selected].src} alt="A beautiful memory" />
            <figcaption>{photos[selected].compliment}</figcaption>
          </figure>
        </motion.div>
      )}
    </section>
  );
}
