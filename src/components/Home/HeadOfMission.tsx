/* eslint-disable tailwindcss/no-custom-classname */
import Link from 'next/link';
import type { LegacyRef } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import Container from '@/layouts/Container';
import CrossIcon from '@/components/Icons/CrossIcon';
import SwiperArrow from '@/components/Icons/SwiperArrow';

import useOutsideAlerter from '../Functions/useOutsideAlerter';
import { useRouter } from 'next/router';

const breakpoints = {
  '1024': {
    spaceBetween: 32,
  },
  '768': {
    spaceBetween: 32,
  },
  '0': {
    spaceBetween: 15,
    centeredSlides: false,
  },
};

const SwiperData = [
  {
    id: 1,
    img: './assets/images/items1.webp',
  },
  {
    id: 2,
    img: './assets/images/items8.webp',
  },
  {
    id: 3,
    img: './assets/images/items2.webp',
  },
  {
    id: 4,
    img: './assets/images/items5.webp',
  },
  {
    id: 5,
    img: './assets/images/items9.webp',
  },
  {
    id: 6,
    img: './assets/images/items10.webp',
  },
  {
    id: 7,
    img: './assets/images/Israeli_Bandage_new2.png',
  },
];

const HeadOfMission = ({
  utmData,
}: {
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
  const [isOpen, setIsOpen] = useState(false);
  const [initialSlide, setInitialSlide] = useState(0);

  const modalRef = useRef<LegacyRef<HTMLDivElement>>();

  useOutsideAlerter(modalRef, () => {
    setIsOpen(false);
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflowY = 'hidden';
    } else {
      document.body.style.overflowY = 'auto';
    }
  }, [isOpen]);

  useEffect(() => {
    const a = setInterval(() => {
      const targetElement: any = document.querySelector('.label-otheramount');
      const targetElement1: any = document.querySelector('.custome-text');
      if (targetElement && !targetElement1) {
        let newElement = document.createElement('p');
        newElement.className = 'custome-text';
        newElement.textContent = 'Enter custom amount';
        targetElement.parentNode.insertBefore(newElement, targetElement);
      }
      if (targetElement1) {
        clearInterval(a);
      }
    }, 100);
  }, []);

  const formRef = useRef(null);

  useEffect((): any => {
    const formElement: any = formRef.current;

    if (formElement) {
      const observer = new ResizeObserver((entries) => {
        for (let entry of entries) {
          if (entry.target === formElement) {
            const followingElement = formElement.nextElementSibling;
            if (followingElement) {
              followingElement.style.marginTop = `${
                formElement.clientHeight / 50
              }px`;
            }
          }
        }
      });

      observer.observe(formElement);

      return () => {
        observer.unobserve(formElement);
      };
    }
  }, []);

  return (
    <>
      <Container>
        <div className="flex flex-col justify-between items-center md:flex-row">
          <div className="flex w-full flex-col gap-7 md:w-1/2 mb-6 md:mb-0">
            <div className="flex items-center gap-4">
              <img
                src="./assets/images/FeqsBorder.webp"
                className="mt-7 md:mt-0"
                alt="FeqsBorder.webp"
              />
            </div>
            <div className="flex w-full flex-col items-start justify-start gap-4">
              <h2 className="text-34px font-bold leading-[120%] text-base-800 lg:text-38px xl:whitespace-nowrap">
                IFAKs save lives.
              </h2>
              <div className="w-full max-w-[768px]">
                <p className="font-Merriweather text-15px font-normal text-base-800">
                  Individual first aid kits (IFAKS) contain tourniquets,
                  bandages and chest seals that could be the difference between
                  life and death for a wounded Ukrainian soldier or civilian.
                </p>
                <br></br>
                <p className="font-Merriweather text-15px font-normal text-base-800">
                  White Stork’s US veteran-led team has been on the ground since
                  Day 4 of the war and has delivered 111,534 IFAKs so far. No aid
                  depots, no middlemen, no BS. We need your help to keep going.
                </p>
              </div>
            </div>
            <div className="flex w-full gap-5">
              <img
                className="rounded-lg cursor-pointer"
                onClick={() => {
                  setInitialSlide(0);
                  setIsOpen(true);
                }}
                width={153}
                height={114}
                src="./assets/images/items1.webp"
                alt="items1.webp"
              />
              <img
                className="hidden rounded-lg cursor-pointer lg:block"
                onClick={() => {
                  setInitialSlide(1);
                  setIsOpen(true);
                }}
                width={153}
                height={114}
                src="./assets/images/items8.webp"
                alt="items4.webp"
              />
              <div
                className="relative flex cursor-pointer items-center justify-center"
                onClick={() => {
                  setInitialSlide(0);
                  setIsOpen(true);
                }}
              >
                <img
                  className="z-0 rounded-lg"
                  src="./assets/images/items11.webp"
                  alt="items11.webp"
                  width={153}
                  height={114}
                />
                <p className="absolute z-10 text-4xl font-semibold text-white">
                  +10
                </p>
              </div>
            </div>
            <div>
              <Link
                href="https://whitestork.us/resources/what-is-an-ifak-why-are-they-so-critical-today"
                className="border-b-2 border-base-800 text-17px font-bold leading-tight text-base-800"
                target="_blank"
                data-event_name="read_more"
                aria-label="read_more"
                data-click_location="body"
              >
                READ MORE
              </Link>
            </div>
          </div>
          <div
            className="z-50 flex w-full flex-col items-center justify-center overflow-x-hidden md:w-1/2"
            id="iframe"
          >
            {(router.pathname === '/donate-ea' || router.pathname === '/') && (
              <div
                style={{ minHeight: '650px', width: '100%' }}
                className="flex justify-center items-center flex-col"
              >
                <div
                  ref={formRef}
                  className="ngp-form"
                  style={{
                    maxWidth: '500px !important',
                  }}
                  data-form-url={`/api?oa_utm_campaign=${utmData.utm_campaign}&oa_utm_medium=${utmData.utm_medium}&oa_utm_source=${utmData.utm_source}&oa_vmd=${utmData.vmd}&oa_uqaid=${utmData.uqaid}&oa_utm_adid=${utmData.utm_adid}`}
                  data-custom-css="https://nvlupin.blob.core.windows.net/designs/CustomStylesheet_cba71078386aff1056ed57d458d3f8160759982ba33695e9a872c900c3709445.css"
                  data-fastaction-endpoint="https://fastaction.ngpvan.com"
                  data-inline-errors="true"
                  data-fastaction-nologin="true"
                  data-databag-endpoint="https://profile.ngpvan.com"
                  data-databag="everybody"
                  data-mobile-autofocus="false"
                ></div>
                <p className="-mt-5 mb-14 font-Merriweather text-15px font-bold sm:-mt-10">
                  All donations are{' '}
                  <span className="font-black">tax-deductible.</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {isOpen && (
          <div className="fixed left-1/2 top-1/2 z-[1000] h-screen w-screen -translate-x-1/2 -translate-y-1/2 bg-[#050f1e80]/30">
            <div
              ref={modalRef as LegacyRef<HTMLDivElement>}
              className="mx-auto flex h-full w-full max-w-xs items-center justify-center p-5 md:max-w-4xl"
            >
              <div className="relative max-h-[650px] w-full rounded-[10px] bg-white px-5 py-12 pb-6">
                <button
                  className="absolute right-0 top-0 m-5 cursor-pointer text-black"
                  onClick={() => setIsOpen(false)}
                >
                  <CrossIcon className="fill-black" />
                </button>
                <Swiper
                  slidesPerView={1}
                  spaceBetween={30}
                  breakpoints={breakpoints}
                  loop={true}
                  pagination={{
                    clickable: true,
                  }}
                  initialSlide={initialSlide}
                  navigation={{
                    prevEl: '#prev-btn',
                    nextEl: '#next-btn',
                  }}
                  modules={[Pagination, Navigation]}
                >
                  {SwiperData.map((SwipData, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <img
                          src={SwipData.img}
                          alt="SwipData.img"
                          className="mx-auto h-full max-h-56 w-full max-w-xs pb-12 md:max-h-[550px] md:max-w-[750px] z-20"
                        />
                      </SwiperSlide>
                    );
                  })}

                  <div className="absolute top-[40%] hidden w-full items-center justify-center md:flex">
                    <div className="mt-5 flex w-full items-center justify-between">
                      <button
                        className="flex items-center justify-center p-3 focus:outline-none z-30"
                        id="prev-btn"
                        aria-label="prev_btn"
                      >
                        <SwiperArrow />
                      </button>
                      <button
                        className="flex rotate-180 items-center justify-center p-3 focus:outline-none z-30"
                        id="next-btn"
                        aria-label="next_btn"
                      >
                        <SwiperArrow />
                      </button>
                    </div>
                  </div>
                </Swiper>
              </div>
            </div>
          </div>
        )}
      </Container>
    </>
  );
};

export default HeadOfMission;
