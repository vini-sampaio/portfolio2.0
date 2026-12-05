import { styleguide } from '@/content/styleguide';
import { DemoGrid, DemoNote, DemoSurface } from '@/styleguide/demo/Demo';
import { Button, type ButtonIcon, type ButtonSize, type ButtonVariant } from './Button';

const copy = styleguide.demos.button;
const variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary'];
const surfaces = ['white', 'blue', 'black'] as const;
const states = ['default', 'hover', 'pressed', 'focus', 'disabled', 'loading'] as const;
const icons: ButtonIcon[] = ['none', 'trailing', 'only'];
const sizes: ButtonSize[] = ['default', 'small'];

type State = (typeof states)[number];

function stateProps(state: State) {
  if (state === 'disabled') return { disabled: true };
  if (state === 'loading') return { loading: true };
  if (state === 'default') return {};
  return { 'data-force-state': state };
}

/** Every Button variant, surface, state, icon and size. The default column is live: hover, press and tab to it. */
export function ButtonDemo() {
  return (
    <>
      <DemoNote>{copy.note}</DemoNote>
      {surfaces.map((surface) => (
        <DemoSurface key={surface} surface={surface} title={copy.surfaces[surface]}>
          <DemoGrid
            columns={states}
            rows={variants}
            cell={(variant, state) => (
              <Button
                variant={variant as ButtonVariant}
                surface={surface}
                icon="trailing"
                label={copy.label}
                data-demo={`${variant}-${surface}-${state}`}
                {...stateProps(state as State)}
              />
            )}
          />
        </DemoSurface>
      ))}
      <DemoSurface surface="white" title={copy.iconAndSize}>
        <DemoGrid
          columns={icons}
          rows={variants.flatMap((v) => sizes.map((s) => `${v} ${s}`))}
          cell={(row, icon) => {
            const [variant, size] = row.split(' ') as [ButtonVariant, ButtonSize];
            return (
              <Button
                variant={variant}
                size={size}
                icon={icon as ButtonIcon}
                label={copy.label}
                data-demo={`${variant}-white-default-${icon}-${size}`}
              />
            );
          }}
        />
      </DemoSurface>
    </>
  );
}
