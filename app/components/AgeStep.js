export const AgeStep = ({ handleOnChange }) => {
  return (
    <div className="flex flex-col gap-3 w-67 h-30">
      <span className="text-black">Nas</span>
      <input
        onChange={handleOnChange}
        name="age"
        placeholder="17"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />
    </div>
  );
};
