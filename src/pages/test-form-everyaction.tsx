import AnnualReport from "@/components/Home/AnnualReport";
import Channels from "@/components/Home/Channels";
import Faqs from "@/components/Home/Faqs";
import Hero from "@/components/Home/Hero";
import Mission from "@/components/Home/Mission";
import OurTeam from "@/components/Home/OurTeam";
import Partners from "@/components/Home/Partners";
import TestFormEveryactionMission from "@/components/TestFormEveryaction/TestFormEveryactionMission";
import Footer from "@/layouts/Footer";
import { Meta } from "@/layouts/Meta";
import { Main } from "@/templates/Main";
import Script from "next/script";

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
      <Script
        type="text/javascript"
        src="https://static.everyaction.com/ea-actiontag/at.js"
        crossOrigin="anonymous"
        id="iframe-container"
      ></Script>
      <Hero />
      <Channels />
      <TestFormEveryactionMission />
      <Partners />
      <Mission />
      <OurTeam />
      <AnnualReport />
      <Faqs />
      <Footer />
    </Main>
  );
};

export default Index;
