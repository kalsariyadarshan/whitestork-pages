import React, { useEffect, useState } from 'react';

import Container from '@/layouts/Container';
import FacebookYellowIcon from '../Icons/FacebookYellowIcon';
import LinkedInYellowIcon from '../Icons/LinkedInYellowIcon';
import XyellowIcon from '../Icons/XyellowIcon';
import EmailYellowIcon from '../Icons/EmailYellowIcon';
import CopyLinkYellowIcon from '../Icons/CopyLinkYellowIcon';
import { useRouter } from 'next/router';
import InstagramYellowIcon from '../Icons/InstagramYellowIcon copy';

const BUTTONS = [
  {
    id: 1,
    name: 'Share on Facebook',
    icon: <FacebookYellowIcon />,
    href: 'https://www.facebook.com/operationwhitestork',
    socialMedia: 'facebook',
  },
  {
    id: 2,
    name: 'Share on LinkedIn',
    icon: <LinkedInYellowIcon />,
    href: 'https://www.linkedin.com/company/whitestork',
    socialMedia: 'linkedIn',
  },
  {
    id: 3,
    name: 'Share on Instagram',
    icon: <InstagramYellowIcon />,
    href: 'https://www.instagram.com/operationwhitestork',
    socialMedia: 'instagram',
  },
  {
    id: 4,
    name: 'Share on X',
    icon: <XyellowIcon />,
    href: 'https://www.twitter.com/opwhitestork',
    socialMedia: 'twitter',
  },
  {
    id: 5,
    name: 'Share via Email',
    icon: <EmailYellowIcon />,
    href: '',
    socialMedia: 'mail',
  },
  {
    id: 6,
    name: 'Copy Page Link',
    icon: <CopyLinkYellowIcon />,
    href: '/life-saving-individual-first-aid-kit',
    socialMedia: 'copy',
  },
];

const HeroMatch = () => {
  const router = useRouter();
  const isMatch = router.asPath.includes('-match');

  const [firstName, setFirstName] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    const firstName = localStorage.getItem('firstName');
    const amount = localStorage.getItem('amount');

    if (firstName) {
      setFirstName(firstName);
    }
    if (amount) {
      setAmount(amount);
    }
  }, [firstName, amount]);

  const handleClick = async (socialMedia?: string) => {
    let url = ``;
    if (socialMedia === 'facebook') {
      const websiteUrl = `${window.location.origin}/share-match`;
      const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        websiteUrl
      )}`;
      window.open(url, '_blank');
    } else if (socialMedia === 'linkedIn') {
      url = `https://www.linkedin.com/shareArticle?mini=true&url=${window.location.origin}/share-match`;
      window.open(url, '_blank');
    }
    if (socialMedia === 'instagram') {
      url = `https://www.instagram.com/operationwhitestork/`;
      window.open(url, '_blank');
    } else if (socialMedia === 'twitter') {
      const description =
        'My donation of life-saving first aid kits to Ukraine was just matched! That means double the first aid kits heading to Ukrainian defenders. You can double your impact in just 2 minutes, too. Donate now!';
      const websiteUrl = `${window.location.origin}/share-match`;
      const fullDescription = description + '\n\n' + websiteUrl;
      url = `https://twitter.com/share?url=${encodeURIComponent(
        fullDescription
      )}`;
      window.open(url, '_blank');
    } else if (socialMedia === 'mail') {
      const title = 'I Just saved a Ukrainian life! YOU CAN TOO';
      const description =
        'Hey, I My donation of life-saving first aid kits to Ukraine was just matched! That means double the first aid kits heading to Ukrainian defenders. You can double your impact in just 2 minutes, too. Donate now!';
      const description2 =
        ' Join me and save a life today using this link: https://support.whitestork.us/life-saving-individual-first-aid-kit-match';
      const fullDescription = description + '\n\n' + description2;
      window.open(`mailto:?subject=${title}&body=${fullDescription}`);
    } else if (socialMedia === 'copy') {
      navigator.clipboard.writeText(
        `${window.location.origin}/life-saving-individual-first-aid-kit-match`
      );
    }
  };

  return (
    <Container>
      <div>
        <h1 className="text-4xl md:text-46px font-bold font-Montserrat text-center text-base-900 mb-14px md:mb-5">
          {firstName ? 'Thank you,' : 'Thank you!'}
          <br className="sm:hidden block" /> {firstName ? firstName + '!' : ''}
        </h1>
        {isMatch ? (
          <p className="text-base md:text-xl mx-auto font-normal text-center leading-160 font-Merriweather text-base-900 mb-8 md:mb-50px max-w-[758px]">
            <b>
              Your{' '}
              {amount && (
                <span className="text-xl md:text-2xl font-bold">
                  ${amount}{' '}
                </span>
              )}
              donation was matched!{' '}
            </b>
            Every IFAK saves a life - and your gift was doubled by TAWANI
            Foundation. With our Ukrainian partners we're holding the line
            between freedom and autocracy.
          </p>
        ) : (
          <p className="text-base md:text-xl mx-auto font-normal text-center leading-160 font-Merriweather text-base-900 mb-8 md:mb-50px">
            Every IFAK saves a life - and your{' '}
            {amount && (
              <span className="text-xl md:text-2xl font-bold">${amount} </span>
            )}
            donation just
            <br className="lg:block hidden" />
            put lifesaving kits into the hands of Ukraine's frontline defenders.
          </p>
        )}

        {router.asPath === '/monthly-donors-thank-you' && (
          <p className="text-base md:text-xl mx-auto font-normal text-center leading-160 font-Merriweather text-base-900 mb-8 md:mb-50px">
            Every IFAK saves a life - and your monthly donation just helped put
            <br className="lg:block hidden" />
            lifesaving IFAKs in the hands of Ukraine’s frontline defenders.
          </p>
        )}

        <p className="text-base mx-auto font-bold text-center leading-160 font-Merriweather text-base-900 mb-5">
          Many donors share their support for White Stork using social media.
          <br className="lg:block hidden" /> Spread the love with your friends
          using these links.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-10px max-w-[260px] md:max-w-lg lg:max-w-3xl mx-auto">
          {BUTTONS.map((btn) => (
            <button
              key={btn.id}
              className="py-3 px-5 bg-base-900 flex justify-between rounded-10px items-center max-w-[260px]"
              // href={btn.href}
              data-event_name="share_cta"
              aria-label="share_cta"
              onClick={() => handleClick(btn.socialMedia)}
            >
              <span className="text-base font-bold font-Merriweather leading-160 text-white mr-5">
                {btn.name}
              </span>
              <>{btn.icon}</>
            </button>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default HeroMatch;
