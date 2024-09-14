// Input.js
import React from 'react';

const Input = ({ label, type, name, value, onChange, required, placeholder }) => {
  return (
    <div className="input-component">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
    
        placeholder={placeholder}
        {...(required ? { required: true } : {})}
      />
    </div>
  );
};

export default Input;
