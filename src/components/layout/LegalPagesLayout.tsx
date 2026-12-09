import { FC } from 'react';
import styled from 'styled-components';
import MarkdownConfig from '../MarkdownConfig';
import Section from './Section';
import { fetcher } from '@app/hooks/fetch/useFetch';
import useSWR from 'swr';
import { Generell } from '@app/services/graphql/types';
import LoadingSkeletonGeneral from '../LoadingSkeletonGeneral.tsx';

const MarkdownConfigAdjust = styled(MarkdownConfig)`
  margin-top: 64px;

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

type Props = {
  id: 'impressum' | 'datenschutz';
};

const LegalPagesLayout: FC<Props> = ({ id }) => {
  const { data: generalContentData, isLoading } = useSWR<Generell | null>(
    '/api/legalPages',
    fetcher,
    {},
  );

  if (isLoading) {
    return <LoadingSkeletonGeneral />;
  }
  return (
    <Section id={id}>
      <MarkdownConfigAdjust content={generalContentData?.[id] ?? ''} />
    </Section>
  );
};

export default LegalPagesLayout;
