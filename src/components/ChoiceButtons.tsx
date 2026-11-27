import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";
import { useState } from "react";

const introMessages = ["Nahi dekhoge? 🥺", "Dekhna hi padega! 😏", "Chupchaap YES kar do! ❤️"];
const proposalMessages = [
  "Pakka nahi karoge? 🥺",
  "Please maan jao na! ❤️",
  "Tumko karna hi padega! 😭😂",
];
export default function ChoiceButtons({
  onYes,
  proposal = false,
}: {
  onYes: () => void;
  proposal?: boolean;
}) {
  const [count, setCount] = useState(0);
  return (
    <div className="choices">
      <div className="choice-row">
        <motion.button
          whileHover={{ scale: 1.045 }}
          whileTap={{ scale: 0.96 }}
          className={`primary-button ${count === 3 ? "pulse" : ""}`}
          onClick={onYes}
        >
          YES <Heart size={17} fill="currentColor" />
          <ArrowUpRight size={17} />
        </motion.button>
        {count < 3 && (
          <motion.button
            whileHover={{ y: -3 }}
            className="secondary-button"
            onClick={() => setCount((c) => Math.min(c + 1, 3))}
          >
            NO <span>🙈</span>
          </motion.button>
        )}
      </div>
      <div className="choice-message" aria-live="polite">
        {count ? (
          (proposal ? proposalMessages : introMessages)[count - 1]
        ) : (
          <span>No pressure. Just a tiny, hopeful heart.</span>
        )}
      </div>
    </div>
  );
}
