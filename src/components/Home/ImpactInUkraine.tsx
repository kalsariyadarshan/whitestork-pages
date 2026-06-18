import Container from '@/layouts/Container';
import Marquee from 'react-fast-marquee';

const IMPACT_IN_UKRAINE_DATA = [
  {
    id: 1,
    img: 'IFAKsDelivered.png',
    count: '111,534',
    heading: 'IFAKs Delivered',
  },
  {
    id: 2,
    img: 'GeneratorsDelivered.png',
    count: '141',
    heading: 'Generators Delivered',
  },
  {
    id: 3,
    img: 'ShovelsDelivered.png',
    count: '1,114',
    heading: (
      <>
        Trench Shovels <br /> Delivered
      </>
    ),
  },
  {
    id: 4,
    img: 'BodyArmorDelivered.png',
    count: '176',
    heading: 'Body Armor Delivered',
  },
  {
    id: 5,
    img: 'PeopleEvacuated.png',
    count: '37,829',
    heading: 'People Evacuated',
  },
  {
    id: 6,
    img: 'PetsEvacuated.png',
    count: '1,437',
    heading: 'Pets Evacuated',
  },
  {
    id: 7,
    img: 'PeopleHoused.png',
    count: '14,590',
    heading: 'People Housed',
  },
  {
    id: 8,
    img: 'PeopleRepatriated.png',
    count: '3,054',
    heading: 'People Repatriated',
  },
];

const ImpactInUkraine = () => {
  return (
    <Container>
      <div className="md:py-20 md:px-[70px] pb-10 pt-50px flex flex-col gap-50px">
        <div className="flex flex-col gap-18px md:gap-5 max-w-[867px] mx-auto">
          <h2 className="md:text-center text-left text-34px md:text-38px font-Montserrat font-bold leading-120 text-base-800">
            Our Impact In Ukraine
          </h2>
          <p className="md:text-center text-left font-Merriweather md:text-xl text-15px font-normal leading-160 md:leading-140 text-base-800">
            Since the start of the war in February 2022, our team has delivered
            measurable impact to those in need. Your donation today will support
            Ukraine and our mission.
          </p>
          <img
            className="w-[100px] mx-auto"
            src="../assets/images/FeqsBorder.webp"
          />
        </div>
        <div className="w-full md:block hidden">
          <Marquee>
            <div className="flex gap-60px">
              {IMPACT_IN_UKRAINE_DATA.map((item) => (
                <div
                  className={`flex flex-col gap-2 items-center ${
                    IMPACT_IN_UKRAINE_DATA.length === item.id && 'mr-60px'
                  }`}
                  key={item.id}
                >
                  <img
                    src={`./assets/images/ImpactInUkraine/${item.img}`}
                    alt={item.img}
                    className="w-60px h-60px"
                  />
                  <h3 className="text-center font-Merriweather text-2xl font-bold leading-120 text-base-800">
                    {item.count}
                  </h3>
                  <p className="text-center font-Merriweather text-lg font-normal leading-140 text-base-800">
                    {item.heading}
                  </p>
                </div>
              ))}
            </div>
          </Marquee>
        </div>
        <div className="w-full md:hidden block">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 items-center place-items-center">
            {IMPACT_IN_UKRAINE_DATA.map((item) => (
              <div
                className={`flex flex-col gap-2 items-center max-w-[150px]`}
                key={item.id}
              >
                <img
                  src={`./assets/images/ImpactInUkraine/${item.img}`}
                  alt={item.img}
                  className="md:w-60px md:h-60px w-50px h-50px"
                />
                <h3 className="text-center font-Merriweather text-xl md:text-2xl font-bold leading-120 text-base-800">
                  {item.count}
                </h3>
                <p className="text-center font-Merriweather text-sm md:text-lg font-normal leading-140 text-base-800">
                  {item.heading}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ImpactInUkraine;
