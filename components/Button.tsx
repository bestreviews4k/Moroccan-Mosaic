import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-lg font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-md";
  
  const variants = {
    primary: "bg-orange-600 hover:bg-orange-700 text-white border-b-4 border-orange-800 active:border-b-0 active:translate-y-1",
    secondary: "bg-teal-600 hover:bg-teal-700 text-white border-b-4 border-teal-800 active:border-b-0 active:translate-y-1",
    outline: "bg-transparent border-2 border-orange-600 text-orange-700 hover:bg-orange-50",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};