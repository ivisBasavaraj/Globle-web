import { publicUrlFor } from "../globals/constants";

export function ImageHandler({ src, alt, ...props }) {
  // Prevent base64 conversion, use direct URLs
  const imageSrc = src.startsWith('data:') ? src : publicUrlFor(src);
  
  return (
    <img 
      {...props} 
      src={imageSrc} 
      alt={alt}
      loading="lazy"
      onError={(e) => {
        // Fallback for broken images
        e.target.src = publicUrlFor('images/placeholder.png');
      }}
    />
  );
}