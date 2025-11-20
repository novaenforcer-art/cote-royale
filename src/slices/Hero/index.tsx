import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";
import { Bounded } from "@/components/Bounded";
import { clsx } from "clsx";

/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Component for "Hero" Slices.
 */
const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative min-h-screen overflow-hidden bg-neutral-950"
    >
      <div className="absolute inset-0 scale-125">
        <PrismicNextImage
          field={slice.primary.image}
          alt=""
          preload={true}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex relative h-screen flex-col justify-center">
        <div className="text-white max-w-xl text-6xl leading-tight text-neutral-60 md:text-7xl lg:text-8xl font-display">

        <PrismicRichText field={slice.primary.heading} />
        </div>

        <div className="mt-6 max-w-md text-lg text-neutral-100">

        <PrismicRichText field={slice.primary.body} />
        </div>

        <div className="mt-8">
        {slice.primary.button.map((link) => (
          <PrismicNextLink
          key={link.key}
          field={link}
          className={clsx(
            'inline-flex items-center justify-center px-12 py-4 text-center font-extrabold tracking-wider uppercase transition-colors duration-300',
            link.variant === 'Secondary' ? 'border borer-white text-white hover:bg-white/20' : 'bg-white text-black hover:bg-white/80',
            "w-fit"
          )}
          />
        ))}
        </div>
      </div>

      {/**
       * 💡 Use the Prismic MCP server with your code editor
       * 📚 Docs: https://prismic.io/docs/ai#code-with-prismics-mcp-server
       */}
    </Bounded>
  );
};

export default Hero;
