import React from 'react';

const DonationMatched = () => {
  return (
    <div className=" bg-gray-25 pt-30px pb-50px md:pb-30px flex md:flex-row flex-col justify-center items-center gap-4 md:gap-60px md:mb-60px">
      <p className=" text-lg md:text-2xl font-bold leading-120 text-base-800">
        Donations matched by
      </p>
      <img
        className="h-[72px] w-auto"
        src="./assets/images/tawani-foundation.png"
        alt="good360"
      />
    </div>
  );
};

export default DonationMatched;
