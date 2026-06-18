import React from 'react';

const Ifak = () => {
  return (
    <div className="my-60px max-w-[913px] mx-auto flex flex-col gap-8">
      <div className="flex justify-center gap-14px items-center text-center">
        <h2 className="!font-semibold !text-base-900 !text-2xl sm:!text-26px font-Montserrat">
          1 IFAK = 1 life saved
        </h2>
        <img
          src="/assets/images/Donation/Heart.png"
          className="w-[34px] h-[34px]"
          alt=""
        />
      </div>
      <p className=" text-base-900 font-Merriweather text-15px font-light leading-160 text-center">
        We buy and assemble IFAKs in bulk and hand-deliver them to the frontline
        to stretch the impact of every dollar you donate. Donations do not cover
        processing fees. *All donations, up to $250,000 will be matched by
        TAWANI Foundation until 11:59 PM on March 14, 2024, or until the match
        total is met. Only the first recurring donation will be matched.
      </p>
    </div>
  );
};

export default Ifak;
