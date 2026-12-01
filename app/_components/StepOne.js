import { FirstStep } from "../components/FirstStep";
import { FourthStep } from "../components/FourthStep";
import { SecondStep } from "../components/SecondStep";
import { ThirdStep } from "../components/ThirdStep";

export const StepOne = ({ handleOnChange }) => {
  return (
    <div className="flex h-130 flex-wrap gap-5">
      <FirstStep handleOnChange={handleOnChange} />
      <SecondStep handleOnChange={handleOnChange} />
      <ThirdStep handleOnChange={handleOnChange} />
      <FourthStep handleOnChange={handleOnChange} />
    </div>
  );
};
