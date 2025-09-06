import Image from "next/image";

export default function Banner() {
  return (
    <div className="relative w-screen h-[80vh] overflow-hidden mb-12">
      <Image
        src="/img/hall.png"
        alt="Hall Banner"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute top-24 w-full text-center z-20">
        <h1 className="text-white text-4xl font-bold drop-shadow-lg">
          where every event finds its venue
        </h1>
        <h3 className="text-white text-lg mt-2 drop-shadow">
          Find the perfect hall for your next event
        </h3>
      </div>
    </div>
  );
}
