import React from 'react';

const HelpEveryoneBanner = () => {
  return (
    // Container with background image
    // h-[400px] md:h-[500px] sets a responsive height
    // bg-cover and bg-center ensure the image looks good on all screen sizes
    // flex, items-center, and justify-center are used to perfectly center the text
    <div
      className="relative w-full h-[400px] md:h-[500px] bg-cover bg-center flex items-center justify-center px-4"
      style={{
        // I've used a similar high-quality image from Unsplash.
        // You can replace this URL with your specific image path.
        backgroundImage: "url('/Home/12.webp')"
      }}
    >
      {/*
        Text Content
        - text-white: Sets text color to white
        - text-3xl md:text-4xl lg:text-5xl: Responsive font sizes
        - font-bold: Makes the text bold
        - text-center: Centers the text horizontally
        - drop-shadow-lg: Adds a shadow to make the text pop against the background
      */}
      <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center max-w-4xl leading-tight drop-shadow-lg">
        We can’t help everyone but everyone can help someone.
      </h1>
    </div>
  );
};

export default HelpEveryoneBanner;