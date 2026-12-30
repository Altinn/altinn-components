import { Children, Fragment, type ReactNode, cloneElement, isValidElement } from 'react';
import { Button, type ButtonProps } from '.';
import styles from './iconButton.module.css';

export interface IconButtonProps extends ButtonProps {
  label: string;
}

/** The label names the button, so the icon is decorative. Hide it without wrapping it, since the button styles target `> svg`. */
const hideIcon = (child: ReactNode) =>
  isValidElement<{ 'aria-hidden'?: boolean }>(child) && child.type !== Fragment
    ? cloneElement(child, { 'aria-hidden': true })
    : child;

export const IconButton = ({ children, label, ...props }: IconButtonProps) => {
  return (
    <Button {...props} className={styles.button} icon={true} aria-label={label}>
      {Children.map(children, hideIcon)}
    </Button>
  );
};
