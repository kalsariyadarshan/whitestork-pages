import HeroToday from '@/components/Donation/HeroToday';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import { Main } from '@/templates/Main';
import { useRouter } from 'next/router';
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

  const router = useRouter();
  const [isVid, setIsVid] = useState(false);

  useEffect(() => {
    if (router.query.vid === 'true') {
      setIsVid(true);
    }
  }, [router]);

  return (
    <Main
      meta={
        <Meta
          title="Donation"
          description="Donation"
          ogTitle="Each IFAK you send saves a life."
          ogDescription="Individual first aid kits (IFAKs) contain simple medical tools to stop traumatic bleeding and restore the airway.
          Save a life. Send an IFAK."
        />
      }
    >
      <HeroToday isVid={isVid} utmData={utmData} />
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
