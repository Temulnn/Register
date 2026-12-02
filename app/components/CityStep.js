export const CityStep = ({ handleOnChange, error }) => {
  return (
    <div className="flex flex-col gap-3 w-68 h-30">
      <span className="text-black">Hot</span>
      <input
        onChange={handleOnChange}
        name="city"
        placeholder="Ulaanbaatar"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />
      {error.city && <h1 className="text-red-500">{error.city}</h1>}
    </div>
  );
};
