export default function RadioGroup({ label, name, value, onChange, error }) {
  return (
    <div className="radio-group">
      <p className="radio-group__label">
        {label}
        <span className="field__required">*</span>
      </p>
      <div className="radio-group__options">
        {[
          { label: "Yes", option: "yes" },
          { label: "No", option: "no" },
        ].map((item) => (
          <label key={item.option} className="radio-option">
            <input
              type="radio"
              name={name}
              value={item.option}
              checked={value === item.option}
              onChange={onChange}
              className="radio-option__input"
            />
            {item.label}
          </label>
        ))}
      </div>
      {error ? <p className="field__error">{error}</p> : null}
    </div>
  );
}
