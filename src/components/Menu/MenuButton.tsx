import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import styles from './MenuButton.module.css';

type MenuButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  href: string;
  label: string;
  current?: boolean;
};

/** Figma: _button-menu (190:7865). A link in the Menu. Hover and focus are CSS states. */
export function MenuButton({ href, label, current, className, ...rest }: MenuButtonProps) {
  return (
    <Link
      {...rest}
      href={href}
      className={className ? `${styles.button} ${className}` : styles.button}
      aria-current={current ? 'page' : undefined}
    >
      {label}
    </Link>
  );
}
