import { listing } from "../../data/listing";
import { HiOutlineArrowLongRight } from "react-icons/hi2";
import Button from "../Button";

const HeroContent = () => (
  <div className="pointer-events-none relative z-20 flex h-full w-full items-end">
    <div className="pointer-events-auto w-full bg-gradient-to-t from-ink-900/85 via-ink-900/35 to-transparent px-8 pb-20 pt-32 sm:px-14">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-7">
        <span className="text-eyebrow text-teal-400">{listing.ref}</span>

        <h1 className="font-display text-[clamp(3rem,11vw,10rem)] font-light leading-[0.92] tracking-[-0.035em] text-paper-50">
          <span className="block italic font-medium text-paper-200">
            {listing.title.line1}
          </span>
          <span className="block font-light">{listing.title.line2}</span>
        </h1>

        <p className="max-w-2xl text-lg font-normal leading-relaxed text-paper-200/90 sm:text-xl">
          {listing.subtitle} {listing.lede}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            href="#contact"
            title="Stay a week"
            variant="hero"
            containerClass="px-7 py-4"
            rightIcon={
              <HiOutlineArrowLongRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            }
          />
          <Button
            href="#residence"
            title="See the house"
            variant="hero-ghost"
            containerClass="px-7 py-4"
          />
        </div>
      </div>
    </div>
  </div>
);

export default HeroContent;