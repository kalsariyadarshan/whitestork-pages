import React from 'react';

import Logo from '@/components/Logo';

const SustainingDonorsHeader = ({ isBedge = true }: { isBedge?: boolean }) => {
  return (
    <header>
      {isBedge && (
        <p className="text-base-900 bg-yellow-900 py-2.5 font-Merriweather text-15px font-normal leading-140 text-center md:block hidden">
          Ukraine is facing a shortage of individual first aid kits (IFAKs)
        </p>
      )}
      <div className={'w-full max-w-[1240px] mx-auto'}>
        <div className="flex items-center justify-between gap-2 border-b md:border-b-0 border-[#3F5B86]">
          <div
            className={`flex w-full items-center lg:block lg:w-auto py-6 px-5`}
          >
            <Logo />
          </div>
        </div>
        {isBedge && (
          <div>
            <img
              src="/assets/images/Badge.png"
              className="w-114px mx-auto md:-mt-8 mt-4"
              alt=""
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default SustainingDonorsHeader;
