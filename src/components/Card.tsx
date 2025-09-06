"use client";

import Image from "next/image";
import { Rating } from "@mui/material";
import InteractiveCard from "./InteractiveCard";

export default function Card({
  venueName,
  imgSrc,
  rating,
  onRatingChange,
}: {
  venueName: string;
  imgSrc: string;
  rating: number;
  onRatingChange: (newValue: number) => void;
}) {
  const ratingAttr = `${venueName} Rating`;

  return (
    <InteractiveCard contentName={venueName}>
      <div className="w-full h-[70%] relative rounded-t-lg overflow-hidden">
        <Image
          src={imgSrc}
          alt={`${venueName} photo`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover rounded-t-lg"
        />
      </div>

      <div className="w-full h-[30%] p-[10px] flex items-center justify-between">
        <span>{venueName}</span>
        <Rating
          id={ratingAttr}
          name={ratingAttr}
          value={rating}
          data-testid={ratingAttr}
          onChange={(_, newValue) => {
            if (newValue !== null) onRatingChange(newValue);
          }}
          precision={1}
        />
      </div>
    </InteractiveCard>
  );
}
