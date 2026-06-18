import dynamic from 'next/dynamic';
import ChevronPlayIcon from '../Icons/ChevronPlayIcon';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

export const SwiperSlideConatiner = ({
  play,
  isShowImg,
  url,
  img,
  onPlay,
  onPause,
}: {
  play: boolean;
  isShowImg: boolean;
  url: string;
  img: string;
  onPlay: () => void;
  onPause: () => void;
}) => {
  return (
    <div className="h-auto relative mx-auto w-full">
      <div className={`embed-container relative h-full w-full overflow-hidden`}>
        <ReactPlayer
          onPlay={onPlay}
          playing={play}
          controls={false}
          width="100%"
          height="100%"
          style={{
            opacity: isShowImg ? 0 : 1,
            display: isShowImg ? 'none' : 'block',
            borderRadius: 0,
          }}
          url={`${url}`}
        />

        <img
          src={`${img}`}
          alt="Swiper Video Image"
          className={`${
            isShowImg
              ? 'z-20 opacity-100 block'
              : 'z-0 opacity-0 duration-1000 hidden'
          } absolute w-full`}
        />
      </div>
      {!play ? (
        <div
          className={`absolute top-1/2 z-[100] left-1/2 -translate-x-1/2 -translate-y-1/2 playBtn cursor-pointer`}
          onClick={onPlay}
        >
          <ChevronPlayIcon />
        </div>
      ) : (
        <div
          className="w-full h-full absolute top-1/2 z-[100] left-1/2 -translate-x-1/2 -translate-y-1/2 playBtn cursor-pointer"
          onClick={onPause}
        ></div>
      )}
    </div>
  );
};
