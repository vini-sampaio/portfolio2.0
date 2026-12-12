import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import '@/styles/tokens.css';
import '@/styles/typography.css';
import '@/styles/globals.css';
import { Footer } from '@/components/Footer';
import { Loading, loadingScript } from '@/components/Loading';
import { homeScrollScript } from '@/sections/home/HomeSkills/homeScroll';
import { Menu } from '@/components/Menu';
import { PageTransition } from '@/components/PageTransition';
import { site } from '@/content/site';
import { MotionProvider } from '@/motion/MotionProvider';
import { monaSans } from './fonts';

// without JavaScript nothing would ever finish loading: no loading screen
const noScriptStyle = '[data-loading]{display:none!important}';

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={monaSans.variable} suppressHydrationWarning>
      <head>
        {/* hides the loading screen before the first paint when this session already loaded the site */}
        <script dangerouslySetInnerHTML={{ __html: loadingScript }} />
        <script dangerouslySetInnerHTML={{ __html: homeScrollScript }} />
        <noscript>
          <style>{noScriptStyle}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          {site.skipLink}
        </a>
        <MotionProvider>
          <Menu />
          {children}
          <Footer />
          <PageTransition />
          <Loading />
        </MotionProvider>
      </body>
    </html>
  );
}
