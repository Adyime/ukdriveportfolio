import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ShowcaseScreen } from "./content";
import { ukdriveTheme } from "./theme";

type PhoneMockupProps = {
  screen: ShowcaseScreen;
  className?: string;
};

export function PhoneMockup({ screen, className }: PhoneMockupProps) {
  return (
    <article
      className={cn(
        "relative w-full max-w-[292px] rounded-[2.2rem] border bg-white p-2 shadow-[0_24px_70px_-32px_rgba(17,24,39,0.35)]",
        className
      )}
      style={{ borderColor: ukdriveTheme.colors.border }}
    >
      <div
        className="relative overflow-hidden rounded-[1.85rem] border bg-white"
        style={{ borderColor: ukdriveTheme.colors.borderSoft }}
      >
        <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/18" />

        <div className="relative aspect-[726/1600] w-full">
          <Image
            src={screen.imageSrc}
            alt={screen.imageAlt}
            fill
            sizes="(max-width: 768px) 74vw, 292px"
            className="object-cover"
            priority={screen.name === "Book Ride"}
          />
        </div>
      </div>
    </article>
  );
}
