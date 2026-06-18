import React, { useEffect, useState } from 'react';
import Container from '@/layouts/Container';
import Card from './Card';
import CardDonation from './CardDonation';
import IframeForm2 from './IframeForm2';
import { useRouter } from 'next/router';
import ReactPlayer from 'react-player';
import IframeFormToday from './iframeFormToday';
declare global {
  interface Window {
    nvtag: any;
    nvtag_callbacks: any;
    funraiseFlag?: any;
    funraise?: any;
  }
}

const getBrowserName = () => {
  if (typeof window === 'undefined') {
    return '';
  }

  const userAgent = navigator.userAgent;
  let browserName = '';

  if (/chrome|crios|crmo/i.test(userAgent)) {
    browserName = 'Chrome';
  } else if (/firefox|fxios/i.test(userAgent)) {
    browserName = 'Firefox';
  } else if (/safari/i.test(userAgent)) {
    browserName = 'Safari';
  } else if (/opr\//i.test(userAgent)) {
    browserName = 'Opera';
  } else if (/edg/i.test(userAgent)) {
    browserName = 'Edge';
  } else if (/msie|trident/i.test(userAgent)) {
    browserName = 'Internet Explorer';
  }

  return browserName;
};

const HeroToday = ({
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

  const CardsData = [
    {
      id: 1,
      num: 1,
      heading: <>Half an IFAK. We'll combine it with others.</>,
      dollar: 35,
      btnLabel: 'SAVE A LIFE',
      subDescription: "We'll donate an additional $28 on your behalf*",
    },
    {
      id: 2,
      cardName: 'Most Popular',
      num: 1,
      heading: <>Send 1 full IFAK to the frontline.</>,
      dollar: 65,
      btnLabel: 'SAVE A LIFE',
      subDescription: "We'll donate an additional $55 on your behalf*",
    },
    {
      id: 3,
      cardName: 'Most Valuable',
      num: 2,
      heading: <>Send 2 full IFAKs to the frontline.</>,
      dollar: 115,
      btnLabel: 'SAVE 2 LIVES',
      subDescription: "We'll donate an additional $105 on your behalf*",
    },
    {
      id: 4,
      num: 4,
      heading: <>Send 4 full IFAKs to the frontline.</>,
      dollar: 225,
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

  const [, setBrowserName] = useState('');

  useEffect(() => {
    const browser: string = getBrowserName();
    setBrowserName(browser);
  }, []);

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectAm, setSelectAm] = useState<number | null>(35);
  const [screenHeight, setScreenHeight] = useState<any>(
    typeof window === 'object' ? window.innerHeight : 791
  );
  const [flag, setFlag] = useState(false);
  const [play, setPlay] = useState(false);
  const [isShowImg, setIsShowImg] = useState(true);

  const handlePlayVideo = () => {
    setPlay(true);
    setTimeout(() => setIsShowImg(false), 700);
  };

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

    router.push(
      {
        pathname: router.pathname,
        query: { r: newR.toString(), cus },
      },
      undefined,
      { shallow: true }
    );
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

  return (
    <>
      <div className="bg-yellow-900 hidden md:block">
        <p
          className="text-15px font-normal font-Merriweather text-center py-10px text-base-900 leading-140"
          id="Ukraine"
        >
          Ukraine is facing a shortage of individual first aid kits (IFAKs).
        </p>
      </div>
      <Container
        className={`${
          screenHeight > 790 && '2xl:!pt-[90px]'
        } 2xl:!pt-[90px] !pb-[50px] md:!pb-[70px] !pt-10 md:!pt-5 !px-6`}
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
            <h1
              className={`${
                screenHeight < 790 && '2xl:!mb-2'
              } !font-bold text-base-900 !text-34px md:!text-42px !mb-14px md:mb-5 !text-center leading-116`}
            >
              Each IFAK you send saves a life.
            </h1>
            <p
              className={`${
                screenHeight < 790 && '2xl:!mb-5'
              } !text-lg sm:!text-base !font-Merriweather !leading-6 !text-base-900 !font-light !text-center mb-6 md:mb-10 mx-6`}
            >
              <>
                It takes just 2 minutes. All donations are{' '}
                <span className="font-bold">tax-deductible.</span>
              </>
            </p>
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
          </div>
        )}

        <div id="scroll-iframe">
          {isOpen && !flag && (
            <div className="mt-10">
              <IframeFormToday
                amount={selectAm}
                onClick={handleCloseModal}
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
                    className={`embed-container relative h-full w-full overflow-hidden`}
                  >
                    <ReactPlayer
                      onPlay={handlePlayVideo}
                      playing={play}
                      controls={true}
                      width="100%"
                      height="100%"
                      style={{
                        opacity: isShowImg ? 0 : 1,
                        display: isShowImg ? 'none' : 'block',
                      }}
                      url="https://player.vimeo.com/video/1039706704?h=6e4538f921"
                    />

                    <img
                      src="/assets/images/donationVid.png"
                      alt="donationVid"
                      className={`${
                        isShowImg
                          ? 'z-20 opacity-100 block'
                          : 'z-0 opacity-0 duration-1000 hidden'
                      } absolute w-full`}
                    />
                  </div>
                </div>
                {!play && (
                  <button
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30"
                    onClick={() => handlePlayVideo()}
                    data-event_name="video_play"
                    aria-label="video_play"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="108"
                      height="108"
                      viewBox="0 0 108 108"
                      fill="none"
                    >
                      <circle
                        cx="54.0088"
                        cy="53.5088"
                        r="51.5088"
                        stroke="white"
                        stroke-width="4"
                      />
                      <path
                        d="M73.2734 53.5094L42.7734 35.9003V71.1186L73.2734 53.5094Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            <p className="md:pb-5 md:pt-4 pt-14px text-center text-base max-w-[457px] font-Merriweather mx-auto font-light leading-160 text-base-900">
              "We will never forget your names." <br />  -Vitalii, 36th Marines Brigade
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
                  <div
                    key={id}
                    className="flex justify-center"
                  >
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
                          if (dollar) {
                            clickHandler(dollar);
                          }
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
                          if (dollar) {
                            clickHandler(dollar);
                          }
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
      </Container>
    </>
  );
};

export default HeroToday;
