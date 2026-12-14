import cx from 'classnames';
import type { ElementType, ReactNode } from 'react';
import type { Color } from '../../types';
import { Button, type ButtonColor } from '../Button';
import { Skeleton } from '../Skeleton';
import { Tooltip } from '../Tooltip';
import { MetaItemIcon, type MetaItemIconProps } from './MetaItemIcon';
import styles from './metaItem.module.css';

export type MetaItemVariant = 'default' | 'tinted' | 'outline';
export type MetaItemSize = 'xs' | 'sm';
export type MetaItemColor = Color;

export interface MetaItemProps {
  loading?: boolean;
  reverse?: boolean;
  /**  Render as element */
  as?: ElementType;
  /** Meta size */
  size?: MetaItemSize;
  /** Variant */
  variant?: MetaItemVariant;
  /** Color */
  color?: MetaItemColor;
  /** Icon name */
  icon?: MetaItemIconProps['icon'];
  /** Label */
  children?: ReactNode;
  /** Datetime in ISO format */
  datetime?: string;
  /** Tooltip */
  tooltip?: string;
  /** classname */
  className?: string;
  /** OnClick handler */
  onClick?: () => void;
}

const interactiveElements: ElementType[] = ['button', 'a'];

export const MetaItem = ({
  as,
  loading,
  className,
  reverse,
  size = 'xs',
  variant,
  color,
  icon,
  children,
  datetime,
  tooltip,
  ...rest
}: MetaItemProps) => {
  const Component = as || (datetime ? 'time' : 'span');

  const content = (
    <Skeleton loading={loading}>
      {!loading && icon && <MetaItemIcon size={size} icon={icon} />}
      <span className={styles.label}>{children}</span>
    </Skeleton>
  );

  const item = interactiveElements.includes(Component) ? (
    <Button
      as={Component}
      variant="subtle"
      size={size}
      color={color as ButtonColor}
      className={cx(styles.button, className)}
      {...rest}
    >
      {content}
    </Button>
  ) : (
    <Component
      data-size={size}
      data-color={color}
      data-variant={variant}
      dateTime={datetime}
      className={cx(styles.item, className)}
      {...rest}
    >
      {content}
    </Component>
  );

  if (tooltip) {
    return (
      <Tooltip content={tooltip} placement="bottom">
        {item}
      </Tooltip>
    );
  }

  return item;
};
