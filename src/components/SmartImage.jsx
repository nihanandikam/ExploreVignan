import { useState } from 'react';
import { PLACEHOLDER_IMAGE } from '../data/campusData.js';

// Falls back to the placeholder if a photograph path is wrong or missing.
export default function SmartImage({ src, alt, className, ...rest }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      className={className}
      src={failed ? PLACEHOLDER_IMAGE : src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
