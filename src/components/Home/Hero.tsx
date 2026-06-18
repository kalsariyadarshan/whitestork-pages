import React, { useEffect, useState } from 'react';

import Container from '@/layouts/Container';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import Link from 'next/link';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const Hero = () => {
  const router = useRouter();
  // const scrolltoId = (id: string, offsetTop: number) => {
  //   const access = document.getElementById(id);
  //   if (access && typeof window !== 'undefined') {
  //     window.scrollTo({
  //       top: Number(access?.offsetTop) - offsetTop,
  //       behavior: 'smooth',
  //     });
  //   }
  // };

  const query = router.asPath.split('?')[1]
    ? `?${router.asPath.split('?')[1]}`
    : '';

  const [isMatchLocal, setIsMatchLocal] = useState<string | null>('');
  const [isTodayLocal, setIsTodayLocal] = useState<string | null>('');

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const getLocalItem = window.localStorage.getItem('isMatch');
      setIsMatchLocal(getLocalItem);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const getLocalItem = window.localStorage.getItem('isToday');
      setIsTodayLocal(getLocalItem);
    }
  }, []);

  return (
    <div className="relative h-full w-full bg-white">
      <div className="relative z-10 bg-base-800 pt-10 md:pb-10 overflow-hidden">
        <Container>
          <div className="flex h-full w-full max-w-5xl flex-col items-center justify-between py-8 md:flex-row md:py-45px">
            <div className="z-50 flex w-full flex-col items-center gap-5 lg:w-1/2 md:w-2/3 md:items-start md:gap-10">
              <h1 className="font-bold leading-tight text-white text-44px">
                Donate a first aid kit.{' '}
                <span className="text-yellow-900">Save a Ukrainian life.</span>
              </h1>

              <p className="font-Merriweather text-15px text-white font-normal">
                We are US veterans delivering individual first aid kits (IFAKs)
                directly to the frontlines. Help us save Ukraine&apos;s wounded
                fighters.
              </p>
              <div className="grid w-full grid-cols-2 text-28px sm:grid-cols-3 md:text-3xl">
                <div>
                  <h3 className="font-bold text-white">$7.1M</h3>
                  <p className="font-Merriweather text-sm text-white md:text-base">
                    raised
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-white">111,534</h3>
                  <p className="font-Merriweather text-sm text-white md:text-base">
                    IFAKs delivered
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-white">501(c)(3)</h3>
                  <p className="font-Merriweather text-sm text-white md:text-base lg:whitespace-nowrap">
                    Tax-deductible donations
                  </p>
                </div>
              </div>
              <div className="flex w-full gap-8">
                <div>
                  <Link
                    href={
                      isMatchLocal?.includes(
                        'life-saving-individual-first-aid-kit-match'
                      )
                        ? `/donation-match${query}`
                        : isTodayLocal
                        ? `/donation-today${query}`
                        : `/donation${query}`
                    }
                  >
                    <button
                      // onClick={() =>
                      //   scrolltoId('iframe', window.innerWidth <= 768 ? 0 : 50)
                      // }
                      data-event_name="cta_click"
                      data-click_location="header"
                      className="whitespace-nowrap rounded-md bg-yellow-900 p-2 px-8 py-3 text-base font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-8 md:text-lg"
                    >
                      {router.asPath.includes('/')
                        ? 'SAVE A LIFE'
                        : 'DONATE NOW'}
                    </button>
                  </Link>
                </div>
                <div className="hidden lg:block">
                  <Link
                    href={
                      isMatchLocal?.includes(
                        'life-saving-individual-first-aid-kit-match'
                      )
                        ? `/life-saving-individual-first-aid-kit-match${query}`
                        : isTodayLocal
                        ? `/life-saving-individual-first-aid-kit-today${query}`
                        : `/life-saving-individual-first-aid-kit${query}`
                    }
                  >
                    <button
                      className="whitespace-nowrap rounded-md border border-yellow-900 px-8 py-3 text-lg font-bold text-white duration-300 hover:bg-white hover:text-base-800"
                      // onClick={() => scrolltoId('partnered', 0)}
                      data-event_name="learn_more"
                      data-click_location="header"
                    >
                      LEARN MORE
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="w-1/2"></div>
            {/* <div className="w-full -bottom-20 md:w-1/3 z-10 md:left-[480px] h-[200px] md:h-full absolute bg-hero-img-gradient-mobile bg-cover bg-center bg-no-repeat md:top-0 md:bg-hero-img-gradient"></div> */}
          </div>
        </Container>
        <div className="sm:block hidden absolute top-0 left-0 right-0 bottom-0 bg-cover bg-center bg-no-repeat object-cover">
          <div className="absolute flex h-full w-full bg-cover bg-center bg-no-repeat md:top-0 ">
            <div
              className="video-full max-w-[1200px] relative right-0 ml-auto md:w-[56%]"
              style={{ backdropFilter: `blur(7.5px)` }}
            >
              <div className="bg-hero-img-gradient-mobile md:bg-hero-img-gradient absolute top-0 left-0 right-0 bottom-0" />

              <div
                className="absolute -z-10 w-full md:h-full bg-cover bg-center"
                style={{ width: '100%', height: '100%' }}
              >
                <img
                  src="/thumb.webp"
                  width="100%"
                  height="100%"
                  alt="thumb.webp"
                />
              </div>

              <ReactPlayer
                className="absolute -z-10 w-full md:h-full"
                playing
                playsinline
                height="100%"
                width="100%"
                loop
                muted
                url="https://customer-3v2khu4hrcyv8xtk.cloudflarestream.com/a0ecb417b6c00dc6a72315f7eba53aba/manifest/video.m3u8"
              />
            </div>
          </div>
        </div>

        <div className="sm:hidden relative h-[390px]">
          <div className="absolute bottom-0 w-full h-[400px]">
            <div
              className="video-full h-full relative"
              style={{ backdropFilter: `blur(7.5px)` }}
            >
              <div
                className="absolute -z-10 w-full md:h-full bg-cover bg-center"
                style={{ width: '100%', height: '100%' }}
              >
                <img
                  src="/thumb.webp"
                  width="100%"
                  height="100%"
                  alt="thumb.webp"
                />
              </div>

              <div className="bg-hero-img-gradient-mobile z-10 md:bg-hero-img-gradient absolute top-0 left-0 right-0 bottom-0" />
              <ReactPlayer
                className="-z-10 w-full object-cover md:h-full"
                playing
                playsinline
                loop
                muted
                url="https://customer-3v2khu4hrcyv8xtk.cloudflarestream.com/a0ecb417b6c00dc6a72315f7eba53aba/manifest/video.m3u8"
              />
            </div>
          </div>
        </div>

        {/* <div className="md:hidden relative z-0 flex h-[172px] w-full items-center justify-between md:absolute md:right-0 md:top-0 md:h-full">
          <div className="hidden w-1/3 md:block"></div>
          <div className="h-full w-[1200px] bg-cover bg-center bg-no-repeat object-cover md:w-[56%]">
            <div className="relative -top-1 h-full w-full bg-cover bg-center bg-no-repeat md:top-0 ">
              <div className="video-full">
                <div className=" bg-hero-img-gradient-mobile md:bg-hero-img-gradient absolute top-0 left-0 right-0 bottom-0" />
                <ReactPlayer
                  width="100%"
                  height="100%"
                  className="absolute -z-10 min-h-[430px] w-full object-cover md:h-full"
                  playing
                  loop
                  muted
                  url="https://player.vimeo.com/video/837488364?h=5a1236770b&badge=0&autopause=0&player_id=0&app_id=58479"
                />
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Hero;
