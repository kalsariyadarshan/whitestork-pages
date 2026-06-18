// import Link from "next/link";
import dynamic from 'next/dynamic';

import Container from '@/layouts/Container';
// import GoogleIcon from "@/public/assets/Icons/GoogleIcon";
// import LinkedInIcon from "@/public/assets/Icons/LinkedInIcon";
import React, { useState } from 'react';
import PauseIcon from '@/components/Icons/PauseIcon';
import { useRouter } from 'next/router';
import PlayIconFill from '../Icons/PlayIconFill';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const Mission = ({ className }: { className?: string }) => {
  const [play, setPlay] = useState(false);
  const [isShowImg, setIsShowImg] = useState(true);
  const router = useRouter();
  const currentPagePath = router.asPath;

  const handlePlayVideo = () => {
    setPlay(true);
    setTimeout(() => setIsShowImg(false), 100);
  };

  const handlePauseVideo = () => {
    setPlay(false);
    setIsShowImg(false);
  };

  return (
    <div className={`${className} bg-gray-25`}>
      <Container>
        <div className="flex flex-col justify-center py-4 md:flex-row items-start">
          <div className="mr-5 w-full gap-5 md:!mr-10 lg:!mr-74px max-w-[552px]">
            <div className="relative">
              <div className="h-full">
                <div
                  className={`embed-container vid-rouded relative h-full w-full overflow-hidden ${
                    isShowImg && '!rounded-[14px]'
                  }`}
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
                    // url="https://drive.google.com/file/d/1GrAmwVMPxdQTduVpgR55bATCLOINbAfg/view"
                    url="https://player.vimeo.com/video/837487977?h=49ce8da105&badge=0&autopause=0&player_id=0&app_id=58479&&autoplay=0"
                  />

                  <img
                    src="/assets/images/WilliamMcNulty.webp"
                    alt="WilliamMcNulty.webp"
                    className={`${
                      isShowImg
                        ? 'z-20 opacity-100 block'
                        : 'z-0 opacity-0 duration-1000 hidden'
                    } absolute w-full`}
                  />
                  {/* <iframe
                    src="https://player.vimeo.com/video/837487977?h=49ce8da105&badge=0&autopause=0&player_id=0&app_id=58479&&autoplay=0"
                    allowFullScreen
                  ></iframe> */}
                </div>

                {/* <iframe
                    src="https://player.vimeo.com/video/342787403?&autoplay=1&loop=1&title=0&byline=0&portrait=0&muted=1&#t=235s"
                    allowFullScreen="true"
                    webkitallowfullscreen="true"
                    mozallowfullscreen="true"
                  ></iframe> */}
                {/* </div> */}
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
            <div className="mt-4 flex justify-between">
              <p className="font-Merriweather text-15px font-normal text-base-800 lg:text-lg">
                <span className="font-bold">William McNulty /</span>
                <br className="block lg:hidden"></br> Head of Mission
              </p>
              {/* <div className="flex gap-2">
                <div>
                  <Link
                    href="https://www.linkedin.com/in/wmcnulty/"
                    target="_blank"
                    aria-label="LinkedInIcon"
                  >
                    <LinkedInIcon color="#002a57b3" />
                  </Link>
                </div>
                <div>
                  <Link
                    href="https://www.google.com/search?q=william+mcnulty"
                    target="_blank"
                    aria-label="GoogleIcon"
                  >
                    <GoogleIcon color="#002a57b3" />
                  </Link>
                </div>
              </div> */}
            </div>
          </div>
          <div
            className={`mt-0 flex w-full ${
              currentPagePath !== '/life-saving-individual-first-aid-kit'
                ? 'lg:max-w-[637px]'
                : 'lg:max-w-[537px]'
            } flex-col items-start justify-start gap-4 lg:mt-9`}
          >
            <img
              src="./assets/images/FeqsBorder.webp"
              className="mt-7 md:mt-0"
              alt="FeqsBorder.webp"
            />
            <h2 className="text-34px font-bold leading-[120%] text-base-800 lg:text-38px">
              Our mission: Give every Ukrainian the means to survive.
            </h2>
            <div>
              <p className="font-Merriweather text-15px font-normal text-base-800">
                The men and women fighting in Ukraine are not professional
                soldiers. They are civilians who have been thrust into this war
                of national survival.
              </p>
              <br></br>

              <p className="font-Merriweather text-15px font-normal text-base-800">
                As veterans, we’ve seen the horrors of war and know how to
                deliver aid directly to the front. No middlemen, no BS. Your
                humanitarian aid to Ukraine means their survival.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
export default Mission;
