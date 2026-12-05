import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ui } from '@/content/ui';
import { Icon, type IconName } from '../Icon';
import styles from './Button.module.css';

/** Figma: Button (111:607). Props mirror the Figma variant properties. */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
/** The background the button sits on. Match it to the surrounding surface token. */
export type ButtonSurface = 'white' | 'blue' | 'black';
export type ButtonSize = 'default' | 'small';
export type ButtonIcon = 'none' | 'trailing' | 'only';

type CommonProps = {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: ButtonSize;
  icon?: ButtonIcon;
  /** Material Symbols name for the trailing or only icon. */
  iconName?: IconName;
  /** Visible label. With icon="only" it becomes the accessible name. From content, never typed in JSX. */
  label: string;
  /** Shows the spinner, keeps the width, blocks clicks and announces loadingLabel. */
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
    /** Links can't be disabled natively; this renders a non-focusable, aria-disabled anchor. */
    disabled?: boolean;
  };

type ButtonAsPresentational = CommonProps & {
  /**
   * Renders a non-interactive look-alike: a span, hidden from assistive tech. For a button drawn
   * inside a larger link (a card), where a real button or link would nest interactive elements.
   * It keeps the button's own hover look when the pointer is over it.
   */
  presentational: true;
  href?: undefined;
  'data-force-state'?: 'hover' | 'pressed' | 'focus';
};

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsPresentational;

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    surface = 'white',
    size = 'default',
    icon = 'none',
    iconName = 'chevron_right',
    label,
    loading = false,
    loadingLabel = ui.loading,
    className,
    ...rest
  } = props;

  const iconOnly = icon === 'only';
  const classes = [styles.button, className].filter(Boolean).join(' ');
  const data = {
    'data-variant': variant,
    'data-surface': surface,
    'data-size': size,
    'data-icon': icon,
  };

  const content: ReactNode = (
    <>
      <span className={styles.content}>
        {iconOnly ? null : <span className={size === 'small' ? styles.labelSmall : styles.label}>{label}</span>}
        {icon === 'none' ? null : <Icon name={iconName} className={styles.icon} />}
      </span>
      {loading ? (
        <>
          {/* Figma spinner geometry: a 3/4 ring with a 75% inner radius (viewBox units, scales with the icon size). */}
          <svg className={styles.spinner} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="10.5" strokeWidth="3" pathLength="100" strokeDasharray="75 100" />
          </svg>
          <span className="visually-hidden" role="status">
            {loadingLabel}
          </span>
        </>
      ) : null}
    </>
  );

  if ('presentational' in rest && rest.presentational) {
    const { presentational, ...spanRest } = rest;
    return (
      <span {...spanRest} {...data} className={classes} aria-hidden="true" data-presentational={presentational}>
        {content}
      </span>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, disabled, onClick, ...anchorRest } = rest as ButtonAsLink;
    const inactive = disabled || loading;
    const anchorProps = {
      ...anchorRest,
      ...data,
      className: classes,
      'aria-label': iconOnly ? label : anchorRest['aria-label'],
      'aria-disabled': inactive || undefined,
      'aria-busy': loading || undefined,
      'data-disabled': disabled || undefined,
    };
    if (inactive) return <a {...anchorProps}>{content}</a>;
    if (isExternal(href)) {
      return (
        <a {...anchorProps} href={href} onClick={onClick} target={anchorRest.target ?? (href.startsWith('http') ? '_blank' : undefined)} rel={anchorRest.rel ?? (href.startsWith('http') ? 'noopener noreferrer' : undefined)}>
          {content}
        </a>
      );
    }
    return (
      <Link {...anchorProps} href={href} onClick={onClick}>
        {content}
      </Link>
    );
  }

  const { type = 'button', disabled, onClick, ...buttonRest } = rest as ButtonAsButton;
  return (
    <button
      {...buttonRest}
      {...data}
      type={type}
      className={classes}
      disabled={disabled}
      aria-label={iconOnly ? label : buttonRest['aria-label']}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      // While loading the click handler is dropped (no inline function, so Button stays usable from Server Components).
      onClick={loading ? undefined : onClick}
    >
      {content}
    </button>
  );
}
