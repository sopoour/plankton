import { gsap } from 'gsap';

const TARGET_VOLUME = 1;
const FADE_DURATION = 1.5;

const applyMute = (muted: boolean, videoEl: HTMLVideoElement | null) => {
  if (!videoEl) return;

  gsap.killTweensOf(videoEl, 'volume');

  if (!muted) {
    // Unmute first, then fade volume up from 0
    videoEl.muted = false;
    videoEl.volume = 0;

    gsap.to(videoEl, {
      volume: TARGET_VOLUME,
      duration: FADE_DURATION,
      ease: 'power2.inOut',
      overwrite: true,
    });
  } else {
    // Fade volume down to 0, then set muted = true once done
    gsap.to(videoEl, {
      volume: 0,
      duration: FADE_DURATION,
      ease: 'power2.inOut',
      overwrite: true,
      onComplete: () => {
        videoEl.muted = true;
      },
    });
  }

  // Video-Helligkeit anpassen
  gsap.to(videoEl, {
    filter: muted ? 'brightness(0.5)' : 'brightness(1)',
    duration: FADE_DURATION,
    ease: 'power2.inOut',
  });

  // Intro-Text ein-/ausblenden
  gsap.to('#intro', {
    opacity: muted ? 1 : 0,
    pointerEvents: muted ? 'auto' : 'none',
    duration: FADE_DURATION,
    ease: 'power2.inOut',
  });
};

export default applyMute;