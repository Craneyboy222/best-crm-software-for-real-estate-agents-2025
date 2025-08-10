import React from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  return (
    <div className={className} aria-label="Map">
      <iframe
        width="100%"
        height="450"
        frameBorder="0"
        style={{ border: 0 }}
        src={`https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${latitude},${longitude}&zoom=${zoom}&maptype=roadmap`}
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default Map;