import React from 'react';
import { twMerge } from 'tailwind-merge';

interface IContainer {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Container: React.FC<IContainer> = ({
  children,
  className = '',
  id = '',
}) => {
  return (
    <div
      className={twMerge(
        'lg:max-w-screen-xl lg:overflow-x-hidden max-w-11/12 w-full mx-auto px-5 xl:px-1',
        className
      )}
      id={id}
    >
      {children}
    </div>
  );
};

export default Container;
