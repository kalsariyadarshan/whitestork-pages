import React from 'react';

interface DownArrowProps {
  className?: string;
}

const SwiperArrow = ({ className }: DownArrowProps) => {
  return (
    <div className="cursor-pointer">
      <svg
        width="12"
        height="21"
        viewBox="0 0 12 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M10 19L3.30933 12.681C2.05583 11.4972 2.05583 9.50283 3.30934 8.31896L10 2"
          stroke="#0D2954"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};

export default SwiperArrow;
