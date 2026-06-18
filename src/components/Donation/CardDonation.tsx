import { useRouter } from 'next/router';
import { ReactNode } from 'react';

interface CardProps {
  isMonthlyPayment: boolean;
  cardName?: string;
  num?: number;
  heading?: ReactNode;
  dollar?: number | null;
  btnLabel?: string;
  mainHeading?: boolean;
  onClick?: () => void;
  subDescription?: string;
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
  subDescription,
}: CardProps) => {
  const router = useRouter();
  const isMatch = router.asPath.includes('-match');
  return (
    <div
      className={`flex flex-col md:max-w-[230px] min-h-[344px] max-w-[270px] h-full overflow-hidden rounded-[10px] ${
        isMatch ? 'bg-gray-25' : ''
      }`}
    >
      {cardName && (
        <div className="bg-base-900 py-2 text-center border-2 border-base-900 rounded-t-[10px]">
          <p className=" font-Merriweather text-sm text-white font-bold leading-150">
            {cardName}
          </p>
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
              DONATE A {isMatch && <br />}CUSTOM AMOUNT
            </h2>
            <p
              className={`font-Merriweather text-15px text-base-900 font-normal ${
                isMatch ? 'text-center text-sm' : ''
              }`}
            >
              Different amount in mind? Choose how many IFAKs you want to send.
            </p>
          </div>
        )}

        {num && (
          <div
            className={`mb-15px md:mb-18px ${
              cardName ? 'mt-5 md:mt-7' : 'mt-0 md:mt-11'
            } mx-auto flex ${isMatch ? 'relative' : ''}`}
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
            {isMatch && (
              <img
                src="/assets/images/2xBedge.png"
                className={`w-10 h-10 absolute -right-6 ${
                  num === 4 ? '!-right-1' : ''
                }`}
              />
            )}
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
                isMonthlyPayment ? 'hidden' : 'inline-block'
              } text-base -ml-2`}
            >
              /mo
            </span>
          </span>
        )}

        {btnLabel && (
          <div>
            <div>
              <button
                className="mt-0 md:mt-14px w-full self-end whitespace-nowrap rounded-md bg-yellow-900 p-3 text-sm font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-15px"
                onClick={onClick}
                data-event_name="amount_selected"
                data-event_value={dollar}
              >
                {btnLabel}
              </button>
            </div>
            {isMatch && subDescription && (
              <h2 className="font-Merriweather text-xs leading-160 text-base-900 mt-14px font-normal text-center">
                {subDescription}
              </h2>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
