import React from 'react';
import { cn } from '@/utils/cn';

export interface ModalProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  isActive, 
  isDisabled,
  className,
  children,
  ...props 
}) => {
  const baseStyle = "transition-all duration-200 flex items-center justify-center";
  return (
    <div className={cn(baseStyle, className, isDisabled && "opacity-50 pointer-events-none")} {...props as any}>
      {children}
    </div>
  );
};

export const ModalVariant0: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant1: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant2: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant3: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant4: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant5: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant6: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant7: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant8: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant9: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant10: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant11: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant12: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant13: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant14: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant15: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant16: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant17: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant18: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant19: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant20: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant21: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant22: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant23: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant24: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant25: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant26: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant27: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant28: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant29: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant30: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant31: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant32: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant33: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant34: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant35: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant36: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant37: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant38: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant39: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ModalVariant40: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ModalVariant41: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ModalVariant42: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ModalVariant43: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ModalVariant44: React.FC<ModalProps> = (props) => {
  return <Modal {...props} className={cn(props.className, "opacity-0.9")} />;
};
