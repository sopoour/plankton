import React from 'react';
import { css, styled } from 'styled-components';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { flexColumn, mobileOnly } from '@app/styles/mixins';
import useSidebar from '@app/hooks/useSidebar';
import Logo from '@app/assets/logo.png';
import Image from 'next/image';
import LinkContainer from '@app/components/LinkContainer';
import { useRouter } from 'next/router';
import { useMedia } from '@app/hooks/useMedia';
import { Breakpoints } from '@app/styles/media';
import { animateScroll } from 'react-scroll';
import Navigation from '../Navigation';

gsap.registerPlugin(ScrollTrigger);

export const HEADER_HEIGHT = 140;
const HEADER_HEIGHT_MOBILE = 64;

const HeaderWrapper = styled.div<{ $isHome: boolean }>`
  display: flex;
  position: fixed;
  top: -1px;
  z-index: 5;
  min-height: ${HEADER_HEIGHT_MOBILE}px;
  padding: 8px 20px;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  transition: all 300ms ease-in-out;
  transform: none;
  background-color: ${({ theme }) => theme.colors.bg.defaultTrans};
  backdrop-filter: ${({ theme }) => theme.filters.backdrop};

  ${({ $isHome }) =>
    $isHome
      ? css`
          opacity: 0;
        `
      : css`
          opacity: 1 !important;
        `}

  ${({ theme }) => theme.media('md')`
    padding: 12px 24px;
    flex-direction: column;
    min-height: ${HEADER_HEIGHT}px;
  `}
`;

const Line = styled.span<{ $isActive: boolean }>`
  width: 18px;
  height: 2px;
  background-color: ${({ theme }) => theme.colors.fg.default};
  display: block;
  margin: 0 auto;
  -webkit-transition: all 0.3s ease-in-out;
  -o-transition: all 0.3s ease-in-out;
  transition: all 0.3s ease-in-out;

  ${({ $isActive }) =>
    $isActive &&
    css`
      &:nth-child(2) {
        opacity: 0;
      }

      &:nth-child(1) {
        -webkit-transform: translateY(6px) rotate(45deg);
        -ms-transform: translateY(6px) rotate(45deg);
        -o-transform: translateY(6px) rotate(45deg);
        transform: translateY(6px) rotate(45deg);
      }

      &:nth-child(3) {
        -webkit-transform: translateY(-4px) rotate(-45deg);
        -ms-transform: translateY(-4px) rotate(-45deg);
        -o-transform: translateY(-4px) rotate(-45deg);
        transform: translateY(-4px) rotate(-45deg);
      }
    `}
`;

const BurgerMenu = styled.button`
  padding: 8px;
  width: 35px;
  height: 35px;
  align-self: center;
  align-items: center;

  justify-content: center;
  ${flexColumn};
  gap: 3px;
  z-index: 100;

  ${({ theme }) => theme.media('md')`
    display: none;
  `}
`;

const LogoMobile = styled(Image)`
  ${mobileOnly};
  aspect-ratio: 16/9;
`;

const DesktopLinkContainer = styled(LinkContainer)`
  display: none;
  ${({ theme }) => theme.media('md')`
    display: flex;
  `}
`;

export const NavigationDesktop = styled(Navigation)`
  display: none !important;
  ${({ theme }) => theme.media('sm')`
    display: flex !important;
  `}
`;

const Header: React.FC = () => {
  const { open, setOpen } = useSidebar((state) => state);
  const router = useRouter();

  const isHome = router.pathname === '/';
  const isDesktop = useMedia(Breakpoints.sm);

  return (
    <HeaderWrapper aria-label="Header" id="header" $isHome={isHome}>
      <LogoMobile
        src={Logo.src}
        width={Logo.width / 9}
        height={Logo.height / 9}
        sizes="(max-width: 768px) 100vw"
        alt="Logo Mobile"
        onClick={() => {
          animateScroll.scrollTo(0, { smooth: true, duration: 800 });
          router.replace('/');
        }}
      />
      <NavigationDesktop />
      {!isHome && isDesktop && (
        <Image
          src={Logo.src}
          width={Logo.width / 4.5}
          height={Logo.height / 4.5}
          sizes="(max-width: 768px) 100vw"
          alt="Logo"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            animateScroll.scrollTo(0, { smooth: true, duration: 800 });
            gsap.set('#header', { opacity: 0 });
            router.replace('/');
          }}
        />
      )}
      <DesktopLinkContainer size="small" />
      <BurgerMenu onClick={setOpen} id="burger-menu">
        <Line $isActive={open} />
        <Line $isActive={open} />
        <Line $isActive={open} />
        <span className="sr-only">Menu</span>
      </BurgerMenu>
    </HeaderWrapper>
  );
};

export default Header;
