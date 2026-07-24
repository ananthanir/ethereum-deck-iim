import Image from "next/image";
import type { ReactNode } from "react";

export function Slide({
  section,
  center = false,
  children,
}: {
  section?: string;
  center?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="flex h-full w-full flex-col px-5 pb-16 pt-5 sm:px-10 sm:pt-8 md:px-16 md:pb-14">
      <header className="flex shrink-0 items-center justify-between gap-3">
        <div className="min-w-0">
          {section && (
            <span className="chip inline-block max-w-full truncate rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted sm:px-4 sm:py-1.5 sm:text-xs">
              {section}
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo.png"
            alt="Kerala Blockchain Academy"
            width={30}
            height={41}
            className="h-9 w-auto sm:h-10"
          />
          <span className="hidden text-left text-xs font-bold leading-tight tracking-widest text-muted md:block">
            KERALA
            <br />
            BLOCKCHAIN
            <br />
            ACADEMY
          </span>
        </div>
      </header>
      <div
        className={`slide-body flex min-h-0 flex-1 flex-col overflow-y-auto py-4 sm:py-6 ${
          center ? "items-center text-center" : ""
        }`}
      >
        {children}
      </div>
    </section>
  );
}
