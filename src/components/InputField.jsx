export default function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  error,
}) {
  return (
    <label className="field">
      <div className="field__control">
        <span className="field__label">
          {label}
          {required ? <span className="field__required">*</span> : null}
        </span>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="field__input"
        />
      </div>
      {error ? <p className="field__error">{error}</p> : null}
    </label>
  );
}
