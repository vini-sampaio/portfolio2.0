import { site } from '@/content/site';
import { Button } from '../Button';
import { CopyEmailButton } from './CopyEmailButton';
import styles from './Footer.module.css';

/** Figma: Footer (202:9685). Desktop and mobile layouts switch at the breakpoint. */
export function Footer() {
  const c = site.contact;
  const at = c.email.indexOf('@');
  const local = c.email.slice(0, at);
  const domain = c.email.slice(at);

  return (
    <footer className={styles.footer}>
      <div className={styles.contact}>
        {/* Accepted contrast exception (docs/DECISIONS.md): blue on black. Remove the attribute when the design changes. */}
        <h2 className={styles.title} data-contrast-exception="blue-on-black">
          {c.title}
        </h2>
        <div className={styles.emailRow}>
          {/* plain text, not a link (review); the button copies it */}
          <p className={styles.email}>
            {local}
            <wbr />
            {domain}
          </p>
          <CopyEmailButton email={c.email} labels={c} />
        </div>
      </div>
      <ul className={styles.links} aria-label={c.linksLabel}>
        {c.links.filter((link) => link.enabled).map((link) => (
          <li key={link.id}>
            {link.newTab ? (
              // LinkedIn and Instagram open in a new tab, with the outward arrow
              <Button variant="tertiary" surface="black" icon="trailing" iconName="arrow_outward" label={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}, ${c.newTab}`} />
            ) : (
              <Button variant="tertiary" surface="black" icon="trailing" label={link.label} href={link.href} />
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
}
