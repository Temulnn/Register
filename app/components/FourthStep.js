export const FourthStep = ({ handleOnChange }) => {
  return (
    <div className="flex flex-col gap-3 w-140 h-30">
      <span className="text-black">Utas</span>
      <input
        onChange={handleOnChange}
        name="phone"
        placeholder="99112233"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />
    </div>
  );
};
