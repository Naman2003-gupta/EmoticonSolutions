import React from 'react';
import Button from './buttons/button';

const UIUXBanner = ({ buttonText, onButtonClick }) => {
  return (
    <div className='px-[8vw] md:px-[5vw]'>
    <div className="bg-[#0E0E2C] text-white flex flex-col md:flex-row  items-center justify-between p-6 rounded-lg">
      <div className="max-w-lg">
        <h1 className="text-4xl font-bold mb-4">
          Establish a Strong Business Identity with an Eye-appealing User Interface
        </h1>
        <p className="text-lg mb-6">Hire our expert UI UX designer today!</p>
        <Button
          size="px-8 py-3 text-lg"
          name={buttonText}
          onClick={onButtonClick}
          className="bg-blue-600 text-white hover:bg-blue-700"
        />
      </div>
      <div className="relative mt-8 md:mt-0">
        <img
          src="https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/11/17174217/uiux_ftrcta.png"
          alt="User Engagement Graph"
          className="w-full max-w-lg"
        />
      
        
      </div>
    </div>
    </div>
  );
};

export default UIUXBanner;
