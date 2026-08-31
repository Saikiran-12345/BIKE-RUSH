import React from 'react';
import { cn } from '@/utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ 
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

export const DividerVariant0: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant1: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant2: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant3: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant4: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant5: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant6: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant7: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant8: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant9: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant10: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant11: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant12: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant13: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant14: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant15: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant16: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant17: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant18: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant19: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant20: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant21: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant22: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant23: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant24: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant25: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant26: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant27: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant28: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant29: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant30: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant31: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant32: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant33: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant34: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant35: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant36: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant37: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant38: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant39: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DividerVariant40: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DividerVariant41: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DividerVariant42: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DividerVariant43: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DividerVariant44: React.FC<DividerProps> = (props) => {
  return <Divider {...props} className={cn(props.className, "opacity-0.9")} />;
};
