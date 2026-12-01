import { AgeStep } from "../components/AgeStep";
import { ChooseStep } from "../components/ChooseStep";
import { CityStep } from "../components/CityStep";

export const StepTwo = ({ handleOnChange }) => {
  return (
    <div className="flex h-130 flex-wrap gap-5">
      <AgeStep handleOnChange={handleOnChange} />
      <CityStep handleOnChange={handleOnChange} />
      <ChooseStep handleOnChange={handleOnChange} />
    </div>
  );
};
