import React, { FC, ReactNode } from 'react';
import styled from 'styled-components';
import Header from './Header';
import Footer from './Footer';
import Sidebar from '../Sidebar';
import Navigation from './Navigation';
import Image from 'next/image';
import Logo from '@app/assets/logo.png';
import useSidebar from '@app/hooks/useSidebar';
import LinkContainer from '../LinkContainer';

const Root = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainLayout = styled.main`
  flex: 1;
  width: 100%;
  margin: 0 auto;
`;

const NavigationMobile = styled(Navigation)`
  padding: 32px 0;
  align-items: flex-start;
`;

const LinkContainerMobile = styled(LinkContainer)`
  padding: 32px 0;
  justify-content: flex-start;
`;

type Props = {
  children: ReactNode;
};

const Layout: FC<Props> = ({ children }) => {
  const { close } = useSidebar((state) => state);
  return (
    <Root>
      <Sidebar>
        <Image
          src={Logo.src}
          width={Logo.width / 9}
          height={Logo.height / 9}
          sizes="(max-width: 768px) 100vw"
          alt="Logo Mobile in Sidebar"
        />
        <NavigationMobile onClick={close} />
        <LinkContainerMobile />
      </Sidebar>
      <Header />
      <MainLayout>{children}</MainLayout>
      <Footer />
    </Root>
  );
};

export default Layout;
