import React from 'react';
import { cn } from '@/utils/cn';

export interface DataTableProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isActive?: boolean;
  isDisabled?: boolean;
}

export const DataTable: React.FC<DataTableProps> = ({ 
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

export const DataTableVariant0: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant1: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant2: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant3: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant4: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant5: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant6: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant7: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant8: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant9: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant10: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant11: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant12: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant13: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant14: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant15: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant16: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant17: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant18: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant19: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant20: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant21: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant22: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant23: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant24: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant25: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant26: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant27: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant28: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant29: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant30: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant31: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant32: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant33: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant34: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant35: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant36: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant37: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant38: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant39: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};

export const DataTableVariant40: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.5")} />;
};

export const DataTableVariant41: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.6")} />;
};

export const DataTableVariant42: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.7")} />;
};

export const DataTableVariant43: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.8")} />;
};

export const DataTableVariant44: React.FC<DataTableProps> = (props) => {
  return <DataTable {...props} className={cn(props.className, "opacity-0.9")} />;
};
