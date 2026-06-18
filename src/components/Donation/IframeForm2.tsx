import { useEffect } from "react";
import CrossIcon from "../Icons/CrossIcon";

const IframeForm2 = ({
  onClick,
  amount,
  open,
  flag
}: {
  onClick: () => void;
  amount?: number | null;
  open?: boolean;
  flag?: boolean;
}) => {
  useEffect(() => {
    if (flag && open && typeof window !== "undefined") {
      if(window.funraise) {
        window.funraise.push(
          "config",
          { form: 33090 },
          {
            defaultValues: {
              amount: amount || 0
            }
          }
        );
      }
    }
  }, [flag, open, amount]);

  return (
    <>
      <div className="mt-10 w-full h-auto border-gray-50 border bg-white rounded-xl max-w-[704px] p-3 sm:p-6 space-y-4 zoomIn mx-auto">
        <div className="flex justify-end">
          <button onClick={onClick}>
            <CrossIcon />
          </button>
        </div>
        <div className="text-base-900">
          <h1 className="text-xl font-bold text-center pb-5">Donation Form</h1>
        </div>
        <div>
          <div
            className="z-50 flex w-full flex-col items-center justify-center overflow-x-hidden !min-h-[600px]"
            id="fr-placed-form-container-33090"
            style={{ minHeight: "600px" }}
          />
        </div>
      </div>
    </>
  );
};

export default IframeForm2;
