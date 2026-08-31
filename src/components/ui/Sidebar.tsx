import React from 'react';
import { cn } from '@/utils/cn';

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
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

export const SidebarVariant0: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant1: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant2: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant3: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant4: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant5: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant6: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant7: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant8: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant9: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant10: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant11: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant12: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant13: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant14: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant15: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant16: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant17: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant18: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant19: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant20: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant21: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant22: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant23: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant24: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant25: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant26: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant27: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant28: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant29: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant30: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant31: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant32: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant33: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant34: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant35: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant36: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant37: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant38: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant39: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SidebarVariant40: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SidebarVariant41: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SidebarVariant42: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SidebarVariant43: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SidebarVariant44: React.FC<SidebarProps> = (props) => {
  return <Sidebar {...props} className={cn(props.className, "opacity-0.9")} />;
};
