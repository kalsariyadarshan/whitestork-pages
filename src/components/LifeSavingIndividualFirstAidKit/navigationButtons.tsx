import ChevronArrow from '../Icons/ChevronArrow';

export const NavigationButton = ({
  currentSlide,
  disable,
  onClickPrev,
  onClickNext,
  isMobile,
}: {
  currentSlide: number;
  disable: boolean;
  onClickPrev: () => void;
  onClickNext: () => void;
  isMobile: string;
}) => {
  return (
    <div
      className={`flex gap-6 items-center ${
        isMobile === 'mobile'
          ? 'justify-end my-6 mr-5'
          : 'justify-center mb-[70px]'
      }`}
    >
      <button
        className={`rotate-180 ${
          currentSlide === 1
            ? 'opacity-50 cursor-not-allowed hidden'
            : 'opacity-100 cursor-pointer block'
        }`}
        id="prev-btn1"
        aria-label="prev_btn"
        disabled={disable || currentSlide === 1}
        onClick={onClickPrev}
      >
        <ChevronArrow />
      </button>
      {currentSlide === 1 && (
        <button className={`rotate-180 opacity-50 cursor-not-allowed`}>
          <ChevronArrow />
        </button>
      )}
      {isMobile !== 'mobile' && (
        <p className="text-lg font-Montserrat font-medium w-8 text-center">
          {currentSlide}/5
        </p>
      )}
      <button
        className={`${
          currentSlide === 5
            ? 'opacity-50 cursor-not-allowed'
            : 'opacity-100 cursor-pointer'
        }`}
        id="next-btn1"
        aria-label="next_btn"
        disabled={disable || currentSlide === 5}
        onClick={onClickNext}
      >
        <ChevronArrow />
      </button>
    </div>
  );
};
