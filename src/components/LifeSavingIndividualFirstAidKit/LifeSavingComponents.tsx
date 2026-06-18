import Container from '@/layouts/Container';
import Arrow from '@/components/Icons/Arrow';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const LifeSavingComponentsData = [
  {
    id: 1,
    img: 'TourniquetDnipro.png',
    heading: 'Dnipro Tourniquet',
    location: 'dnipro_tourniquet',
    bolddescription: 'A tourniquet ',
    description:
      'is a medical device used to stop severe bleeding from an injured limb. It is a nylon and velcro strap that is wrapped tightly around the limb, above the site of the bleeding, to compress the underlying blood vessels and prevent the flow of blood. Purchased in Ukraine.',
  },
  {
    id: 2,
    img: 'IsraeliBandage.png',
    heading: 'Emergency Bandage',
    location: 'emergency_bandage',
    bolddescription: 'An Emergency Bandage,',
    description:
      'also known as an Israeli Bandage, is used to treat traumatic wounds and control bleeding. It is a versatile, all-in-one compression dressing that can be quickly and easily applied to a wide range of injuries. Purchased in Ukraine.',
  },
  {
    id: 3,
    img: 'CombatGauzeQuick.png',
    heading: 'Combat Gauze',
    location: 'combat_gauze',
    bolddescription: 'Combat Gauze',
    description:
      'is a type of hemostatic dressing that is used to control severe bleeding from traumatic injuries. It is a specialized type of gauze that is impregnated with a substance called Kaolin, which is a natural mineral that helps to promote blood clotting. Purchased in Ukraine.',
  },
  {
    id: 4,
    img: 'HyfinChestSeal.png',
    heading: 'HyFin Vent Chest Seals',
    location: 'hyfin_vent_chest_seals',
    bolddescription: 'Chest seals',
    description:
      'are used to treat open chest wounds, such as those caused by gunshots or shrapnel. An open chest wound allows air to enter the chest cavity, which can cause a collapsed lung and other life-threatening complications. Purchased in the United States.',
  },
  {
    id: 5,
    img: 'CombatClotHemostatic.png',
    heading: 'Burn Dressing',
    location: 'burn_dressing',
    bolddescription: 'Burn dressings',
    description:
      'are designed for the treatment of severe combat burns. They are made from a soft, non-adhesive material that is coated with a hydrogel (water-based gel) that provides a cooling and soothing effect on the burn. Purchased in Ukraine.',
  },
  {
    id: 6,
    img: 'NasopharyngealAirway.png',
    heading: 'Nasopharyngeal Airway',
    location: 'nasopharyngeal_airway',
    bolddescription: 'Nasopharyngeal Airway',
    description:
      'with gel lube is used to secure an open airway in a semi-conscious or unconscious patient. This device, which is inserted through the nose, helps to bypass obstructions in the throat and maintain airflow. Purchased in Ukraine.',
  },
  {
    id: 7,
    img: 'CompressedKrinkleGauze.png',
    heading: 'Compressed Krinkle Gauze',
    location: 'compressed_krinkle_gauze',
    bolddescription: 'Compressed Krinkle Gauze',
    description:
      'comes vacuum-sealed and crinkled to enhance absorbency in wounds with serious bleeding. The unique design and texture offers superior fluid management and can expand several feet to cover large wounded areas.',
  },
  {
    id: 8,
    img: 'AbcPad.png',
    heading: 'ABD Pad',
    location: 'abd_pad',
    bolddescription: 'Abdominal (ABD) gauze pads',
    description:
      'soak up discharges from abdominal and other heavily draining wounds. By sealing off the wounded area, abdominal pads prevent the permeation of moisture by absorbing the discharge into an inner core. This helps minimize the possibility of infection in the wound site.',
  },
  {
    id: 9,
    img: 'TraumaShears.png',
    heading: 'Trauma Shears',
    location: 'trauma_shears',
    bolddescription: 'Trauma Shears',
    description:
      'are used to quickly and safely cut away clothing, bandages, or other obstructions to access and assess wounds, ensuring timely and effective emergency medical treatment on the battlefield.',
  },
  {
    id: 10,
    img: 'AllGauzeSponges.png',
    heading: 'All-Gauze Sponges',
    location: 'all_gauze_sponges',
    bolddescription: 'All-gauze sponges',
    description:
      'are a type of medical dressing primarily composed of woven cotton. They help to absorb fluid, such as blood or wound discharge, promote healing, and provide cushioning and protection to wound areas, thereby reducing the risk of infection.',
  },
  {
    id: 11,
    img: 'TriangularBandage.png',
    heading: 'Triangular Bandage',
    location: 'triangular_bandage',
    bolddescription: 'Triangular bandages',
    description:
      'are versatile first aid tools that can be used for a variety of purposes. This includes making arm slings, binding dressings onto wounds, providing support to fractures and sprains, or even as makeshift tourniquets.',
  },
  {
    id: 12,
    img: 'NitrileGloves.png',
    heading: 'Nitrile Gloves',
    location: 'nitrile_gloves',
    bolddescription: 'Nitrile Gloves',
    description:
      'are crucial for maintaining a clean environment during wound treatment, preventing cross-contamination and reducing the risk of infection. ',
  },
  {
    id: 13,
    img: 'EmergencyBlanket.png',
    heading: 'Emergency Blanket',
    location: 'emergency_blanket',
    bolddescription: 'Emergency blankets',
    description:
      'help preserve body heat and are critical in preventing hypothermia in crisis situations. In addition, their reflective surfaces make them useful for signaling for help.',
  },
];

const LifeSavingComponents = () => {
  const router = useRouter();

  const query = router.asPath.split('?')[1]
    ? `?${router.asPath.split('?')[1]}`
    : '';

  const isMatch = router.asPath.includes('-match');
  const isToday = router.asPath.includes('-today');
  const [showAll, setShowAll] = useState(false);

  return (
    <Container className="xl:px-0 px-5 lg:!max-w-[1220px]">
      <div className="py-60px pb-0 sm:pb-7 md:py-20 mx-auto">
        <h2 className="font-Montserrat text-34px md:text-38px text-base-900 text-left md:text-center font-bold leading-130">
          The life-saving components of an IFAK
        </h2>
      </div>

      <div>
        {LifeSavingComponentsData.slice(0, showAll ? 13 : 3).map((data) => (
          <div
            className="flex flex-col lg:flex-row items-center justify-between"
            key={data.id}
          >
            <div
              className={`max-w-[610px] ${data.id % 2 !== 0 && 'order-2'} ${
                data.id % 2 === 0 && 'lg:order-none order-1'
              } lg:w-1/2 mt-6 md:mt-0`}
            >
              <img
                src={`/assets/images/LifeSavingIndividualFirstAidKit/${data.img}`}
                className="w-full"
                alt=""
              />

              <div className="md:hidden flex flex-col gap-5 items-center pt-6 md:items-start w-full !mr-0">
                <div className="flex flex-col gap-2 items-center">
                  <img
                    src="/assets/images/bag.png"
                    className="w-[58px] h-[76px]"
                    alt=""
                  />
                  <Link
                    href={
                      isMatch
                        ? `/donation-match${query}`
                        : isToday
                        ? `/donation-today${query}`
                        : `/donation${query}`
                    }
                    className="whitespace-nowrap rounded-md leading-5 mt-3 bg-yellow-900 font-bold text-base-900 duration-300 hover:bg-yellow-800 px-68px py-19px text-lg"
                    data-event_name="cta_click"
                    data-click_location="tourniquet"
                  >
                    SAVE A LIFE
                  </Link>
                  <p className="font-Merriweather leading-6 mt-0 sm:mt-0.5 text-15px font-bold text-base-900">
                    It takes just 2 minutes
                  </p>
                </div>
              </div>
            </div>
            <div
              className={`flex w-full flex-col items-start justify-start max-w-[610px] lg:max-w-[519px] lg:w-1/2 py-[60px]`}
            >
              <div className="flex flex-col mb-0 sm:mb-26px">
                <h3 className="font-Montserrat text-2xl font-bold leading-120 text-base-900 lg:text-4xl mb-3 sm:mb-5">
                  {data.heading}
                </h3>

                <div className="mb-6 md:mb-[26px]">
                  <p className="font-Merriweather text-15px leading-6 font-light text-base-900">
                    <span className="font-bold">{data.bolddescription}</span>{' '}
                    {data.description}
                  </p>
                </div>
              </div>
              <div className="hidden md:flex flex-col gap-5 items-center md:items-start w-full !mr-0">
                <div className="flex flex-col gap-18px items-center">
                  <img
                    src="/assets/images/bag.png"
                    className="w-[58px] h-[76px]"
                    alt=""
                  />
                  <Link
                    href={
                      isMatch
                        ? `/donation-match${query}`
                        : isToday
                        ? `/donation-today${query}`
                        : `/donation${query}`
                    }
                    className="whitespace-nowrap rounded-md leading-5 bg-yellow-900 px-8 py-3 text-base font-bold text-base-900 duration-300 hover:bg-yellow-800 md:px-68px md:py-19px md:text-lg"
                    data-event_name="cta_click"
                    data-click_location={data.location}
                  >
                    SAVE A LIFE
                  </Link>
                  <p className="font-Merriweather leading-6 mt-0.5 text-15px font-bold text-base-900">
                    It takes just 2 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button
          className="whitespace-nowrap flex items-center border-1.5px border-base-900 mx-auto mt-[30px] mb-11 md:my-[70px] gap-2.5 rounded-md px-5 py-4 text-base font-bold text-base-800 duration-300 md:px-[27px] md:py-[18.5px] md:text-lg"
          onClick={() => {
            setShowAll(!showAll);
          }}
        >
          {showAll ? 'HIDE' : 'SEE ALL COMPONENTS'}{' '}
          <span className={`${showAll ? 'rotate-180' : 'rotate-0'}`}>
            <Arrow />
          </span>
        </button>
      </div>
    </Container>
  );
};

export default LifeSavingComponents;
