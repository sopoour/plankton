import Section from '@app/components/layout/Section';
import LoadingSkeletonGeneral from '@app/components/LoadingSkeletonGeneral.tsx';
import MarkdownConfig from '@app/components/MarkdownConfig';
import { fetcher } from '@app/hooks/fetch/useFetch';
import { Generell } from '@app/services/graphql/types';
import { FC } from 'react';
import styled from 'styled-components';
import useSWR from 'swr';

const MarkdownConfigAdjust = styled(MarkdownConfig)`
  h1 {
    font-size: 32px;
  }
  h2 {
    font-size: 18px;
  }

  p {
    font-size: 14px;
  }

  ${({ theme }) => theme.media('sm')`
     h1 {
      font-size: 56px;
     }
      h2 {
        font-size: 20px;
      }

      p {
        font-size: 16px;
      }
    `}
`;

const Datenschutz: FC = () => {
  const { data: generalContentData, isLoading } = useSWR<Generell | null>(
    '/api/legalPages',
    fetcher,
    {},
  );

  if (isLoading) {
    return <LoadingSkeletonGeneral />;
  }

  return (
    <Section id="datenschutz">
      <MarkdownConfigAdjust content={generalContentData?.datenschutz as string} />
    </Section>
  );
};

export default Datenschutz;
