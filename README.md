# For you, always

A four-chapter romantic experience built with React, TypeScript, Vite, Framer Motion, and Lucide.

## Your photos

The four uploaded portraits are already in `public/images/photo1.jpg` through `photo4.jpg`.
Edit `src/config/images.ts` to replace or add photographs. Each entry has a source, handwritten note, and compliment; the gallery automatically renders every entry. The fifth card intentionally revisits the first portrait. To use a fifth photograph, add `public/images/photo5.jpg` and change the fifth entry’s source to `/images/photo5.jpg`. Images use `object-fit: contain`, preserving the complete photograph.

## Your soundtrack

Your uploaded MP3 is already installed as `public/audio/romantic-song.mp3`. Replace that file to change the song, or change its path and starting volume in `src/config/audio.ts`.

One persistent audio element lives outside all chapters. Autoplay is attempted on entry, and blocked playback is retried on the first tap/click or keypress. Browsers control whether audible autoplay is allowed. Pause/resume and mute controls are at the bottom right. Navigation never remounts or resets the audio.

## Animated characters

The site ships with self-contained shaded SVG teddy/panda characters, including animated waving, bouncing, blinking, head tilts, a beating heart, and a faster celebration dance. No remote animation downloads are required.

For your own Lottie animation, add a JSON file under `public/animations/` and set `teddy` or `panda` in `src/config/characters.ts` to its public path, for example `/animations/teddy.json`. The included Lottie renderer loads it automatically; if loading fails, the animated SVG remains visible. Reduced-motion preferences disable built-in animation.

## Development

- `pnpm build` — production bundle
- `pnpm format` — repository formatter

Figma Make runs the development preview automatically. A production build can be deployed as a static Vite website. Include the contents of `public/` with the deployment.
