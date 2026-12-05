import styles from './Icon.module.css';
import { iconPaths, type IconName } from './icons.generated';

export type IconProps = {
  /** Material Symbols name, e.g. chevron_right. Add new ones with npm run icon:add. */
  name: IconName;
  /** Accessible name. Leave empty for decorative icons next to text (they are hidden from screen readers). */
  label?: string;
  className?: string;
};

/** Material Symbols icon. Specs (Outlined, weight 300, grade -25, optical size 24) come from the Figma Button. */
export function Icon({ name, label, className }: IconProps) {
  const icon = iconPaths[name];
  return (
    <svg
      className={className ? `${styles.icon} ${className}` : styles.icon}
      viewBox={icon.viewBox}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={icon.d} />
    </svg>
  );
}
