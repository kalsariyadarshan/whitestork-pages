import React, { useEffect, useState } from 'react';
import Container from '@/layouts/Container';
import Card from './Card';
import CardDonation from './CardDonation';
import IframeForm from './iframeForm';
import IframeForm2 from './IframeForm2';
import { useRouter } from 'next/router';
import ReactPlayer from 'react-player';
import PlayIcon from '../Icons/PlayIcon';
import PauseIcon from '../Icons/PauseIcon';
declare global {
  interface Window {
    nvtag: any;
    nvtag_callbacks: any;
    funraiseFlag?: any;
    funraise?: any;
  }
}

const Hero = ({
  isVid,
  utmData,
}: {
  isVid: boolean;
  utmData: {
    utm_adid: string;
    uqaid: string;
    vmd: string;
    utm_campaign: string;
    utm_medium: string;
    utm_source: string;
  };
}) => {
  const router = useRouter();
  const isMatch = router.asPath.includes('-match');

  const CardsData = [
    {
      id: 1,
      num: 1,
      heading: (
        <>
          {isMatch ? (
            <>
              Send <strong className="!text-bold">1 full IFAK</strong> to the
              frontline.{' '}
            </>
          ) : (
            "Half an IFAK. We'll combine it with others."
          )}
        </>
      ),
      dollar: 28,
      btnLabel: 'SAVE A LIFE',
      subDescription: "We'll donate an additional $28 on your behalf*",
    },
    {
      id: 2,
      cardName: 'Most Popular',
      num: 1,
      heading: (
        <>
          {isMatch ? (
            <>
              Send <strong className="!text-bold">2 full IFAK</strong> to the
              frontline.{' '}
            </>
          ) : (
            'Send 1 full IFAK to the frontline.'
          )}
        </>
      ),
      dollar: 55,
      btnLabel: 'SAVE A LIFE',
      subDescription: "We'll donate an additional $55 on your behalf*",
    },
    {
      id: 3,
      cardName: 'Most Valuable',
      num: 2,
      heading: (
        <>
          {isMatch ? (
            <>
              Send <strong className="!text-bold">4 full IFAK</strong> to the
              frontline.{' '}
            </>
          ) : (
            'Send 2 full IFAK to the frontline.'
          )}
        </>
      ),
      dollar: 105,
      btnLabel: 'SAVE 2 LIVES',
      subDescription: "We'll donate an additional $105 on your behalf*",
    },
    {
      id: 4,
      num: 4,
      heading: (
        <>
          {isMatch ? (
            <>
              Send <strong className="!text-bold">8 full IFAK</strong> to the
              frontline.{' '}
            </>
          ) : (
            'Send 4 full IFAK to the frontline.'
          )}
        </>
      ),
      dollar: 200,
      btnLabel: 'SAVE 4 LIVES',
      subDescription: "We'll donate an additional $200 on your behalf*",
    },
    {
      id: 5,
      mainHeading: true,
      btnLabel: 'SAVE A LIFE',
      subDescription: "We'll match your donation on your behalf*",
    },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectAm, setSelectAm] = useState<number | null>(28);
  const [screenHeight, setScreenHeight] = useState<any>(
    typeof window === 'object' ? window.innerHeight : 791
  );
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      let found;
      count += 1;
      if (typeof window !== 'undefined' && window?.funraiseFlag) {
        setFlag(window.funraiseFlag);
        found = true;
      }

      if (found || count > 100) {
        clearInterval(interval);
      }
    }, 200);
  }, []);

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

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setScreenHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const customAmountValue = (amt: number) => {
    setIsLoading(true);
    setTimeout(() => {
      const input = document.getElementsByClassName(
        'edit-otheramount'
      )[0] as HTMLInputElement | null;
      const customAmountInput = document.getElementsByName(
        'OtherAmount'
      )[0] as HTMLInputElement | null;

      if (input) {
        input.autofocus = true;
      }
      if (customAmountInput) {
        customAmountInput.autofocus = true;
      }

      const coverCostInterval = setInterval(() => {
        const CoverCostsAmount = document.getElementById(
          'NVContributionForm1636890-ContributionInformation-CoverCostsAmount'
        );

        if (CoverCostsAmount && amt !== 0) {
          clearInterval(coverCostInterval);
          CoverCostsAmount.style.display = 'flex';
          CoverCostsAmount?.querySelector('input')?.removeAttribute('checked');
          CoverCostsAmount?.click();
        }
        return;
      }, 100);

      const textBoxInterval = setInterval(() => {
        const textBox: HTMLInputElement | null =
          document.querySelector('.edit-otheramount');
        if (textBox && amt !== 0) {
          clearInterval(textBoxInterval);

          textBox.focus();

          setTimeout(() => {
            textBox.blur();
          }, 350);
        }
        return;
      }, 100);

      const radioInputInterval = setInterval(() => {
        const radioInput = document.getElementsByName('SelectAmount');
        if (radioInput) {
          radioInput.forEach((element) => {
            if (element.getAttribute('value') === `${amt}.00`) {
              clearInterval(radioInputInterval);
              element.setAttribute('checked', 'checked');
            }
          });
        }
      }, 100);
    }, 1000);

    if (amt !== 0) {
      const errorIterval = setInterval(() => {
        const error = document.querySelector('.error');
        if (error) {
          clearInterval(errorIterval);
          setTimeout(() => {
            setIsLoading(false);
          }, 350);
        }
      }, 100);
    } else {
      setIsLoading(false);
    }
  };

  const [isMonthlyPayment, setisMonthlyPayment] = useState(true);
  const [r, setR] = useState(false);
  const [cus, setCus] = useState('');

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

  useEffect(() => {
    const { r: urlR, cus } = router.query;
    setCus(cus as string);

    if (urlR) {
      setR(urlR === 'true');
      setisMonthlyPayment(urlR === 'true');
    }

    if (cus) {
      setCus(cus as string);
    }
  }, [router.query]);

  const toggleSwitch = () => {
    const newR = !r;
    setR(newR);
    setisMonthlyPayment(!isMonthlyPayment);

    // Update the URL when the switch is toggled
    router.push(
      {
        pathname: router.pathname,
        query: { r: newR.toString(), cus },
      },
      undefined,
      { shallow: true }
    );
  };

  const [play, setPlay] = useState(false);
  const [show, setShow] = useState(true);

  const handlePlayVideo = () => {
    setPlay(true);
    setShow(false);
  };

  const handlePauseVideo = () => {
    setPlay(false);
    setShow(false);
  };

  return (
    <>
      {!isMatch && (
        <div className="bg-yellow-900 hidden md:block">
          <p
            className="text-15px font-normal font-Merriweather text-center py-10px text-base-900 leading-140"
            id="Ukraine"
          >
            Ukraine is facing a shortage of individual first aid kits (IFAKs).
          </p>
        </div>
      )}
      <Container
        className={`${
          screenHeight > 790 &&
          `${isMatch ? '2xl:!pt-[60px]' : '2xl:!pt-[90px]'}`
        } ${
          isMatch
            ? '2xl:!pt-[60px] !pb-[50px] md:!pb-[60px] !pt-30px md:!pt-5'
            : '2xl:!pt-[90px] !pb-[50px] md:!pb-[70px] !pt-10 md:!pt-5'
        } !px-6`}
      >
        {cus === 'rb' && (
          <div className="flex flex-col justify-center items-center">
            <h1
              className={`${
                screenHeight < 790 && '2xl:!mb-2'
              } !font-bold text-base-900 !text-34px md:!text-42px !mb-[26px] md:mb-5 !text-center leading-116 max-w-xl`}
            >
              Thank you again for your life-saving donation
            </h1>
            {!isMonthlyPayment ? (
              <span
                className={`${
                  screenHeight < 790 && '2xl:!mb-5'
                } !font-Merriweather !leading-6 !text-lg md:min-h-[50px] min-h-[145px] sm:min-h-[100px] sm:!text-base !text-base-900 !font-light !text-center mb-0 md:mb-8 mx-6 max-w-2xl`}
              >
                We greatly appreciate any additional one-time support you can
                provide. Remember, every IFAK you donate saves a life.
              </span>
            ) : (
              <span
                className={`${
                  screenHeight < 790 && '2xl:!mb-5'
                } !font-Merriweather !leading-6 !text-lg md:min-h-[50px] sm:min-h-[100px] min-h-[145px] sm:!text-base !text-base-900 !font-light !text-center mb-0  md:mb-8 mx-2 max-w-2xl`}
              >
                {' '}
                We would be honored to have you join White Storks’s monthly
                donors. Monthly donors help us maximize our impact and save more
                lives every month.
              </span>
            )}
            <div>
              <p
                className={`${
                  screenHeight < 790 && '2xl:!mb-5'
                } !font-Merriweather !leading-6 h-8 !text-lg sm:!text-base !text-base-900 !font-bold !text-center mb-6 md:mb-10 mx-6`}
              >
                {isMonthlyPayment ? 'Cancel anytime' : ''}
              </p>
            </div>
          </div>
        )}

        {cus !== 'rb' && (
          <div className="flex flex-col justify-center items-center">
            {isMatch && (
              <img
                src="/assets/images/donation-match-badge.png"
                className="mb-5 max-w-[98px] md:max-w-[136px]"
                alt=""
              />
            )}
            {isMatch ? (
              <h1
                className={`${
                  screenHeight < 790 && '2xl:!mb-2'
                } !font-bold text-base-900 !text-22px md:!text-42px !mb-14px md:mb-5 !text-center leading-116`}
              >
                Your life-saving IFAK donation{' '}
                <br className="hidden lg:block" />
                will be doubled.
              </h1>
            ) : (
              <h1
                className={`${
                  screenHeight < 790 && '2xl:!mb-2'
                } !font-bold text-base-900 !text-34px md:!text-42px !mb-14px md:mb-5 !text-center leading-116`}
              >
                Each IFAK you send saves a life.
              </h1>
            )}
            <p
              className={`${screenHeight < 790 && '2xl:!mb-5'} ${
                isMatch
                  ? 'max-w-[867px] md:!mb-2 !text-base mx-0'
                  : '!text-lg sm:!text-base'
              } !font-Merriweather !leading-6 !text-base-900 !font-light !text-center mb-6 md:mb-10 mx-6`}
            >
              {isMatch ? (
                <>
                  <span className=" text-lg font-bold leading-160">
                    Honor 2 years of resilience in Ukraine — support their
                    fight.
                  </span>
                  <br className="md:block hidden" />
                  Make your <b className="font-bold">tax-deductible</b> donation
                  by <b className="font-bold">March 14th</b> to have it matched
                  by <b className="font-bold">TAWANI Foundation</b>
                </>
              ) : (
                <>
                  It takes just 2 minutes. All donations are{' '}
                  <span className="font-bold">tax-deductible.</span>
                </>
              )}
            </p>
            {!isMatch && (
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
            )}
          </div>
        )}

        <div id="scroll-iframe">
          {isOpen && !flag && (
            <div className="mt-10">
              <IframeForm
                amount={selectAm}
                onClick={handleCloseModal}
                isMatch={isMatch}
                isLoading={isLoading}
                utmData={utmData}
              />
            </div>
          )}

          <div className={`${isOpen && flag ? 'block' : 'hidden'}`}>
            <IframeForm2
              onClick={handleCloseModal}
              amount={selectAm}
              open={isOpen}
              flag={flag}
            />
          </div>
        </div>

        {cus === 'rb' && (
          <div
            className={`flex justify-center item-center gap-3 ${
              isOpen && !flag ? 'hidden' : 'block'
            }`}
          >
            <span
              className={`font-Merriweather text-base font-normal leading-5 mt-1 ${
                isMonthlyPayment ? 'text-[#0D2954]' : 'text-[#8198bb]'
              }`}
            >
              Monthly{' '}
            </span>
            <div
              className={`relative inline-block cursor-pointer w-12 h-7 ${
                isMonthlyPayment ? 'bg-base-600' : 'bg-base-600'
              } rounded-full p-1`}
              onClick={toggleSwitch}
            >
              <div
                className={`absolute w-5 h-5 top-1 bg-white rounded-full transition-transform duration-300 transform ${
                  isMonthlyPayment
                    ? 'translate-x-0 bg-yellow-900'
                    : 'translate-x-full '
                }`}
              />
            </div>
            <span
              className={`font-Merriweather text-base font-normal leading-5 mt-1 ${
                isMonthlyPayment ? 'text-[#8198bb]' : 'text-[#0D2954]'
              }`}
            >
              One-time{' '}
            </span>
          </div>
        )}

        {isVid && !isOpen && !flag && (
          <div>
            <div className="pt-6 md:pt-14">
              <div className="relative max-w-[591px] mx-auto">
                <div className="h-full">
                  <div
                    className={`embed-container relative h-full group/item w-full overflow-hidden`}
                  >
                    <ReactPlayer
                      width="100%"
                      height="100%"
                      controls={false}
                      playing={play}
                      url="https://player.vimeo.com/video/945510666?h=115a9ed246"
                    />

                    {show && (
                      <button
                        className="absolute top-1/2 bg-transparent md:block hidden left-1/2 duration-500 group -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                        onClick={() => handlePlayVideo()}
                        data-event_name="video_play"
                        aria-label="video_play"
                      >
                        <div className="flex items-center justify-center bg-black hover:bg-[#00adefff] rounded h-[32px] w-[56px]">
                          <PlayIcon className="w-[14px] group-hover:!fill-black !fill-white" />
                        </div>
                      </button>
                    )}
                    <div
                      className={`absolute top-1/2 bg-transparent md:block hidden left-1/2 duration-500 -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/item:opacity-100 opacity-0`}
                    >
                      {!play ? (
                        <button
                          className="absolute top-1/2 bg-transparent left-1/2 duration-500 group -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                          onClick={() => handlePlayVideo()}
                          data-event_name="video_play"
                          aria-label="video_play"
                        >
                          <div className="flex items-center justify-center bg-black hover:bg-[#00adefff] rounded h-[32px] w-[56px]">
                            <PlayIcon className="w-[14px] group-hover:!fill-black !fill-white" />
                          </div>
                        </button>
                      ) : (
                        <button
                          className="absolute top-1/2 bg-transparent left-1/2 duration-500 group -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                          onClick={() => handlePauseVideo()}
                        >
                          <div className="flex items-center justify-center bg-black hover:bg-[#00adefff] rounded h-[32px] w-[56px]">
                            <PauseIcon className="w-[10px] group-hover:!fill-black !fill-white" />
                          </div>
                        </button>
                      )}
                    </div>

                    <div
                      className={`absolute top-1/2 bg-transparent md:hidden flex w-full h-full left-1/2 duration-500 -translate-x-1/2 -translate-y-1/2 cursor-pointer`}
                    >
                      {!play ? (
                        <button
                          className="absolute top-1/2 w-full h-full flex justify-center items-center bg-transparent left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                          onClick={() => handlePlayVideo()}
                          data-event_name="video_play"
                          aria-label="video_play"
                        >
                          <div className="flex items-center justify-center bg-black rounded h-[32px] w-[56px]">
                            <PlayIcon className="w-[14px] !fill-white" />
                          </div>
                        </button>
                      ) : (
                        <button
                          className="absolute w-full h-full group cursor-pointer"
                          onClick={() => handlePauseVideo()}
                        ></button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="md:pb-5 md:pt-4 pt-14px text-center text-base font-Merriweather font-light leading-160 text-base-900">
              Every First Aid Kit a Lifeline: Your Support Saves Lives in
              Ukraine
            </p>
          </div>
        )}

        {!isOpen && (
          <div
            className={`${
              screenHeight < 790 && '2xl:mt-4'
            } grid xl:grid-cols-5 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px] md:gap-5 md:max-w-max sm:max-w-3xl max-w-xl mx-auto mt-10 2xl:mt-9`}
          >
            {CardsData &&
              CardsData.length &&
              CardsData.map(
                ({
                  id,
                  num,
                  dollar,
                  heading,
                  btnLabel,
                  cardName,
                  mainHeading,
                  subDescription,
                }) => (
                  <div key={id} className="flex justify-center">
                    {cus === 'rb' ? (
                      <Card
                        isMonthlyPayment={isMonthlyPayment}
                        num={num}
                        cardName={cardName}
                        heading={heading}
                        dollar={dollar}
                        btnLabel={btnLabel}
                        mainHeading={mainHeading}
                        onClick={() => {
                          if (dollar) {
                            setSelectAm(dollar);
                          } else {
                            setSelectAm(0);
                          }
                          setIsOpen(!isOpen);
                          addScript();
                          customAmountValue(dollar || 0);
                          scrolltoId('scroll-iframe', 30);
                        }}
                      />
                    ) : (
                      <CardDonation
                        isMonthlyPayment={isMonthlyPayment}
                        num={num}
                        cardName={cardName}
                        heading={heading}
                        dollar={dollar}
                        btnLabel={btnLabel}
                        mainHeading={mainHeading}
                        onClick={() => {
                          if (dollar) {
                            setSelectAm(dollar);
                          } else {
                            setSelectAm(0);
                          }
                          setIsOpen(!isOpen);
                          addScript();
                          customAmountValue(dollar || 0);
                          scrolltoId('scroll-iframe', 30);
                        }}
                        subDescription={subDescription}
                      />
                    )}
                  </div>
                )
              )}
          </div>
        )}

        {isMatch ? (
          <div className="mt-60px max-w-[913px] mx-auto flex flex-col gap-8">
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
              We buy and assemble IFAKs in bulk and hand-deliver them to the
              frontline to stretch the impact of every dollar you donate.
              Donations do not cover processing fees. *All donations,{' '}
              <b className="font-bold">up to $250,000</b> will be matched by
              TAWANI Foundation until{' '}
              <b className="font-bold">11:59 PM on March 14, 2024,</b> or until
              the match total is met. Only the first recurring donation will be
              matched.
            </p>
          </div>
        ) : (
          <div className="flex justify-center mt-[50px] md:mt-10">
            <p className="font-Merriweather text-15px leading-[26px] text-base-900 font-light max-w-[913px] text-center">
              We buy and assemble IFAKs in bulk and hand-deliver them to the
              frontline to stretch the impact of every dollar you donate.{' '}
              <br className="block sm:hidden" />
              <span className="font-bold">
                All donations are tax-deductible.
              </span>{' '}
              <br className="block sm:hidden" />
              Donations do not cover processing fees.
            </p>
          </div>
        )}
      </Container>
    </>
  );
};

export default Hero;
