import Image from "next/image";

export default function Logo() {
  return (
    <div
      className="relative h-[112px] w-[280px] flex-shrink-0"
      data-name="Amedia logo"
    >
      <Image
        src="/images/logo_AMEDIDA_blanc_transparent.png"
        alt="AMEDIDA Logo"
        fill
        className="object-contain object-left"
        sizes="280px"
      />
    </div>
  );
}
