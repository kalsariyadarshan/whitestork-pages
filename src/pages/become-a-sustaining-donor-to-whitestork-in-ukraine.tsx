import PauseIcon from '@/components/Icons/PauseIcon';
import PlayIconFill from '@/components/Icons/PlayIconFill';
import SustainingDonorsCard from '@/components/SustainingDonors/SustainingDonorsCard';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import SustainingDonorsHeader from '@/layouts/SustainingDonorsHeader';
import { NextPageContext } from 'next';
import dynamic from 'next/dynamic';
import { parseCookies } from 'nookies';
import { useState } from 'react';
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const Index = ({
  utm_adid,
  uqaid,
  vmd,
  utm_campaign,
  utm_medium,
  utm_source,
}: {
  utm_adid: string;
  uqaid: string;
  vmd: string;
  utm_campaign: string;
  utm_medium: string;
  utm_source: string;
}) => {
  const utmData = {
    utm_adid,
    uqaid,
    vmd,
    utm_campaign,
    utm_medium,
    utm_source,
  };
  const [play, setPlay] = useState(false);
  const [isShowImg, setIsShowImg] = useState(true);

  const handlePlayVideo = () => {
    setPlay(true);
    setTimeout(() => setIsShowImg(false), 100);
  };

  const handlePauseVideo = () => {
    setPlay(false);
    setIsShowImg(false);
  };
  return (
    <div className="w-full font-Montserrat text-white antialiased">
      <Meta
        title="Become a Sustaining Donor to WhiteStork in Ukraine"
        description="Become a Sustaining Donor to WhiteStork in Ukraine"
      />
      <div className="mx-auto w-full !bg-[#0D2954]">
        <SustainingDonorsHeader />
        <main className="text-xl">
          <div className="md:mt-9 mt-50px px-5">
            <h1 className="text-white text-center font-Montserrat text-32px md:text-42px max-w-[715px] mx-auto font-bold leading-130 md:leading-116">
              Help Save Lives Every Month. Become a Sustaining Donor.
            </h1>
            <p className="text-white text-center font-Montserrat text-base max-w-[790px] mx-auto font-light leading-160 mt-4 md:mt-5">
              Your generosity has already made a difference. Become a sustaining
              donor to ensure continuous support for Ukraine's most critical
              needs.
            </p>
            <SustainingDonorsCard utmData={utmData} />
            <p className="text-white text-center py-50px md:py-30px font-Merriweather text-base font-light leading-160 px-2 sm:px-0">
              Join over{' '}
              <span className="font-bold text-yellow-900/90">7,000</span> donors
              who have donated more than once.
            </p>
            <p className="text-white text-center font-Merriweather text-15px font-light leading-175 max-w-[900px] mx-auto mb-60px md:mb-0 px-2 sm:px-0">
              We buy and assemble IFAKs in bulk and hand-deliver them to the
              frontline to stretch the impact of every dollar you donate.{' '}
              <span className="font-bold">
                All donations are tax-deductible.
              </span>{' '}
              Donations do not cover processing fees.{' '}
              <span className="md:hidden inline">
                *Approximate number of IFAKs sent over 1 year.
              </span>
            </p>
            <p className="text-white text-center font-Merriweather text-15px font-light leading-175 mx-auto mb-60px md:mb-[90px] md:block hidden">
              *Approximate number of IFAKs sent over 1 year.
            </p>
            <div className="max-w-[652px] mx-auto">
              <div className="relative">
                <div className="h-full">
                  <div
                    className={`embed-container relative h-full w-full !rounded-[14px]`}
                  >
                    <ReactPlayer
                      onPlay={handlePlayVideo}
                      playing={play}
                      controls={false}
                      width="100%"
                      height="100%"
                      style={{
                        opacity: isShowImg ? 0 : 1,
                        display: isShowImg ? 'none' : 'block',
                      }}
                      url="https://player.vimeo.com/video/1039706704?h=6e4538f921"
                    />
                    <img
                      src="../assets/images/sustaining-donors-thum.webp"
                      alt="ThankYou.png"
                      className={`${
                        isShowImg
                          ? 'z-20 opacity-100 block'
                          : 'z-0 opacity-0 duration-1000 hidden'
                      } absolute w-full`}
                    />
                  </div>
                </div>
                {!play ? (
                  <button
                    className="absolute left-18px top-18px cursor-pointer z-30"
                    onClick={() => handlePlayVideo()}
                    data-event_name="video_play"
                    aria-label="video_play"
                  >
                    <div className="flex h-10 w-12 items-center justify-center rounded-lg bg-yellow-900 lg:h-65px lg:w-75px">
                      <PlayIconFill className="h-[17px] w-[13px] lg:h-[28px] lg:w-[22px]" />
                    </div>
                  </button>
                ) : (
                  <button
                    className="absolute left-18px top-18px cursor-pointer z-30"
                    onClick={() => handlePauseVideo()}
                  >
                    <div className="flex h-10 w-12 items-center justify-center rounded-lg bg-yellow-900 lg:h-65px lg:w-75px">
                      <PauseIcon className="h-[17px] w-[13px] lg:h-[28px] lg:w-[22px]" />
                    </div>
                  </button>
                )}
              </div>
            </div>
            <h3 className="text-white font-Montserrat text-center mt-5 md:mt-6 text-26px md:text-4xl font-bold leading-[130%] md:max-w-[470px] max-w-[338px] mx-auto">
              Real Impact, Real Lives: Your Support in Action
            </h3>
            <div className="md:max-w-[650px] max-w-[270px] bg-[#17335E] p-30px md:py-[34px] md:px-[54px] mx-auto rounded-10px md:mt-[90px] my-60px md:mb-[120px] flex md:flex-row flex-col justify-between">
              <div className="flex flex-col gap-4 items-center">
                <img
                  src="/assets/images/bag.png"
                  className="w-[62px] h-auto"
                  alt=""
                />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-white text-center font-Merriweather text-[30px] md:text-4xl font-bold leading-120">
                    Over 111,534
                  </h3>
                  <p className="text-white text-center font-Merriweather text-lg md:text-2xl font-normal leading-140">
                    IFAKs Delivered
                  </p>
                </div>
              </div>
              <img
                src="/assets/images/Line.png"
                className="px-5 h-[122px] my-auto md:block hidden"
                alt=""
              />
              <img
                src="/assets/images/mobile-line.png"
                className="py-10 max-w-[122px] block md:hidden mx-auto"
                alt=""
              />
              <div className="flex flex-col gap-4 md:gap-3 items-center justify-center">
                <img
                  className="w-[74px]"
                  src="./assets/images/PlatinumTranse.svg"
                  alt="SilverTrans"
                />
                <p className="text-white text-center font-Montserrat text-base font-normal leading-130 max-w-[210px]">
                  Highest-rated by Candid, the world's largest nonprofit
                  database.
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;

export const getServerSideProps = (context: NextPageContext) => {
  const { req } = context;

  if (req && req.headers && req.headers.cookie) {
    const cookies = parseCookies(context);

    const utm_adid = cookies['utm_adid'] || '-';
    const uqaid = cookies['uqaid'] || '-';
    const vmd = cookies['vmd'] || '-';
    const utm_campaign = cookies['utm_campaign'] || '-';
    const utm_medium = cookies['utm_medium'] || '-';
    const utm_source = cookies['utm_source'] || '-';

    return {
      props: {
        utm_adid,
        uqaid,
        vmd,
        utm_campaign,
        utm_medium,
        utm_source,
      },
    };
  }

  return {
    props: {},
  };
};
