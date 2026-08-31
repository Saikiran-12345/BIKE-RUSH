import React from 'react';
import { cn } from '@/utils/cn';

export interface TooltipProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = ({ 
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

export const TooltipVariant0: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant1: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant2: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant3: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant4: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant5: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant6: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant7: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant8: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant9: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant10: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant11: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant12: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant13: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant14: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant15: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant16: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant17: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant18: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant19: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant20: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant21: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant22: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant23: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant24: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant25: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant26: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant27: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant28: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant29: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant30: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant31: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant32: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant33: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant34: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant35: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant36: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant37: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant38: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant39: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const TooltipVariant40: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const TooltipVariant41: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const TooltipVariant42: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const TooltipVariant43: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const TooltipVariant44: React.FC<TooltipProps> = (props) => {
  return <Tooltip {...props} className={cn(props.className, "opacity-0.9")} />;
};
