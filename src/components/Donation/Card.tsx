import { ReactNode } from 'react';
import PaymentCardStar from '../Icons/PaymentCardStar';
import SaveLifeStar from '../Icons/SaveLifeStar';
interface CardProps {
  isMonthlyPayment: boolean;
  cardName?: string;
  num?: number;
  heading?: ReactNode;
  dollar?: number | null;
  btnLabel?: string;
  mainHeading?: boolean;
  onClick?: () => void;
}

const Card = ({
  isMonthlyPayment,
  cardName,
  num,
  heading,
  dollar,
  btnLabel,
  mainHeading,
  onClick,
}: CardProps) => {
  return (
    <div
      className={`flex flex-col md:max-w-[230px] max-w-[270px] min-h-[377px] h-full overflow-hidden rounded-[10px] ${
        isMonthlyPayment ? 'bg-[#E9F4FF]' : 'bg-white'
      }`}
    >
      {cardName && (
        <div className="relative bg-base-900 py-2 text-center border-2 border-base-900 rounded-t-[10px]">
          <p className=" font-Merriweather text-sm text-white font-bold leading-150">
            {cardName}
          </p>
          <span
            className={`${
              isMonthlyPayment ? 'block' : 'hidden'
            } absolute top-2 left-5`}
          >
            <PaymentCardStar />
          </span>
          <span
            className={`${
              isMonthlyPayment ? 'block' : 'hidden'
            } absolute top-2 right-5`}
          >
            <PaymentCardStar />
          </span>
        </div>
      )}

      <div
        className={`p-5 ${
          cardName ? 'pt-0 rounded-t-0' : 'md:pt-5 mt-0 rounded-t-[10px]'
        } flex flex-col h-full justify-between border border-gray-50 rounded-b-[10px]`}
      >
        {mainHeading && (
          <div
            className={`mb-18px ${
              cardName ? 'mt-7' : 'mt-11'
            } mx-auto flex flex-col`}
          >
            <h2 className="font-Montserrat text-center text-lg text-base-900 font-bold mb-14px">
              DONATE A CUSTOM AMOUNT
            </h2>
            <p className="font-Merriweather text-15px text-base-900 font-normal">
              Different amount in mind? Choose how many IFAKs you want to send.
            </p>
          </div>
        )}

        {num && (
          <div
            className={`mb-15px md:mb-18px ${
              cardName ? 'mt-5 md:mt-7' : 'mt-0 md:mt-11'
            } mx-auto flex`}
          >
            {Array.from(Array(num).keys()).map((i) => (
              <div key={i} className="relative">
                <div className="mx-auto">
                  <img src="/assets/images/bag.png" className="max-w-[48px]" />
                </div>
                {num === 1 && dollar === 35 && (
                  <div className="absolute w-1/2 h-full top-0 right-0 bg-gray-25/60"></div>
                )}
              </div>
            ))}
          </div>
        )}

        {heading && (
          <h2 className="font-Merriweather text-sm leading-160 text-base-900 font-normal text-center sm:text-left">
            {heading}
          </h2>
        )}

        {dollar && (
          <span className="font-Merriweather text-44px font-normal text-base-900 text-center sm:text-left">
            ${dollar}{' '}
            <span
              className={`${
                isMonthlyPayment ? 'inline-block' : 'hidden'
              } text-base -ml-2`}
            >
              /mo
            </span>
          </span>
        )}

        {btnLabel && (
          <div>
            <button
              className="relative mt-0 md:mt-14px w-full self-end whitespace-nowrap rounded-md bg-yellow-900 p-3 text-sm font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-15px"
              onClick={onClick}
              data-event_name="amount_selected"
              data-event_value={dollar}
            >
              {btnLabel}
              <div
                className={`absolute top-1 left-2 ${
                  isMonthlyPayment ? 'block' : 'hidden'
                }`}
              >
                <SaveLifeStar />
              </div>
            </button>

            <p className="text-xs font-bold leading-4 font-Merriweather text-base-600 text-center mt-3 min-h-[16px]">
              {isMonthlyPayment && 'Every Month'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
