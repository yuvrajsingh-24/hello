import { useEffect, useId, useState } from "react";
import { Lottie } from "lottie-react";
import { characterAnimations } from "../config/characters";

export default function Character({
  panda = false,
  celebration = false,
}: {
  panda?: boolean;
  celebration?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const [animation, setAnimation] = useState<object | null>(null);
  const path = panda ? characterAnimations.panda : characterAnimations.teddy;
  useEffect(() => {
    setAnimation(null);
    if (!path) return;
    const controller = new AbortController();
    fetch(path, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then(setAnimation)
      .catch(() => {});
    return () => controller.abort();
  }, [path]);
  if (animation)
    return (
      <div className="character custom-character">
        <Lottie src={animation} autoplay loop style={{ height: "100%" }} />
      </div>
    );
  const fur = panda ? "#fff3ed" : "#d6a37e";
  const shade = panda ? "#ac9baf" : "#926044";
  return (
    <svg
      className={`character ${celebration ? "celebrating" : ""}`}
      viewBox="0 0 500 490"
      role="img"
      aria-label={
        panda
          ? "A playful animated panda holding a pink heart"
          : "A soft animated teddy bear waving hello"
      }
    >
      <defs>
        <radialGradient id={`${id}fur`} cx="35%" cy="25%" r="80%">
          <stop stopColor={panda ? "#fffefa" : "#f3d4b4"} />
          <stop offset=".57" stopColor={fur} />
          <stop offset="1" stopColor={shade} />
        </radialGradient>
        <radialGradient id={`${id}cream`} cx="40%" cy="25%">
          <stop stopColor="#fff3df" />
          <stop offset="1" stopColor="#e0b798" />
        </radialGradient>
        <radialGradient id={`${id}dark`} cx="35%" cy="25%">
          <stop stopColor="#594050" />
          <stop offset="1" stopColor="#241722" />
        </radialGradient>
        <linearGradient id={`${id}heart`} x2=".7" y2="1">
          <stop stopColor="#ff91b6" />
          <stop offset=".5" stopColor="#ee4689" />
          <stop offset="1" stopColor="#aa164e" />
        </linearGradient>
        <filter id={`${id}shadow`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="15" stdDeviation="12" floodColor="#10040c" floodOpacity=".35" />
        </filter>
      </defs>
      <ellipse
        cx="250"
        cy="455"
        rx="134"
        ry="13"
        fill="#080308"
        opacity=".25"
        className="bear-shadow"
      />
      <g className="bear-body" filter={`url(#${id}shadow)`}>
        <ellipse cx="250" cy="330" rx="102" ry="107" fill={`url(#${id}fur)`} />
        <ellipse cx="250" cy="344" rx="68" ry="76" fill={`url(#${id}cream)`} />
        <g className="waving-arm">
          <ellipse
            cx="140"
            cy="294"
            rx="37"
            ry="68"
            transform="rotate(34 140 294)"
            fill={`url(#${id}${panda ? "dark" : "fur"})`}
          />
          <ellipse
            cx="121"
            cy="267"
            rx="21"
            ry="27"
            fill={panda ? "#9c8394" : "#eec6a5"}
            transform="rotate(34 121 267)"
          />
        </g>
        <ellipse
          cx="356"
          cy="313"
          rx="36"
          ry="64"
          transform="rotate(-28 356 313)"
          fill={`url(#${id}${panda ? "dark" : "fur"})`}
        />
        <ellipse
          cx="176"
          cy="419"
          rx="49"
          ry="40"
          transform="rotate(-16 176 419)"
          fill={`url(#${id}${panda ? "dark" : "fur"})`}
        />
        <ellipse
          cx="323"
          cy="419"
          rx="49"
          ry="40"
          transform="rotate(16 323 419)"
          fill={`url(#${id}${panda ? "dark" : "fur"})`}
        />
        {!panda && (
          <>
            <ellipse cx="173" cy="420" rx="30" ry="24" fill="#edc5a3" />
            <ellipse cx="326" cy="420" rx="30" ry="24" fill="#edc5a3" />
          </>
        )}
        <g className="bear-head">
          <circle cx="157" cy="119" r="49" fill={`url(#${id}${panda ? "dark" : "fur"})`} />
          <circle cx="343" cy="119" r="49" fill={`url(#${id}${panda ? "dark" : "fur"})`} />
          {!panda && (
            <>
              <circle cx="157" cy="120" r="29" fill="#b97e63" />
              <circle cx="343" cy="120" r="29" fill="#b97e63" />
            </>
          )}
          <ellipse cx="250" cy="194" rx="124" ry="110" fill={`url(#${id}fur)`} />
          {panda && (
            <>
              <ellipse
                cx="202"
                cy="187"
                rx="28"
                ry="35"
                transform="rotate(24 202 187)"
                fill={`url(#${id}dark)`}
              />
              <ellipse
                cx="298"
                cy="187"
                rx="28"
                ry="35"
                transform="rotate(-24 298 187)"
                fill={`url(#${id}dark)`}
              />
            </>
          )}
          <ellipse cx="250" cy="237" rx="58" ry="43" fill={`url(#${id}cream)`} />
          <g className="bear-eyes">
            <ellipse cx="202" cy="191" rx="10" ry="13" fill="#251925" />
            <ellipse cx="298" cy="191" rx="10" ry="13" fill="#251925" />
            <circle cx="205" cy="187" r="3.5" fill="white" />
            <circle cx="301" cy="187" r="3.5" fill="white" />
          </g>
          <ellipse cx="167" cy="225" rx="19" ry="10" fill="#e68b96" opacity=".65" />
          <ellipse cx="333" cy="225" rx="19" ry="10" fill="#e68b96" opacity=".65" />
          <path d="M233 224 Q250 212 267 224 Q265 240 250 243 Q235 239 233 224" fill="#4e3033" />
          <path
            d="M250 242v10m0 0q-12 13-23 0m23 0q12 13 23 0"
            stroke="#6c3e3e"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M204 115q27-13 53-10"
            stroke="#fff7e6"
            strokeWidth="5"
            opacity=".25"
            fill="none"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M250 306C211 267 178 303 196 332L250 381L304 332C322 303 289 267 250 306"
          fill={`url(#${id}heart)`}
          className="bear-heart"
        />
        <path
          d="M210 308q12-12 25 0"
          stroke="#ffc2d5"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          opacity=".6"
        />
      </g>
    </svg>
  );
}
