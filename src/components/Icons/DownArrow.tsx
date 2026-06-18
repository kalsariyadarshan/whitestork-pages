import React from 'react';

interface DownArrowProps {
  className?: string;
}

const DownArrow = ({ className }: DownArrowProps) => {
  return (
    <div className="cursor-pointer">
      <svg
        width="21"
        height="14"
        viewBox="0 0 21 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path d="M2 2L10.5 11L19 2" strokeWidth="3" />
      </svg>
    </div>
  );
};

export default DownArrow;
