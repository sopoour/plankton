import { useHomeTimelineStore } from '@app/hooks/useHomeTimeLineStore';
import { subheader } from '@app/styles/fonts/fonts';
import { fastTransition, flexColumn, flexRow } from '@app/styles/mixins';
import gsap from 'gsap';
import ScrollToPlugin from 'gsap/dist/ScrollToPlugin';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { FC, useEffect, useState } from 'react';
import { styled } from 'styled-components';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

type NavTarget = 'about' | 'videos' | 'konzerte' | 'releases' | 'kontakt';

const NAV_ITEMS: { label: string; target: NavTarget }[] = [
  { label: 'Über uns', target: 'about' },
  { label: 'Videos', target: 'videos' },
  { label: 'Konzerte', target: 'konzerte' },
  { label: 'Releases', target: 'releases' },
  { label: 'Kontakt', target: 'kontakt' },
];

const NavigationWrapper = styled.nav`
  ${flexColumn};
  gap: 28px;

  ${({ theme }) => theme.media('sm')`
    ${flexRow};
    gap: 12px;
  `}
`;

const NavigationItem = styled.button<{ $active?: boolean }>`
  background: none;
  border: none;
  padding: 0;
  font-size: 14px;
  font-family: ${subheader.style.fontFamily};
  ${fastTransition};
  font-weight: 300;
  color: ${({ theme, $active }) => ($active ? theme.colors.accent.green : theme.colors.fg.default)};
  transform: ${({ $active }) => ($active ? 'scale(1.1)' : 'scale(1)')};
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.accent.green};
    transform: scale(1.1);
  }

  ${({ theme }) => theme.media('sm')`
    font-size: 14px;
  `}

  ${({ theme }) => theme.media('md')`
    font-size: 16px;
  `}
`;

export function scrollToSection(target: NavTarget, mainTimeline?: gsap.core.Timeline | null) {
  const st = mainTimeline?.scrollTrigger;

  if ((target === 'about' || target === 'videos') && st) {
    gsap.to(window, {
      scrollTo: st.labelToScroll(target),
      duration: 0.8,
      ease: 'power2.out',
    });
    return;
  }

  const el = document.getElementById(target);
  if (!el) return;

  gsap.to(window, {
    scrollTo: { y: el, offsetY: 120 },
    duration: 1.2,
    ease: 'power2.out',
  });
}

type Props = {
  className?: string;
  onClick?: () => void;
};

const Navigation: FC<Props> = ({ className, onClick }) => {
  const mainTimeline = useHomeTimelineStore((state) => state.mainTimeline);
  const [activeTarget, setActiveTarget] = useState<NavTarget | null>(null);

  useEffect(() => {
    const OFFSET = 160; // wie weit vor Label / Sektions-Oberkante der Active-State greift

    const getSectionTop = (id: NavTarget) => {
      const el = document.getElementById(id);
      if (!el) return Infinity;
      return el.getBoundingClientRect().top + window.scrollY;
    };

    const updateActive = () => {
      const y = window.scrollY + OFFSET;
      const st = mainTimeline?.scrollTrigger;

      const concertsY = getSectionTop('konzerte');
      const releasesY = getSectionTop('releases');
      const contactY = getSectionTop('kontakt');

      if (y >= contactY) {
        setActiveTarget('kontakt');
      } else if (y >= releasesY) {
        setActiveTarget('releases');
      } else if (y >= concertsY) {
        setActiveTarget('konzerte');
      } else if (
        st &&
        mainTimeline?.labels.videos !== undefined &&
        y >= st.labelToScroll('videos')
      ) {
        setActiveTarget('videos');
      } else if (st && mainTimeline?.labels.about !== undefined && y >= st.labelToScroll('about')) {
        setActiveTarget('about');
      } else {
        setActiveTarget(null);
      }
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [mainTimeline]);

  return (
    <NavigationWrapper className={className}>
      {NAV_ITEMS.map(({ label, target }) => (
        <NavigationItem
          key={target}
          type="button"
          $active={activeTarget === target}
          onClick={() => {
            scrollToSection(target, mainTimeline);
            onClick?.();
          }}
        >
          {label}
        </NavigationItem>
      ))}
    </NavigationWrapper>
  );
};

export default Navigation;
