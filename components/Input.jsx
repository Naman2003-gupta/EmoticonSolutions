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
     className='rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500  p-4'
 style={{width:'100%',border:"1px solid grey" }}
      />
    </div>
  );
};

export default Input;
