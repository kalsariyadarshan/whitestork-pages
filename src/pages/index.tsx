import AnnualReport from '@/components/Home/AnnualReport';
import Channels from '@/components/Home/Channels';
import Faqs from '@/components/Home/Faqs';
import HeadOfMission from '@/components/Home/HeadOfMission';
import HeadOfMissionToday from '@/components/Home/HeadOfMissionToday';
import Hero from '@/components/Home/Hero';
import ImpactInUkraine from '@/components/Home/ImpactInUkraine';
import Mission from '@/components/Home/Mission';
import OurTeam from '@/components/Home/OurTeam';
import Partners from '@/components/Home/Partners';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import { Main } from '@/templates/Main';
import { useEffect, useState } from 'react';
import { parseCookies } from 'nookies';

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

  const [isTodayLocal, setIsTodayLocal] = useState<string | null>('');
  const addScript = () => {
    if (typeof window !== 'undefined') {
      delete window.nvtag;
    }

    function addScript(src: string) {
      var s = document.createElement('script');
      s.setAttribute('src', src);
      s.setAttribute('crossOrigin', 'anonymous');
      s.setAttribute('id', 'iframe-container');
      document.body.appendChild(s);
    }

    addScript('https://static.everyaction.com/ea-actiontag/at.js');
  };

  useEffect(() => {
    addScript();
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window) {
      const getLocalItem = window.localStorage.getItem('isToday');
      setIsTodayLocal(getLocalItem);
    }
  }, []);

  return (
    <Main
      meta={
        <Meta
          title="We deliver life-saving first aid kits to the frontlines. Help us save Ukrainian lives."
          description="Ukraine is facing a critical shortage of individual first aid
          kits (IFAKs) that can treat serious injuries and save the lives
          of wounded Ukrainian soldiers and civilians. Support Ukraine in
          minutes."
          ogTitle="We deliver life-saving first aid kits to the frontlines. Help us save Ukrainian lives."
          ogDescription="Ukraine is facing a critical shortage of individual first aid
          kits (IFAKs) that can treat serious injuries and save the lives
          of wounded Ukrainian soldiers and civilians. Support Ukraine in
          minutes."
        />
      }
    >
      <Hero />
      <Channels />
      {isTodayLocal === 'true' ? (
        <HeadOfMissionToday utmData={utmData} />
      ) : (
        <HeadOfMission utmData={utmData} />
      )}
      <Partners />
      <Mission />
      <OurTeam />
      <ImpactInUkraine />
      <AnnualReport className="!pt-10 md:!pt-50px" />
      <Faqs />
      <Footer />
    </Main>
  );
};

export default Index;

export const getServerSideProps = (context: any) => {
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
