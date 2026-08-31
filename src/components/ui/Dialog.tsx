import React from 'react';
import { cn } from '@/utils/cn';

export interface DialogProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Dialog: React.FC<DialogProps> = ({ 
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

export const DialogVariant0: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant1: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant2: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant3: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant4: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant5: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant6: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant7: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant8: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant9: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant10: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant11: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant12: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant13: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant14: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant15: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant16: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant17: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant18: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant19: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant20: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant21: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant22: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant23: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant24: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant25: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant26: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant27: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant28: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant29: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant30: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant31: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant32: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant33: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant34: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant35: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant36: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant37: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant38: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant39: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DialogVariant40: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DialogVariant41: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DialogVariant42: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DialogVariant43: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DialogVariant44: React.FC<DialogProps> = (props) => {
  return <Dialog {...props} className={cn(props.className, "opacity-0.9")} />;
};
