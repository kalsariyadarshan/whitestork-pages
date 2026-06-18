import Container from "@/layouts/Container";
import Link from "next/link";
import { useRouter } from "next/router";

const SaveLives = () => {
  const router = useRouter();
  const isMatch = router.asPath.includes("-match");
  const isToday = router.asPath.includes("-today");

  const query = router.asPath.split("?")[1]
    ? `?${router.asPath.split("?")[1]}`
    : "";

  return (
    <div className="pt-100px">
      <Container className="flex flex-col lg:flex-row gap-6 lg:gap-24 items-center !max-w-[1220px]">
        <div className="order-2 lg:order-none max-w-[610px]">
          <img
            src="/assets/images/LifeSavingIndividualFirstAidKit/IFAK.png"
            alt=""
          />
        </div>
        <div className="flex w-full lg:max-w-[510px] flex-col items-start justify-start gap-6 lg:gap-20 order-1 lg:order-none">
          <div className="flex flex-col gap-5 max-w-[510px] mx-auto">
            <h2 className="text-34px font-bold leading-[120%] text-base-800 lg:text-38px font-Montserrat">
              How IFAKs save lives
            </h2>
            <div>
              <p className="font-Merriweather text-15px font-light text-base-800">
                <span className="font-bold">
                  Individual first aid kits (IFAKs)
                </span>{" "}
                contain tourniquets, emergency bandages and chest seals that
                could be the difference between life and death for a wounded
                Ukrainian soldier or civilian.
              </p>
              <br></br>
              <p className="font-Merriweather text-15px font-light text-base-800">
                We are US veterans and Ukrainian patriots delivering more than
                111,534 individual first aid kits (IFAKs) directly to the
                frontlines. Help us give Ukraine the means to survive. No aid
                depots, no middlemen, no BS. We need your help to keep going.
              </p>
            </div>
          </div>
          <div className="hidden lg:flex flex-col gap-5 items-center">
            <Link
              href={
                isMatch
                  ? `/donation-match${query}`
                  : isToday
                  ? `/donation-today${query}`
                  : `/donation${query}`
              }
              className="whitespace-nowrap rounded-md bg-yellow-900 p-2 px-8 py-3 text-base font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-14 md:text-lg"
              data-event_name="cta_click"
              data-click_location="IFAK"
            >
              SAVE A LIFE
            </Link>
            <p className="font-Merriweather text-15px font-normal text-base-800">
              It takes just 2 minutes
            </p>
          </div>
        </div>
        <div className="lg:hidden flex flex-col gap-5 items-center order-3">
          <Link
            href={
              isMatch
                ? `/donation-match${query}`
                : isToday
                ? `/donation-today${query}`
                : `/donation${query}`
            }
            className="whitespace-nowrap rounded-md bg-yellow-900 p-2 px-8 py-3 text-base font-bold text-base-800 duration-300 hover:bg-yellow-800 md:px-14 md:text-lg"
            data-event_name="cta_click"
            data-click_location="IFAK"
          >
            SAVE A LIFE
          </Link>
          <p className="font-Merriweather text-15px font-normal text-base-800">
            It takes just 2 minutes
          </p>
        </div>
      </Container>
    </div>
  );
};

export default SaveLives;
