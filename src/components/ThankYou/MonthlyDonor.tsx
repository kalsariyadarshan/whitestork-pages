const MonthlyDonor = () => {
  return (
    <div className="py-7 px-6 md:py-9 md:px-10 bg-gray-25 border border-gray-50 rounded-10px justify-between max-w-[585px] items-center sm:mx-auto flex flex-col md:flex-row mx-5">
      <div className="mb-14px md:mb-0">
        <h3 className="text-lg font-bold font-Montserrat tracking-3 text-center md:text-left text-base-900 mb-14px">
          BECOME A <br className="md:block hidden" /> MONTHLY
          <br className="md:hidden block" /> DONOR
        </h3>
        <p className="text-sm font-normal text-center md:text-left leading-160 font-Merriweather text-base-900">
          Safe a life every month with <br className="md:block hidden" />
          recurring donations which help us
          <br className="lg:block hidden" /> plan ahead strategically.
        </p>
      </div>
      <button className="whitespace-nowrap rounded-md bg-yellow-900 p-2 px-8 py-3 text-base font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-lg">
        save more lives
      </button>
    </div>
  );
};

export default MonthlyDonor;
