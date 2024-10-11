import React, { useState, useEffect } from 'react';

const ImageLoader = ({ imageUrl, altText }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setLoaded(true); // Image has loaded, set state to true
  }, [imageUrl]);

  return (
    <>
      {!loaded && (
        <div className="flex justify-center items-center h-48">
          <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" role="status">
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      )}
      {loaded && (
        <img
          src={imageUrl}
          alt={altText}
          className="h-auto shadow-lg mb-4 object-cover"
          loading="lazy"
        />
      )}
    </>
  );
};

export default ImageLoader;
