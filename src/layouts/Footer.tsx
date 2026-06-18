import Link from 'next/link';
import React from 'react';

import FaceBookIcon from '@/components/Icons/FaceBookIcon';
import InstagramIcon from '@/components/Icons/InstagramIcon';
import LinkedInSqureIcon from '@/components/Icons/LinkedInSqureIcon';
import TiktokIcon from '@/components/Icons/TiktokIcon';
import TwitterIcon from '@/components/Icons/TwitterIcon';
import YouTubeIcon from '@/components/Icons/YouTubeIcon';

import Container from './Container';
import CopyRightIcon from '@/components/Icons/CopyRightIcon';

const Footer = () => {
  return (
    <footer className="border-t border-base-25 bg-base-900 md:pb-[55px] py-60px md:pt-[120px] !font-semibold">
      <Container className="flex flex-col gap-10">
        <div className="grid grid-cols-1 justify-between gap-10 md:grid-cols-2 lg:flex lg:grid-cols-4 lg:gap-0">
          <div className="flex flex-col gap-6">
            <img
              className="w-48"
              src="./assets/images/footerLogo.webp"
              alt="footerLogo"
            />
            <p className="text-sm text-light-500">
              512 Chestnut St. Unit 11 <br></br> Winnetka, IL 60093
            </p>
            <p className="text-sm text-light-500 mt-2">
              Registered 501(c)(3) EIN: 88 - 2304016
            </p>
          </div>
          <div className="flex flex-col gap-10px">
            <h3 className="text-base font-semibold text-white">Quick Links</h3>
            <div className="flex flex-col gap-1 text-sm">
              <div>
                <Link
                  className=" text-light-500 hover:underline flex items-center gap-1"
                  href="https://whitestork.us/messages-of-unity"
                  aria-label="Messages of Unity ♥"
                  target="_blank"
                >
                  Messages of Unity{' '}
                  <img
                    src="/assets/images/heartIcon.png"
                    className="h-4 w-auto"
                    alt=""
                  />
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://secure.everyaction.com/p/LnBbXB58x0a8O8w2Z2l3TQ2"
                  aria-label="Programs"
                  target="_blank"
                >
                  Customer Service
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/programs"
                  aria-label="Programs"
                  target="_blank"
                >
                  Programs
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/resources"
                  aria-label="Resources"
                  target="_blank"
                >
                  Resources
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/about"
                  aria-label="About"
                  target="_blank"
                >
                  About
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/about#FAQ"
                  aria-label="FAQ"
                  target="_blank"
                >
                  FAQ
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/other-ways-to-donate"
                  aria-label="Donate Stock & Crypto"
                  target="_blank"
                >
                  Donate Stock & Crypto
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/other-ways-to-donate"
                  aria-label="Other Way to Give"
                  target="_blank"
                >
                  Other Ways to Give
                </Link>
              </div>
              <div>
                <Link
                  className=" text-light-500 hover:underline"
                  href="https://whitestork.us/news-media"
                  aria-label="News & Media"
                  target="_blank"
                >
                  News & Media
                </Link>
              </div>
              <div>
                <Link
                  className="text-light-500 hover:underline"
                  href="https://whitestork.us/financials-annual-reports"
                  aria-label="Financials"
                  target="_blank"
                >
                  Financials & Annual Reports
                </Link>
              </div>
              <div>
                <Link
                  className="text-light-500 hover:underline"
                  href="https://whitestork.us/privacy-cookies"
                  aria-label="Privacy & Cookies"
                  target="_blank"
                >
                  Privacy & Cookies
                </Link>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-base font-semibold text-white">Follow Us</h3>
            <div className="flex flex-col gap-5">
              <div className="flex w-full items-center gap-2">
                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.facebook.com/operationwhitestork"
                    target="_blank"
                    aria-label="FaceBookIcon"
                  >
                    <FaceBookIcon />
                  </Link>
                </div>

                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.tiktok.com/@operationwhitestork"
                    target="_blank"
                    aria-label="TiktokIcon"
                  >
                    <TiktokIcon />
                  </Link>
                </div>
                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.instagram.com/operationwhitestork/"
                    target="_blank"
                    aria-label="InstagramIcon"
                  >
                    <InstagramIcon />
                  </Link>
                </div>
                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.twitter.com/opwhitestork"
                    target="_blank"
                    aria-label="TwitterIcon"
                  >
                    <TwitterIcon />
                  </Link>
                </div>
                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.linkedin.com/company/whitestork"
                    target="_blank"
                    aria-label="LinkedInSqureIcon"
                  >
                    <LinkedInSqureIcon />
                  </Link>
                </div>
                <div className="w-[30px] h-[30px]">
                  <Link
                    href="https://www.youtube.com/@whitestork2022"
                    target="_blank"
                    aria-label="YouTubeIcon"
                  >
                    <YouTubeIcon />
                  </Link>
                </div>
              </div>
              <div className="mt-14px">
                <Link
                  href="https://secure.everyaction.com/1xgmiPwRNk-emlvKRh5S5w2"
                  target="_blank"
                  aria-label="Join Our Mailing List"
                  className="w-full rounded-lg bg-yellow-900 px-6 py-14px text-base font-semibold tracking-normal text-base-800 duration-300 hover:bg-yellow-800"
                >
                  JOIN OUR MAILING LIST
                </Link>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[30px]">
            <div className="flex gap-3.5">
              <img
                className="w-[74px]"
                src="./assets/images/PlatinumTranse.svg"
                alt="SilverTrans"
              />
              <p className="max-w-[330px] text-[#ffffff80] font-Montserrat text-sm font-normal leading-140">
                2024 Candid Platinum Seal of Transparency. We’ve earned the
                highest rating for Transparency from the world's largest
                nonprofit database.
              </p>
            </div>
            <div className="w-full border-t border-t-[#3F5B86] md:max-w-[418px]">
              <p className="pt-30px text-sm leading-2 text-light-500">
                “I do not want my picture in your offices. The president is not
                an icon, an idol or a portrait. Hang your kids’ photos instead,
                and look at them each time you are making a decision.”
              </p>
              <p className="text-sm text-light-500 mt-2">
                - Volodymyr Zelensky
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <CopyRightIcon />
          <p className="text-center text-sm text-light-500">
            Copyright {new Date().getFullYear()} White Stork - United States,
            Ltd. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
