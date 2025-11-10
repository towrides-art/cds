import Link from "next/link";
import Image from "next/image";

const Logo = () => {
  return (
    <Link href={`/`} className="link brand--link">
      <div className="image--wrapper brand--image-wrapper">
        <Image
          src={`https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/cds-lifesciences-group-logo-2.webp`}
          fill
          priority
          alt={`CDS Lifesciences Group`}
          sizes="{ (max-width: 768px) 100vw,  (max-width: 1200px) 50vw, 33vw }"
          className="brand--image"
        />
      </div>
    </Link>
  );
};

export default Logo;
