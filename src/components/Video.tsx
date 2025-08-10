import React from 'react';

interface VideoProps {
  src: string;
  controls?: boolean;
  className?: string;
  ariaLabel: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, className, ariaLabel }) => {
  return (
    <video className={className} controls={controls} aria-label={ariaLabel}>
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

export default Video;