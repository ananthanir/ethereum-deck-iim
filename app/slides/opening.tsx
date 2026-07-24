import Image from "next/image";
import type { ReactElement } from "react";
import { Slide } from "../components/Slide";

export const openingSlides: ReactElement[] = [
  // 1 — Title
  <Slide key="title" center>
    <Image
      src="/eth-logo.svg"
      alt="Ethereum"
      width={200}
      height={200}
      className="mb-6 h-24 w-auto drop-shadow-[0_0_45px_rgba(98,126,234,0.55)] md:mb-8 md:h-36"
    />
    <h1 className="grad-text text-6xl font-bold tracking-tight sm:text-7xl md:text-8xl">
      Ethereum
    </h1>
    <p className="mt-4 text-xl font-medium text-body sm:text-2xl md:mt-5 md:text-3xl">
      The World Computer
    </p>
    <p className="mt-2 max-w-3xl text-base text-faint md:text-xl">
      From blockchain foundations to the future of finance
    </p>
    <div className="chip mt-8 flex items-center gap-3 rounded-full px-5 py-2.5 md:mt-12 md:gap-4 md:px-7 md:py-3">
      <Image src="/logo.png" alt="Kerala Blockchain Academy" width={26} height={36} />
      <span className="text-sm font-semibold text-heading md:text-base">
        Kerala Blockchain Academy
      </span>
    </div>
  </Slide>,
];
