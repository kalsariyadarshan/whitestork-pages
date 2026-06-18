import Link from 'next/link';
import { useRouter } from 'next/router';

const NavBarSlide = () => {
  const router = useRouter();

  return (
    <div className="slideInRight fixed top-20 z-50 block h-[calc(100vh-80px)] w-full overflow-y-auto bg-white lg:hidden">
      {!router.asPath.includes('/life-saving-individual-first-aid-kit') && (
        <ul className="mx-7 my-4 text-lg font-semibold text-base-400">
          {router?.asPath?.includes('/donation') || router?.asPath === '/' ? (
            <>
              <Link
                href="https://whitestork.us/messages-of-unity"
                aria-label="Messages of Unity ♥"
                target="_blank"
                className="flex items-center gap-1"
              >
                <p className="py-4 text-base font-bold text-base-800 uppercase">
                  Messages of Unity
                </p>
                <img
                  src="/assets/images/BlueHeartIcon.png"
                  className="h-4 w-auto"
                  alt=""
                />
              </Link>
              <Link
                href="/life-saving-individual-first-aid-kit"
                aria-label="LEARN-MORE"
              >
                <p className="py-4 text-base font-bold text-base-800">
                  LEARN MORE
                </p>
              </Link>
            </>
          ) : (
            <>
              <Link href="https://whitestork.us/about" aria-label="ABOUT">
                <p className="py-4 text-base font-bold text-base-800">ABOUT</p>
              </Link>
              <Link href="https://whitestork.us/programs" aria-label="PROGRAMS">
                <p className="py-4 text-base font-bold text-base-800">
                  PROGRAMS
                </p>
              </Link>
              <Link
                href="https://whitestork.us/resources"
                aria-label="RESOURCES"
              >
                <p className="py-4 text-base font-bold text-base-800">
                  RESOURCES
                </p>
              </Link>
              <Link
                href="https://whitestork.us/news-media"
                aria-label="NEWS & MEDIA"
              >
                <p className="py-4 text-base font-bold text-base-800">
                  NEWS & MEDIA
                </p>
              </Link>
            </>
          )}
        </ul>
      )}
    </div>
  );
};

export default NavBarSlide;
