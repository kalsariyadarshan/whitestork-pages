import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import Typewriter from 'typewriter-effect';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const Hero = () => {
  const router = useRouter();

  const query = router.asPath.split('?')[1]
    ? `?${router.asPath.split('?')[1]}`
    : '';

  const isMatch = router.asPath.includes('-match');
  const isToday = router.asPath.includes('-today');

  return (
    <div className="relative h-full w-full lg:bg-transparent bg-base-900 lg:bg-LifeSavingIndividualFirstAidKit-hero-img bg-no-repeat bg-cover bg-bottom">
      {!isMatch && (
        <div className="bg-yellow-900 hidden md:block">
          <p className="text-15px font-normal font-Merriweather text-center text-base-900 py-10px leading-160">
            Ukraine is facing a shortage of individual first aid kits (IFAKs).
          </p>
        </div>
      )}
      <div className="relative z-10 overflow-visible lg:overflow-hidden pt-58px">
        <div className="max-w-[1220px] mx-auto px-5">
          <div className="flex h-full w-full flex-col items-center justify-between lg:flex-row">
            <div className="z-50 flex w-full h-full flex-col lg:w-2/5 md:w-2/3 items-start">
              {isMatch && (
                <img
                  src="/assets/images/donation-match-badge.png"
                  className="mb-5 max-w-[125px] md:max-w-[143px]"
                  alt=""
                />
              )}

              {isMatch ? (
                <h1 className="font-bold leading-116 text-white text-4xl md:text-42px max-w-[490px] mb-5">
                  Send a life-saving individual first aid kit (IFAK) to Ukraine.
                  <br></br>
                  <div className="!text-yellow-900">
                    Your donation will be matched by TAWANI Foundation.
                  </div>
                </h1>
              ) : (
                <h1 className="font-bold leading-116 text-white text-38px md:text-42px max-w-[490px] mb-5">
                  Send a life-saving individual first aid kit (IFAK) to Ukraine.
                  <br></br>
                  <div className="!text-yellow-900 inline xl:whitespace-pre lg:whitespace-pre-wrap md:whitespace-pre">
                    We'll hand-deliver to
                    <div className="min-h-[49px]">
                      <Typewriter
                        options={{
                          strings: [
                            'Bakhmut.',
                            'Kharkiv.',
                            'Kherson.',
                            'Kyiv.',
                            'Mykolaiv.',
                            'Sumy.',
                            'Zaporizhzhia.',
                          ],
                          autoStart: true,
                          loop: true,
                        }}
                      />
                    </div>
                  </div>
                </h1>
              )}

              <p className="font-Merriweather text-15px text-white font-normal mb-6">
                It takes just 2 minutes. All donations are tax-deductible.
              </p>
              <div className="w-full text-28px md:text-3xl mb-8">
                <Link
                  href={
                    isMatch
                      ? `/donation-match${query}`
                      : isToday
                      ? `/donation-today${query}`
                      : `/donation${query}`
                  }
                >
                  <button
                    className={`whitespace-nowrap rounded-md bg-yellow-900 text-base font-bold text-base-800 duration-300 hover:bg-yellow-800  md:text-lg ${
                      isMatch ? 'px-11 py-3' : 'p-2 px-11 py-3 md:px-14'
                    }`}
                    data-event_name="cta_click"
                    data-click_location="header"
                  >
                    SAVE A LIFE
                  </button>
                </Link>
              </div>
              <div className="mb-8 flex flex-col items-start justify-start w-full">
                <h2 className="font-Merriweather text-32px text-yellow-900 font-normal mb-2">
                  111,534
                </h2>
                <p className="font-Merriweather text-sm text-white font-light">
                  IFAKs already delivered
                </p>
              </div>
            </div>
            <div
              className={`overflow-hidden lg:-mb-0 -mb-310px lg:w-[55%] md:w-3/5 sm:w-5/6 w-full h-full bg-transparent !rounded-[14px] ${
                isMatch ? 'video-size-match' : ' video-size'
              }`}
            >
              <ReactPlayer
                url="/Hero.mp4"
                autoPlay
                loop
                muted
                playing={true}
                playsinline
                style={{
                  width: ' 1200px !important',
                  height: 'auto !important',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
