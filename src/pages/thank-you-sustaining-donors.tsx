import PauseIcon from '@/components/Icons/PauseIcon';
import PlayIconFill from '@/components/Icons/PlayIconFill';
import { CopyIcon } from '@/components/SustainingDonors/Icons/CopyIcon';
import { EmailIcon } from '@/components/SustainingDonors/Icons/EmailIcon';
import { FacebookIcon } from '@/components/SustainingDonors/Icons/FacebookIcon';
import { InstagramIcon } from '@/components/SustainingDonors/Icons/Instagram';
import { LinkedInIcon } from '@/components/SustainingDonors/Icons/LinkedInIcon';
import { XIcon } from '@/components/SustainingDonors/Icons/XIcon';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import SustainingDonorsHeader from '@/layouts/SustainingDonorsHeader';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

const BUTTONS = [
  {
    id: 1,
    name: 'Share on Facebook',
    icon: <FacebookIcon />,
    socialMedia: 'facebook',
  },
  {
    id: 2,
    name: 'Share on LinkedIn',
    icon: <LinkedInIcon />,
    socialMedia: 'linkedIn',
  },
  {
    id: 3,
    name: 'Share on Instagram',
    icon: <InstagramIcon />,
    socialMedia: 'instagram',
  },
  {
    id: 4,
    name: 'Share on X',
    icon: <XIcon />,
    socialMedia: 'twitter',
  },
  {
    id: 5,
    name: 'Share via Email',
    icon: <EmailIcon />,
    socialMedia: 'mail',
  },
  {
    id: 6,
    name: 'Copy Page Link',
    icon: <CopyIcon />,
    socialMedia: 'copy',
  },
];

const ThankYouContent = [
  {
    type: 'monthly',
    paragraphs: [
      'Thank you for becoming a sustaining donor. Your ongoing support allows us to consistently provide life-saving IFAKs, significantly increasing our ability to protect Ukrainian lives. Your generous commitment enables us to put donations to immediate use.',
      'The White Stork team will deliver your IFAKs directly to a Ukrainian defender on the frontline. These men and women are civilians — not professional soldiers — who have been thrust into this war.',
      'These IFAKs give defenders a much higher chance of survival in case of traumatic injury. Our mission remains simple: Give every Ukrainian the means to survive. No middlemen. No aid depots. No BS.',
    ],
  },
  {
    type: 'one-time',
    paragraphs: [
      'Thank you for donating to White Stork. Your support allows us to provide life-saving IFAKs, significantly increasing our ability to protect Ukrainian lives. Your generosity enables us to put donations to immediate use.',
      'The White Stork team will deliver your IFAKs directly to Ukrainian defenders on the frontline. These men and women are civilians — not professional soldiers — who have been thrust into this war.',
      'These IFAKs give defenders a much higher chance of survival in case of traumatic injury. Our mission remains simple: give every Ukrainian the means to survive. No middlemen. No depots. No BS.',
    ],
  },
];

const Index = () => {
  const [firstName, setFirstName] = useState('');
  const [formType, setFormType] = useState('one-time');

  const [play, setPlay] = useState(false);
  const [isShowImg, setIsShowImg] = useState(true);

  const content = ThankYouContent.find((item) => item.type === formType);

  const handlePlayVideo = () => {
    setPlay(true);
    setTimeout(() => setIsShowImg(false), 100);
  };

  const handlePauseVideo = () => {
    setPlay(false);
    setIsShowImg(false);
  };

  useEffect(() => {
    const firstName = localStorage.getItem('firstName');
    const formType = localStorage.getItem('formType');

    if (firstName) {
      setFirstName(firstName);
    }
    if (formType) {
      setFormType(formType);
    }
  }, [firstName, formType]);

  const shareUrl = {
    facebook: (websiteUrl: string | number | boolean) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        websiteUrl
      )}`,
    linkedIn: (websiteUrl: string) =>
      `https://www.linkedin.com/shareArticle?mini=true&url=${websiteUrl}`,
    instagram: () => `https://www.instagram.com/operationwhitestork/`,
    twitter: (websiteUrl: string) => {
      const description =
        'Just donated to White Stork, equipping frontline soldiers in Ukraine with lifesaving first aid kits. It takes just 2 minutes to donate and make a difference!';
      const fullDescription = `${description}\n\n${websiteUrl}`;
      return `https://twitter.com/share?url=${encodeURIComponent(
        fullDescription
      )}`;
    },
    mail: () => {
      const title = 'I Just saved a Ukrainian life! YOU CAN TOO';
      const description =
        'Hey, I just donated to White Stork, equipping frontline soldiers in Ukraine with lifesaving first aid kits. It takes just 2 minutes to donate and make a difference!';
      const bodyDescription =
        'Join me and save a life today using this link: https://support.whitestork.us/life-saving-individual-first-aid-kit';
      const fullDescription = `${description}\n\n${bodyDescription}`;
      return `mailto:?subject=${title}&body=${fullDescription}`;
    },
    copy: () =>
      `${window.location.origin}/life-saving-individual-first-aid-kit`,
  };

  const handleClick = async (socialMedia: string) => {
    const websiteUrl = `${window.location.origin}/share`;

    switch (socialMedia) {
      case 'facebook':
      case 'linkedIn':
      case 'instagram':
      case 'twitter':
      case 'mail':
        window.open(shareUrl[socialMedia](websiteUrl), '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl[socialMedia]());
        break;
      default:
        console.error('Invalid social media option');
    }
  };

  return (
    <div className="w-full font-Montserrat text-white antialiased">
      <Meta title="sustaining-donors" description="sustaining-donors" />
      <div className="mx-auto w-full !bg-[#0D2954]">
        <SustainingDonorsHeader isBedge={false} />
        <main className="text-xl px-6">
          <div
            className={`mt-6 md:mt-10 flex flex-col items-center relative ${
              formType === 'monthly' && '!mt-100px md:!mt-6'
            }`}
          >
            {formType === 'monthly' && (
              <img
                src="/assets/images/Badge.png"
                className="w-114px mx-auto md:-top-66px -top-85px absolute"
                alt=""
              />
            )}
            <div className="bg-white max-w-[860px] w-full rounded-3xl px-7 md:px-20 pt-60px md:pt-100px pb-30px md:pb-60px mb-50px md:mb-20">
              <h1 className="text-30px md:text-44px font-bold font-Montserrat text-center text-base-900 mb-6 md:mb-50px">
                Thank you{firstName ? ', ' + firstName + '!' : '!'}
              </h1>
              {content &&
                content.paragraphs.map((paragraph, index) => (
                  <>
                    <p
                      key={index}
                      className="text-15px md:text-xl mx-auto font-normal text-start leading-160 font-Merriweather text-base-900"
                    >
                      {paragraph}
                    </p>
                    {index < content.paragraphs.length - 1 && <br />}
                  </>
                ))}
              <div className="flex justify-between w-full items-center mt-3 md:mt-5">
                <p className="font-Merriweather flex flex-col text-15px md:text-lg font-bold text-base-800 lg:text-lg leading-200">
                  <span>William McNulty</span>
                  <span className="text-sm font-normal md:block hidden">
                    Head of Mission
                  </span>
                </p>
                <img
                  src="./assets/images/WilliamMcNultySign.png"
                  alt="WilliamMcNultySign"
                  className="w-36 md:w-56"
                />
              </div>
              {formType === 'monthly' && (
                <div className="relative max-w-xl mt-6 md:mt-50px mx-auto">
                  <div className="h-full">
                    <div
                      className={`embed-container relative h-full w-full rounded-10px`}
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
                        url="https://player.vimeo.com/video/995380030"
                      />
                      <img
                        src="/assets/images/thank-you-sustaining-donors.webp"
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
                      className="absolute left-3 top-3 cursor-pointer z-30"
                      onClick={() => handlePlayVideo()}
                      data-event_name="video_play"
                      aria-label="video_play"
                    >
                      <div className="flex h-10 w-12 items-center justify-center rounded-lg bg-yellow-900 lg:h-65px lg:w-75px">
                        <PlayIconFill className="h-17px w-13px lg:h-28px lg:w-22px" />
                      </div>
                    </button>
                  ) : (
                    <button
                      className="absolute left-3 top-3 cursor-pointer z-30"
                      onClick={() => handlePauseVideo()}
                    >
                      <div className="flex h-10 w-12 items-center justify-center rounded-lg bg-yellow-900 lg:h-65px lg:w-75px">
                        <PauseIcon className="h-17px w-13px lg:h-28px lg:w-22px" />
                      </div>
                    </button>
                  )}
                  <p className="text-base-900 text-center font-Merriweather text-sm leading-154 font-normal mt-3">
                    <span className="font-bold">William McNulty</span> / Head of
                    Mission
                  </p>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-white font-Montserrat text-center text-30px md:text-4xl font-bold leading-130% md:max-w-[430px] max-w-[338px] mx-auto">
                Share your support. Help save more lives.
              </h3>
              <p className="text-white/90 text-center font-Merriweather text-base leading-160 pt-3">
                Most of our donors share their support for White Stork to
                encourage more donations. <br className="hidden md:block" />
                Spread the word with the links below!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-2.5 md:gap-4 mx-auto first-line max-w-240px md:max-w-[500px] lg:max-w-[750px] mt-5 mb-60px md:mb-28">
                {BUTTONS.map((btn) => (
                  <button
                    key={btn.id}
                    className="share-button max-w-240px"
                    data-event_name="share_cta"
                    aria-label="share_cta"
                    onClick={() => handleClick(btn.socialMedia)}
                  >
                    <div className="flex justify-between items-center py-11px px-5">
                      <p className="text-base font-bold font-Merriweather leading-160 text-base-900 mr-3">
                        {btn.name}
                      </p>
                      {btn.icon}
                    </div>
                  </button>
                ))}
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
