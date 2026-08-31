import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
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

export const ButtonVariant0: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant1: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant2: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant3: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant4: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant5: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant6: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant7: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant8: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant9: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant10: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant11: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant12: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant13: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant14: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant15: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant16: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant17: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant18: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant19: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant20: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant21: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant22: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant23: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant24: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant25: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant26: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant27: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant28: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant29: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant30: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant31: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant32: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant33: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant34: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant35: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant36: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant37: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant38: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant39: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const ButtonVariant40: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const ButtonVariant41: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const ButtonVariant42: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const ButtonVariant43: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const ButtonVariant44: React.FC<ButtonProps> = (props) => {
  return <Button {...props} className={cn(props.className, "opacity-0.9")} />;
};
