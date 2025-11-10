import Image from "next/image";
import { imageUrlFor } from "@/lib/helpers";
const PortableImageComponent = ({ value, isInline }) => {
  return (
    <div className="image--wrapper relative aspect-video mb-2.5">
      <Image
        src={imageUrlFor(value).url()}
        alt={value.alt || " "}
        fill
        style={{
          // Display alongside text if image appears inside a block text span
          display: isInline ? "inline-block" : "block",

          // Avoid jumping around with aspect-ratio CSS property
          aspectRatio: 16 / 9,
        }}
      />
    </div>
  );
};

export default PortableImageComponent;
