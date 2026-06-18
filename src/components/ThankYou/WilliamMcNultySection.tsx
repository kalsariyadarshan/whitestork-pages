import Container from '@/layouts/Container';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import PauseIcon from '../Icons/PauseIcon';
import { useRouter } from 'next/router';
import PlayIconFill from '../Icons/PlayIconFill';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const WilliamMcNultySection = () => {
  const router = useRouter();
  const isMatch = router.asPath.includes('-match');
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
    <div>
      <Container>
        <div className="flex flex-col justify-center items-start max-w-[585px] w-full mx-auto">
          <div className="w-full gap-5 pb-5 md:pb-6">
            <div className="relative">
              <div className="h-full">
                <div className={`embed-container relative h-full w-full`}>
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
                    url="https://player.vimeo.com/video/872846640?h=78a8bbc399"
                  />
                  <img
                    src="../assets/images/ThankYou.png"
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
            {isMatch && (
              <p className="font-Merriweather flex text-sm font-bold text-base-800 leading-150 mt-3">
                <span>William McNulty</span> /
                <span className="text-sm font-normal"> Head of Mission</span>
              </p>
            )}
          </div>
          <div className="font-Merriweather text-15px md:text-xl font-normal leading-160 text-base-900 mb-8">
            <p>
              In the next few weeks, the White Stork team will deliver your
              IFAKs directly to a Ukrainian defender on the frontline. These men
              and women are civilians - not professional soldiers - who have
              been thrust into this war.
            </p>
            <br />
            <p>
              Your IFAKs give them a significantly higher chance of survival in
              case of traumatic injury. Our mission is simple: give every
              Ukrainian the means to survive. No middlemen. No aid depots. No
              BS.
            </p>
          </div>
          {isMatch ? (
            <div className="flex flex-col w-full items-start">
              <p className="font-Merriweather flex flex-col text-lg font-bold text-base-800 lg:text-lg leading-200">
                William McNulty
              </p>
              <img
                src="./assets/images/WilliamMcNultySign.png"
                alt="WilliamMcNultySign"
                className="w-44 md:w-[171px]"
              />
            </div>
          ) : (
            <div className="flex justify-between w-full items-center">
              <p className="font-Merriweather flex flex-col text-lg font-bold text-base-800 lg:text-lg leading-200">
                <span>William McNulty</span>
                <span className="text-sm font-normal">Head of Mission</span>
              </p>
              <img
                src="./assets/images/WilliamMcNultySign.png"
                alt="WilliamMcNultySign"
                className="w-44 md:w-56"
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default WilliamMcNultySection;
