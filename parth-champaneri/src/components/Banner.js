import React from 'react';

export default function Banner({ banner }) {
  if (!banner || !banner.image) return null;

  return (
    <div className="banner">
      <img src={banner.image} alt={banner.alt || 'Banner'} />
    </div>
  );
}
