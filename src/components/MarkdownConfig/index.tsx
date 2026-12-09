import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import { FC } from 'react';
import styled, { css } from 'styled-components';
import { header, text } from '@app/styles/fonts/fonts';

const breakWords = css`
  white-space: pre-wrap;
  overflow-wrap: break-word;
  hyphens: auto;
`;

const MarkdownSettings = styled.div`
  color: ${({ theme }) => theme.colors.fg.default};

  li {
    line-height: 2;
  }

  img {
    width: 100%;
  }

  a {
    color: ${({ theme }) => theme.colors.accent.green};
    text-decoration: none;

    &:hover {
      text-decoration: underline !important;
    }
  }

  p {
    font-size: 16px;
    ${breakWords};
    text-align: justify;

    ${({ theme }) => theme.media('sm')`
        font-size: 20px;
    `}
  }

  h1 {
    font-size: 36px;
    font-family: ${header.style.fontFamily}, sans-serif;
    font-weight: 300;
    ${breakWords};

    ${({ theme }) => theme.media('sm')`
        font-size: 28px;
    `}
  }

  h3 {
    font-family: ${header.style.fontFamily};
    font-size: 32px;
    font-weight: 300;
    ${breakWords};

    ${({ theme }) => theme.media('sm')`
        font-size: 56px;
    `}
  }
`;

type Props = {
  content: string;
  className?: string;
};

const MarkdownConfig: FC<Props> = ({ content, className }) => {
  return (
    <MarkdownSettings className={className}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, rehypeRaw]}
        skipHtml={false}
      >
        {content}
      </Markdown>
    </MarkdownSettings>
  );
};

export default MarkdownConfig;
