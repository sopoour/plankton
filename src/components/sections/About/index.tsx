import { fetcher } from '@app/hooks/fetch/useFetch';
import ContentfulImage from '@app/lib/contentful-image';
import { Generell } from '@app/services/graphql/types';
import { FC } from 'react';
import styled from 'styled-components';
import useSWR from 'swr';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import MarkdownConfig from '@app/components/MarkdownConfig';
import { useMedia } from '@app/hooks/useMedia';
import { Breakpoints } from '@app/styles/media';
import SectionHeader from '@app/components/SectionHeader';
import AccordionGallery, {
  AccordionGalleryItem,
} from '@app/components/AccordionGallery/AccordionGallery';
import { AboutType } from '@app/types';
gsap.registerPlugin(ScrollTrigger);

const SectionContainer = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 100vw;
  position: relative;
  margin: 0 auto;
  gap: 10px;

  ${(props) => props.theme.media('sm')`
    height: 100vh;
    flex-direction: row;
  `}
`;

const AboutContainer = styled.div`
  height: 100vh;
  width: 100vw;
  position: relative;

  ${(props) => props.theme.media('sm')`
    position: absolute;
    display: flex;
    align-items: center;
  `}
`;

const AccordionGalleryContainer = styled.div`
  width: 100%;
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BackgroundImageWrapper = styled.span`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  z-index: 1;
  filter: brightness(0.6) blur(2px);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${(props) => props.theme.media('sm')`
    height: 100%;
    filter: brightness(1) blur();
    position: absolute;
  `}
`;

const ContentOverlay = styled.div`
  position: relative;
  z-index: 3;
  margin: 0 auto;
  max-width: 100%;
  padding: 24px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: unset;
  height: 100%;
  box-sizing: border-box;
  background-color: ${({ theme }) => theme.colors.bg.accentBlur};

  ${(props) => props.theme.media('sm')`
    padding: 40px 24px;
    max-width: 850px;
    height: max-content;
  `}
`;

const Markdown = styled(MarkdownConfig)`
  p {
    line-height: 1.75;
  }

  h2 {
    letter-spacing: -3%;
  }

  .marked {
    color: ${({ theme }) => theme.colors.accent.green};
  }
`;

const About: FC = () => {
  const { data, isLoading } = useSWR<AboutType | null>('/api/about', fetcher);
  const isDesktop = useMedia(Breakpoints.sm);

  const items = data?.teamCollection.items
    .sort((a, b) => (a?.order as number) - (b?.order as number))
    .map((i) => ({
      image: i.profilbild?.url,
      label: i.name,
      alt: i.name,
      description: i.beschreibung,
    }));

  console.log(data?.teamCollection.items);

  return (
    <SectionContainer id="about">
      <AboutContainer>
        <BackgroundImageWrapper>
          <ContentfulImage
            src={
              isDesktop
                ? data?.generell.aboutBild?.url || ''
                : data?.generell.aboutBildMobile?.url || ''
            }
            alt="Plankton Performance"
            fill
            style={{ objectPosition: 'center 3%' }}
            sizes="(max-width: 768px) 100vw"
            id="bgImg"
          />
        </BackgroundImageWrapper>
        <ContentOverlay id="textContainer">
          <SectionHeader>&#47;&#47; ABOUT_US</SectionHeader>
          <Markdown content={data?.generell.about as string} />
        </ContentOverlay>
      </AboutContainer>

      <AccordionGalleryContainer id="team">
        <AccordionGallery
          items={items as AccordionGalleryItem[]}
          defaultIndex={0}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#0b0b0c"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="sine.inOut"
          tilt={0}
          stagger={0.06}
          height={460}
          gap={10}
          radius={0}
          orientation="horizontal"
        />
      </AccordionGalleryContainer>
    </SectionContainer>
  );
};

export default About;
