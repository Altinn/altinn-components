import type { ElementType, ReactNode } from 'react';
import { Flex, TimelineIcon, type TimelineIconProps } from '..';
import type { Color, Theme } from '..';
import styles from './timelineBase.module.css';

export type TimelineTheme = 'base' | 'surface';
/** `tinted` uses the light color step (default), `base` uses a stronger step of the same color, e.g. for use on colored backgrounds. */
export type TimelineVariant = 'tinted' | 'base';
export type TimelineBorder = 'strong' | 'solid' | 'dashed' | 'hidden';
export type TimelineBorderWidth = 1 | 2;

export interface TimelineBaseProps {
  as?: ElementType;
  loading?: boolean;
  level?: number;
  color?: Color;
  variant?: TimelineVariant;
  border?: TimelineBorder;
  borderColor?: Color;
  theme?: Theme;
  icon?: TimelineIconProps['icon'];
  iconColor?: TimelineIconProps['color'];
  iconTheme?: TimelineIconProps['theme'];
  children?: ReactNode;
  id?: string;
}

export const TimelineBase = ({
  as = 'section',
  loading,
  border = 'solid',
  borderColor,
  level = 1,
  color,
  variant = 'tinted',
  icon,
  iconColor,
  iconTheme,
  children,
  id,
  ...props
}: TimelineBaseProps) => {
  return (
    <Flex as={as} className={styles.section} color={color} {...props} id={id}>
      <aside className={styles.sidebar} data-level={level}>
        {icon && (
          <TimelineIcon loading={loading} icon={icon} theme={iconTheme} color={iconColor} variant={variant} size="sm" />
        )}
        <div
          className={styles.border}
          data-loading={loading}
          data-variant={border}
          data-color-variant={variant}
          data-color={borderColor || color}
        />
      </aside>
      <div className={styles.content}>{children}</div>
    </Flex>
  );
};
