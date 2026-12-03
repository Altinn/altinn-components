import {
  Button,
  ButtonGroup,
  ButtonIcon,
  ButtonLabel,
  type ButtonProps,
  ModalBase,
  type ModalBaseProps,
  ModalBody,
  ModalHeader,
  type ModalHeaderProps,
} from '..';

export interface SettingsModalButtonProps extends ButtonProps {
  label: string;
  close?: boolean;
}

export interface SettingsModalProps extends Omit<ModalBaseProps, 'title'> {
  icon?: ModalHeaderProps['icon'];
  title?: ModalHeaderProps['title'];
  description?: ModalHeaderProps['description'];
  closeTitle?: ModalHeaderProps['closeTitle'];
  buttons?: SettingsModalButtonProps[];
}

export const SettingsModal = ({
  icon,
  title,
  description,
  closeTitle,
  open,
  onClose,
  buttons,
  children,
  ...args
}: SettingsModalProps) => {
  return (
    <ModalBase aria-label={typeof title === 'string' ? title : undefined} {...args} open={open} onClose={onClose}>
      <ModalHeader icon={icon} title={title} description={description} closeTitle={closeTitle} onClose={onClose} />
      <ModalBody>
        {children}
        {buttons?.length && (
          <ButtonGroup wrap>
            {buttons?.map((button, index) => {
              const { icon, label, ...buttonProps } = button;
              return (
                <Button
                  {...buttonProps}
                  key={index}
                  onClick={(e) => {
                    button?.onClick?.(e);
                    button?.close && onClose?.();
                  }}
                >
                  {icon && <ButtonIcon icon={icon} />}
                  <ButtonLabel>{label}</ButtonLabel>
                </Button>
              );
            })}
          </ButtonGroup>
        )}
      </ModalBody>
    </ModalBase>
  );
};
