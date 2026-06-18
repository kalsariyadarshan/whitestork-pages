import Container from '@/layouts/Container';
import Marquee from 'react-fast-marquee';

const Partners = () => {
  return (
    <div className="bg-gray-25 relative" id="partnered">
      <Container className="flex flex-col gap-0 xl:gap-10 xl:flex-row">
        <div className="flex items-center justify-center">
          <h2 className="whitespace-nowrap pt-10 text-lg sm:text-26px font-bold text-base-800 xl:pt-0">
            Our Partners
          </h2>
        </div>
        <div className="w-full">
          <Marquee>
            <div>
              <div className="flex w-full min-w-[1680px] items-center justify-between gap-14 overflow-x-auto p-10">
                <div>
                  <img
                    className="h-50px w-auto"
                    src="./assets/images/urLogo.webp"
                    alt="urLogo"
                  />
                </div>
                <div>
                  <img
                    className="h-73px w-auto"
                    src="./assets/images/coaLogo.webp"
                    alt="coaLogo"
                  />
                </div>
                <div>
                  <img
                    className="h-70px w-auto"
                    src="./assets/images/ukrposhtaLogo.webp"
                    alt="ukrposhtaLogo"
                  />
                </div>
                <div>
                  <img
                    className="h-[59px] w-auto"
                    src="./assets/images/apaxFoundation.png"
                    alt="apaxFoundation"
                  />
                </div>
                <div>
                  <img
                    className="h-41px w-auto"
                    src="./assets/images/polskLogo.png"
                    alt="polskLogo"
                  />
                </div>
                <div>
                  <img
                    className="h-41px w-auto"
                    src="./assets/images/airbnb.webp"
                    alt="airbnb"
                  />
                </div>
                <div>
                  <img
                    className="h-41px w-auto"
                    src="./assets/images/eproject.webp"
                    alt="eproject"
                  />
                </div>
                <div>
                  <img
                    className="h-41px w-auto"
                    src="./assets/images/par.webp"
                    alt="par"
                  />
                </div>
                <div>
                  <img
                    className="h-41px w-auto"
                    src="./assets/images/good360.webp"
                    alt="good360"
                  />
                </div>
                <div>
                  <img
                    className="h-73px w-auto"
                    src="./assets/images/bridgeway-foundation.png"
                    alt="good360"
                  />
                </div>
                <div>
                  <img
                    className="h-[72px] w-auto"
                    src="./assets/images/tawani-foundation.png"
                    alt="good360"
                  />
                </div>
              </div>
            </div>
          </Marquee>
        </div>
      </Container>
    </div>
  );
};

export default Partners;
