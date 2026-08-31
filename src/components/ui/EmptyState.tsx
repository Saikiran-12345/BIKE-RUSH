import React from 'react';
import { cn } from '@/utils/cn';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ 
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

export const EmptyStateVariant0: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant1: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant2: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant3: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant4: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant5: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant6: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant7: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant8: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant9: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant10: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant11: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant12: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant13: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant14: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant15: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant16: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant17: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant18: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant19: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant20: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant21: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant22: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant23: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant24: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant25: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant26: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant27: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant28: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant29: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant30: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant31: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant32: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant33: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant34: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant35: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant36: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant37: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant38: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant39: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const EmptyStateVariant40: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const EmptyStateVariant41: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const EmptyStateVariant42: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const EmptyStateVariant43: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const EmptyStateVariant44: React.FC<EmptyStateProps> = (props) => {
  return <EmptyState {...props} className={cn(props.className, "opacity-0.9")} />;
};
