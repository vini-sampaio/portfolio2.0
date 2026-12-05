import { MenuSpacer } from '@/components/Menu';
import { home } from '@/content/home';

// Homepage sections are built in Phase 3.
export default function HomePage() {
  return (
    <main id="main">
      <MenuSpacer />
      <p className="type-body-l">{home.placeholder}</p>
    </main>
  );
}
