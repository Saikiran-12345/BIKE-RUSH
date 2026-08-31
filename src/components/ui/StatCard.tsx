import React from 'react';
import { cn } from '@/utils/cn';

export interface StatCardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ 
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

export const StatCardVariant0: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant1: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant2: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant3: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant4: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant5: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant6: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant7: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant8: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant9: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant10: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant11: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant12: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant13: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant14: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant15: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant16: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant17: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant18: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant19: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant20: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant21: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant22: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant23: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant24: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant25: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant26: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant27: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant28: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant29: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant30: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant31: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant32: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant33: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant34: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant35: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant36: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant37: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant38: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant39: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const StatCardVariant40: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const StatCardVariant41: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const StatCardVariant42: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const StatCardVariant43: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const StatCardVariant44: React.FC<StatCardProps> = (props) => {
  return <StatCard {...props} className={cn(props.className, "opacity-0.9")} />;
};
