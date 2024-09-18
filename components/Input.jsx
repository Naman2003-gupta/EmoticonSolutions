// Input.js
import React from 'react';

const Input = ({ label, type, name, value, onChange, required, placeholder,Size }) => {
  return (
    <div className={`${Size} mx-auto`}>
      {label && <label htmlFor={name}>{label}</label>}
      <input  className="w-full p-4  border-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
