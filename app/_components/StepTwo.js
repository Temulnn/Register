import { AgeStep } from "../components/AgeStep";
import { ChooseStep } from "../components/ChooseStep";
import { CityStep } from "../components/CityStep";

export const StepTwo = ({ handleOnChange, error }) => {
  return (
    <div className="flex h-130 flex-wrap gap-5">
      <AgeStep handleOnChange={handleOnChange} error={error} />
      <CityStep handleOnChange={handleOnChange} error={error} />
      <ChooseStep handleOnChange={handleOnChange} error={error} />
    </div>
  );
};
