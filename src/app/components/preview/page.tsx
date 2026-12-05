import type { Metadata } from 'next';
import { MenuSpacer } from '@/components/Menu';
import { styleguide } from '@/content/styleguide';
import { demos } from '@/styleguide/registry';

// Section components at full page width, for review and Figma comparison. Not linked from the menu, not indexed.
export const metadata: Metadata = {
  title: styleguide.preview.title,
  description: styleguide.preview.description,
  robots: { index: false, follow: false },
};

export default function SectionPreviewPage() {
  return (
    <main id="main">
      <MenuSpacer />
      <h1 className="visually-hidden">{styleguide.preview.title}</h1>
      {demos
        .filter((demo) => demo.section)
        .map(({ id, Demo }) => (
          <div key={id} id={`component-${id}`}>
            <Demo preview />
          </div>
        ))}
    </main>
  );
}
