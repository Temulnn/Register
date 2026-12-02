export const SecondStep = ({ handleOnChange, error }) => {
  return (
    <div className="flex flex-col gap-3 w-67 h-30">
      <span className="text-black">Ovog</span>
      <input
        onChange={handleOnChange}
        name="lastName"
        placeholder="Dorj"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />
      {error.lastName && <h1 className="text-red-500">{error.lastName}</h1>}
    </div>
  );
};
