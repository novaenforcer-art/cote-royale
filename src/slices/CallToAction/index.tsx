import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { Bounded } from "@/components/Bounded";

/**
 * Props for `CallToAction`.
 */
export type CallToActionProps = SliceComponentProps<Content.CallToActionSlice>;

/**
 * Component for "CallToAction" Slices.
 */
const CallToAction: FC<CallToActionProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-neutral-950 text-white"
    >
      <div 
      className="flex flex-col items-center justify-center gap-12 py-20"
      style={{
        backgroundImage:
        "radial-gradient(circle at center, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.8))",
      }}>

      <div className="text-8xl font-display text-center w-3/4">
      <PrismicRichText field={slice.primary.heading} />
      </div>

      <div className="text-gray-300">
      <PrismicRichText field={slice.primary.body} />
      </div>

      <div className="bg-white text-black font-semibold px-8 py-4">
      <PrismicNextLink
        field={slice.primary.button}
        className={slice.primary.button.variant}
        />
        </div>
        </div>

    </Bounded>
  );
};

export default CallToAction;
