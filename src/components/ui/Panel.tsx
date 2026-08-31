import React from 'react';
import { cn } from '@/utils/cn';

export interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const Panel: React.FC<PanelProps> = ({ 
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

export const PanelVariant0: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant1: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant2: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant3: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant4: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant5: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant6: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant7: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant8: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant9: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant10: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant11: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant12: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant13: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant14: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant15: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant16: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant17: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant18: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant19: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant20: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant21: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant22: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant23: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant24: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant25: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant26: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant27: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant28: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant29: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant30: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant31: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant32: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant33: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant34: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant35: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant36: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant37: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant38: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant39: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const PanelVariant40: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const PanelVariant41: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const PanelVariant42: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const PanelVariant43: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const PanelVariant44: React.FC<PanelProps> = (props) => {
  return <Panel {...props} className={cn(props.className, "opacity-0.9")} />;
};
