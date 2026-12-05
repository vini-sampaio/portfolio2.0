import type { Metadata } from 'next';
import { styleguide } from '@/content/styleguide';
import { Styleguide } from '@/styleguide/Styleguide';

// Living style guide. Not linked from the menu and not indexed.
export const metadata: Metadata = {
  title: styleguide.meta.title,
  description: styleguide.meta.description,
  robots: { index: false, follow: false },
};

export default function ComponentsPage() {
  return <Styleguide />;
}
