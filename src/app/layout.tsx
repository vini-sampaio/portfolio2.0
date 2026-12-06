import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import '@/styles/tokens.css';
import '@/styles/typography.css';
import '@/styles/globals.css';
import { Footer } from '@/components/Footer';
import { Menu } from '@/components/Menu';
import { PageTransition } from '@/components/PageTransition';
import { site } from '@/content/site';
import { MotionProvider } from '@/motion/MotionProvider';
import { monaSans } from './fonts';

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={monaSans.variable}>
      <body>
        <a className="skip-link" href="#main">
          {site.skipLink}
        </a>
        <MotionProvider>
          <Menu />
          {children}
          <Footer />
          <PageTransition />
        </MotionProvider>
      </body>
    </html>
  );
}
