import { useEffect, useRef, useState } from 'react';

/** How long typing must pause before the message changes. */
export const STATUS_MESSAGE_DELAY = 1000;

/**
 * Status text that changes when typing pauses, so screen readers don't drop it. A trailing non-breaking space
 * is toggled, so a new `trigger` is announced also when the message is the same.
 */
export const useStatusMessage = (message: string, trigger?: unknown, delay = STATUS_MESSAGE_DELAY) => {
  const [announced, setAnnounced] = useState('');
  const countRef = useRef(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new trigger repeats the same message.
  useEffect(() => {
    if (!message) {
      setAnnounced('');
      return;
    }
    const timer = setTimeout(() => {
      setAnnounced(`${message}${countRef.current++ % 2 ? ' ' : ''}`);
    }, delay);
    return () => clearTimeout(timer);
  }, [message, trigger, delay]);

  return announced;
};
