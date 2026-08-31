import React from 'react';
import { cn } from '@/utils/cn';

export interface MenuProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Menu: React.FC<MenuProps> = ({ 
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

export const MenuVariant0: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant1: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant2: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant3: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant4: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant5: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant6: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant7: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant8: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant9: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant10: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant11: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant12: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant13: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant14: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant15: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant16: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant17: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant18: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant19: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant20: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant21: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant22: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant23: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant24: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant25: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant26: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant27: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant28: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant29: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant30: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant31: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant32: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant33: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant34: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant35: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant36: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant37: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant38: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant39: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const MenuVariant40: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const MenuVariant41: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const MenuVariant42: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const MenuVariant43: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const MenuVariant44: React.FC<MenuProps> = (props) => {
  return <Menu {...props} className={cn(props.className, "opacity-0.9")} />;
};
