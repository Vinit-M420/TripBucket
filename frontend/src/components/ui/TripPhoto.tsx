import { useState } from "react";
import PlaneRoute from "./PlaneRoute";

type TripPhotoProps = { src?: string; lazy?: boolean; className?: string };

// A trip's photo, darkened at the bottom so white text on top stays readable.
// Trips without a banner, or with a broken link, get a dotted green cover instead.
const TripPhoto = ({ src, lazy, className = "" }: TripPhotoProps) => {
  const [brokenSrc, setBrokenSrc] = useState<string>();

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {src && src !== brokenSrc ? (
        <img src={src} alt="" loading={lazy ? "lazy" : undefined} onError={() => setBrokenSrc(src)}
          className="size-full bg-green-900 object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      ) : (
        <div className="dotted-green flex size-full items-start justify-center pt-7">
          <PlaneRoute className="w-1/2 max-w-64 text-green-300 transition-transform duration-700 ease-out group-hover:scale-105" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/30 via-45% to-transparent" />
    </div>
  );
};

export default TripPhoto;
