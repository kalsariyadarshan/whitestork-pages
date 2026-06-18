import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import { Main } from '@/templates/Main';
import Channels from '@/components/Home/Channels';
import Mission from '@/components/Home/Mission';
import OurTeam from '@/components/Home/OurTeam';
import Partners from '@/components/Home/Partners';
import Hero from '@/components/LifeSavingIndividualFirstAidKit/Hero';
import LifeSavingComponents from '@/components/LifeSavingIndividualFirstAidKit/LifeSavingComponents';
import SaveLives from '@/components/LifeSavingIndividualFirstAidKit/SaveLives';
import StoriesFromTheFrontlines from '@/components/LifeSavingIndividualFirstAidKit/StoriesFromTheFrontlines';

const Index = () => {
  return (
    <Main
      meta={
        <Meta
          title="life-saving-individual-first-aid-kit"
          description="life-saving-individual-first-aid-kit"
          ogTitle="Send a life-saving individual first aid kit (IFAK) to Ukraine."
          ogDescription="Individual first aid kits (IFAKs) contain simple medical tools to stop traumatic bleeding and restore the airway.
          Save a life. Donate an IFAK."
        />
      }
    >
      <Hero />
      <div className="lg:mt-0 mt-72">
        <SaveLives />
        <LifeSavingComponents />
        <StoriesFromTheFrontlines />
        <Mission className="md:pt-20 pt-30px" />
        <Partners />
        <OurTeam />
        <Channels bg="bg-gray-25 pb-10" />
        <Footer />
      </div>
    </Main>
  );
};

export default Index;
