"use client";

import React from 'react';
import Button from '../components/buttons/button';

const page = () => {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Button
        size="px-8 py-3 text-lg" 
        name="Click Me" 
        onClick={handleClick} 
      />
    </div>
  );
};

export default page;