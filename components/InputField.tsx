import React from "react";

interface InputFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
  className?: string;
  id?: string;
  name?: string;
  autoComplete?: string;
}

const defaultClass = "my-2 px-4 py-2 rounded-lg w-full text-center";
const InputField: React.FC<InputFieldProps> = ({ value, onChange, placeholder, type = "text", className, id, name, autoComplete }) => {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
      className={className ? `${defaultClass} ${className}` : defaultClass}
      id={id}
      name={name}
      autoComplete={autoComplete}
    />
  );
};

export default InputField;
