export const ThirdStep = ({ handleOnChange }) => {
  return (
    <div className="flex flex-col gap-3 w-140 h-30">
      <span className="text-black">Gmail</span>
      <input
        name="gmail"
        onChange={handleOnChange}
        placeholder="bat@gmail.com"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />
    </div>
  );
};
