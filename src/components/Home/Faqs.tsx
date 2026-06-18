import React, { useState } from "react";

import Container from "@/layouts/Container";

import Collapse from "../Collapse/Index";

export const faqsData = [
  {
    question: "How is White Stork different from other aid organizations?",
    answer: `White Stork is jointly-led by US military veterans and Ukrainian patriots who are on the ground in Ukraine. We focus on last mile logistics and only deliver to end-users. We are propelled by our strategic formal relationships with Ukrzaliznytsia (Ukrainian Railways), Ukrposhta (Ukrainian Post Office), and the Ukrainian Congress Committee of America (UCCA).`,
  },
  {
    question: "Why does White Stork focus on first aid kits?",
    answer: `Ukraine is inundated with low-quality first aid kits that are needlessly contributing to the deaths of soldiers and civilians. White Stork assembles NATO-standard high-quality IFAKs that contain tools to stop traumatic bleeding and restore the airway. These kits include tourniquets, pressure bandages, burn dressings, and chest seals. The Ukrainian government requested 400,000 IFAKs at the start of the war and we are proud to have delivered 10% of this so far.`,
  },
  {
    question: "Where does White Stork get its funding?",
    answer: `White Stork's funding comes from corporate foundations, family foundations, high-net-worth-individuals, and individual donors in the United States and abroad.`,
  },
  {
    question: `Who are White Stork's partners?`,
    answer: `Our partners include Ukrainian Railways, Ukrainian Postal Service, various Ukrainian defense forces units, and the Ukrainian Congress Committee of America. Our close relationships with Ukrainian authorities allow us to deliver aid directly to end-users.`,
  },
  {
    question: `Does White Stork supply weapons?`,
    answer: `No. As a 501(c)(3) charity, it is illegal to supply any form of weapons. Your donations go strictly toward humanitarian support like medical supplies.`,
  },
];

const Faqs = () => {
  const [openedId, setOpenedId] = useState<number | null>(null);

  return (
    <>
      <div className="bg-white py-12 md:py-14">
        <Container>
          <div className="flex flex-col items-center gap-5 md:gap-10">
            <div className="mx-auto flex w-full flex-col items-center gap-6">
              <h2 className="text-center text-34px font-bold leading-120 text-base-800 md:text-left md:text-42px">
                FAQs
              </h2>
              <img
                src="./assets/images/FeqsBorder.webp"
                alt="FeqsBorder.webp"
              />
            </div>
            <div className="w-full max-w-6xl md:pl-1">
              {faqsData &&
                faqsData.length &&
                faqsData.map(({ question, answer }, index) => (
                  <div key={index}>
                    <Collapse
                      question={question}
                      answer={answer}
                      id={index + 1}
                      openedId={openedId}
                      setOpenedId={setOpenedId}
                    />
                  </div>
                ))}
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Faqs;
