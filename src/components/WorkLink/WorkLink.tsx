import { Button, type ButtonVariant } from '../Button';

/** A link in a case study ("Try the app"): label and URL from content. */
export type WorkLinkData = { label: string; href: string; /** Button variant; tertiary when unset. */ variant?: ButtonVariant };

/**
 * A case study link: the Button (tertiary unless content sets a variant) with the outward arrow. External links open in a new tab
 * (Button sets target and rel) and add `newTab` to their accessible name.
 */
export function WorkLink({ label, href, variant = 'tertiary', newTab }: WorkLinkData & { newTab: string }) {
  const external = /^https?:/.test(href);
  return (
    <Button
      variant={variant}
      surface="white"
      icon="trailing"
      iconName={external ? 'arrow_outward' : 'chevron_right'}
      label={label}
      href={href}
      aria-label={external ? `${label}, ${newTab}` : undefined}
    />
  );
}
