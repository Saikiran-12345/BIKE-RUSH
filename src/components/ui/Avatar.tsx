import React from 'react';
import { cn } from '@/utils/cn';

export interface AvatarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({ 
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

export const AvatarVariant0: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant1: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant2: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant3: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant4: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant5: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant6: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant7: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant8: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant9: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant10: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant11: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant12: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant13: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant14: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant15: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant16: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant17: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant18: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant19: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant20: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant21: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant22: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant23: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant24: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant25: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant26: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant27: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant28: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant29: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant30: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant31: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant32: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant33: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant34: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant35: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant36: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant37: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant38: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant39: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const AvatarVariant40: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const AvatarVariant41: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const AvatarVariant42: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const AvatarVariant43: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const AvatarVariant44: React.FC<AvatarProps> = (props) => {
  return <Avatar {...props} className={cn(props.className, "opacity-0.9")} />;
};
