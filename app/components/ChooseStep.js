export const ChooseStep = ({ handleOnChange }) => {
  return (
    <div className="w-full flex flex-col gap-2">
      <span className="text-black">Zorilgo</span>

      <select
        name="goal"
        onChange={handleOnChange}
        defaultValue=""
        className="w-full border border-gray-300 rounded-xl p-3"
      >
        <option value="" disabled>
          Songoh...
        </option>

        <option value="💼 Programmist boloh">💼 Programmist boloh</option>
        <option value="🚀 Uuriin business ehluuleh">
          🚀 Uuriin business ehluuleh
        </option>
        <option value="🎮 Sonirhlooroo">🎮 Sonirhlooroo</option>
      </select>
    </div>
  );
};
