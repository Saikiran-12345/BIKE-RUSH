import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ 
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

export const BadgeVariant0: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant1: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant2: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant3: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant4: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant5: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant6: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant7: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant8: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant9: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant10: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant11: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant12: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant13: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant14: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant15: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant16: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant17: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant18: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant19: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant20: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant21: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant22: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant23: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant24: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant25: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant26: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant27: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant28: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant29: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant30: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant31: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant32: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant33: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant34: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant35: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant36: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant37: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant38: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant39: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const BadgeVariant40: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const BadgeVariant41: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const BadgeVariant42: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const BadgeVariant43: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const BadgeVariant44: React.FC<BadgeProps> = (props) => {
  return <Badge {...props} className={cn(props.className, "opacity-0.9")} />;
};
