import React from 'react';
import { cn } from '@/utils/cn';

export interface FilterPanelProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ 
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

export const FilterPanelVariant0: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant1: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant2: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant3: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant4: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant5: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant6: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant7: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant8: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant9: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant10: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant11: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant12: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant13: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant14: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant15: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant16: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant17: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant18: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant19: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant20: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant21: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant22: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant23: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant24: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant25: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant26: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant27: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant28: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant29: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant30: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant31: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant32: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant33: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant34: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant35: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant36: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant37: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant38: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant39: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const FilterPanelVariant40: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const FilterPanelVariant41: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const FilterPanelVariant42: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const FilterPanelVariant43: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const FilterPanelVariant44: React.FC<FilterPanelProps> = (props) => {
  return <FilterPanel {...props} className={cn(props.className, "opacity-0.9")} />;
};
