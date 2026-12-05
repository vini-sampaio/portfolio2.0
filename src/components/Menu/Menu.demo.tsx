import { site } from '@/content/site';
import { styleguide } from '@/content/styleguide';
import { DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import demo from '@/styleguide/demo/Demo.module.css';
import { MenuBar } from './MenuBar';

const copy = styleguide.demos.menu;

export function MenuDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      <DemoSurface surface="black" title={copy.states.default}>
        <div data-demo="menu-default" className={demo.fit}>
          <MenuBar state="default" items={site.nav} />
        </div>
      </DemoSurface>
      <DemoSurface surface="black" title={copy.states.compact}>
        <div data-demo="menu-compact" className={demo.fit}>
          <MenuBar state="compact" items={site.nav} />
        </div>
      </DemoSurface>
      <DemoSurface surface="black" title={copy.states.hover}>
        <MenuBar state="default" forceItemState="hover" />
      </DemoSurface>
      <DemoSurface surface="black" title={copy.states.focus}>
        <MenuBar state="default" forceItemState="focus" />
      </DemoSurface>
    </>
  );
}
