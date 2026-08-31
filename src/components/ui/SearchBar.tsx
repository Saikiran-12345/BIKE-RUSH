import React from 'react';
import { cn } from '@/utils/cn';

export interface SearchBarProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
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

export const SearchBarVariant0: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant1: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant2: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant3: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant4: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant5: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant6: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant7: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant8: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant9: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant10: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant11: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant12: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant13: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant14: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant15: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant16: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant17: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant18: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant19: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant20: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant21: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant22: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant23: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant24: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant25: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant26: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant27: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant28: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant29: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant30: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant31: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant32: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant33: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant34: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant35: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant36: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant37: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant38: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant39: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const SearchBarVariant40: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const SearchBarVariant41: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const SearchBarVariant42: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const SearchBarVariant43: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const SearchBarVariant44: React.FC<SearchBarProps> = (props) => {
  return <SearchBar {...props} className={cn(props.className, "opacity-0.9")} />;
};
