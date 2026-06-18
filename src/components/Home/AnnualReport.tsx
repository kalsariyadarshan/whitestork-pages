import Container from '@/layouts/Container';
import React from 'react';
import ArrowDownIcon from '../Icons/ArrowDownIcon';

const AnnualReport = ({ className }: { className?: string }) => {
  return (
    <div className={`bg-gray-25`}>
      <Container>
        <div
          className={`pb-10 sm:pb-60px flex flex-col-reverse gap-9 sm:gap-0 sm:flex-row items-center justify-around font-Montserrat ${className}`}
        >
          <div className="w-full max-w-[654px]">
            <img src="/assets/images/FeqsBorder.webp" />
            <div className="mt-18px">
              <h2 className="font-bold text-34px sm:text-38px leading-10 text-base-800 font-Montserrat">
                Read our Annual 2023 Report
              </h2>
              <div className="mt-4 font-noraml text-15px leading-[19px] font-Merriweather text-base-800">
                From equipping Ukrainian fighters with life-saving first aid
                kits to evacuating families from the war zone, learn about all
                the projects your donations funded in 2023.
                <br />
                <br />
                <div className="flex items-center gap-6 justify-between sm:max-w-[368px]">
                  <span className="text-base sm:text-17px font-bold leading-[38px]">
                    William McNulty
                  </span>
                  <img src="/assets/images/sign.png" />
                </div>
              </div>
              <a
                href="https://cdn.prod.website-files.com/6442b64fa88b9997def3ade1/66be5183fdbb1ae57677d980_White_Stork_Annual_Report_2023.pdf"
                className="mt-4 sm:mt-22px w-fit cursor-pointer border-[1.246px] px-5 sm:px-23px py-15px sm:py-17px text-base-800 text-sm sm:text-15px font-Montserrat leading-[18px] font-bold uppercase rounded-5px border-base-800 flex items-center gap-2.5"
              >
                <span>download The report</span>
                <ArrowDownIcon />
              </a>
            </div>
          </div>
          <div className="relative mx-18px sm:mx-0">
            <img
              src="/assets/images/annual-report-2023.webp"
              alt="annual-report"
              className="w-full sm:w-[293px] rounded-md"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};
export default AnnualReport;
