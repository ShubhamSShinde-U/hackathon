import "./input.scss";

function Input({ onChange, placeholder, error, value,...rest }: any) {
  return (
    <div className="input-wrapper">
      <input
        className="input active"
        onChange={onChange}
        placeholder={placeholder}
        value={value}{...rest}
      />

      <div className="error">{error}</div>
    </div>
  );
}

export default Input;
