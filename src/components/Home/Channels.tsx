import Container from '@/layouts/Container';
import CnnLogo from '@/components/Icons/CnnLogo';
import EsquireLogo from '@/components/Icons/EsquireLogo';
import FoxNewsChanelLogo from '@/components/Icons/FoxNewsChanelLogo';
import TheBostonBlobLogo from '@/components/Icons/TheBostonBlobLogo';
import { useRouter } from 'next/router';

const Channels = ({ bg }: { bg?: string }) => {
  const router = useRouter();

  return (
    <div className={`${bg || 'bg-white'}`}>
      <Container>
        <div
          className={`hidden items-center justify-between ${
            (router.asPath.includes('/') ||
              router.asPath.includes('/test-form-everyaction') ||
              router.asPath.includes('/donate-ea')) &&
            'pt-16'
          } pb-6 lg:flex`}
        >
          <div>
            <h2 className="text-26px font-bold text-base-800">As seen on</h2>
          </div>
          <div>
            <FoxNewsChanelLogo className="w-[63px]" />
          </div>
          <div>
            <CnnLogo className="w-[84px]" />
          </div>
          <div>
            <TheBostonBlobLogo className="w-[280px]" />
          </div>
          <div>
            <EsquireLogo className="w-[246px]" />
          </div>
        </div>
        <div className="partners-section block !pt-2 lg:hidden">
          <div className="as_seen_on">
            <h2 className="text-26px font-bold text-base-800">As seen on</h2>
          </div>
          <div className="the_boston_blobe">
            <img
              src="./assets/images/the_boston_blobe.webp"
              alt="the_boston_blobe.webp"
              className="mr-3"
            />
          </div>
          <div className="fox_news">
            <img src="./assets/images/fox_news.webp" alt="fox_news.webp" />
          </div>
          <div className="cnn">
            <img src="./assets/images/cnn.webp" alt="cnn.webp" />
          </div>
          <div className="esquire">
            <img
              src="./assets/images/esquire.webp"
              alt="esquire.webp"
              className="ml-3"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};
export default Channels;
