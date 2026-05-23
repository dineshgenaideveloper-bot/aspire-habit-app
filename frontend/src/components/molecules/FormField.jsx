import Input from "../atoms/Input";

const FormField = ({ label, error, ...props }) => {
  return (
    <div className="form-field">
      <label>{label}</label>
      <Input {...props} />
      {error && <small>{error}</small>}
    </div>
  );
};

export default FormField;