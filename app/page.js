"use client";
import { useState } from "react";
import { StepOne } from "./_components/StepOne";
import { StepTwo } from "./_components/StepTwo";

const initialInfo = {
  firstName: "",
  lastName: "",
  gmail: "",
  phone: "",
  age: 0,
  city: "",
  goal: "",
};
const validate = (step, personalInfo) => {
  const error = {};
  if (step === 1) {
    if (!personalInfo.firstName.trim()) error.firstName = "neree zuv bich";
    if (!personalInfo.gmail.includes("@")) error.gmail = "gmaile zuv bich";
    if (personalInfo.phone.length !== 8) error.phone = "utas 8 orontoishde";
  }
  if (step == 2) {
    if (Number(personalInfo.age) === 0) error.age = "nasaa oruul";
    if (!personalInfo.city.trim()) error.city = "amidardag gazra bic";
  }
  return error;
};
export default function Home() {
  const [personalInfo, setPersonalInfo] = useState(initialInfo);
  const [step, setStep] = useState(1);
  const [error, setError] = useState({});

  const handleOnChange = (event) => {
    const { value, name } = event.target;

    const newInfo = { ...personalInfo, [name]: value };

    setError({ ...error, [name]: "" });
    setPersonalInfo(newInfo);
  };

  const handleNext = () => {
    const newErrors = validate(step, personalInfo);
    setError(newErrors);
    console.log(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleReset = () => {
    setPersonalInfo(initialInfo);
    setStep(1);
  };

  return (
    <div className="bg-blue-50 w-screen h-screen flex flex-col p-10">
      <div className="flex flex-col gap-3 w-150 h-30 m-auto">
        <h1 className="font-semibold text-4xl text-black">
          🎄 Pinecone-d burtguuleh
        </h1>
        <h1 className="text-gray-400">3 alham - 2 minut</h1>
      </div>

      <div className="flex flex-wrap p-10 bg-white m-auto w-160 rounded-xl h-180 mb-25">
        {step !== 4 && (
          <div className="w-full h-20">
            <span className="text-black">
              alham {step}/3 -{" "}
              {step === 1
                ? "holboo barih"
                : step === 2
                  ? "tanii tuhai"
                  : "shalgah"}
            </span>

            {step === 1 && (
              <div className="w-full flex h-5">
                <div className="w-60 bg-green-700 rounded-l-full h-full"></div>
                <div className="w-full rounded-r-full h-full bg-gray-300"></div>
              </div>
            )}

            {step === 2 && (
              <div className="w-full flex h-5">
                <div className="w-100 bg-green-700 rounded-l-full h-full"></div>
                <div className="w-50 rounded-r-full h-full bg-gray-300"></div>
              </div>
            )}

            {step === 3 && (
              <div className="w-full flex h-5">
                <div className="w-full bg-green-700 rounded-full h-full"></div>
              </div>
            )}
          </div>
        )}

        {step !== 4 && (
          <form className="w-full">
            {step === 1 && (
              <StepOne
                error={error}
                step={step}
                handleOnChange={handleOnChange}
              />
            )}

            {step === 2 && (
              <StepTwo
                error={error}
                step={step}
                handleOnChange={handleOnChange}
              />
            )}

            {step === 3 && (
              <div className="w-140 h-130 flex flex-col gap-5">
                <div className="w-full flex flex-col gap-1 p-5 h-50 border-[2px] rounded-xl border-gray-200">
                  <span className="text-[18px] font-[600] text-black">
                    {personalInfo.firstName} {personalInfo.lastName}
                  </span>

                  <span className="text-gray-500">
                    📧 {personalInfo.gmail} - 📞 {personalInfo.phone}
                  </span>

                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-green-700 mt-10 mr-120 font-[600]"
                  >
                    Засах
                  </button>
                </div>

                <div className="w-full flex flex-col gap-1 p-5 h-50 border-[2px] rounded-xl border-gray-200">
                  <span className="text-black font-[600]">
                    {personalInfo.goal}
                  </span>

                  <span className="text-gray-500">
                    🎂 {personalInfo.age} нас - 📍 {personalInfo.city}
                  </span>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-green-700 mr-120 mt-10 font-[600]"
                  >
                    Засах
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {step === 4 && (
          <div className="w-full h-full flex flex-col justify-center items-center gap-5">
            <span className="text-6xl">🎉</span>

            <h1 className="text-2xl font-bold text-black">
              Баярлалаа, {personalInfo.firstName}!
            </h1>

            <button
              type="button"
              onClick={handleReset}
              className="border border-gray-300 rounded-xl px-5 py-3 text-black"
            >
              Дахин бөглөх
            </button>
          </div>
        )}

        {step !== 4 && (
          <div className="w-full flex items-center justify-between">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="text-gray-600 font-semibold"
              >
                ← Буцах
              </button>
            )}

            {step < 3 && (
              <button
                type="button"
                onClick={handleNext}
                className="w-30 rounded-md text-xl ml-auto h-10 bg-green-800 flex justify-center items-center text-white"
              >
                Дараах →
              </button>
            )}

            {step === 3 && (
              <button
                type="button"
                onClick={handleNext}
                className="w-30 rounded-md text-xl ml-auto h-10 bg-green-800 flex justify-center items-center text-white"
              >
                Илгээх ✓
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
