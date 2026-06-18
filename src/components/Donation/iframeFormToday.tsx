import { useEffect } from 'react';
import CrossIcon from '../Icons/CrossIcon';
import FastActionIcon from '../Icons/FastActionIcon';
import { IframeLoader } from '../Icons/IframeLoader';

const IframeFormToday = ({
  onClick,
  amount,
  isLoading,
  utmData,
}: {
  onClick: () => void;
  amount: number | null;
  isLoading?: boolean;
  utmData: {
    utm_adid: string;
    uqaid: string;
    vmd: string;
    utm_campaign: string;
    utm_medium: string;
    utm_source: string;
  };
}) => {
  useEffect(() => {
    const a = setInterval(() => {
      const targetElement: any = document.querySelector('.label-otheramount');
      const targetElement1: any = document.querySelector('.custom-amount');
      if (targetElement && !targetElement1) {
        let newElement = document.createElement('p');
        newElement.className = 'custom-amount';
        newElement.textContent = 'Enter custom amount';
        targetElement.parentNode.insertBefore(newElement, targetElement);
      }
      if (targetElement1) {
        clearInterval(a);
      }
    }, 100);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.nvtag_callbacks = window.nvtag_callbacks || {};
      window.nvtag_callbacks.preSegue = window.nvtag_callbacks.preSegue || [];
      window.nvtag_callbacks.segue = window.nvtag_callbacks.segue || [];
      window.nvtag_callbacks.onSubmit = window.nvtag_callbacks.onSubmit || [];
      window.nvtag_callbacks.alterErrors =
        window.nvtag_callbacks.alterErrors || [];

      window.nvtag_callbacks.onSubmit.push(function (args: any) {
        if (args?.result?.done && args?.data) {
          args?.result?.done(function () {
            localStorage.setItem('firstName', args?.data?.FirstName);
            localStorage.setItem(
              'amount',
              Number(args?.data?.Amount) +
                (args?.data?.CoverCostsAmount === undefined
                  ? 0
                  : args?.data?.CoverCostsAmount)
            );
          });
        }

        return args;
      });

      window.nvtag_callbacks.alterErrors.push(function (args: any) {
        return args;
      });
    }
  }, []);

  return (
    <>
      <div className="w-full h-auto border-gray-50 border bg-white rounded-xl max-w-[704px] p-6 space-y-4 zoomIn mx-auto">
        <div className="flex justify-end">
          <button onClick={onClick}>
            <CrossIcon />
          </button>
        </div>
        <div className="text-base-900">
          <h1 className="text-xl font-bold text-center pb-5">Donation Form</h1>
          <div className="md:px-5 px-0 mb-0 flex justify-between">
            <p className="text-xs font-medium leading-120">
              Take future action with a single click. <br /> Log in or Sign up
              for <i>Fast</i>
              <strong>Action</strong>
            </p>
            <div>
              <FastActionIcon />
            </div>
          </div>
        </div>
        <div className="min-h-[520px] relative">
          <div
            id="iframe"
            className={`${isLoading ? 'opacity-0' : 'opacity-100'}`}
          >
            <div
              className="ngp-form"
              style={{
                maxWidth: '500px !important',
              }}
              data-form-url={
                amount
                  ? `/api?selectedAmount=${amount}&oa_utm_campaign=${utmData.utm_campaign}&oa_utm_medium=${utmData.utm_medium}&oa_utm_source=${utmData.utm_source}&oa_vmd=${utmData.vmd}&oa_uqaid=${utmData.uqaid}&oa_utm_adid=${utmData.utm_adid}`
                  : `/api?oa_utm_campaign=${utmData.utm_campaign}&oa_utm_medium=${utmData.utm_medium}&oa_utm_source=${utmData.utm_source}&oa_vmd=${utmData.vmd}&oa_uqaid=${utmData.uqaid}&oa_utm_adid=${utmData.utm_adid}`
              }
              data-custom-css="https://nvlupin.blob.core.windows.net/designs/CustomStylesheet_3be2fdb21c60a25eef4740084877ddb1a5e5264ff0a826f33c7426cb9593341c.css"
              data-fastaction-endpoint="https://fastaction.ngpvan.com"
              data-inline-errors="true"
              data-fastaction-nologin="true"
              data-databag-endpoint="https://profile.ngpvan.com"
              data-databag="everybody"
              data-mobile-autofocus="false"
            ></div>
          </div>
          <IframeLoader isLoading={isLoading} />
        </div>
      </div>
    </>
  );
};

export default IframeFormToday;
