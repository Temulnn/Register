export const FirstStep = ({ handleOnChange, error }) => {
  return (
    <div className="flex flex-col gap-3 w-68 h-30">
      <span className="text-black">Ner</span>
      <input
        onChange={handleOnChange}
        name="firstName"
        placeholder="Bat"
        className="border-1 p-4 text-black border-gray-400 rounded-md border-black"
        type="text"
      />

      {error.firstName && <h1 className="text-red-500">{error.firstName}</h1>}
    </div>
  );
};
