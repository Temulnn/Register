import { FirstStep } from "../components/FirstStep";
import { FourthStep } from "../components/FourthStep";
import { SecondStep } from "../components/SecondStep";
import { ThirdStep } from "../components/ThirdStep";

export const StepOne = ({ handleOnChange, error }) => {
  return (
    <div className="flex h-130 flex-wrap gap-5">
      <FirstStep handleOnChange={handleOnChange} error={error} />
      <SecondStep handleOnChange={handleOnChange} error={error} />
      <ThirdStep handleOnChange={handleOnChange} error={error} />
      <FourthStep handleOnChange={handleOnChange} error={error} />
    </div>
  );
};
