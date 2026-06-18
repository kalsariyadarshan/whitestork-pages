import { useState } from 'react';
import Iframe from './Iframe';

const CardsData = [
  {
    id: 1,
    bagImg: '/assets/images/3bags.png',
    heading: <>Send 3* IFAKs over a year</>,
    dollar: 25,
    subDescription: "We'll donate an additional $28 on your behalf*",
  },
  {
    id: 2,
    bagImg: '/assets/images/6bags.png',
    heading: <>Send 6* IFAKs over a year</>,
    dollar: 50,
    subDescription: "We'll donate an additional $55 on your behalf*",
  },
  {
    id: 3,
    bagImg: '/assets/images/12bags.png',
    heading: <>Send 12* IFAKs over a year</>,
    dollar: 100,
    subDescription: "We'll donate an additional $105 on your behalf*",
  },
  {
    id: 4,
    mainHeading: true,
    heading: (
      <>Different amount in mind? Choose how many IFAKs you want to send. </>
    ),
    subDescription: "We'll match your donation on your behalf*",
  },
];
const SustainingDonorsCard = ({
  utmData,
}: {
  utmData: {
    utm_adid: string;
    uqaid: string;
    vmd: string;
    utm_campaign: string;
    utm_medium: string;
    utm_source: string;
  };
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const addScript = () => {
    if (typeof window !== 'undefined') {
      delete window.nvtag;
    }

    function addScript(src: string) {
      var s = document.createElement('script');
      s.setAttribute('src', src);
      s.setAttribute('crossOrigin', 'anonymous');
      s.setAttribute('id', 'iframe-container');
      document.body.appendChild(s);
    }

    addScript('https://static.everyaction.com/ea-actiontag/at.js');
  };

  const scrolltoId = (id: string, offsetTop: number) => {
    const access = document.getElementById(id);
    setTimeout(() => {
      if (access && typeof window !== 'undefined') {
        window.scrollTo({
          top: Number(access?.offsetTop) - offsetTop,
          behavior: 'smooth',
        });
      }
    }, 100);
  };

  const clickHandler = (amt?: number) => {
    setIsLoading(true);
    if (amt !== 0) {
      const intervalId = setInterval(() => {
        const label: any = document.querySelector(`label[title*="${amt}"]`);
        if (label) {
          clearInterval(intervalId);
          label.click();
          setTimeout(() => {
            setIsLoading(false);
          }, 1500);
        }
      }, 10);
    }
  };

  const clickCustomHandler = () => {
    setIsLoading(true);
    const intervalId = setInterval(() => {
      const input: any = document.querySelector('.radio-other');
      if (input) {
        clearInterval(intervalId);
        input.click();
        setTimeout(() => {
          setIsLoading(false);
        }, 100);
      }
    }, 10);
  };

  return (
    <div className={isOpen ? 'mt-50px' : 'md:mt-50px'}>
      {!isOpen && (
        <div className="xl:max-w-[1100px] sm:max-w-[540px] max-w-[270px] mx-auto grid xl:grid-cols-4 sm:grid-cols-2 grid-cols-1 sm:gap-5">
          {CardsData.map((i) => (
            <div
              key={i.id}
              className="p-30px bg-white rounded-10px w-full flex flex-col sm:max-w-[260px] max-w-[270px] mt-[50px]"
            >
              <div className="mx-auto">
                {i.bagImg ? (
                  <img
                    src={i.bagImg}
                    className={`${
                      i.id === 3
                        ? 'h-[91.4px] -mt-[52px] md:-mt-[72px]'
                        : 'h-[71.4px] -mt-[52px]'
                    } w-auto mb-30px `}
                    alt=""
                  />
                ) : (
                  <p className="text-base-900 font-bold tracking-[0.36px] uppercase text-lg text-center font-Montserrat mt-[17px] mb-3.5">
                    Donate A Custom Amount
                  </p>
                )}
              </div>
              <h3
                className={`text-sm font-Merriweather font-normal leading-160 text-blue-900 ${
                  !i.dollar && 'mb-3.5'
                }`}
              >
                {i.heading}
              </h3>

              {i.dollar && (
                <span className="font-Merriweather text-44px font-normal text-base-900 text-center sm:text-left my-3.5">
                  ${i.dollar} <span className={`text-22px -ml-2`}>/month</span>
                </span>
              )}
              <button
                className="save-button"
                onClick={() => {
                  setIsOpen(true);
                  addScript();
                  if (i.dollar) {
                    clickHandler(i.dollar);
                  } else {
                    clickCustomHandler();
                  }
                  scrolltoId('sustaining-donors-scroll-iframe', 30);
                }}
                data-event_name="amount_selected"
                data-event_value={i.dollar || 'Other'}
              >
                save lives
              </button>

              <p className="mt-[14px] text-center text-[#0d295480] text-xs font-normal leading-160 font-Merriweather">
                Cancel anytime.
              </p>
            </div>
          ))}
        </div>
      )}
      <div id="sustaining-donors-scroll-iframe">
        {isOpen && (
          <Iframe
            setIsOpen={setIsOpen}
            isLoading={isLoading}
            utmData={utmData}
          />
        )}
      </div>
    </div>
  );
};

export default SustainingDonorsCard;
