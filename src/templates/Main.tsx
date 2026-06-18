import type { ReactNode } from 'react';

import Header from '@/layouts/Header';

type IMainProps = {
  meta: ReactNode;
  children: ReactNode;
  number?: string;
  numberHref?: string;
};

const Main = (props: IMainProps) => {
  return (
    <div className="w-full font-Montserrat text-gray-700 antialiased">
      {props.meta}

      <div className="mx-auto w-full">
        <Header number={props.number} numberHref={props.numberHref} />
        <main className="text-xl">{props.children}</main>
      </div>
    </div>
  );
};

export { Main };
