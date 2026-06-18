import Link from 'next/link';
import React, { useEffect, useState } from 'react';

import useScrollDirection from '@/components/Functions/useScrollDirection';
import Logo from '@/components/Logo';
import CrossIcon from '@/components/Icons/CrossIcon';
import MenuIcon from '@/components/Icons/MenuIcon';

import Container from './Container';
import NavBarSlide from './NavBarSlide';
import { useRouter } from 'next/router';

interface IHeader {
  className?: string;
  number?: string;
  numberHref?: string;
}

const Header: React.FC<IHeader> = ({ className = '' }) => {
  const router = useRouter();
  const [isOpenNav, setIsOpenNav] = useState(false);
  const [isMatchLocal, setIsMatchLocal] = useState<string | null>('');
  const [isTodayLocal, setIsTodayLocal] = useState<string | null>('');

  const query = router.asPath.split('?')[1]
    ? `?${router.asPath.split('?')[1]}`
    : '';

  const scrollDirection = useScrollDirection();

  const scrolltoId = (id: string, offsetTop: number) => {
    const access = document.getElementById(id);
    if (access && typeof window !== 'undefined') {
      window.scrollTo({
        top: Number(access?.offsetTop) - offsetTop,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    if (isOpenNav) {
      document.body.style.overflowY = 'hidden';
    } else {
      document.body.style.overflowY = 'auto';
    }
  }, [isOpenNav]);

  const isMatch =
    router.asPath.includes('-match') &&
    !router.asPath.includes('thank-you-match');

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const getLocalItem = window.localStorage.getItem('isMatch');
      setIsMatchLocal(getLocalItem);
    }
  }, []);

  const targetDate = new Date('2024-03-14T23:59:00');

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate.getTime() - now;
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    return { days, hours, minutes, seconds };
  };
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // const [lastDate, setLastDate] = useState(true);
  // const currentDate = new Date();
  // useEffect(() => {
  //   const providedDate = new Date(`2024-02-02T00:00:00-05:00`);
  //   if (providedDate.getTime() < currentDate.getTime()) {
  //     setLastDate(false);
  //   }
  // }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const getLocalItem = window.localStorage.getItem('isToday');
      setIsTodayLocal(getLocalItem);
    }
  }, []);

  return (
    <header
      className={`sticky ${
        scrollDirection === 'down'
          ? `${isMatch ? '-top-36' : '-top-24'}`
          : 'top-0'
      } z-[1000] flex items-center border-b-[0.3px] border-light-400 duration-1000 ${
        isMatch
          ? 'md:h-[125px] h-[133px] flex-col'
          : 'md:h-[83px] h-20 bg-base-800'
      } ${className}`}
    >
      {isMatch && (
        <div className="h-[61px] bg-yellow-900 w-full flex flex-col md:flex-row justify-center items-center md:gap-[11px]">
          <p className="text-base-900 text-base font-bold leading-140">
            2 Years of War. Donation Match Ends In:
          </p>
          <div
            className="text-base-900 text-base font-normal leading-140"
            dangerouslySetInnerHTML={{
              __html: `${timeLeft.days} Days ${timeLeft.hours} Hours ${timeLeft.minutes} Minutes ${timeLeft.seconds} Seconds`,
            }}
          ></div>
        </div>
      )}
      <div
        className={`${
          isMatch
            ? 'md:h-[83px] h-20 bg-base-800 w-full flex justify-center items-center'
            : 'w-full'
        }`}
      >
        <Container>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center justify-center lg:hidden">
              <div className="p-2 sm:p-4">
                {!router?.asPath?.includes('/thank-you') &&
                  !router?.asPath?.includes(
                    '/life-saving-individual-first-aid-kit'
                  ) && (
                    <>
                      {!isOpenNav && (
                        <button
                          className="cursor-pointer"
                          onClick={() => setIsOpenNav(true)}
                          aria-label="menu_click"
                        >
                          <MenuIcon />
                        </button>
                      )}

                      {isOpenNav && (
                        <button
                          className="cursor-pointer"
                          onClick={() => setIsOpenNav(false)}
                          aria-label="cross_click"
                        >
                          <CrossIcon className="fill-white" />
                        </button>
                      )}
                    </>
                  )}
              </div>
            </div>

            <div
              className={`flex w-full items-center ${
                !router.asPath.includes('/life-saving-individual-first-aid-kit')
                  ? 'justify-center'
                  : 'justify-start'
              } lg:block lg:w-auto`}
            >
              <Link href={`/${query}`} aria-label="logo">
                <Logo />
              </Link>
            </div>

            {!router.asPath.includes('thank-you') && (
              <div className="flex items-center gap-9">
                <div className="hidden gap-9 text-15px tracking-0.04em font-bold lg:flex">
                  <Link
                    href={'https://whitestork.us/messages-of-unity'}
                    aria-label="Messages of Unity ♥"
                    target="_blank"
                    className="flex gap-1 items-center"
                  >
                    <span className="text-white hover:underline uppercase">
                      Messages of Unity{' '}
                    </span>
                    <img
                      src="/assets/images/heartIcon.png"
                      className="h-4 w-auto"
                      alt=""
                    />
                  </Link>
                </div>
                {!router.asPath.includes(
                  '/life-saving-individual-first-aid-kit'
                ) && (
                  <div className="hidden gap-9 text-15px tracking-0.04em font-bold lg:flex">
                    {router.asPath.includes('/') ||
                    router.asPath.includes('/donation') ? (
                      <>
                        <Link
                          href={
                            isMatchLocal ===
                            `life-saving-individual-first-aid-kit-match`
                              ? `/life-saving-individual-first-aid-kit-match/${query}`
                              : isTodayLocal
                              ? `/life-saving-individual-first-aid-kit-today/${query}`
                              : `/life-saving-individual-first-aid-kit/${query}`
                          }
                          aria-label="LEARN MORE"
                        >
                          <span className="text-white hover:underline">
                            LEARN MORE
                          </span>
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link
                          href="https://whitestork.us/about"
                          aria-label="ABOUT"
                        >
                          <span className="text-white hover:underline">
                            ABOUT
                          </span>
                        </Link>
                        <Link
                          href="https://whitestork.us/programs"
                          aria-label="PROGRAMS"
                        >
                          <span className="text-white hover:underline">
                            PROGRAMS
                          </span>
                        </Link>
                        <Link
                          href="https://whitestork.us/resources"
                          aria-label="RESOURCES"
                        >
                          <span className="text-white hover:underline">
                            RESOURCES
                          </span>
                        </Link>
                        <Link
                          href="https://whitestork.us/news-media"
                          aria-label="NEWS & MEDIA"
                        >
                          <span className="text-white hover:underline">
                            NEWS & MEDIA
                          </span>
                        </Link>
                      </>
                    )}
                  </div>
                )}

                <div>
                  {(router.asPath.includes('/') ||
                    router.asPath.includes(
                      '/life-saving-individual-first-aid-kit'
                    ) ||
                    router.asPath.includes('/donation') ||
                    router.asPath.includes('/monthly-donors-thank-you')) && (
                    <Link
                      href={
                        isMatchLocal?.includes(
                          'life-saving-individual-first-aid-kit-match'
                        )
                          ? `/donation-match`
                          : isTodayLocal
                          ? `/donation-today${query}`
                          : `/donation${query}`
                      }
                    >
                      <button
                        className="whitespace-nowrap rounded-md bg-yellow-900 p-2 text-sm font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-15px"
                        data-event_name="cta_click"
                        data-click_location="nav"
                      >
                        SAVE A LIFE
                      </button>
                    </Link>
                  )}

                  {router.asPath.includes('/test-form-everyaction') && (
                    <button
                      className="whitespace-nowrap rounded-md bg-yellow-900 p-2 text-sm font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-15px"
                      onClick={() =>
                        scrolltoId('iframe', window.innerWidth <= 768 ? 0 : 50)
                      }
                      data-event_name="cta_click"
                      data-click_location="nav"
                    >
                      DONATE NOW
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </Container>
      </div>

      {isOpenNav && <NavBarSlide />}
    </header>
  );
};

export default Header;
