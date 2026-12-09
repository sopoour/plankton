import gsap from 'gsap';
import { create } from 'zustand';

type TimelineStore = {
  mainTimeline: gsap.core.Timeline | null;
  setMainTimeline: (tl: gsap.core.Timeline | null) => void;
};

export const useHomeTimelineStore = create<TimelineStore>((set) => ({
  mainTimeline: null,
  setMainTimeline: (tl) => set({ mainTimeline: tl }),
}));