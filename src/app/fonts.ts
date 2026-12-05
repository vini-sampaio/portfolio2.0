import { Mona_Sans } from 'next/font/google';

/**
 * Mona Sans variable font, self-hosted by next/font at build time.
 * Weight 200 to 900 and width 75 to 125 (the hero proximity effect animates both). Italic for Caption.
 */
export const monaSans = Mona_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-mona-sans',
});
