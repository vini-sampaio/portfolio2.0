'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from '@/motion/tokens';
import { Button } from '../Button';

type Labels = { copy: string; copied: string; copyFailed: string };

/** Copies the email, shows the copy icon, confirms with "Copied" and a check for motion.duration.hold, and announces it. */
export function CopyEmailButton({ email, labels }: { email: string; labels: Labels }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), motion.duration.hold * 1000);
  }

  const copied = status === 'copied';
  return (
    <>
      <Button
        variant="secondary"
        surface="black"
        icon="trailing"
        iconName={copied ? 'check' : 'content_copy'}
        label={copied ? labels.copied : labels.copy}
        onClick={copy}
        data-copied={copied || undefined}
      />
      <span className="visually-hidden" role="status">
        {copied ? labels.copied : status === 'failed' ? labels.copyFailed : null}
      </span>
    </>
  );
}
