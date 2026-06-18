import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import React from 'react';
import { Navigation, Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import Container from '@/layouts/Container';
import SwiperArrow from '@/components/Icons/SwiperArrow';
import { useRouter } from 'next/router';

const breakpoints = {
  '1024': {
    slidesPerView: 4,
    spaceBetween: 32,
  },
  '768': {
    slidesPerView: 3,
    spaceBetween: 32,
  },
  '0': {
    slidesPerView: 1.5,
    spaceBetween: 15,
    centeredSlides: false,
  },
};

const SwiperData = [
  {
    id: 1,
    img: './assets/images/swiper/SethBrody.webp',
    name: 'Seth Brody',
    designation: 'Advisor',
  },
  {
    id: 2,
    img: './assets/images/swiper/NatalkaVivcharchyn.webp',
    name: 'Natalka Vivcharchyn',
    designation: 'Country Director',
  },
  {
    id: 3,
    img: './assets/images/swiper/DarrenCuthbert.webp',
    name: 'Dr. Darren Cuthbert',
    designation: 'Head of Medical',
  },
  {
    id: 4,
    img: './assets/images/swiper/TanyaPolsky.webp',
    name: 'Tanya Polsky',
    designation: 'Founding Funder',
  },
  {
    id: 5,
    img: './assets/images/swiper/GraceKim.webp',
    name: 'Grace Kim',
    designation: 'Co-Founder',
  },
  {
    id: 6,
    img: './assets/images/swiper/ArturDemkowicz.webp',
    name: 'Father Artur Demkowicz',
    designation: 'Chaplain',
  },
  {
    id: 7,
    img: './assets/images/swiper/MattVacca.webp',
    name: 'Matt Vacca',
    designation: 'Co-founder & Treasurer',
  },
  {
    id: 8,
    img: './assets/images/swiper/ColonelWilson.webp',
    name: 'Colonel G.I. Wilson',
    designation: 'Advisor',
  },
  {
    id: 9,
    img: './assets/images/swiper/MaxwellCormier.webp',
    name: 'Maxwell Cormier',
    designation: '',
  },
  {
    id: 10,
    img: './assets/images/swiper/MichaelMatthews.webp',
    name: 'Michael Matthews',
    designation: 'Operations Specialist',
  },
  {
    id: 11,
    img: './assets/images/swiper/CharitaShteynberg.webp',
    name: 'Charita Shteynberg',
    designation: 'Project Manager',
  },
  {
    id: 12,
    img: './assets/images/swiper/BobMiller.webp',
    name: 'Bob Miller',
    designation: 'Head of Development',
  },
  {
    id: 13,
    img: '/assets/images/swiper/SarahBrody.webp',
    name: 'Sarah Brody',
    designation: 'Advisor',
  },
  {
    id: 14,
    img: './assets/images/swiper/BrotherJimBoynton.webp',
    name: 'Brother Jim Boynton',
    designation: 'Director',
  },
];

const OurTeam = () => {
  const router = useRouter();

  return (
    <div className="bg-gray-25">
      <div id="pricing" className="relative">
        <Container className="">
          <div
            className={`pt-8 md:px-10 md:pt-16 ${
              router.asPath === '/life-saving-individual-first-aid-kit' &&
              '!pb-5 !pt-10'
            }`}
          >
            <Swiper
              slidesPerView={4}
              spaceBetween={30}
              breakpoints={breakpoints}
              loop={true}
              pagination={{
                clickable: true,
              }}
              navigation={{
                prevEl: '#prev-btn',
                nextEl: '#next-btn',
              }}
              modules={[Pagination, Navigation]}
            >
              {SwiperData.map((SwipData, index) => {
                return (
                  <SwiperSlide key={index}>
                    <div className="flex flex-col gap-3 pb-50px">
                      <img
                        src={SwipData.img}
                        alt="SwipData.img"
                        className="rounded-lg bg-yellow-900"
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-Merriweather text-base font-bold text-base-800 md:text-lg">
                            {SwipData.name}
                          </h3>
                          <h4 className="font-Merriweather text-15px font-normal text-base-800 md:text-base">
                            {SwipData.designation}
                          </h4>
                        </div>
                        {/* <div>
                            <Link
                              href="https://www.linkedin.com/in/wmcnulty/"
                              target="_blank"
                            >
                              <LinkedInIcon color="#002a57b3" />
                            </Link>
                          </div> */}
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </Container>
        <div className="absolute top-1/3 hidden w-full items-center justify-center md:flex">
          <div className=" mt-5 flex w-full max-w-[1400px] items-center justify-between">
            <button
              className="flex items-center justify-center p-3 focus:outline-none"
              id="prev-btn"
              aria-label="prev_btn"
            >
              <SwiperArrow />
            </button>
            <button
              className="flex rotate-180 items-center justify-center p-3 focus:outline-none"
              id="next-btn"
              aria-label="next_btn"
            >
              <SwiperArrow />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
