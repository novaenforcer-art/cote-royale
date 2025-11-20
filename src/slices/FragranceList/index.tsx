// ...existing code...
import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink, PrismicNextImage } from "@prismicio/next";
import { Bounded } from "@/components/Bounded";

/**
 * Props for `FragranceList`.
 */
export type FragranceListProps =
  SliceComponentProps<Content.FragranceListSlice>;

/**
 * Component for "FragranceList" Slices.
 */
const FragranceList: FC<FragranceListProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative bg-neutral-950 text-white pt-20 pb-28"
    >
      {/* Section heading (centered) */}
      <div className="max-w-3xl mx-auto text-center z-10 relative">
        <PrismicRichText
          field={slice.primary.heading_1}
          components={{
            heading1: ({ children }) => (
              <h2 className="text-6xl md:text-[96px] leading-tight font-serif tracking-tight">
                {children}
              </h2>
            ),
            paragraph: ({ children }) => (
              <p className="mt-6 text-neutral-300">{children}</p>
            ),
          }}
        />
      </div>

      {/* Product card with left text and right image */}
      <div className="mt-16 relative z-10">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* Left content */}
          <div className="col-span-12 md:col-span-6">
            <div className="bg-neutral-900/70 p-10 md:p-16 rounded-md max-w-lg">
              <PrismicRichText
                field={slice.primary.heading_2}
                components={{
                  heading2: ({ children }) => (
                    <h3 className="text-4xl font-serif mb-3">{children}</h3>
                  ),
                }}
              />

              <PrismicRichText
                field={slice.primary.body_2}
                components={{
                  paragraph: ({ children }) => (
                    <p className="text-neutral-300 mb-6">{children}</p>
                  ),
                }}
              />

              {/* Features / list */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-neutral-300">•</span>
                  <div className="text-sm text-neutral-300">
                    <PrismicRichText field={slice.primary.list_item_1} />
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 text-neutral-300">•</span>
                  <div className="text-sm text-neutral-300">
                    <PrismicRichText field={slice.primary.list_item_2} />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                {slice.primary.button_1 && (
                  <PrismicNextLink
                    field={slice.primary.button_1}
                    className="btn-outline px-6 py-3 inline-block"
                  >
                    Discover
                  </PrismicNextLink>
                )}

                {slice.primary.button_2 && (
                  <PrismicNextLink
                    field={slice.primary.button_2}
                    className="btn-solid px-6 py-3 inline-block"
                  >
                    Add to bag
                  </PrismicNextLink>
                )}
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="col-span-12 md:col-span-6 relative flex justify-center md:justify-end">
            <div className="w-full max-w-sm md:max-w-md relative">
              <PrismicNextImage
                field={slice.primary.image_2}
                alt=""
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative image (subtle, covers right side) */}
      {slice.primary.image_2 && (
        <div className="pointer-events-none absolute inset-0 md:inset-y-0 md:right-0 md:w-1/2">
          <div className="h-full w-full relative">
            <PrismicNextImage
              field={slice.primary.image_2}
              alt=""
              fill
              className="object-cover opacity-20"
            />
          </div>
        </div>
      )}
    </Bounded>
  );
};

export default FragranceList;
// ...existing code...