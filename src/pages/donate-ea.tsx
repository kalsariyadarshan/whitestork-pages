import AnnualReport from '@/components/Home/AnnualReport';
import Channels from '@/components/Home/Channels';
import Faqs from '@/components/Home/Faqs';
import HeadOfMission from '@/components/Home/HeadOfMission';
import Hero from '@/components/Home/Hero';
import Mission from '@/components/Home/Mission';
import OurTeam from '@/components/Home/OurTeam';
import Partners from '@/components/Home/Partners';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import { Main } from '@/templates/Main';
import Script from 'next/script';

const Donate = () => {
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
      <Script
        type="text/javascript"
        src="https://static.everyaction.com/ea-actiontag/at.js"
        crossOrigin="anonymous"
        id="iframe-container"
      ></Script>
      <Hero />
      <Channels />
      <HeadOfMission
        utmData={{
          utm_adid: '-',
          uqaid: '-',
          vmd: '-',
          utm_campaign: '-',
          utm_medium: '-',
          utm_source: '-',
        }}
      />
      <Partners />
      <Mission />
      <OurTeam />
      <AnnualReport />
      <Faqs />
      <Footer />
    </Main>
  );
};

export default Donate;
