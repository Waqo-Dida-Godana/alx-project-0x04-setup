import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  size?: 'small' | 'medium' | 'large';
  backgroundColor?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  size = 'medium',
  backgroundColor = 'blue',
}) => {
  const sizeClasses = {
    small: 'py-1 px-3 text-sm',
    medium: 'py-2 px-4 text-base',
    large: 'py-3 px-6 text-lg',
  };

  return (
    <button
      onClick={onClick}
      className={`bg-${backgroundColor}-500 hover:bg-${backgroundColor}-600 text-white font-semibold rounded-lg transition duration-300 ${sizeClasses[size]}`}
    >
      {label}
    </button>
  );
};

export default Button;