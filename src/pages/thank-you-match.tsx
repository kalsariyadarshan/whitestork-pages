import Line from '@/components/Icons/Line';
import HeroMatch from '@/components/ThankYou/HeroMatch';
import WilliamMcNultySection from '@/components/ThankYou/WilliamMcNultySection';
import Footer from '@/layouts/Footer';
import { Meta } from '@/layouts/Meta';
import { Main } from '@/templates/Main';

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
      <div className="py-11 md:py-20">
        <HeroMatch />
        <div className="py-8 md:py-50px flex justify-center mx-5">
          <Line />
        </div>

        <WilliamMcNultySection />
      </div>
      <Footer />
    </Main>
  );
};

export default Index;
