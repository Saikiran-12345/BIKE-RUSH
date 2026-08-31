import React from 'react';
import { cn } from '@/utils/cn';

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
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

export const NavbarVariant0: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant1: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant2: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant3: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant4: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant5: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant6: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant7: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant8: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant9: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant10: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant11: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant12: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant13: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant14: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant15: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant16: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant17: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant18: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant19: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant20: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant21: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant22: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant23: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant24: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant25: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant26: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant27: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant28: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant29: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant30: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant31: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant32: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant33: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant34: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant35: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant36: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant37: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant38: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant39: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const NavbarVariant40: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const NavbarVariant41: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const NavbarVariant42: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const NavbarVariant43: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const NavbarVariant44: React.FC<NavbarProps> = (props) => {
  return <Navbar {...props} className={cn(props.className, "opacity-0.9")} />;
};
