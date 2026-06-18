import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';
import Container from '@/layouts/Container';
import Quotes from '@/components/Icons/Quotes';

import { Swiper, SwiperSlide } from 'swiper/react';
import {
  EffectCoverflow,
  Mousewheel,
  Navigation,
  Pagination,
  Virtual,
} from 'swiper';
import { NavigationButton } from './navigationButtons';
import { SwiperSlideConatiner } from './SwiperSlideContainer';

const breakpoints = {
  '1440': {
    slidesPerView: 3,
    spaceBetween: 100,
    coverflowEffect: {
      rotate: 0,
      stretch: -50,
      depth: 200,
      modifier: 1,
      slideShadows: false,
    },
  },
  '1024': {
    slidesPerView: 3,
    spaceBetween: 100,
    coverflowEffect: {
      rotate: 0,
      stretch: 20,
      depth: 140,
      modifier: 1,
      slideShadows: false,
    },
  },
  '0': {
    slidesPerView: 1,
    spaceBetween: 100,
  },
};

const StoriesFromTheFrontlines = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [disable, setDisable] = useState(false);

  const [play1, setPlay1] = useState(false);
  const [play2, setPlay2] = useState(false);
  const [play3, setPlay3] = useState(false);
  const [play4, setPlay4] = useState(false);
  const [play5, setPlay5] = useState(false);

  const [isShowImg1, setIsShowImg1] = useState(true);
  const [isShowImg2, setIsShowImg2] = useState(true);
  const [isShowImg3, setIsShowImg3] = useState(true);
  const [isShowImg4, setIsShowImg4] = useState(true);
  const [isShowImg5, setIsShowImg5] = useState(true);

  const [screenWidth, setScreenWidth] = useState<any>(
    typeof window === 'object' ? window.innerWidth : 791
  );

  const handlePlayVideo1 = () => {
    setPlay1(true);
    setTimeout(() => setIsShowImg1(false), 700);
  };
  const handlePauseVideo1 = () => {
    setPlay1(false);
    setIsShowImg1(false);
  };
  const handlePlayVideo2 = () => {
    setPlay2(true);
    setTimeout(() => setIsShowImg2(false), 700);
  };
  const handlePauseVideo2 = () => {
    setPlay2(false);
    setIsShowImg2(false);
  };
  const handlePlayVideo3 = () => {
    setPlay3(true);
    setTimeout(() => setIsShowImg3(false), 700);
  };
  const handlePauseVideo3 = () => {
    setPlay3(false);
    setIsShowImg3(false);
  };
  const handlePlayVideo4 = () => {
    setPlay4(true);
    setTimeout(() => setIsShowImg4(false), 700);
  };
  const handlePauseVideo4 = () => {
    setPlay4(false);
    setIsShowImg4(false);
  };
  const handlePlayVideo5 = () => {
    setPlay5(true);
    setTimeout(() => setIsShowImg5(false), 700);
  };
  const handlePauseVideo5 = () => {
    setPlay5(false);
    setIsShowImg5(false);
  };

  const ClickNextHandler = () => {
    setIsShowImg1(true);
    setIsShowImg2(true);
    setIsShowImg3(true);
    setIsShowImg4(true);
    setIsShowImg5(true);
    setPlay1(false);
    setPlay2(false);
    setPlay3(false);
    setPlay4(false);
    setPlay5(false);
  };

  const SwiperData = [
    {
      id: 0,
      play: false,
      isShowImg: true,
      url: '',
      img: '/assets/images/swiper/swiperimage5.png',
      onPlay: () => {},
      onPause: () => {},
    },
    {
      id: 1,
      play: play1,
      isShowImg: isShowImg1,
      url: 'https://player.vimeo.com/video/899224682?h=8b178388de',
      img: '/assets/images/swiper/swiperimage1.png',
      onPlay: () => handlePlayVideo1(),
      onPause: () => handlePauseVideo1(),
    },
    {
      id: 2,
      play: play2,
      isShowImg: isShowImg2,
      url: 'https://vimeo.com/850573519/9dd4b3e8e4',
      img: '/assets/images/swiper/swiperimage2.png',
      onPlay: () => handlePlayVideo2(),
      onPause: () => handlePauseVideo2(),
    },
    {
      id: 3,
      play: play3,
      isShowImg: isShowImg3,
      url: 'https://player.vimeo.com/video/860872973?h=fc0ba72629',
      img: '/assets/images/swiper/swiperimage3.png',
      onPlay: () => handlePlayVideo3(),
      onPause: () => handlePauseVideo3(),
    },
    {
      id: 4,
      play: play4,
      isShowImg: isShowImg4,
      url: 'https://vimeo.com/850573456/e028979b57',
      img: '/assets/images/swiper/swiperimage4.png',
      onPlay: () => handlePlayVideo4(),
      onPause: () => handlePauseVideo4(),
    },
    {
      id: 5,
      play: play5,
      isShowImg: isShowImg5,
      url: 'https://player.vimeo.com/video/899221693?h=212f08f34b',
      img: '/assets/images/swiper/swiperimage5.png',
      onPlay: () => handlePlayVideo5(),
      onPause: () => handlePauseVideo5(),
    },
    {
      id: 6,
      play: false,
      isShowImg: true,
      url: '',
      img: '/assets/images/swiper/swiperimage1.png',
      onPlay: () => {},
      onPause: () => {},
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative">
      <Container className="pt-0 md:pt-[90px]">
        <div className="w-full flex flex-col justify-center items-center">
          <div className="max-w-[591px] mb-18px">
            <h2 className="text-38px font-bold font-Montserrat text-base-900 text-center">
              Stories from the frontlines:
            </h2>
            <div className="min-h-[110px]">
              <div className="flex gap-1 md:h-[90px] items-end mb-14px">
                <div className="flex items-start h-full"></div>
                <p className="font-Merriweather flex gap-2 text-sm sm:text-base md:text-lg font-light max-w-xl text-base-900 leading-150">
                  <sup>
                    <span>
                      <Quotes />
                    </span>
                  </sup>
                  {currentSlide === 1 && (
                    <span>
                      Every unit out of that 1,000 IFAKs can help save someones
                      life!
                    </span>
                  )}

                  {currentSlide === 2 && (
                    <span>
                      Many of the soldiers who will receive these IFAKs will
                      survive and they'll be able to return to their families.
                    </span>
                  )}

                  {currentSlide === 3 && (
                    <span>
                      I want to convey a huge gratitude to the people who take
                      every penny away from their families and as a result we
                      have IFAKs that save lives.
                    </span>
                  )}

                  {currentSlide === 4 && (
                    <span>
                      These IFAK packs and their simple components save the
                      lives of our soldiers. Thank you!
                    </span>
                  )}

                  {currentSlide === 5 && (
                    <span className="font-bold">
                      We’ve delivered over 50,000 IFAKs to the frontlines. 1
                      IFAK delivered = 1 saved life!
                    </span>
                  )}
                </p>
              </div>
              <p className="text-right font-Merriweather text-xl font-bold text-base-900 h-4">
                {currentSlide === 1 && '— Yulia, Combat Medic'}
                {currentSlide === 2 && '— Serhii, Combat Medic'}
                {currentSlide === 3 &&
                  '— Lilia, Commander of the Medical Unit.'}
                {currentSlide === 4 && '— Oleh, Combat Medic'}
              </p>
            </div>
          </div>
        </div>
      </Container>
      <div className="block lg:hidden">
        <NavigationButton
          currentSlide={currentSlide}
          disable={disable}
          onClickPrev={() => {
            setDisable(true);
            ClickNextHandler();
            if (currentSlide > 1) {
              setCurrentSlide(currentSlide - 1);
            } else {
              setCurrentSlide(5);
            }
            setTimeout(() => {
              setDisable(false);
            }, 550);
          }}
          onClickNext={() => {
            setDisable(true);
            ClickNextHandler();
            if (currentSlide < 5) {
              setCurrentSlide(currentSlide + 1);
            } else {
              setCurrentSlide(1);
            }
            setTimeout(() => {
              setDisable(false);
            }, 550);
          }}
          isMobile={'mobile'}
        />
      </div>
      <div className="md:my-12 my-0 md:pb-0 pb-6 lg:block hidden">
        <div className="max-w-[1800px] newSwiper mx-auto overflow-hidden relative">
          <Swiper
            breakpoints={breakpoints}
            pagination={{
              clickable: true,
            }}
            navigation={{
              prevEl: '#prev-btn1',
              nextEl: '#next-btn1',
            }}
            onInit={(swiper) => {
              swiper.allowTouchMove = false;
            }}
            speed={750}
            slidesPerView={'auto'}
            effect={'coverflow'}
            modules={[Mousewheel, Virtual, EffectCoverflow, Navigation]}
            initialSlide={0}
            coverflowEffect={{
              rotate: 0,
              stretch: -50,
              depth: 200,
              modifier: 1,
              slideShadows: false,
            }}
            followFinger={false}
          >
            {SwiperData &&
              SwiperData.map(
                (swiperItem: {
                  play: boolean;
                  isShowImg: boolean;
                  url: string;
                  img: string;
                  onPlay: () => void;
                  onPause: () => void;
                }) => (
                  <SwiperSlide>
                    {screenWidth >= 1024 && (
                      <SwiperSlideConatiner
                        play={swiperItem.play}
                        isShowImg={swiperItem.isShowImg}
                        url={swiperItem.url}
                        img={swiperItem.img}
                        onPlay={swiperItem.onPlay}
                        onPause={swiperItem.onPause}
                      />
                    )}
                  </SwiperSlide>
                )
              )}
          </Swiper>
          <div className="absolute top-0 -left-20 lg:-left-8 xl:-left-5 2xl:-left-10 lg:block hidden z-[100]">
            <img src="./assets/images/White-bg.png" alt="" />
          </div>
          <div className=" absolute top-0 -right-20 lg:-right-8 xl:-right-5 2xl:-right-10 lg:block hidden z-[100]">
            <img src="./assets/images/White-bg.png" alt="" />
          </div>
        </div>
      </div>

      <div className="md:my-12 my-0 md:pb-0 pb-6 lg:hidden block newSwiperMobile px-5">
        <div className="mx-auto overflow-hidden relative">
          <Swiper
            pagination={{
              clickable: true,
            }}
            navigation={{
              prevEl: '#prev-btn1',
              nextEl: '#next-btn1',
            }}
            spaceBetween={50}
            modules={[Pagination, Navigation]}
            centeredSlides={true}
            onInit={(swiper) => {
              swiper.allowTouchMove = false;
            }}
            speed={750}
            initialSlide={1}
          >
            {SwiperData &&
              SwiperData.map(
                (swiperItem: {
                  id: number;
                  play: boolean;
                  isShowImg: boolean;
                  url: string;
                  img: string;
                  onPlay: () => void;
                  onPause: () => void;
                }) => (
                  <SwiperSlide>
                    {swiperItem.id !== 0 && swiperItem.id !== 6 && (
                      <>
                        {screenWidth <= 1024 && (
                          <SwiperSlideConatiner
                            play={swiperItem.play}
                            isShowImg={swiperItem.isShowImg}
                            url={swiperItem.url}
                            img={swiperItem.img}
                            onPlay={swiperItem.onPlay}
                            onPause={swiperItem.onPause}
                          />
                        )}
                      </>
                    )}
                  </SwiperSlide>
                )
              )}
          </Swiper>
        </div>
      </div>

      <div className="lg:block hidden">
        <NavigationButton
          currentSlide={currentSlide}
          disable={disable}
          onClickPrev={() => {
            setDisable(true);
            ClickNextHandler();
            if (currentSlide > 1) {
              setCurrentSlide(currentSlide - 1);
            } else {
              setCurrentSlide(5);
            }
            setTimeout(() => {
              setDisable(false);
            }, 550);
          }}
          onClickNext={() => {
            setDisable(true);
            ClickNextHandler();
            if (currentSlide < 5) {
              setCurrentSlide(currentSlide + 1);
            } else {
              setCurrentSlide(1);
            }
            setTimeout(() => {
              setDisable(false);
            }, 550);
          }}
          isMobile={'deskstop'}
        />
      </div>
    </div>
  );
};

export default StoriesFromTheFrontlines;
