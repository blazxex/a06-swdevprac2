import Image from "next/image";
import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <div className="fixed top-0 left-0 right-0 z-30 h-[50px] bg-white ">
      <div className="flex h-full items-center justify-end gap-6 pr-0">
        <TopMenuItem title="Booking" pageRef="/booking" />
        <Image
          src="/img/logo.png"
          alt="logo"
          width={120}
          height={50}
          className="h-full w-auto block"
        />
      </div>
    </div>
  );
}
